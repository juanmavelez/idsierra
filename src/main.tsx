import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { buildPath, parseRoute } from './utils/router.ts';

const rootElement = document.getElementById('root')!;
const initialRoute = parseRoute(window.location.pathname);
const expectedPath = buildPath(initialRoute);
const prerenderedPath = rootElement.firstElementChild?.getAttribute('data-ssr-route');

if (rootElement.hasChildNodes() && prerenderedPath === expectedPath) {
  hydrateRoot(rootElement, <App initialRoute={initialRoute} />);
} else {
  createRoot(rootElement).render(<App initialRoute={initialRoute} />);
}
