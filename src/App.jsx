import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import Button from './components/Button.jsx';
import Home from './pages/Home.jsx';
import Explore from './pages/Explore.jsx';
import TopicDetails from './pages/TopicDetails.jsx';
import AIStudio from './pages/AIStudio.jsx';
import Quiz from './pages/Quiz.jsx';
import Discover from './pages/Discover.jsx';
import About from './pages/About.jsx';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function NotFound() {
  return (
    <section className="section page-enter">
      <div className="container container--narrow" style={{ textAlign: 'center', paddingBlock: '3rem' }}>
        <span className="eyebrow">404 · Page Not Found</span>
        <h1 style={{ fontSize: 'clamp(2.25rem, 4vw, 3.25rem)', marginTop: '0.75rem' }}>
          This page could not be located.
        </h1>
        <p style={{ marginTop: '1rem', color: 'var(--color-text-secondary)' }}>
          The requested entry or route does not exist in SYNAPSE.
        </p>
        <div style={{ marginTop: '1.75rem', display: 'flex', justifyContent: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
          <Button to="/" variant="primary" size="md">
            Return Home
          </Button>
          <Button to="/explore" variant="secondary" size="md">
            Explore AI
          </Button>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="app-shell">
        <Navbar />
        <main className="app-main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/explore" element={<Explore />} />
            <Route path="/explore/:id" element={<TopicDetails />} />
            <Route path="/studio" element={<AIStudio />} />
            <Route path="/quiz" element={<Quiz />} />
            <Route path="/discover" element={<Discover />} />
            <Route path="/discover/:id" element={<Discover />} />
            <Route path="/about" element={<About />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
