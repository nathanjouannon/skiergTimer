// src/context/WorkoutProvider.tsx
import { useState } from 'react';
import { WorkoutContext } from './WorkoutContext';
import type {WorkoutPhase} from './WorkoutContext';
import type { ReactNode } from 'react';

export const WorkoutProvider = ({ children }: { children: ReactNode }) => {
  const [phases, setPhases] = useState<WorkoutPhase[]>([]);

  return (
    <WorkoutContext.Provider value={{ phases, setPhases }}>
      {children}
    </WorkoutContext.Provider>
  );
};
