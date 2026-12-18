import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer section--dark">
      <div className="container footer__inner">
        <div className="footer__grid">
          <div className="footer__brand-col">
            <Link to="/" className="footer__wordmark">
              SYNAPSE
            </Link>
            <p className="footer__tagline">Understand intelligence. Explore what&apos;s next.</p>
            <p className="footer__description">
              An independent educational publication and interactive AI learning environment
              dedicated to machine learning, neural architectures, computational science, and
              rigorous AI literacy.
            </p>
          </div>

          <div className="footer__nav-col">
            <h2 className="footer__heading">Platform</h2>
            <ul className="footer__list">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/explore">Explore AI</Link>
              </li>
              <li>
                <Link to="/studio">AI Studio</Link>
              </li>
              <li>
                <Link to="/quiz">Knowledge Quiz</Link>
              </li>
            </ul>
          </div>

          <div className="footer__nav-col">
            <h2 className="footer__heading">Publication</h2>
            <ul className="footer__list">
              <li>
                <Link to="/discover">Discover</Link>
              </li>
              <li>
                <Link to="/discover/how-machines-learn-to-recognize-patterns">
                  Featured Essay
                </Link>
              </li>
              <li>
                <Link to="/about">About SYNAPSE</Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__copyright">
            &copy; {currentYear} SYNAPSE. Independent AI Learning &amp; Discovery Platform.
          </p>
          <p className="footer__meta">Built with React, Express &amp; Google Gemini.</p>
        </div>
      </div>
    </footer>
  );
}
