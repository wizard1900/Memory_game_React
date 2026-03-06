export const LEVELS = {
  easy: 60,
  medium: 45,
  hard: 30,
} as const;

export type LevelType = keyof typeof LEVELS;
