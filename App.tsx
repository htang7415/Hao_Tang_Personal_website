import React from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import { ThemeProvider } from './components/ThemeContext';
import Header from './components/Header';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import Products from './pages/Products';
import Research from './pages/Research';
import Blogs from './pages/Blogs';
import BlogPost from './pages/BlogPost';
import Resources from './pages/Resources';
import Interests from './pages/Interests';

// Scrolls to the in-page anchor (#/path#id) once its element exists, else to the top on route change.
// The fixed header is cleared by each target's scroll-margin; smooth scrolling honors reduced motion.
const ScrollManager = () => {
  const { pathname, hash } = useLocation();
  const initial = React.useRef(true);

  React.useLayoutEffect(() => {
    const id = decodeURIComponent(hash.slice(1));
    // First paint: no animation, and re-align once styles and images have settled the layout.
    const smooth = !initial.current && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const settle = initial.current;
    initial.current = false;
    const behavior: ScrollBehavior = smooth ? 'smooth' : 'instant';
    const go = (b: ScrollBehavior) => {
      const el = id && id !== 'about' ? document.getElementById(id) : null;
      if (el) el.scrollIntoView({ behavior: b, block: 'start' });
      else if (!id || id === 'about') window.scrollTo({ top: 0, behavior: b });
      return !!el || !id || id === 'about';
    };
    let frame = 0;
    let tries = 0;
    const seek = () => {
      if (!go(behavior) && tries++ < 30) frame = requestAnimationFrame(seek);
    };
    seek();
    const timers: number[] = [];
    const realign = () => go('instant');
    if (settle && id) {
      timers.push(window.setTimeout(realign, 300), window.setTimeout(realign, 900));
      window.addEventListener('load', realign, { once: true });
    }
    return () => {
      cancelAnimationFrame(frame);
      timers.forEach(clearTimeout);
      window.removeEventListener('load', realign);
    };
  }, [pathname, hash]);

  return null;
};

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <HashRouter>
        <div className="flex flex-col min-h-screen">
          <ScrollManager />
          <a href="#main" onClick={(e) => { e.preventDefault(); document.getElementById("main")?.focus(); }} className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-white focus:px-3 focus:py-2 focus:text-slate-900 dark:focus:bg-slate-900 dark:focus:text-slate-100">Skip to content</a>
          <Header />
          <main id="main" tabIndex={-1} className="flex-grow w-full outline-none">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/products" element={<Products />} />
              <Route path="/research" element={<Research />} />
              <Route path="/blogs" element={<Blogs />} />
              <Route path="/blogs/:slug" element={<BlogPost />} />
              <Route path="/resources" element={<Resources />} />
              <Route path="/interests" element={<Interests />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </HashRouter>
    </ThemeProvider>
  );
};

export default App;