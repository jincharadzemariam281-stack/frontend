import { useState } from 'react';
import { ArrowRight, RotateCcw } from 'lucide-react';
import Button from '../components/Button.jsx';
import { useLearningProgress } from '../hooks/useLearningProgress.js';
import './About.css';

const ARCHITECTURE_STACK = [
  {
    layer: 'Frontend Interface',
    tech: 'React, Vite, React Router, Axios & CSS Modules/Variables',
    detail:
      'Editorial multi-page single-page application built with reusable functional components, controlled state hooks, and responsive CSS Grid layouts.'
  },
  {
    layer: 'Backend API',
    tech: 'Node.js & Express (ES Modules)',
    detail:
      'Independent REST service handling encyclopedia data, assessment validation, CORS policy enforcement, and centralized error normalization.'
  },
  {
    layer: 'AI Tutoring Engine',
    tech: 'Google Gemini via @google/genai',
    detail:
      'Server-side proxy constructing pedagogical system instructions tailored to learner level and explanation style without ever exposing API credentials.'
  }
];

export default function About() {
  const { progress, resetProgress } = useLearningProgress();
  const [resetConfirmed, setResetConfirmed] = useState(false);

  const handleReset = () => {
    resetProgress();
    setResetConfirmed(true);
    setTimeout(() => setResetConfirmed(false), 3000);
  };

  return (
    <div className="page-enter">
      <section className="about-header section--secondary">
        <div className="container container--narrow">
          <span className="eyebrow">Manifesto &amp; Architecture</span>
          <h1 className="about-header__title">Why AI Literacy Matters</h1>
          <p className="about-header__lead">
            SYNAPSE was created as an independent educational platform to demystify how
            computational intelligence works—bridging accessible intuition and scientific rigor.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container container--narrow about-content">
          <article className="about-essay">
            <section className="about-essay__block">
              <h2>Understanding Intelligence Beyond the Hype</h2>
              <p>
                Artificial intelligence increasingly shapes scientific discovery, medical imaging,
                software engineering, and public discourse. Yet public understanding often swings
                between uncritical mystification and superficial tool use. Genuine AI literacy
                means grasping what statistical models actually optimize, why representations generalize
                or fail, and where human judgment remains indispensable.
              </p>
            </section>

            <section className="about-essay__block">
              <h2>Educational Purpose of SYNAPSE</h2>
              <p>
                Rather than presenting a standalone chat box, SYNAPSE weaves together three
                complementary modes of inquiry: a structured encyclopedia of twelve core disciplines,
                an adaptive Gemini-powered tutor configured with pedagogical guardrails, and
                diagnostic knowledge assessments with explanatory feedback.
              </p>
            </section>

            <section className="about-essay__block">
              <h2>Technical Stack &amp; Separation of Concerns</h2>
              <div className="about-stack-grid">
                {ARCHITECTURE_STACK.map((item) => (
                  <div key={item.layer} className="about-stack-card">
                    <span className="about-stack-card__layer">{item.layer}</span>
                    <h3>{item.tech}</h3>
                    <p>{item.detail}</p>
                  </div>
                ))}
              </div>
            </section>
          </article>

          {/* Learning Ledger Management */}
          <aside className="about-ledger">
            <div>
              <span className="eyebrow">Local Study Ledger</span>
              <h2 className="about-ledger__title">Your Saved Progress</h2>
              <p className="about-ledger__desc">
                {progress.studiedTopicIds.length} topics studied · {progress.quizAttempts.length}{' '}
                quizzes completed · {progress.aiQuestionsAsked} AI Studio inquiries recorded locally
                in this browser.
              </p>
            </div>
            <div className="about-ledger__actions">
              <Button variant="secondary" size="sm" onClick={handleReset}>
                <RotateCcw size={14} />
                {resetConfirmed ? 'Progress Reset' : 'Reset Study Ledger'}
              </Button>
              <Button to="/explore" variant="primary" size="sm">
                Continue Exploring
                <ArrowRight size={14} />
              </Button>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
