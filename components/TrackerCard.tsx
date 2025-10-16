import React, { useState, useCallback } from 'react';
import { useStreak } from '../hooks/useStreak';
import type { Tracker, Settings } from '../types';
import SettingsPanel from './SettingsPanel';
import StreakDisplay from './StreakDisplay';
import TaskLogger from './TaskLogger';
import HistoryList from './HistoryList';
import { GearIcon } from './icons';

interface TrackerCardProps {
  tracker: Tracker;
  onLogTask: (trackerId: string) => void;
  onUpdateTracker: (trackerId: string, updates: Partial<Tracker>) => void;
  onDeleteTracker: (trackerId: string) => void;
  onDeleteLog: (trackerId: string, timestamp: number) => void;
  onClearHistory: (trackerId: string) => void;
}

const TrackerCard: React.FC<TrackerCardProps> = ({ tracker, onLogTask, onUpdateTracker, onDeleteTracker, onDeleteLog, onClearHistory }) => {
    const [isSettingsOpen, setIsSettingsOpen] = useState(false);
    
    const { streak, tasksInCurrentPeriod, currentPeriodEnd } = useStreak(tracker.logs, tracker.settings);

    const handleLogTask = useCallback(() => {
        onLogTask(tracker.id);
    }, [tracker.id, onLogTask]);

    const handleSettingsChange = useCallback((newSettings: Settings) => {
        onUpdateTracker(tracker.id, { settings: newSettings });
    }, [tracker.id, onUpdateTracker]);

    const handleNameChange = useCallback((newName: string) => {
        onUpdateTracker(tracker.id, { name: newName });
    }, [tracker.id, onUpdateTracker]);

    const handleDelete = useCallback(() => {
        onDeleteTracker(tracker.id);
    }, [tracker.id, onDeleteTracker]);

    const handleDeleteLog = useCallback((timestamp: number) => {
        onDeleteLog(tracker.id, timestamp);
    }, [tracker.id, onDeleteLog]);

    const handleClearHistory = useCallback(() => {
        if (window.confirm(`Are you sure you want to clear all history for "${tracker.name}"? This cannot be undone.`)) {
            onClearHistory(tracker.id);
        }
    }, [tracker.id, tracker.name, onClearHistory]);

    return (
        <div className="bg-slate-800/60 p-4 sm:p-6 rounded-xl shadow-2xl border border-slate-700/60 w-full">
            <header className="flex justify-between items-center mb-6">
                <h2 className="text-2xl sm:text-3xl font-bold text-cyan-400">{tracker.name}</h2>
                <button
                    onClick={() => setIsSettingsOpen(!isSettingsOpen)}
                    className="p-3 bg-slate-700/50 rounded-full hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-cyan-400 transition-colors"
                    aria-label={`Settings for ${tracker.name}`}
                    aria-expanded={isSettingsOpen}
                >
                    <GearIcon className="w-7 h-7 text-slate-400" />
                </button>
            </header>

            <main className="space-y-8">
                {isSettingsOpen && (
                    <SettingsPanel 
                        settings={tracker.settings} 
                        initialName={tracker.name}
                        onSettingsChange={handleSettingsChange} 
                        onNameChange={handleNameChange}
                        onDelete={handleDelete}
                        onClose={() => setIsSettingsOpen(false)}
                    />
                )}

                <div className="space-y-6">
                    <StreakDisplay 
                        streak={streak} 
                        tasksDone={tasksInCurrentPeriod} 
                        settings={tracker.settings} 
                        periodEnd={currentPeriodEnd} 
                    />
                    <TaskLogger
                        onLogTask={handleLogTask}
                    />
                </div>

                <HistoryList 
                    taskLogs={tracker.logs} 
                    onClear={handleClearHistory}
                    onDeleteLog={handleDeleteLog}
                />
            </main>
        </div>
    );
};

export default TrackerCard;