
import React from 'react';
// Fix: Corrected file casing in import to match components/ScrollReveal.tsx
import { ScrollReveal } from './ScrollReveal';
import { Search, PenTool, Code, Zap } from 'lucide-react';

interface ProcessStep {
  no: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

export const ProcessSection: React.FC = () => {
  const steps: ProcessStep[] = [
    {
      no: "01",
      title: "Analyze Logic",
      description: "Kami mulai dengan membedah data dan kebutuhan logika bisnis. Mencari pola dalam kekacauan untuk membangun fondasi yang kuat.",
      icon: <Search className="w-6 h-6" />
    },
    {
      no: "02",
      title: "Architect Flow",
      description: "Menyusun arsitektur sistem yang skalabel. Memastikan setiap modul berkomunikasi dengan efisiensi maksimal.",
      icon: <PenTool className="w-6 h-6" />
    },
    {
      no: "03",
      title: "Execute Code",
      description: "Implementasi teknologi modern (Flutter, React, Node) dengan standar Clean Architecture untuk performa tinggi.",
      icon: <Code className="w-6 h-6" />
    },
    {
      no: "04",
      title: "Refine Visual",
      description: "Tahap akhir dimana estetika bertemu fungsi. Poles UI/UX hingga mencapai standar minimalis Swiss yang elegan.",
      icon: <Zap className="w-6 h-6" />
    }
  ];

  return (
    <section id="about" className="py-24 bg-brand-black relative overflow-hidden">
      {/* Background Decorative Lines */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <div className="absolute top-0 left-1/4 w-px h-full bg-white"></div>
        <div className="absolute top-0 left-2/4 w-px h-full bg-white"></div>
        <div className="absolute top-0 left-3/4 w-px h-full bg-white"></div>
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="max-w-3xl mb-20">
          <span className="inline-block py-1 px-3 mb-4 text-xs font-bold tracking-widest text-brand-black bg-brand-green uppercase transform -skew-x-12">
            The Kodera Way
          </span>
          <h2 className="text-5xl md:text-7xl font-display font-black text-white uppercase leading-tight tracking-tighter">
            How we bridge <br />
            <span className="text-brand-green">Logic</span> to <span className="border-text">Visual</span>.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0 border border-white/10 rounded-[2.5rem] overflow-hidden bg-brand-dark/50 backdrop-blur-sm">
          {steps.map((step, idx) => (
            <div 
              key={step.no}
              className={`group relative p-10 border-white/10 transition-colors duration-500 hover:bg-white/[0.02] ${
                idx !== steps.length - 1 ? 'border-b md:border-b-0 lg:border-r' : ''
              } ${idx === 1 ? 'lg:border-r' : ''}`}
            >
              {/* Ghost Number */}
              <div className="absolute top-6 right-8 text-7xl font-display font-black text-transparent stroke-text opacity-10 group-hover:opacity-30 group-hover:text-brand-green group-hover:stroke-brand-green transition-all duration-700">
                {step.no}
              </div>

              <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-brand-green mb-8 group-hover:bg-brand-green group-hover:text-black transition-all duration-500 transform group-hover:-translate-y-2">
                  {step.icon}
                </div>
                <h3 className="text-2xl font-display font-bold text-white mb-4 uppercase tracking-tight">{step.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed group-hover:text-gray-300 transition-colors">
                  {step.description}
                </p>
              </div>

              {/* Progress Connector (Visible on Large Screens) */}
              {idx !== steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-px border-t border-dashed border-white/20 z-20"></div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
