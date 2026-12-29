import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import Showcase from './Showcase.tsx';
import './index.css';

const showcase = window.location.search.includes('showcase');

createRoot(document.getElementById('root')!).render(
  <StrictMode>{showcase ? <Showcase /> : <App />}</StrictMode>,
);

// Offline play. Skipped in development, where a saved copy would hide changes.
async function keepForOffline() {
  try {
    await navigator.serviceWorker?.register(`${import.meta.env.BASE_URL}sw.js`);
  } catch {
    // Not allowed here (such as inside an artifact page): just needs internet.
  }
}
if (import.meta.env.PROD) void keepForOffline();
