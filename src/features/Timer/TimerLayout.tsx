// src/features/Timer/TimerLayout.tsx
import './style/timer.css';
import { useWorkoutTimer } from './hook/useWorkoutTimer';
import NextPhasePreview from './component/NextPhasePreview';
import { useNavigate } from 'react-router-dom';
import { useWorkoutContext } from '../../context/useWorkoutContext';
import { workoutPhases } from '../../data/phase'; // Assure-toi que ce chemin est correct



export default function TimerLayout() {
  const { phases: customPhases } = useWorkoutContext();
const sessionPhases = customPhases.length > 0 ? customPhases : workoutPhases;

const {
  currentPhase,
  currentIndex,
  totalPhases,
  remainingTime,
  isRunning,
  isPreparing,
  prepareTime,
  start,
  nextPhase
} = useWorkoutTimer(sessionPhases);
  const navigate = useNavigate();

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const getColorForIntensity = (intensity: number): string => {
    if (intensity <= 3) return '#4caf50';
    if (intensity <= 6) return '#ff9800';
    if (intensity <= 8) return '#f44336';
    return '#d32f2f';
  };

  const progress = 100 * (1 - remainingTime / currentPhase.duration);
  const color = getColorForIntensity(currentPhase.intensity);

  return (
    <div className="timer-container">

      {/* compte à rebours */}
      {isPreparing && (
        <div className="preparation-overlay">
          <div className="preparation-count">{prepareTime}</div>
        </div>
      )}

      {/* Infos de la prochaine phase */}
      {remainingTime <= 10 && nextPhase && (
        <NextPhasePreview
          nextPhase={nextPhase}
          getColorForIntensity={getColorForIntensity}
        />
      )}

      <h1>Test 20 minutes ski erg</h1>

      <h2 key={currentPhase.index} className="timer-title">{currentPhase.label}</h2>

      <div className="progress-bar-container">
        <div
          className="progress-bar-fill"
          style={{
            width: `${progress}%`,
            backgroundColor: color,
          }}
        />
      </div>

      <div className="timer-value" style={{ color }}>{formatTime(remainingTime)}</div>

      <div style={{ margin: '1.5rem 0' }}>
        <span
          className="timer-intensity"
          style={{
            color,
            border: `4px solid ${color}`,
          }}
        >
          {currentPhase.intensity}
        </span>
      </div>

      <p>Phase {currentIndex + 1} / {totalPhases}</p>

      {!isRunning && (
        <button className="timer-button" onClick={start}>Démarrer</button>
      )}

      {!isRunning && (
        <button
          className="timer-button"
          style={{ marginTop: '2rem', backgroundColor: '#4caf50' }}
          onClick={() => navigate('/builder')}
          >
          Créer ma propre séance
        </button>
      )}

    </div>
  );
}
