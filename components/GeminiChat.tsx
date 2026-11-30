
import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Sparkles, Loader2 } from 'lucide-react';
import { ChatMessage } from '../types';

export const GeminiChat: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: 'Halo. Saya representasi AI dari KODERA. Ingin berdiskusi soal Logika (Data/Web) atau Estetika (UI/UX)?' }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!inputValue.trim() || isLoading) return;

    const userMsg = inputValue;
    setInputValue('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'text/event-stream, application/json',
        },
        body: JSON.stringify({
          message: userMsg,
          history: messages.slice(-4).map(m => ({ role: m.role, text: m.text })),
          stream: true,
        }),
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData.error || `HTTP ${response.status}`);
      }

      const contentType = response.headers.get('content-type') || '';
      if (contentType.includes('text/event-stream') && response.body) {
        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let accumulatedReply = '';
        let hasAppendedModelMsg = false;

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          const textChunk = decoder.decode(value, { stream: true });
          const lines = textChunk.split('\n');

          for (const line of lines) {
            const trimmed = line.trim();
            if (!trimmed || !trimmed.startsWith('data:')) continue;
            const dataStr = trimmed.replace(/^data:\s*/, '');
            if (dataStr === '[DONE]') break;

            try {
              const data = JSON.parse(dataStr);
              if (data.error) {
                throw new Error(data.error);
              }
              if (data.text) {
                accumulatedReply += data.text;
                if (!hasAppendedModelMsg) {
                  hasAppendedModelMsg = true;
                  setMessages(prev => [...prev, { role: 'model', text: accumulatedReply }]);
                  setIsLoading(false);
                } else {
                  setMessages(prev => {
                    const updated = [...prev];
                    const last = updated.length - 1;
                    if (last >= 0 && updated[last].role === 'model') {
                      updated[last] = { ...updated[last], text: accumulatedReply };
                    }
                    return updated;
                  });
                }
              }
            } catch {
              // ignore invalid JSON chunks
            }
          }
        }

        if (!hasAppendedModelMsg && accumulatedReply) {
          setMessages(prev => [...prev, { role: 'model', text: accumulatedReply }]);
        }
      } else {
        const data = await response.json();
        const reply = data.reply || data.text || "Maaf, koneksi terputus. Silakan hubungi kami via email di koderatech@gmail.com.";
        setMessages(prev => [...prev, { role: 'model', text: reply }]);
      }
    } catch (error) {
      console.error("Gemini Error:", error);
      setMessages(prev => [...prev, { role: 'model', text: "Sistem sedang sibuk. Silakan coba lagi nanti atau hubungi koderatech@gmail.com.", isError: true }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSend();
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-8 right-8 z-50 h-14 w-14 flex items-center justify-center rounded-2xl shadow-[0_0_20px_rgba(204,255,0,0.3)] transition-all duration-300 hover:scale-105 group ${isOpen ? 'scale-0 opacity-0' : 'scale-100 opacity-100'}`}
        style={{ backgroundColor: '#CCFF00' }}
      >
        <MessageSquare className="w-6 h-6 text-black" />
      </button>

      <div className={`fixed bottom-8 right-8 z-50 w-[90vw] md:w-[400px] bg-brand-black border border-white/10 rounded-3xl shadow-2xl transition-all duration-300 transform origin-bottom-right flex flex-col overflow-hidden ${isOpen ? 'scale-100 opacity-100 translate-y-0' : 'scale-90 opacity-0 translate-y-10 pointer-events-none'}`} style={{ height: '550px', maxHeight: '80vh' }}>
        
        <div className="p-5 bg-white/5 border-b border-white/10 flex justify-between items-center backdrop-blur-md">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-brand-green animate-pulse"></div>
            <span className="font-display font-bold text-white tracking-wide">KODERA / AI</span>
          </div>
          <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-white transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-6 bg-brand-black">
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div 
                className={`max-w-[85%] p-4 text-sm leading-relaxed ${
                  msg.role === 'user' 
                    ? 'bg-white text-black rounded-2xl rounded-tr-sm' 
                    : 'bg-zinc-900 text-gray-200 border border-white/10 rounded-2xl rounded-tl-sm'
                } ${msg.isError ? 'border-red-500/50 text-red-200' : ''}`}
              >
                {msg.text}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-zinc-900 p-4 rounded-2xl rounded-tl-sm border border-white/10 flex items-center gap-2">
                <Loader2 className="w-4 h-4 text-brand-green animate-spin" />
                <span className="text-xs text-gray-400 uppercase tracking-widest">Processing</span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="p-5 bg-brand-black border-t border-white/10">
          <div className="relative">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="Ask about Kodera..."
              className="w-full bg-zinc-900/50 text-white pl-4 pr-12 py-4 rounded-xl focus:outline-none focus:ring-1 focus:ring-brand-green/50 border border-white/10 placeholder-gray-600 text-sm font-medium transition-all"
            />
            <button 
              onClick={handleSend}
              disabled={isLoading || !inputValue.trim()}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 p-2 text-brand-green hover:bg-white/5 rounded-lg disabled:opacity-30 transition-colors"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </>
  );
};
