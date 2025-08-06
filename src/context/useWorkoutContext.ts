// src/context/useWorkoutContext.ts
import { useContext } from 'react';
import { WorkoutContext } from './WorkoutContext';

export const useWorkoutContext = () => {
  const context = useContext(WorkoutContext);
  if (!context) {
    throw new Error('useWorkoutContext must be used within a WorkoutProvider');
  }
  return context;
};
