import '@fontsource-variable/schibsted-grotesk';
import '@fontsource-variable/jetbrains-mono';
import './styles.css';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import { StoreProvider } from './store.jsx';

createRoot(document.getElementById('root')).render(
  <StoreProvider>
    <App />
  </StoreProvider>,
);

if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  // Without it the app still works, just not offline.
  window.addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(() => {}));
}
