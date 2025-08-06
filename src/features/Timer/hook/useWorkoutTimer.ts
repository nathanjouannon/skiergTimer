import { useState, useEffect, useRef } from 'react';
import type { WorkoutPhase } from '../../../context/WorkoutContext';
import type { Phase } from '../../../data/phase';

import beepSound from '/sounds/bell.wav';
import transitionSound from '/sounds/transition.wav';

export function useWorkoutTimer(phases: WorkoutPhase[]) {
  // 🧠 Ajout automatique de l'index pour chaque phase
  const phasesWithIndex: Phase[] = phases.map((phase, index) => ({
    ...phase,
    index,
  }));

  const [currentIndex, setCurrentIndex] = useState(0);
  const [remainingTime, setRemainingTime] = useState(phasesWithIndex[0].duration);
  const [isRunning, setIsRunning] = useState(false);
  const [isPreparing, setIsPreparing] = useState(true);
  const [prepareTime, setPrepareTime] = useState(10);

  const intervalRef = useRef<number | null>(null);

  const beep = new Audio(beepSound);
  const transition = new Audio(transitionSound);

  const currentPhase = phasesWithIndex[currentIndex];
  const nextPhase = phasesWithIndex[currentIndex + 1];
  const totalPhases = phasesWithIndex.length;

  const start = () => {
    if (isRunning) return;
    setIsRunning(true);
    setIsPreparing(true);
    setPrepareTime(10);

    const prepInterval = setInterval(() => {
      setPrepareTime((prev) => {
        if (prev <= 1) {
          clearInterval(prepInterval);
          setIsPreparing(false);
          startTimer();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const startTimer = () => {
    intervalRef.current = window.setInterval(() => {
      setRemainingTime((prev) => {
        const next = prev - 1;

        if (next <= 5 && next > 0) {
          const clone = beep.cloneNode() as HTMLAudioElement;
          clone.play().catch(() => {});
        }

        if (next <= 0) {
          transition.play().catch(() => {});
          const nextIndex = currentIndex + 1;
          if (nextIndex >= phasesWithIndex.length) {
            clearInterval(intervalRef.current!);
            return 0;
          } else {
            setCurrentIndex(nextIndex);
            return phasesWithIndex[nextIndex].duration;
          }
        }

        return next;
      });
    }, 1000);
  };

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  return {
    currentPhase,
    nextPhase,
    currentIndex,
    totalPhases,
    remainingTime,
    isRunning,
    isPreparing,
    prepareTime,
    start,
  };
}
