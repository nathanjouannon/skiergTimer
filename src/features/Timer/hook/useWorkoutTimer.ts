// src/features/Timer/useWorkoutTimer.ts
import { useEffect, useState } from 'react';
import { workoutPhases } from '../../../data/phase';
import type { Phase } from '../../../data/phase';

const beep = new Audio('/sounds/bell.wav');
const transitionSound = new Audio('/sounds/transition.wav');

export function useWorkoutTimer() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [remainingTime, setRemainingTime] = useState(workoutPhases[0].duration);
  const [isRunning, setIsRunning] = useState(false);

  const [isPreparing, setIsPreparing] = useState(false);
  const [prepareTime, setPrepareTime] = useState(10);

  const currentPhase: Phase = workoutPhases[currentIndex];
  const totalPhases = workoutPhases.length;

  const start = () => {
    if (!isRunning && !isPreparing) {
      setIsPreparing(true);
      setPrepareTime(10);
    }
  };

  // ⏳ Décompte du mode préparation
  useEffect(() => {
    if (!isPreparing) return;

    if (prepareTime <= 0) {
      setIsPreparing(false);
      setIsRunning(true);
      return;
    }

    const prepTimer = setTimeout(() => {
      setPrepareTime(prepareTime - 1);
    }, 1000);

    return () => clearTimeout(prepTimer);
  }, [isPreparing, prepareTime]);

  // 🕒 Timer de séance
  useEffect(() => {
    if (!isRunning) return;

    if (remainingTime <= 0) {
      const nextIndex = currentIndex + 1;

      if (nextIndex >= workoutPhases.length) {
        setIsRunning(false);
        return;
      }

      // 🔊 Jouer le son de transition
      const transition = transitionSound.cloneNode() as HTMLAudioElement;
      transition.play().catch(() => {});

      setCurrentIndex(nextIndex);
      setRemainingTime(workoutPhases[nextIndex].duration);
      return;
    }

    const timer = setTimeout(() => {
      if (remainingTime <= 5) {
        const clone = beep.cloneNode() as HTMLAudioElement;
        clone.play().catch(() => {});
      }

      setRemainingTime(remainingTime - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [isRunning, remainingTime, currentIndex]);

  const nextPhase = workoutPhases[currentIndex + 1];

  return {
    currentPhase,
    currentIndex,
    totalPhases,
    remainingTime,
    isRunning,
    isPreparing,
    prepareTime,
    start,
    nextPhase
  };
}
