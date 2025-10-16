
import { useMemo } from 'react';
import type { Settings } from '../types';

export const useStreak = (taskLogs: number[], settings: Settings) => {
  return useMemo(() => {
    const { taskGoal, timePeriod } = settings;
    if (taskGoal <= 0 || timePeriod <= 0) {
      return { streak: 0, tasksInCurrentPeriod: 0, currentPeriodEnd: Date.now() };
    }

    const now = Date.now();

    // Group tasks by their period index
    const periods = new Map<number, number>();
    for (const log of taskLogs) {
      const periodIndex = Math.floor(log / timePeriod);
      periods.set(periodIndex, (periods.get(periodIndex) || 0) + 1);
    }

    const currentPeriodIndex = Math.floor(now / timePeriod);
    const tasksInCurrentPeriod = periods.get(currentPeriodIndex) || 0;
    
    let streak = 0;
    let periodToCheck = currentPeriodIndex - 1;

    while (true) {
      const tasksInPeriod = periods.get(periodToCheck) || 0;
      if (tasksInPeriod >= taskGoal) {
        streak++;
        periodToCheck--;
      } else {
        break;
      }
    }
    
    // Check if current period is also complete, if so, it will become part of the streak once the period ends
    // This logic feels more intuitive: the streak is for *past* completed periods.
    const currentPeriodEnd = (currentPeriodIndex + 1) * timePeriod;

    return { streak, tasksInCurrentPeriod, currentPeriodEnd };
  }, [taskLogs, settings]);
};
