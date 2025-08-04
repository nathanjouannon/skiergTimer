# 🕐 Sport Timer – React + TypeScript

Un timer de séance de sport complet, avec :

- des phases définies à l’avance (échauffement, travail, récupération…)
- une interface animée et colorée selon l’intensité
- des sons pour le décompte et les transitions
- un mode “préparation” avec un compte à rebours
- une prévisualisation de la phase suivante

---

## 📦 Installation du projet en local

1. **Cloner le projet** :

```bash
git clone https://github.com/ton-utilisateur/nom-du-repo.git
cd nom-du-repo
```
## Installer les dépendances :

```bash
npm install
```
Si tu n’as pas Node.js : https://nodejs.org/en/download

## Lancer le serveur de développement :

```bash
npm run dev
```
L’application sera disponible sur http://localhost:5173

## 🚀 Démarrage rapide
Une fois le projet lancé :

Clique sur le bouton “Démarrer”

Un compte à rebours de 10 secondes s’affiche

Le timer enchaîne automatiquement les phases

Un son joue dans les 5 dernières secondes

Un son différent joue à chaque transition

Un aperçu de la prochaine phase glisse depuis la droite

## 📁 Arborescence des fichiers

```bash
src/
├── data/
│   └── Phase.ts              # Données de la séance (phases, durée, intensité)
│
├── features/
│   └── Timer/
│       ├── TimerLayout.tsx         # Composant principal (UI du timer)
│       ├── useWorkoutTimer.ts      # Hook personnalisé (logique métier)
│       ├── NextPhasePreview.tsx    # Composant d'affichage de la prochaine phase
│       └── style/
│           └── timer.css           # Styles CSS du timer (layout, animations, couleurs)
│
└── main.tsx / App.tsx        # Point d’entrée de l’app Vite + React
```

## 📄 Utilité des fichiers

### Phase.ts
Contient les données du timer :

label : nom de la phase

duration : durée en secondes

intensity : niveau de difficulté (1 à 10)

index : position dans la séance

### TimerLayout.tsx
Composant principal affichant :

la phase actuelle

la barre de progression

le chrono

l’intensité

le bouton de démarrage

la preview de la prochaine phase (via un sous-composant)

### useWorkoutTimer.ts
Hook personnalisé qui gère toute la logique métier :

mode “préparation” avec compte à rebours

décompte automatique

passage à la phase suivante

lecture des sons

fournit les données au composant principal

### NextPhasePreview.tsx
Affiche un petit drawer animé à droite avec :

l’intensité de la prochaine phase

le label de la prochaine phase

S’affiche uniquement dans les 10 dernières secondes d’une phase.

### timer.css
Tous les styles sont ici :

layout général du timer

couleurs par intensité

animation du compte à rebours

animation du drawer de prévisualisation

## 🔊 Sons
Place ces fichiers dans le dossier /public/sounds/ :

/sounds/Relentless.mp3 → utilisé dans les 5 dernières secondes

/sounds/transition.mp3 → joué au moment du changement de phase

## 📌 Stack technique
React + TypeScript

Vite (pour le build + dev server ultra rapide)

CSS pur (pas de Tailwind, pas de framework CSS)

Aucune dépendance externe

