// src/main.tsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css'; // si tu as un fichier global
import { WorkoutProvider } from './context/WorkoutProvider';


ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <WorkoutProvider>
      <App />
    </WorkoutProvider>
  </React.StrictMode>
);
