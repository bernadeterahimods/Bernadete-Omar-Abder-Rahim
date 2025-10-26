
import React from 'react';
import { XIcon } from './IconComponents';

interface AnalysisModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  isLoading: boolean;
  result: string;
  error: string | null;
}

export const AnalysisModal: React.FC<AnalysisModalProps> = ({ isOpen, onClose, title, isLoading, result, error }) => {
  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div 
        className="bg-slate-900 border border-slate-700 rounded-lg shadow-2xl w-full max-w-2xl max-h-[80vh] flex flex-col"
        onClick={e => e.stopPropagation()} // Prevent closing when clicking inside
      >
        <div className="flex items-center justify-between p-4 border-b border-slate-700">
          <h3 className="text-2xl font-semibold text-cyan-400 tracking-wide">{title}</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-white">
            <XIcon />
          </button>
        </div>
        <div className="p-6 overflow-y-auto">
          {isLoading && (
            <div className="flex items-center justify-center space-x-2 text-slate-300">
              <svg className="animate-spin h-5 w-5 text-cyan-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span>Generating analysis...</span>
            </div>
          )}
          {error && <p className="text-red-400">{error}</p>}
          {result && (
            <div className="text-slate-300 whitespace-pre-wrap leading-relaxed prose prose-invert prose-p:text-slate-300">
              {result}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
