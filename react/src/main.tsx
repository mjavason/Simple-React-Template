import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './app.tsx';
import './index.css';

if (import.meta.env.MODE === 'production') {
  console.log = () => {};
  console.debug = () => {};
}

// reload the app if a bundle file is missing due to caching
// const reloadKey = 'vite-preload-reload';
// window.addEventListener('vite:preloadError', (event) => {
//   event.preventDefault();

//   if (!sessionStorage.getItem(reloadKey)) {
//     sessionStorage.setItem(reloadKey, '1');
//     window.location.reload();
//   }
// });

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

// clear the reload guard after the application loads.
// window.addEventListener('load', () => {
//   sessionStorage.removeItem(reloadKey);
// });
