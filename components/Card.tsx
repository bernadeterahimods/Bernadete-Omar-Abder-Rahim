
import React from 'react';

interface CardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

export const Card: React.FC<CardProps> = ({ icon, title, description }) => {
  return (
    <div className="bg-slate-800/50 p-6 rounded-lg shadow-lg border border-slate-700 transition-all duration-300 hover:border-cyan-400 hover:shadow-cyan-400/10">
      <div className="flex items-center space-x-4 mb-4">
        <div className="flex-shrink-0 bg-slate-700 text-cyan-400 rounded-full p-3">
          {icon}
        </div>
        <h3 className="text-2xl font-semibold text-white tracking-wide">{title}</h3>
      </div>
      <p className="text-slate-400">{description}</p>
    </div>
  );
};
