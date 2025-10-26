
import React, { useState, useCallback } from 'react';
import { generateStrategicSummary } from '../services/geminiService';

interface SummaryGeneratorProps {
  reportText: string;
}

export const SummaryGenerator: React.FC<SummaryGeneratorProps> = ({ reportText }) => {
  const [summary, setSummary] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateSummary = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    setSummary('');
    try {
      const result = await generateStrategicSummary(reportText);
      setSummary(result);
    } catch (e: any) {
      setError('Failed to generate summary. Please try again.');
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  }, [reportText]);

  return (
    <div className="my-12 text-center">
      <button
        onClick={handleGenerateSummary}
        disabled={isLoading}
        className="bg-cyan-500 text-slate-900 font-bold py-3 px-8 rounded-full hover:bg-cyan-400 disabled:bg-slate-600 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105 shadow-lg shadow-cyan-500/20"
      >
        {isLoading ? 'Generating AI Summary...' : 'Generate AI Strategic Summary'}
      </button>

      {error && <p className="mt-4 text-red-400">{error}</p>}
      
      {summary && (
        <div className="mt-8 p-6 bg-slate-800/50 border border-slate-700 rounded-lg text-left max-w-4xl mx-auto">
          <h3 className="text-3xl font-semibold text-cyan-400 mb-4 tracking-wide">AI-Generated Summary</h3>
          <p className="text-slate-300 whitespace-pre-wrap leading-relaxed">{summary}</p>
        </div>
      )}
    </div>
  );
};
