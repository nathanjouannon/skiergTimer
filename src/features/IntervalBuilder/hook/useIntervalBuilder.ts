// src/features/IntervalBuilder/useIntervalBuilder.ts
import { useState } from 'react';

export type EditablePhase = {
  index: number;
  label: string;
  duration: number;
  intensity: 1 | 2 | 3 | 4 | 5 | 6 | 7| 8 | 9 | 10;
};

export function useIntervalBuilder() {
  const [phases, setPhases] = useState<EditablePhase[]>([
    { index: 0, label: "Phase 1", duration: 60, intensity: 5 },
  ]);

  const addPhase = () => {
    setPhases((prev) => [
      ...prev,
      {
        index: prev.length,
        label: `Phase ${prev.length + 1}`,
        duration: 60,
        intensity: 5,
      },
    ]);
  };

  const updatePhase = (index: number, updates: Partial<EditablePhase>) => {
    setPhases((prev) =>
      prev.map((phase) =>
        phase.index === index ? { ...phase, ...updates } : phase
      )
    );
  };

  const removePhase = (index: number) => {
    setPhases((prev) =>
      prev
        .filter((phase) => phase.index !== index)
        .map((phase, idx) => ({ ...phase, index: idx }))
    );
  };

  return {
    phases,
    addPhase,
    updatePhase,
    removePhase,
  };
}
