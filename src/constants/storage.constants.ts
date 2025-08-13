export const STORAGE_KEYS = {
  TODOS: 'todos',
  SETTINGS: 'settings',
  POMODORO: 'pomodoro'
} as const;

export const DEFAULT_SETTINGS = {
  theme: 'light',
  pomodoroLength: 25,
  shortBreakLength: 5,
  longBreakLength: 15,
} as const;
