
import React from 'react';

interface StatCardProps {
  label: string;
  value: string;
}

export const StatCard: React.FC<StatCardProps> = ({ label, value }) => {
  return (
    <div className="bg-slate-800 border border-slate-700 rounded-lg p-5 text-center">
      <p className="text-3xl font-bold text-cyan-400 font-['Teko'] tracking-wider">{value}</p>
      <p className="text-sm text-slate-400 uppercase mt-1">{label}</p>
    </div>
  );
};
