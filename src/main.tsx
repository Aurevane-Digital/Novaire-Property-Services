import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

const triggerMapFallback = () => {
  (window as unknown as { __gmpMapFallback?: boolean }).__gmpMapFallback = true;
  window.dispatchEvent(new CustomEvent('gmp-map-fallback'));
};

(window as unknown as { gm_authFailure?: () => void }).gm_authFailure = () => {
  window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
  triggerMapFallback();
};

const origError = console.error;
console.error = (...args: unknown[]) => {
  origError.apply(console, args);
  const msg = args.map((a) => String(a)).join(' ');
  if (msg.includes('OverQuotaMapError') || msg.includes('QuotaExceededError')) {
    window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
    triggerMapFallback();
  } else if (
    msg.includes('RefererNotAllowedMapError') ||
    msg.includes('ApiNotActivatedMapError') ||
    msg.includes('InvalidKeyMapError') ||
    msg.includes('BillingNotEnabledMapError')
  ) {
    triggerMapFallback();
  }
};

createRoot(document.getElementById('root')!).render(<App />);
