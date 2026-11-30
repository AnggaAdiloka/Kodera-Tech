import React from 'react';

interface SectionHeadingProps {
  title: string;
  subtitle: string;
  align?: 'left' | 'center';
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({ title, subtitle, align = 'left' }) => {
  return (
    <div className={`mb-16 ${align === 'center' ? 'text-center' : 'text-left'}`}>
      <span className="inline-block py-1 px-3 mb-4 text-xs font-bold tracking-widest text-brand-black bg-brand-green uppercase transform -skew-x-12">
        {subtitle}
      </span>
      <h2 className="text-4xl md:text-5xl font-display font-bold text-white tracking-tight">
        {title}
      </h2>
      <div className={`h-1 w-24 bg-brand-gray mt-6 ${align === 'center' ? 'mx-auto' : ''}`}>
        <div className="h-full w-1/2 bg-brand-green"></div>
      </div>
    </div>
  );
};