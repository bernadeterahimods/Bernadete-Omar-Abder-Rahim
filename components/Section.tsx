
import React from 'react';

interface SectionProps {
  id: string;
  title: string;
  children: React.ReactNode;
}

export const Section: React.FC<SectionProps> = ({ id, title, children }) => {
  return (
    <section id={id} className="py-16 border-t border-slate-800">
      <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 tracking-wide uppercase">
        {title}
      </h2>
      <div className="space-y-6 text-slate-300 leading-relaxed">
        {children}
      </div>
    </section>
  );
};
