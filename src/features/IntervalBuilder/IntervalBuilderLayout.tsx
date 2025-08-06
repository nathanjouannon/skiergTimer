// src/features/IntervalBuilder/IntervalBuilderLayout.tsx
import { PhaseEditorBlock } from './component/PhaseEditorBlock';
import { useIntervalBuilder } from './hook/useIntervalBuilder';
import { useNavigate } from 'react-router-dom';
import { useWorkoutContext } from '../../context/useWorkoutContext';


import './style/intervalBuilder.css';

export default function IntervalBuilderLayout() {
  const { phases, addPhase, updatePhase, removePhase } = useIntervalBuilder();
  const { setPhases: setWorkoutPhases } = useWorkoutContext();

  const navigate = useNavigate();

  return (
    <div className="builder-container">

        <button className="builder-back-btn" onClick={() => navigate('/')}>
          ← Retour au timer
        </button>

        <h1>Créer ma séance</h1>

        <div className="builder-phase-container">
          {phases.map((phase) => (
            <PhaseEditorBlock
              key={phase.index}
              phase={phase}
              onChange={updatePhase}
              onRemove={phases.length > 1 ? removePhase : undefined}
            />
          ))}
        </div>

        <button className="builder-add-btn" onClick={addPhase}>+ Ajouter une phase</button>

        <button
          className="builder-add-btn"
          style={{ backgroundColor: '#4caf50', marginTop: '1rem' }}
          onClick={() => {
            const cleaned = phases.map(({ label, duration, intensity }) => ({
              label,
              duration,
              intensity,
            }));
            setWorkoutPhases(cleaned);
            navigate('/'); // retour au timer
          }}
        >
          ✅ Valider la séance et lancer
        </button>
    </div>
  );
}
