import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import { useCalendarStore } from './store/useCalendarStore';
import { ensureFontLoaded } from './utils/fontLoader';
import './index.css';

ensureFontLoaded(useCalendarStore.getState().fontFamily);
useCalendarStore.subscribe((state, prev) => {
  if (state.fontFamily !== prev.fontFamily) {
    ensureFontLoaded(state.fontFamily);
  }
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
