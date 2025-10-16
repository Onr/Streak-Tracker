import React, { useCallback } from 'react';
import { useLocalStorage } from './hooks/useLocalStorage';
import type { Tracker } from './types';
import TrackerCard from './components/TrackerCard';
import { PlusIcon } from './components/icons';

// A short, satisfying sound for completing a task.
const taskCompleteSound = "data:audio/mpeg;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjU4LjQ1LjEwMAAAAAAAAAAAAAAA//tAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAATEFGVAAAAAEEgAAB3AAANVAAIC7AIC8AIL0AiLwAwAAAAD//4REmbigAAAAAwkAAAIwNzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3N-";

const App: React.FC = () => {
  const [trackers, setTrackers] = useLocalStorage<Tracker[]>('streak-trackers-v2', []);

  const addTracker = useCallback(() => {
    const newTracker: Tracker = {
      id: `tracker-${Date.now()}`,
      name: "New Goal",
      settings: {
        taskGoal: 2,
        timePeriod: 7 * 24 * 60 * 60 * 1000, // 1 week
      },
      logs: [],
    };
    setTrackers(prev => [...prev, newTracker]);
  }, [setTrackers]);

  const updateTracker = useCallback((trackerId: string, updates: Partial<Tracker>) => {
    setTrackers(prev => prev.map(t => t.id === trackerId ? { ...t, ...updates } : t));
  }, [setTrackers]);

  const deleteTracker = useCallback((trackerId: string) => {
    setTrackers(prev => prev.filter(t => t.id !== trackerId));
  }, [setTrackers]);

  const logTaskForTracker = useCallback((trackerId: string) => {
    const audio = document.getElementById('task-done-sound') as HTMLAudioElement;
    if (audio) {
      audio.currentTime = 0;
      audio.play().catch(error => {
        // This error can happen if the user hasn't interacted with the page yet.
        // It's generally safe to ignore for this use case.
        console.warn("Could not play sound, possibly due to browser autoplay policy.", error);
      });
    }
    
    setTrackers(prev => prev.map(t =>
      t.id === trackerId ? { ...t, logs: [...t.logs, Date.now()] } : t
    ));
  }, [setTrackers]);

  const deleteLogForTracker = useCallback((trackerId: string, timestamp: number) => {
    setTrackers(prev => prev.map(t => {
      if (t.id === trackerId) {
        const index = t.logs.indexOf(timestamp);
        if (index > -1) {
          const newLogs = [...t.logs];
          newLogs.splice(index, 1);
          return { ...t, logs: newLogs };
        }
      }
      return t;
    }));
  }, [setTrackers]);

  const clearHistoryForTracker = useCallback((trackerId: string) => {
    setTrackers(prev => prev.map(t =>
      t.id === trackerId ? { ...t, logs: [] } : t
    ));
  }, [setTrackers]);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans flex flex-col items-center p-4 sm:p-6 md:p-8">
      <audio id="task-done-sound" src={taskCompleteSound} preload="auto" />
      <div className="w-full max-w-4xl mx-auto">
        <header className="flex justify-between items-center mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-cyan-400">Streak Tracker</h1>
          <button
            onClick={addTracker}
            className="flex items-center justify-center py-2 px-4 bg-cyan-600 text-white font-semibold rounded-lg hover:bg-cyan-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-cyan-400 transition-colors"
            aria-label="Add new tracker"
          >
            <PlusIcon className="w-5 h-5 mr-2" />
            New Goal
          </button>
        </header>

        <main className="space-y-12">
          {trackers.length > 0 ? (
            trackers.map(tracker => (
              <TrackerCard
                key={tracker.id}
                tracker={tracker}
                onLogTask={logTaskForTracker}
                onUpdateTracker={updateTracker}
                onDeleteTracker={deleteTracker}
                onDeleteLog={deleteLogForTracker}
                onClearHistory={clearHistoryForTracker}
              />
            ))
          ) : (
            <div className="text-center py-16 px-6 bg-slate-800/50 rounded-lg border-2 border-dashed border-slate-700">
              <h2 className="text-2xl font-semibold text-slate-300">Welcome to Streak Tracker!</h2>
              <p className="mt-2 text-slate-400">You don't have any goals yet. Get started by adding one.</p>
              <button
                onClick={addTracker}
                className="mt-6 flex items-center mx-auto py-3 px-6 bg-cyan-600 text-white font-bold rounded-lg hover:bg-cyan-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-cyan-400 transition-all duration-200 ease-in-out transform hover:scale-105"
              >
                <PlusIcon className="w-6 h-6 mr-2" />
                Add Your First Goal
              </button>
            </div>
          )}
        </main>
        
        <footer className="text-center mt-12 text-slate-500 text-sm">
            <p>Keep up the great work!</p>
        </footer>
      </div>
    </div>
  );
};

export default App;