// src/context/WorkoutContext.ts
import { createContext } from 'react';

export type WorkoutPhase = {
  label: string;
  duration: number;
  intensity: 1 | 2 | 3 | 4 | 5 | 6 | 7| 8 | 9 | 10;
};

export type WorkoutContextType = {
  phases: WorkoutPhase[];
  setPhases: (phases: WorkoutPhase[]) => void;
};

export const WorkoutContext = createContext<WorkoutContextType | undefined>(undefined);
