
import React from 'react';
import { SparklesIcon } from './IconComponents';

interface StyledTableProps {
  headers: string[];
  data: (string | React.ReactNode)[][];
  isSdgTable?: boolean;
  onAnalyze?: (rowData: (string | React.ReactNode)[]) => void;
}

export const StyledTable: React.FC<StyledTableProps> = ({ headers, data, isSdgTable = false, onAnalyze }) => {
  return (
    <div className="overflow-x-auto my-8">
      <div className="align-middle inline-block min-w-full">
        <div className="shadow overflow-hidden border-b border-slate-700 sm:rounded-lg bg-slate-800/50">
          <table className="min-w-full divide-y divide-slate-700">
            <thead className="bg-slate-800">
              <tr>
                {headers.map((header) => (
                  <th
                    key={header}
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-medium text-cyan-400 uppercase tracking-wider"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="bg-slate-900/50 divide-y divide-slate-700">
              {data.map((row, rowIndex) => (
                <tr key={rowIndex} className="hover:bg-slate-800 transition-colors">
                  {row.map((cell, cellIndex) => (
                    <td
                      key={cellIndex}
                      className={`px-6 py-4 whitespace-normal text-sm align-top ${isSdgTable && cellIndex === 2 ? 'text-slate-300' : 'text-slate-400'} ${isSdgTable && cellIndex === 0 ? 'font-semibold text-slate-200' : ''}`}
                    >
                      {cell}
                    </td>
                  ))}
                  {isSdgTable && onAnalyze && (
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium align-top">
                      <button
                        onClick={() => onAnalyze(row)}
                        className="inline-flex items-center text-cyan-400 hover:text-cyan-300 transition-colors text-xs font-bold py-2 px-3 rounded-md bg-cyan-900/50 hover:bg-cyan-900/80 border border-cyan-800"
                      >
                        <SparklesIcon />
                        <span className="ml-2">Analyze with AI</span>
                      </button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
