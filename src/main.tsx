import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import {registerSW} from 'virtual:pwa-register';
import App from './App.tsx';
import './index.css';
import {initFirebaseApp} from './lib/firebase';

// Initialize core Firebase App when web config is present (safe offline)
initFirebaseApp();

// Register service worker for full offline capability
registerSW({
  immediate: true,
  onRegisteredSW(_swUrl, registration) {
    if (!registration) return;
    window.addEventListener('online', () => {
      void registration.update().catch(() => {
        // Ignore transient network errors when checking for updates
      });
    });
  },
  onRegisterError() {
    // Gracefully continue running if service workers are restricted
  },
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
