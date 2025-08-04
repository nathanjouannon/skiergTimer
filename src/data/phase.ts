// src/data/phases.ts

export type Phase = {
  index: number
  label: string;             // Label affiché
  duration: number;          // En secondes
  intensity: 1 | 2 | 3 | 4 | 5 | 6 | 7| 8 | 9 | 10; // Resistance du ski erge
};

export const workoutPhases: Phase[] = [
  // Phase d'échauffement
  { index: 0, label: 'Échauffement - Intensité légère', duration: 2 * 60, intensity: 5 },
  { index: 1, label: 'Échauffement - Intensité moyenne', duration: 2 * 60, intensity: 6 },
  { index: 2, label: 'Échauffement - Intensité soutenue', duration: 2 * 60, intensity: 10 },
  { index: 3, label: 'Échauffement - Seuil anaérobie', duration: 2 * 60, intensity: 7 },
  { index: 4, label: 'Échauffement - Intensité légère', duration: 2 * 60, intensity: 5 },

  // Phase de travail
  { index: 5, label: 'Sprint', duration: 10, intensity: 10 },
  { index: 6, label: 'Intensité moyenne', duration: 4 * 60 + 50, intensity: 7 },
  { index: 7, label: 'Sprint', duration: 30, intensity: 10 },
  { index: 8, label: 'Intensité légère', duration: 2 * 60 + 30, intensity: 5 },
  { index: 9, label: 'Intensité moyenne', duration: 2 * 60, intensity: 7 },
  { index: 10, label: 'Sprint', duration: 10, intensity: 10 },
  { index: 11, label: 'Intensité légère', duration: 4 * 60 + 50, intensity: 5 },
  { index: 12, label: 'PMA', duration: 5 * 60, intensity: 10 },
  { index: 13, label: 'Intensité légère', duration: 5 * 60, intensity: 5 },
  { index: 14, label: 'Intensité moyenne', duration: 5 * 60, intensity: 7 },
  { index: 15, label: 'À fond', duration: 20 * 60, intensity: 7 },
  { index: 16, label: 'Récupération', duration: 5 * 60, intensity: 3 },
];
