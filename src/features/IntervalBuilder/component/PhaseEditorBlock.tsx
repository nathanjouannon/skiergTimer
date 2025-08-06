// src/features/IntervalBuilder/PhaseEditorBlock.tsx
import React from 'react';
import type { EditablePhase } from '../hook/useIntervalBuilder';

type Props = {
  phase: EditablePhase;
  onChange: (inedx: number, updates: Partial<EditablePhase>) => void;
  onRemove?: (index: number) => void;
};

export const PhaseEditorBlock: React.FC<Props> = ({ phase, onChange, onRemove }) => {
  return (
    <div className="builder-phase-block">
      <input
        type="text"
        placeholder="Nom (optionnel)"
        value={phase.label || ''}
        onChange={(e) => onChange(phase.index, { label: e.target.value })}
      />

      <input
        type="number"
        placeholder="Durée (sec)"
        min={1}
        value={phase.duration}
        onChange={(e) => onChange(phase.index, { duration: parseInt(e.target.value) })}
      />

      <input
        type="number"
        placeholder="Intensité (1 à 10)"
        min={1}
        max={10}
        value={phase.intensity}
        onChange={(e) =>
          onChange(phase.index, {
            intensity: Number(e.target.value) as EditablePhase['intensity'],
          })
        }
      />

      {onRemove && (
        <button className="builder-remove-btn" onClick={() => onRemove(phase.index)}>
          ✕
        </button>
      )}
    </div>
  );
};
