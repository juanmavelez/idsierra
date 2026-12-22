import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { parseRoute } from './utils/router.ts';

const rootElement = document.getElementById('root')!;

if (rootElement.hasChildNodes()) {
  hydrateRoot(rootElement, <App initialRoute={parseRoute(window.location.pathname)} />);
} else {
  createRoot(rootElement).render(<App />);
}
