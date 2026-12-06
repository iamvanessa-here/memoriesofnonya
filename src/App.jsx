import { useEffect, useRef } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Cover from './pages/Cover.jsx';
import Guide from './pages/Guide.jsx';
import Chapter from './pages/Chapter.jsx';
import Details from './pages/Details.jsx';
import { chapters } from './data/chapters.js';

export default function App() {
  const { pathname } = useLocation();
  const main = useRef(null);
  const previous = useRef(pathname);

  // On each page change, start at the top and move keyboard focus to the new page.
  useEffect(() => {
    if (previous.current === pathname) return;
    previous.current = pathname;
    window.scrollTo(0, 0);
    main.current?.focus({ preventScroll: true });
  }, [pathname]);

  return (
    <main ref={main} tabIndex={-1}>
      {/* The key restarts the fade-in on every page. */}
      <div key={pathname} className="page">
        <Routes>
          <Route path="/" element={<Cover />} />
          <Route path="/guide" element={<Guide />} />
          <Route path="/story" element={<Navigate to={`/story/${chapters[0].slug}`} replace />} />
          <Route path="/story/:slug" element={<Chapter />} />
          <Route path="/details" element={<Details />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </main>
  );
}
