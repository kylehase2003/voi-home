import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import './i18n/config';

createRoot(document.getElementById("root")!).render(<App />);

// While the page is scrolling, switch off pointer events so cards and lists
// that react to hover don't grow, shrink or switch as they pass under a
// resting cursor. Hover comes back ~150ms after scrolling stops.
if (typeof window !== "undefined") {
  let scrollTimer: number | undefined;
  window.addEventListener(
    "scroll",
    () => {
      document.documentElement.classList.add("is-scrolling");
      window.clearTimeout(scrollTimer);
      scrollTimer = window.setTimeout(() => document.documentElement.classList.remove("is-scrolling"), 150);
    },
    { passive: true },
  );
}
