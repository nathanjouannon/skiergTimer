import type { Phase } from '../../../data/phase';
import '../style/timer.css';

type Props = {
  nextPhase: Phase;
  getColorForIntensity: (intensity: number) => string;
};

export default function NextPhasePreview({ nextPhase, getColorForIntensity }: Props) {
  const color = getColorForIntensity(nextPhase.intensity);

  return (
    <div className="next-phase-drawer">
      <p className="next-phase-label">À venir :</p>
      <div
        className="next-phase-intensity"
        style={{
          color,
          borderColor: color,
        }}
      >
        {nextPhase.intensity}
      </div>
      <p className="next-phase-text">{nextPhase.label}</p>
    </div>
  );
};
