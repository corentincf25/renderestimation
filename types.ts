export interface Scene {
  id: string;
  name: string;
  frameCount: number;
  timePerFrameSeconds: number; // Stored in seconds for consistency
  fps: number;
  groupId: string | null;
  createdAt: number;
}

export interface Group {
  id: string;
  name: string;
  description: string;
  color: string;
  createdAt: number;
}

export type TimeUnit = 'seconds' | 'minutes' | 'hours';

export interface CalculatorState {
  fps: number;
  frameCount: number;
  timePerFrame: number;
  timeUnit: TimeUnit;
  name: string;
}
