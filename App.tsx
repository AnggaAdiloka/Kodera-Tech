
import React, { useState, useEffect } from 'react';
import { Logo } from './components/Logo';
import { Button } from './components/Button';
import { SectionHeading } from './components/SectionHeading';
import { GeminiChat } from './components/GeminiChat';
import { ProjectModal } from './components/ProjectModal';
import { ScrollReveal } from './components/ScrollReveal';
import { CustomCursor } from './components/CustomCursor';
import { TechMarquee } from './components/TechMarquee';
import { ProcessSection } from './components/ProcessSection';
import { ArrowRight, Code, Palette, Smartphone, Database, Github, Instagram, Mail, Menu, X, ArrowUpRight, Cpu, Layers, Send, CheckCircle2 } from 'lucide-react';
import { Service, Project } from './types';

function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeSection, setActiveSection] = useState('home');

  // Contact Form State
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    message: '',
    loading: false,
    success: false,
    error: null as string | null
  });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      const sections = ['home', 'about', 'services', 'work', 'contact'];
      let current = '';
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 150 && rect.bottom >= 150) {
            current = section;
          }
        }
      }
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormState(prev => ({ ...prev, loading: true, error: null }));

    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      setFormState(prev => ({ ...prev, loading: false, success: true }));
      
      setTimeout(() => {
        setFormState(prev => ({ ...prev, success: false, name: '', email: '', message: '' }));
      }, 5000);
    } catch (err) {
      setFormState(prev => ({ ...prev, loading: false, error: 'Something went wrong. Please try again.' }));
    }
  };

  const services: Service[] = [
    { id: '1', title: 'Mobile Development', description: 'Flutter-based applications with clean architecture. iOS & Android ready.', icon: 'smartphone', spanClass: 'md:col-span-2' },
    { id: '2', title: 'Data Mining & Analysis', description: 'Preprocessing and Pattern Recognition. We turn raw datasets into actionable insights.', icon: 'database', spanClass: 'md:col-span-1' },
    { id: '3', title: 'Web Development', description: 'Custom Modern Web Solutions. Focused on performance and scalable database relations.', icon: 'code', spanClass: 'md:col-span-1' },
    { id: '4', title: 'UI/UX & Creative', description: 'Swiss-style minimalism enhanced by AI-driven creative processes.', icon: 'palette', spanClass: 'md:col-span-2' }
  ];

  const projects: Project[] = [
    {
      id: '1',
      title: 'K-Task Mobile',
      category: 'Mobile & Logic',
      year: '2024',
      image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=1200&v=3',
      description: 'A comprehensive Task Management app built to demonstrate Clean Architecture. It handles local CRUD operations synced with a cloud backend.',
      tags: ['Flutter', 'Riverpod', 'Appwrite', 'Clean Architecture'],
      link: 'https://github.com/koderatech',
      logicTitle: 'State Management (Riverpod)',
      logicDescription: 'Separating business logic from UI using Providers to ensure testability.',
      logicSnippet: `final taskListProvider = \n  StateNotifierProvider<TaskList, List<Task>>((ref) {\n  return TaskList(ref.watch(repositoryProvider));\n});`,
      visualImage: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&q=80&w=1200&v=3',
      visualDescription: 'Clean UI designed in Figma, focusing on gesture-based navigation.',
      stats: [{ label: 'Efficiency', value: '100%' }, { label: 'Platform', value: 'iOS/And' }]
    },
    {
      id: '2',
      title: 'Logic Mining',
      category: 'Data Analysis',
      year: '2024',
      image: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&q=80&w=1200&v=3',
      description: 'An internal tool for pattern recognition within unstructured customer data, using Python for processing and pattern identification.',
      tags: ['Python', 'SQL', 'Data Preprocessing'],
      link: 'https://github.com/koderatech',
      logicTitle: 'Clustering Algorithm',
      logicDescription: 'Implementing K-means to group user behaviors into distinct segments.',
      logicSnippet: `kmeans = KMeans(n_clusters=3)\nsegments = kmeans.fit_predict(scaled_data)`,
      visualImage: 'https://images.unsplash.com/photo-1551288049-bbda38a1091e?auto=format&fit=crop&q=80&w=1200&v=3',
      visualDescription: 'Minimalist data dashboard visualizing pattern clusters and analytics.',
      stats: [{ label: 'Accuracy', value: '94%' }, { label: 'Speed', value: 'Real-time' }]
    },
    {
      id: '3',
      title: 'Nexus Core',
      category: 'Web & Enterprise',
      year: '2024',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200&v=3',
      description: 'A high-performance enterprise dashboard designed for real-time monitoring of server clusters and database performance.',
      tags: ['React', 'TypeScript', 'Tailwind', 'WebSockets'],
      link: 'https://github.com/koderatech',
      logicTitle: 'Real-time Sync',
      logicDescription: 'Implementing efficient WebSocket handling for sub-100ms data updates.',
      logicSnippet: `const socket = new WebSocket(URL);\nsocket.onmessage = (event) => {\n  updateState(JSON.parse(event.data));\n};`,
      visualImage: 'https://images.unsplash.com/photo-1551033406-611cf9a28f67?auto=format&fit=crop&q=80&w=1200&v=3',
      visualDescription: 'High-density information design with a focus on readability and accessibility.',
      stats: [{ label: 'Latency', value: '<50ms' }, { label: 'Uptime', value: '99.9%' }]
    },
    {
      id: '4',
      title: 'Aether AI',
      category: 'AI & Innovation',
      year: '2025',
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=1200&v=3',
      description: 'An experimental interface for generative AI models, allowing users to interact with multimodal inputs and structured outputs.',
      tags: ['Gemini API', 'Node.js', 'Framer Motion'],
      link: 'https://github.com/koderatech',
      logicTitle: 'Context Window Logic',
      logicDescription: 'Optimizing token usage and history management for complex AI conversations.',
      logicSnippet: `const chat = model.startChat({\n  history: previousContext.slice(-10),\n  generationConfig: { maxOutputTokens: 500 }\n});`,
      visualImage: 'https://images.unsplash.com/photo-1614741118887-7a4ee193a5fa?auto=format&fit=crop&q=80&w=1200&v=3',
      visualDescription: 'Futuristic generative visuals with smooth fluid-motion interactions.',
      stats: [{ label: 'Intelligence', value: 'Pro' }, { label: 'Speed', value: 'Instant' }]
    }
  ];

  return (
    <div className="min-h-screen font-sans selection:bg-brand-green selection:text-brand-black">
      <CustomCursor />
      
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-brand-black/90 backdrop-blur-md py-4 border-b border-white/5' : 'bg-transparent py-8'}`}>
        <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
          <Logo className="h-8" />
          
          <div className="hidden md:flex items-center gap-10">
            {['Home', 'About', 'Services', 'Work', 'Contact'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`}
                onClick={(e) => scrollToSection(e, item.toLowerCase())}
                className={`text-xs uppercase tracking-widest font-bold transition-colors hover:text-brand-green ${activeSection === item.toLowerCase() ? 'text-brand-green' : 'text-gray-400'}`}
              >
                {item}
              </a>
            ))}
            <a href="mailto:koderatech@gmail.com">
              <Button variant="outline" className="text-xs px-5 py-2">Let's Talk</Button>
            </a>
          </div>

          <button onClick={() => setMobileMenuOpen(true)} className="md:hidden text-white">
            <Menu size={28} />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`fixed inset-0 z-[100] bg-brand-black transition-transform duration-500 ${mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col h-full p-8">
          <div className="flex justify-between items-center mb-16">
            <Logo />
            <button onClick={() => setMobileMenuOpen(false)} className="text-white"><X size={32} /></button>
          </div>
          <div className="flex flex-col gap-8">
            {['Home', 'About', 'Services', 'Work', 'Contact'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`}
                onClick={(e) => scrollToSection(e, item.toLowerCase())}
                className="text-4xl font-display font-bold text-white hover:text-brand-green transition-colors"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>

      <main>
        {/* Hero Section */}
        <section id="home" className="min-h-screen flex items-center pt-20 relative overflow-hidden">
          <div className="absolute top-1/4 -right-20 w-[500px] h-[500px] bg-brand-green/10 rounded-full blur-[120px] pointer-events-none"></div>
          <div className="container mx-auto px-6 md:px-12 relative z-10">
            <ScrollReveal>
              <div className="inline-block py-1 px-3 mb-6 text-xs font-bold tracking-widest text-brand-black bg-brand-green uppercase transform -skew-x-12">
                Tech & Creative Studio
              </div>
              <h1 className="text-6xl md:text-8xl lg:text-9xl font-display font-black text-white leading-[0.9] tracking-tighter mb-8 uppercase">
                Building <span className="text-brand-green">Logic</span><br />
                Designing <span className="text-transparent border-text stroke-white">Flow</span>.
              </h1>
              <p className="max-w-xl text-lg md:text-xl text-gray-400 font-light mb-12 leading-relaxed">
                Bridging the gap between robust backend data mining and fluid minimalist design. One-stop solution for high-end digital products.
              </p>
              <div className="flex flex-col sm:flex-row gap-6">
                <Button onClick={(e) => scrollToSection(e, 'work')}>View Our Work <ArrowRight className="ml-2 w-5 h-5" /></Button>
                <Button variant="outline" onClick={(e) => scrollToSection(e, 'contact')}>Contact Us</Button>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Tech Stack Marquee */}
        <TechMarquee />

        {/* Process Section */}
        <ProcessSection />

        {/* Services Bento Grid */}
        <section id="services" className="py-24 bg-brand-dark">
          <div className="container mx-auto px-6 md:px-12">
            <SectionHeading title="What We Do" subtitle="Pillars of Kodera" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {services.map((service, idx) => (
                <ScrollReveal key={service.id} delay={idx * 0.1} width="100%">
                  <div className={`group h-full p-8 md:p-10 bg-brand-gray border border-white/5 hover:border-brand-green/30 transition-all duration-500 rounded-3xl flex flex-col justify-between overflow-hidden relative ${service.spanClass || ''}`}>
                    <div className="relative z-10">
                      <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-brand-green mb-8 transition-transform duration-500 group-hover:scale-110 group-hover:bg-brand-green group-hover:text-black">
                        {service.icon === 'code' && <Code size={24} />}
                        {service.icon === 'palette' && <Palette size={24} />}
                        {service.icon === 'database' && <Database size={24} />}
                        {service.icon === 'smartphone' && <Smartphone size={24} />}
                      </div>
                      <h3 className="text-2xl md:text-3xl font-display font-bold text-white mb-4 uppercase">{service.title}</h3>
                      <p className="text-gray-400 leading-relaxed max-w-sm">{service.description}</p>
                    </div>
                    <div className="mt-12 relative z-10">
                      <button className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-white flex items-center gap-2 group/btn">
                        Learn More <ArrowUpRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1" />
                      </button>
                    </div>
                    <div className="absolute -bottom-10 -right-10 opacity-[0.02] transition-opacity group-hover:opacity-[0.05]">
                       {service.icon === 'code' && <Code size={200} />}
                       {service.icon === 'palette' && <Palette size={200} />}
                       {service.icon === 'database' && <Database size={200} />}
                       {service.icon === 'smartphone' && <Smartphone size={200} />}
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Work Section */}
        <section id="work" className="py-24">
          <div className="container mx-auto px-6 md:px-12">
            <SectionHeading title="Selected Work" subtitle="Our Logic & Visuals" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {projects.map((project, idx) => (
                <ScrollReveal key={project.id} delay={idx * 0.1} width="100%">
                  <div 
                    onClick={() => setSelectedProject(project)}
                    data-cursor-label={project.id === '4' ? 'AI' : project.id === '2' ? 'DATA' : 'VIEW'}
                    className="group cursor-pointer overflow-hidden rounded-3xl bg-brand-gray border border-white/5"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <img 
                        src={project.image} 
                        alt={project.title} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale hover:grayscale-0"
                      />
                      <div className="absolute inset-0 bg-brand-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                         <div className="w-16 h-16 bg-brand-green rounded-full flex items-center justify-center text-black transform scale-50 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-500">
                           <ArrowUpRight size={32} />
                         </div>
                      </div>
                    </div>
                    <div className="p-8">
                      <div className="flex justify-between items-start mb-2">
                        <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-brand-green">{project.category}</span>
                        <span className="text-xs text-gray-500 font-mono">{project.year}</span>
                      </div>
                      <h3 className="text-3xl font-display font-bold text-white uppercase">{project.title}</h3>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
            
            <div className="mt-16 text-center">
              <a href="https://github.com/koderatech" target="_blank" rel="noopener noreferrer">
                <Button variant="outline">Browse All Projects on GitHub</Button>
              </a>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-24 bg-brand-dark relative overflow-hidden">
          <div className="absolute bottom-0 left-0 w-full h-1/2 bg-brand-green/5 blur-[100px] pointer-events-none"></div>
          <div className="container mx-auto px-6 md:px-12 relative z-10">
            <div className="grid lg:grid-cols-2 gap-16">
              <div>
                <SectionHeading title="Start a Project" subtitle="Contact" />
                <p className="text-xl text-gray-400 font-light mb-12 leading-relaxed">
                  Have a complex data problem or a vision for a world-class application? Let's connect and build something extraordinary together.
                </p>
                
                <div className="space-y-8">
                  <a href="mailto:koderatech@gmail.com" className="group flex items-center gap-6 p-6 bg-brand-gray/50 border border-white/5 rounded-2xl hover:border-brand-green/30 transition-all">
                    <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-brand-green group-hover:bg-brand-green group-hover:text-black transition-colors">
                      <Mail size={24} />
                    </div>
                    <div>
                      <div className="text-xs font-mono uppercase tracking-widest text-gray-500 mb-1">Email</div>
                      <div className="text-lg text-white font-medium">koderatech@gmail.com</div>
                    </div>
                  </a>

                  <a href="https://instagram.com/kodera.tec" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-6 p-6 bg-brand-gray/50 border border-white/5 rounded-2xl hover:border-brand-green/30 transition-all">
                    <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-brand-green group-hover:bg-brand-green group-hover:text-black transition-colors">
                      <Instagram size={24} />
                    </div>
                    <div>
                      <div className="text-xs font-mono uppercase tracking-widest text-gray-500 mb-1">Instagram</div>
                      <div className="text-lg text-white font-medium">@kodera.tec</div>
                    </div>
                  </a>
                </div>
              </div>

              <div className="bg-brand-gray p-8 md:p-12 rounded-[2rem] border border-white/5">
                {formState.success ? (
                  <div className="h-full flex flex-col items-center justify-center text-center py-12">
                    <div className="w-20 h-20 bg-brand-green/20 text-brand-green rounded-full flex items-center justify-center mb-6">
                      <CheckCircle2 size={48} />
                    </div>
                    <h3 className="text-3xl font-display font-bold text-white mb-4 uppercase">Message Received</h3>
                    <p className="text-gray-400">Thank you for reaching out. Our team will get back to you shortly.</p>
                  </div>
                ) : (
                  <form onSubmit={handleContactSubmit} className="space-y-6">
                    <div>
                      <label className="block text-xs font-mono uppercase tracking-widest text-gray-500 mb-2">Name</label>
                      <input 
                        type="text" 
                        required
                        value={formState.name}
                        onChange={(e) => setFormState({...formState, name: e.target.value})}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-brand-green transition-colors"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono uppercase tracking-widest text-gray-500 mb-2">Email</label>
                      <input 
                        type="email" 
                        required
                        value={formState.email}
                        onChange={(e) => setFormState({...formState, email: e.target.value})}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-brand-green transition-colors"
                        placeholder="john@example.com"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono uppercase tracking-widest text-gray-500 mb-2">Project Brief</label>
                      <textarea 
                        rows={4} 
                        required
                        value={formState.message}
                        onChange={(e) => setFormState({...formState, message: e.target.value})}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-brand-green transition-colors resize-none"
                        placeholder="Tell us about your project..."
                      ></textarea>
                    </div>
                    <Button 
                      type="submit" 
                      className="w-full h-16 text-lg rounded-xl"
                      disabled={formState.loading}
                    >
                      {formState.loading ? 'Sending...' : 'Send Inquiry'} <Send className="ml-2 w-5 h-5" />
                    </Button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-12 border-t border-white/5 bg-brand-black">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <Logo showText={true} />
            
            <div className="flex gap-8">
              <a href="https://github.com/koderatech" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-brand-green transition-colors">
                <Github size={20} />
              </a>
              <a href="https://instagram.com/kodera.tec" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-brand-green transition-colors">
                <Instagram size={20} />
              </a>
              <a href="mailto:koderatech@gmail.com" className="text-gray-400 hover:text-brand-green transition-colors">
                <Mail size={20} />
              </a>
            </div>
            
            <div className="text-xs font-mono text-gray-600 uppercase tracking-widest">
              © 2024-2025 KODERA TECH & CREATIVE. ALL RIGHTS RESERVED.
            </div>
          </div>
        </div>
      </footer>

      <GeminiChat />
      {selectedProject && (
        <ProjectModal 
          project={selectedProject} 
          onClose={() => setSelectedProject(null)} 
        />
      )}
    </div>
  );
}

export default App;
