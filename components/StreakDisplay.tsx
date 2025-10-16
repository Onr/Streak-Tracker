import React, { useState, useEffect } from 'react';
import { FireIcon } from './icons';
import type { Settings } from '../types';
import { TimeUnit } from '../types';

// Countdown component logic is now part of StreakDisplay
const Countdown: React.FC<{ periodEnd: number }> = ({ periodEnd }) => {
    const calculateTimeLeft = () => {
        const difference = periodEnd - Date.now();
        let timeLeft: { [key: string]: number } = {};

        if (difference > 0) {
            timeLeft = {
                days: Math.floor(difference / (1000 * 60 * 60 * 24)),
                hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
                minutes: Math.floor((difference / 1000 / 60) % 60),
            };
        }
        return timeLeft;
    };

    const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft(calculateTimeLeft());
        }, 1000 * 60); // update every minute

        return () => clearInterval(timer);
    }, [periodEnd]);

    const timerComponents: string[] = [];
    Object.entries(timeLeft).forEach(([interval, value]) => {
        if (value > 0) {
            timerComponents.push(`${value}${interval.slice(0, 1)}`);
        }
    });

    return timerComponents.length ? <p className="text-sm text-slate-400">Resets in {timerComponents.join(' ')}</p> : <p className="text-sm text-slate-400">Period Ended</p>;
};

// Helper function to format the goal period
const getPeriodInfo = (timePeriod: number) => {
    const multipliers = {
      [TimeUnit.Weeks]: 7 * 24 * 60 * 60 * 1000,
      [TimeUnit.Days]: 24 * 60 * 60 * 1000,
      [TimeUnit.Hours]: 60 * 60 * 1000,
    };
    if (timePeriod > 0 && timePeriod % multipliers[TimeUnit.Weeks] === 0) {
        const value = timePeriod / multipliers[TimeUnit.Weeks];
        return { value, unit: value > 1 ? TimeUnit.Weeks : 'week' };
    }
    if (timePeriod > 0 && timePeriod % multipliers[TimeUnit.Days] === 0) {
        const value = timePeriod / multipliers[TimeUnit.Days];
        return { value, unit: value > 1 ? TimeUnit.Days : 'day' };
    }
    const value = timePeriod > 0 ? timePeriod / multipliers[TimeUnit.Hours] : 1;
    return { value, unit: value > 1 ? TimeUnit.Hours : 'hour' };
}

interface StreakDisplayProps {
  streak: number;
  tasksDone: number;
  settings: Settings;
  periodEnd: number;
}

const StreakDisplay: React.FC<StreakDisplayProps> = ({ streak, tasksDone, settings, periodEnd }) => {
  const { taskGoal, timePeriod } = settings;
  const progressPercentage = taskGoal > 0 ? Math.min((tasksDone / taskGoal) * 100, 100) : 0;

  const remaining = taskGoal - tasksDone;
  let progressText = '';
  if (tasksDone >= taskGoal) {
      progressText = 'Goal met!';
  } else if (remaining === 1) {
      progressText = '1 more to go!';
  } else if (remaining > 1) {
      progressText = `${remaining} more to go`;
  }

  const periodInfo = getPeriodInfo(timePeriod);
  const goalDescription = `${taskGoal} time${taskGoal > 1 ? 's' : ''} per ${periodInfo.value > 1 ? periodInfo.value + ' ' : ''}${periodInfo.unit}`;

  return (
    <div className="bg-slate-800/50 p-6 rounded-lg shadow-xl border border-slate-700/50 flex flex-col items-center text-center">
      <div>
        <h2 className="text-lg font-medium text-slate-400 uppercase tracking-wider">Current Streak</h2>
        <div className="flex items-center justify-center my-2">
          <span className="text-7xl md:text-8xl font-bold text-amber-400">{streak}</span>
          <FireIcon className={`w-16 h-16 md:w-20 md:h-20 ml-2 ${streak > 0 ? 'text-amber-500' : 'text-slate-600'}`} />
        </div>
        <p className="text-slate-300">Completed Periods</p>
      </div>
      
      <div className="w-full mt-6 pt-6 border-t border-slate-700">
        <p className="text-xs text-slate-400 font-medium mb-1 uppercase tracking-wider">Goal</p>
        <p className="text-sm text-slate-400 mb-2 uppercase tracking-wide">{goalDescription}</p>
        <div className="w-full mb-4">
            <div className="flex justify-between items-center mb-1">
                <span className="text-slate-300 font-medium">{progressText}</span>
                <span className="font-semibold text-cyan-400">{tasksDone} / {taskGoal}</span>
            </div>
            <div className="w-full bg-slate-700 rounded-full h-2.5">
                <div className="bg-cyan-500 h-2.5 rounded-full" style={{ width: `${progressPercentage}%` }}></div>
            </div>
            <div className="text-right mt-1">
                <Countdown periodEnd={periodEnd} />
            </div>
        </div>
      </div>
    </div>
  );
};

export default StreakDisplay;
