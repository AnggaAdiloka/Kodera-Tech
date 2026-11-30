
import React from 'react';

export const TechMarquee: React.FC = () => {
  const techs = [
    'FLUTTER', 'REACT', 'PYTHON', 'GEMINI AI', 'TYPESCRIPT', 'FIGMA', 'NODE.JS', 
    'POSTGRESQL', 'APPWRITE', 'DART', 'TAILWIND', 'SWIFT', 'KOTLIN'
  ];

  return (
    <div className="py-12 bg-brand-black border-y border-white/5 overflow-hidden flex select-none">
      <div className="flex animate-marquee whitespace-nowrap">
        {/* Render twice for seamless loop */}
        {[0, 1].map((i) => (
          <div key={i} className="flex items-center">
            {techs.map((tech, idx) => (
              <div key={idx} className="flex items-center mx-8 md:mx-12">
                <span className="text-4xl md:text-6xl font-display font-black text-transparent stroke-text tracking-tighter hover:text-brand-green hover:stroke-brand-green transition-all duration-500">
                  {tech}
                </span>
                <span className="ml-8 md:ml-12 text-brand-gray/30 text-2xl font-light">/</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};
