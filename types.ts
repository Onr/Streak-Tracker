export interface Settings {
  taskGoal: number;
  timePeriod: number; // in milliseconds
}

export enum TimeUnit {
    Hours = 'hours',
    Days = 'days',
    Weeks = 'weeks',
}

export interface Tracker {
  id: string;
  name: string;
  settings: Settings;
  logs: number[];
}
