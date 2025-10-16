import React, { useState, useEffect } from 'react';
import type { Settings } from '../types';
import { TimeUnit } from '../types';
import { CloseIcon, TrashIcon } from './icons';

interface SettingsPanelProps {
  settings: Settings;
  initialName: string;
  onSettingsChange: (newSettings: Settings) => void;
  onNameChange: (newName: string) => void;
  onClose: () => void;
  onDelete: () => void;
}

const timeUnitMultipliers = {
  [TimeUnit.Hours]: 60 * 60 * 1000,
  [TimeUnit.Days]: 24 * 60 * 60 * 1000,
  [TimeUnit.Weeks]: 7 * 24 * 60 * 60 * 1000,
};

const SettingsPanel: React.FC<SettingsPanelProps> = ({ settings, initialName, onSettingsChange, onNameChange, onClose, onDelete }) => {
  const [name, setName] = useState(initialName);
  const [goal, setGoal] = useState(settings.taskGoal);
  const [periodValue, setPeriodValue] = useState(1);
  const [periodUnit, setPeriodUnit] = useState<TimeUnit>(TimeUnit.Weeks);

  useEffect(() => {
    if (settings.timePeriod % timeUnitMultipliers[TimeUnit.Weeks] === 0) {
      setPeriodValue(settings.timePeriod / timeUnitMultipliers[TimeUnit.Weeks]);
      setPeriodUnit(TimeUnit.Weeks);
    } else if (settings.timePeriod % timeUnitMultipliers[TimeUnit.Days] === 0) {
      setPeriodValue(settings.timePeriod / timeUnitMultipliers[TimeUnit.Days]);
      setPeriodUnit(TimeUnit.Days);
    } else {
      setPeriodValue(settings.timePeriod / timeUnitMultipliers[TimeUnit.Hours]);
      setPeriodUnit(TimeUnit.Hours);
    }
    setGoal(settings.taskGoal);
  }, [settings]);
  
  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setName(e.target.value);
    onNameChange(e.target.value);
  }

  const handleGoalChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newGoal = parseInt(e.target.value, 10);
    if (!isNaN(newGoal) && newGoal > 0) {
      setGoal(newGoal);
      onSettingsChange({ ...settings, taskGoal: newGoal });
    }
  };

  const handlePeriodValueChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newPeriodValue = parseInt(e.target.value, 10);
    if (!isNaN(newPeriodValue) && newPeriodValue > 0) {
      setPeriodValue(newPeriodValue);
      onSettingsChange({ ...settings, timePeriod: newPeriodValue * timeUnitMultipliers[periodUnit] });
    }
  };

  const handlePeriodUnitChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newPeriodUnit = e.target.value as TimeUnit;
    setPeriodUnit(newPeriodUnit);
    onSettingsChange({ ...settings, timePeriod: periodValue * timeUnitMultipliers[newPeriodUnit] });
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this tracker and all its history? This cannot be undone.')) {
      onDelete();
    }
  }

  return (
    <div className="bg-slate-800 p-6 rounded-lg shadow-lg border border-slate-700 relative">
        <button onClick={onClose} className="absolute top-3 right-3 p-1 rounded-full hover:bg-slate-600 transition-colors" aria-label="Close settings">
            <CloseIcon className="w-5 h-5"/>
        </button>
        <h2 className="text-xl font-bold mb-4 text-cyan-300">Tracker Settings</h2>
        <div className="space-y-4">
            <div>
                <label htmlFor="tracker-name" className="block text-sm font-medium text-slate-300 mb-1">Tracker Name</label>
                <input
                    id="tracker-name"
                    type="text"
                    value={name}
                    onChange={handleNameChange}
                    className="w-full bg-slate-700 border border-slate-600 rounded-md px-3 py-2 text-white focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 outline-none"
                />
            </div>
            <div>
                <label htmlFor="task-goal" className="block text-sm font-medium text-slate-300 mb-1">Task Goal</label>
                <p className="text-xs text-slate-400 mb-2">How many tasks to complete per period.</p>
                <input
                    id="task-goal"
                    type="number"
                    min="1"
                    value={goal}
                    onChange={handleGoalChange}
                    className="w-full bg-slate-700 border border-slate-600 rounded-md px-3 py-2 text-white focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 outline-none"
                />
            </div>
            <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Time Period</label>
                 <p className="text-xs text-slate-400 mb-2">The duration for the task goal.</p>
                <div className="flex space-x-2">
                    <input
                        type="number"
                        min="1"
                        value={periodValue}
                        onChange={handlePeriodValueChange}
                        className="w-1/2 bg-slate-700 border border-slate-600 rounded-md px-3 py-2 text-white focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 outline-none"
                    />
                    <select
                        value={periodUnit}
                        onChange={handlePeriodUnitChange}
                        className="w-1/2 bg-slate-700 border border-slate-600 rounded-md px-3 py-2 text-white focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 outline-none"
                    >
                        <option value={TimeUnit.Hours}>Hours</option>
                        <option value={TimeUnit.Days}>Days</option>
                        <option value={TimeUnit.Weeks}>Weeks</option>
                    </select>
                </div>
            </div>
        </div>
        <div className="mt-6 pt-4 border-t border-slate-700">
            <h3 className="text-lg font-semibold text-red-400 mb-2">Danger Zone</h3>
            <p className="text-sm text-slate-400 mb-3">Deleting a tracker is permanent. All history for this tracker will be lost.</p>
            <button
              onClick={handleDelete}
              className="w-full flex items-center justify-center py-2 px-4 bg-red-600/20 text-red-400 border border-red-500/50 rounded-md hover:bg-red-600/40 hover:text-red-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-red-500 transition-colors"
            >
              <TrashIcon className="w-5 h-5 mr-2" />
              Delete This Tracker
            </button>
        </div>
    </div>
  );
};

export default SettingsPanel;
