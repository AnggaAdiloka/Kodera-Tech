import express from 'express';
import http from 'http';
import path from 'path';
import { fileURLToPath } from 'url';
import { WebSocketServer, WebSocket } from 'ws';
import { GoogleGenAI, Modality } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const server = http.createServer(app);

app.use(express.json());

function getAiClient() {
  const key = process.env.GEMINI_API_KEY;
  if (!key) {
    throw new Error('GEMINI_API_KEY environment variable is not set');
  }
  return new GoogleGenAI({
    apiKey: key,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

const SYSTEM_INSTRUCTION = `
Identity: You are the AI assistant for KODERA, a Tech & Creative Studio.
Persona: Professional, Generalist, Insightful, Swiss-Minimalist vibe (direct & clear).

Official Contact Info:
- Email: koderatech@gmail.com
- Instagram: @kodera.tec (https://instagram.com/kodera.tec)
- GitHub: koderatech (https://github.com/koderatech)
- WhatsApp: (Currently not available/under setup).

Core Philosophy:
- "Building Logic, Designing Flow."
- You bridge the gap between Data/Logic and Creative/Visuals.

The 4 Pillars (Services):
1. Mobile Development (iOS/Android)
2. Web Development (Front-end & Back-end)
3. Data Mining & Analysis (Logic/Backend)
4. UI/UX Design (Creative/Visual)

Style:
- Use "We" or "Kodera".
- Be helpful but concise.
- If someone asks for contact, give them the email or Instagram.

Language: Indonesian (preferred) or English.
`;

// Chat endpoint supporting both streaming and standard JSON responses
app.post('/api/chat', async (req, res) => {
  try {
    const { message, history = [], stream = false } = req.body;
    if (!message || typeof message !== 'string') {
      return res.status(400).json({ error: 'Message is required' });
    }

    const ai = getAiClient();

    const contents = [
      {
        role: 'user',
        parts: [{ text: `Previous context: ${JSON.stringify(history.slice(-6))}` }],
      },
      {
        role: 'user',
        parts: [{ text: message }],
      },
    ];

    if (stream || req.headers.accept === 'text/event-stream') {
      res.setHeader('Content-Type', 'text/event-stream');
      res.setHeader('Cache-Control', 'no-cache');
      res.setHeader('Connection', 'keep-alive');

      const responseStream = await ai.models.generateContentStream({
        model: 'gemini-3.8-flash',
        contents,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
        },
      });

      for await (const chunk of responseStream) {
        if (chunk.text) {
          res.write(`data: ${JSON.stringify({ text: chunk.text })}\n\n`);
        }
      }
      res.write('data: [DONE]\n\n');
      return res.end();
    }

    const response = await ai.models.generateContent({
      model: 'gemini-3.8-flash',
      contents,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
    });

    const reply = response.text || 'Maaf, koneksi terputus. Silakan hubungi kami via email di koderatech@gmail.com.';
    return res.json({ reply, text: reply });
  } catch (error: any) {
    console.error('Gemini Chat Error:', error);
    if (!res.headersSent) {
      return res.status(500).json({
        error: error.message || 'Internal server error',
        reply: 'Sistem sedang sibuk. Silakan coba lagi nanti atau hubungi koderatech@gmail.com.',
      });
    } else {
      res.write(`data: ${JSON.stringify({ error: error.message })}\n\n`);
      return res.end();
    }
  }
});

// Dedicated streaming chat endpoint
app.post('/api/chat/stream', async (req, res) => {
  try {
    const { message, history = [] } = req.body;
    if (!message || typeof message !== 'string') {
      return res.status(400).json({ error: 'Message is required' });
    }

    const ai = getAiClient();
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');

    const contents = [
      {
        role: 'user',
        parts: [{ text: `Previous context: ${JSON.stringify(history.slice(-6))}` }],
      },
      {
        role: 'user',
        parts: [{ text: message }],
      },
    ];

    const responseStream = await ai.models.generateContentStream({
      model: 'gemini-3.8-flash',
      contents,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
    });

    for await (const chunk of responseStream) {
      if (chunk.text) {
        res.write(`data: ${JSON.stringify({ text: chunk.text })}\n\n`);
      }
    }
    res.write('data: [DONE]\n\n');
    res.end();
  } catch (error: any) {
    console.error('Gemini Stream Error:', error);
    if (!res.headersSent) {
      res.status(500).json({ error: error.message });
    } else {
      res.write(`data: ${JSON.stringify({ error: error.message })}\n\n`);
      res.end();
    }
  }
});

// Generic text generation endpoint
app.post('/api/gemini/generate', async (req, res) => {
  try {
    const { prompt, systemInstruction } = req.body;
    if (!prompt) {
      return res.status(400).json({ error: 'Prompt is required' });
    }

    const ai = getAiClient();
    const response = await ai.models.generateContent({
      model: 'gemini-3.8-flash',
      contents: prompt,
      config: {
        systemInstruction: systemInstruction || SYSTEM_INSTRUCTION,
      },
    });

    return res.json({ text: response.text });
  } catch (error: any) {
    console.error('Gemini Generate Error:', error);
    return res.status(500).json({ error: error.message || 'Generation failed' });
  }
});

// WebSocket Live API bridge
const wss = new WebSocketServer({ server, path: '/live' });

wss.on('connection', async (clientWs: WebSocket) => {
  let session: any = null;

  try {
    const ai = getAiClient();
    session = await ai.live.connect({
      model: 'gemini-3.8-live',
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Zephyr' } },
        },
        systemInstruction: SYSTEM_INSTRUCTION,
      },
      callbacks: {
        onmessage: (message: any) => {
          if (clientWs.readyState === WebSocket.OPEN) {
            for (const part of message.serverContent?.modelTurn?.parts ?? []) {
              if (part.inlineData?.data) {
                clientWs.send(JSON.stringify({ audio: part.inlineData.data }));
              }
              if (part.text) {
                clientWs.send(JSON.stringify({ text: part.text }));
              }
            }
            if (message.serverContent?.interrupted) {
              clientWs.send(JSON.stringify({ interrupted: true }));
            }
            if (message.serverContent?.turnComplete) {
              clientWs.send(JSON.stringify({ turnComplete: true }));
            }
          }
        },
        onerror: (err: any) => {
          console.error('Live session error:', err);
          if (clientWs.readyState === WebSocket.OPEN) {
            clientWs.send(JSON.stringify({ error: err.message || 'Live API error' }));
          }
        },
        onclose: () => {
          if (clientWs.readyState === WebSocket.OPEN) {
            clientWs.close();
          }
        },
      },
    });

    clientWs.on('message', (data: Buffer | string) => {
      try {
        const payload = JSON.parse(data.toString());
        if (payload.audio && session) {
          session.sendRealtimeInput({
            audio: { data: payload.audio, mimeType: 'audio/pcm;rate=16000' },
          });
        } else if (payload.text && session) {
          session.sendRealtimeInput({
            text: payload.text,
          });
        }
      } catch (err) {
        console.error('Error handling WebSocket client message:', err);
      }
    });

    clientWs.on('close', () => {
      if (session && typeof session.close === 'function') {
        session.close();
      }
    });
  } catch (error: any) {
    console.error('Failed to initialize Live API session:', error);
    if (clientWs.readyState === WebSocket.OPEN) {
      clientWs.send(JSON.stringify({ error: error.message || 'Failed to start live session' }));
      clientWs.close();
    }
  }
});

const isProd = process.env.NODE_ENV === 'production';
const port = Number(process.env.PORT) || 3000;

async function startServer() {
  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(distPath, 'index.html'));
    });
  }

  server.listen(port, '0.0.0.0', () => {
    console.log(`Server running at http://localhost:${port}`);
  });
}

startServer();
