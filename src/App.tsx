// src/App.tsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import TimerLayout from './features/Timer/TimerLayout';
import IntervalBuilderLayout from './features/IntervalBuilder/IntervalBuilderLayout';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<TimerLayout />} />
        <Route path="/builder" element={<IntervalBuilderLayout />} />
      </Routes>
    </BrowserRouter>
  );
}
