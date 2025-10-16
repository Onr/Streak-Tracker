import React, { useState } from 'react';
import { TrashIcon, ChevronDownIcon } from './icons';

interface HistoryListProps {
  taskLogs: number[];
  onClear: () => void;
  onDeleteLog: (timestamp: number) => void;
}

const HistoryList: React.FC<HistoryListProps> = ({ taskLogs, onClear, onDeleteLog }) => {
  const [isOpen, setIsOpen] = useState(false);
  const sortedLogs = [...taskLogs].sort((a, b) => b - a);

  return (
    <div className="bg-slate-800/50 p-4 sm:p-6 rounded-lg shadow-lg border border-slate-700/50">
      <button onClick={() => setIsOpen(!isOpen)} className="w-full flex justify-between items-center text-left" aria-expanded={isOpen} aria-controls="history-list">
        <h2 className="text-xl font-bold text-slate-300">Task History ({sortedLogs.length})</h2>
        <ChevronDownIcon className={`w-6 h-6 text-slate-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div id="history-list" className="mt-4">
          {taskLogs.length > 0 && (
            <div className="text-right mb-4">
              <button
                onClick={onClear}
                className="text-sm text-red-400 hover:text-red-300 hover:underline focus:outline-none"
              >
                Clear All History
              </button>
            </div>
          )}
          {sortedLogs.length > 0 ? (
            <ul className="space-y-2 max-h-60 overflow-y-auto pr-2">
              {sortedLogs.map((log) => (
                <li key={log} className="bg-slate-700/50 p-3 rounded-md text-sm flex justify-between items-center group">
                  <div>
                    <span className="text-slate-300">Task completed</span>
                    <br />
                    <span className="text-slate-400 text-xs">
                      {new Date(log).toLocaleString()}
                    </span>
                  </div>
                  <button
                    onClick={() => onDeleteLog(log)}
                    className="p-1 text-slate-500 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity focus:opacity-100"
                    aria-label="Delete log entry"
                  >
                    <TrashIcon className="w-4 h-4" />
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-slate-400 text-center py-4">No tasks logged yet for this tracker.</p>
          )}
        </div>
      )}
    </div>
  );
};

export default HistoryList;
