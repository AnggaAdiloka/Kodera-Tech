import React, { useEffect } from 'react';
import { Project } from '../types';
import { X, ArrowUpRight, Terminal, PenTool, Database } from 'lucide-react';
import { Button } from './Button';

interface ProjectModalProps {
  project: Project;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  
  // Close on Escape key
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 md:p-8">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/90 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      ></div>

      {/* Modal Content */}
      <div className="relative w-full max-w-6xl max-h-[90vh] bg-brand-black border border-white/10 rounded-3xl overflow-y-auto overflow-x-hidden shadow-2xl flex flex-col animate-slide-up">
        
        {/* Sticky Header */}
        <div className="sticky top-0 z-10 flex justify-between items-start p-6 md:p-8 bg-brand-black/80 backdrop-blur-md border-b border-white/5">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="px-2 py-1 rounded text-[10px] font-mono uppercase tracking-widest bg-brand-green text-black">
                {project.category}
              </span>
              <span className="text-gray-500 font-mono text-xs">{project.year}</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-display font-bold text-white uppercase">{project.title}</h2>
          </div>
          <button 
            onClick={onClose}
            className="p-2 rounded-full bg-white/5 hover:bg-white/20 text-white transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <div className="p-6 md:p-8 space-y-12">
          
          {/* Section 1: Overview & Tags */}
          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-2">
              <p className="text-xl text-gray-300 font-light leading-relaxed">
                {project.description}
              </p>
            </div>
            <div className="space-y-4">
              <h3 className="text-sm font-mono text-gray-500 uppercase tracking-widest">Tech Stack</h3>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag, idx) => (
                  <span key={idx} className="px-3 py-1 border border-white/20 rounded-full text-xs text-white font-mono hover:border-brand-green transition-colors">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Section 2: The Logic (Code/Data) */}
          <div className="grid md:grid-cols-2 gap-0 border border-white/10 rounded-3xl overflow-hidden">
             {/* Left: The Logic */}
             <div className="bg-[#0f0f0f] p-8 md:p-10 border-b md:border-b-0 md:border-r border-white/10">
                <div className="flex items-center gap-3 mb-6 text-brand-green">
                  <Terminal size={20} />
                  <h3 className="font-display font-bold text-xl tracking-wide uppercase">The Logic</h3>
                </div>
                <div className="mb-4">
                   <h4 className="text-white font-medium mb-2">{project.logicTitle}</h4>
                   <p className="text-gray-400 text-sm">{project.logicDescription}</p>
                </div>
                {/* Code Snippet Window */}
                <div className="bg-black rounded-xl p-4 border border-white/10 font-mono text-xs md:text-sm text-gray-300 overflow-x-auto">
                  <pre>{project.logicSnippet}</pre>
                </div>
             </div>

             {/* Right: The Visual */}
             <div className="bg-white p-8 md:p-10 relative overflow-hidden group">
                <div className="flex items-center gap-3 mb-6 text-black relative z-10">
                  <PenTool size={20} />
                  <h3 className="font-display font-bold text-xl tracking-wide uppercase">The Visual</h3>
                </div>
                <div className="mb-6 relative z-10">
                   <p className="text-gray-600 text-sm">{project.visualDescription}</p>
                </div>
                
                <div className="relative aspect-video rounded-xl overflow-hidden shadow-2xl border border-gray-200">
                    <img src={project.visualImage} alt="Visual Detail" className="w-full h-full object-cover" />
                </div>
             </div>
          </div>

          {/* Section 3: Stats & CTA */}
          <div className="bg-brand-gray/20 rounded-3xl p-8 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex gap-12 text-center md:text-left">
              {project.stats.map((stat, idx) => (
                 <div key={idx}>
                    <div className="text-3xl md:text-4xl font-display font-bold text-brand-green">{stat.value}</div>
                    <div className="text-xs text-gray-500 uppercase tracking-widest mt-1">{stat.label}</div>
                 </div>
              ))}
            </div>
            
            {project.link && (
               <a 
                 href={project.link} 
                 target="_blank" 
                 rel="noopener noreferrer"
                 className="w-full md:w-auto"
               >
                 <Button className="rounded-full w-full">
                   View Live Project <ArrowUpRight className="ml-2 w-4 h-4" />
                 </Button>
               </a>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};