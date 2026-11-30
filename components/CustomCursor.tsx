
import React, { useEffect, useState, useRef } from 'react';

export const CustomCursor: React.FC = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  
  const cursorRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
      
      // Detection for custom hover labels
      const target = e.target as HTMLElement;
      const projectCard = target.closest('[data-cursor-label]');
      if (projectCard) {
        setLabel(projectCard.getAttribute('data-cursor-label'));
        setIsHovering(true);
      } else if (target.closest('a, button, [role="button"]')) {
        setLabel(null);
        setIsHovering(true);
      } else {
        setLabel(null);
        setIsHovering(false);
      }
    };

    const onMouseDown = () => setIsClicking(true);
    const onMouseUp = () => setIsClicking(false);
    const onMouseLeave = () => setIsVisible(false);
    const onMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
    };
  }, [isVisible]);

  if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) {
    return null; // Don't show on touch devices
  }

  return (
    <div 
      className={`fixed top-0 left-0 z-[9999] pointer-events-none transition-opacity duration-300 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
      style={{
        transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
        transition: 'transform 0.1s ease-out'
      }}
    >
      {/* Outer Ring */}
      <div 
        className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full border border-brand-green/50 transition-all duration-300 ease-out flex items-center justify-center
          ${isHovering ? 'w-24 h-24 bg-brand-green/10 border-brand-green scale-100' : 'w-10 h-10 border-brand-green/30 scale-100'}
          ${isClicking ? 'scale-75' : ''}
        `}
      >
        {label && (
          <span className="text-[10px] font-display font-black text-brand-green uppercase tracking-[0.2em] animate-pulse">
            {label}
          </span>
        )}
      </div>

      {/* Center Dot */}
      <div 
        className={`absolute -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-brand-green rounded-full transition-transform duration-200
          ${isHovering ? 'scale-0' : 'scale-100'}
        `}
      />
    </div>
  );
};
