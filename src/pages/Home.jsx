import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Clock, Sparkles } from 'lucide-react';
import Button from '../components/Button.jsx';
import TopicCard from '../components/TopicCard.jsx';
import ArticleCard from '../components/ArticleCard.jsx';
import ScientificPlate from '../components/ScientificPlate.jsx';
import LoadingState from '../components/LoadingState.jsx';
import ErrorState from '../components/ErrorState.jsx';
import RevealOnScroll from '../components/RevealOnScroll.jsx';
import {
  extractApiErrorMessage,
  fetchDiscoverArticles,
  fetchTopics
} from '../services/api.js';
import { useLearningProgress } from '../hooks/useLearningProgress.js';
import './Home.css';

const FEATURED_TOPIC_IDS = [
  'machine-learning',
  'deep-learning',
  'neural-networks',
  'natural-language-processing',
  'computer-vision',
  'generative-ai'
];

export default function Home() {
  const [featuredTopics, setFeaturedTopics] = useState([]);
  const [discoverItems, setDiscoverItems] = useState([]);
  const [featuredArticle, setFeaturedArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const { progress } = useLearningProgress();

  const loadHomepageData = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [topicsRes, discoverRes] = await Promise.all([
        fetchTopics(),
        fetchDiscoverArticles()
      ]);

      const allTopics = topicsRes.topics || [];
      const orderedFeatured = FEATURED_TOPIC_IDS.map((id) =>
        allTopics.find((item) => item.id === id)
      ).filter(Boolean);
      setFeaturedTopics(orderedFeatured);

      const allArticles = discoverRes.articles || [];
      const primaryArticle =
        allArticles.find((item) => item.id === 'how-machines-learn-to-recognize-patterns') ||
        allArticles[0] ||
        null;
      setFeaturedArticle(primaryArticle);
      setDiscoverItems(
        allArticles.filter((item) => item.id !== primaryArticle?.id).slice(0, 3)
      );
    } catch (err) {
      setError(extractApiErrorMessage(err, 'Unable to load SYNAPSE editorial content.'));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadHomepageData();
  }, [loadHomepageData]);

  const bestQuizScore =
    progress.quizAttempts.length > 0
      ? Math.max(...progress.quizAttempts.map((attempt) => attempt.percentage))
      : null;

  return (
    <div className="page-enter">
      {/* HERO SECTION */}
      <section className="hero">
        <div className="container hero__grid">
          <div className="hero__content">
            <span className="eyebrow">SYNAPSE · Independent AI Publication</span>
            <h1 className="hero__title">Intelligence is no longer science fiction.</h1>
            <p className="hero__subtitle">
              Explore the systems, ideas, and discoveries shaping the future of artificial
              intelligence.
            </p>
            <div className="hero__actions">
              <Button to="/explore" variant="primary" size="md">
                Explore AI
                <ArrowRight size={16} />
              </Button>
              <Button to="/studio" variant="secondary" size="md">
                <Sparkles size={16} />
                Meet your AI tutor
              </Button>
            </div>
            <div className="hero__meta">
              <span>12 Core Disciplines</span>
              <span aria-hidden="true">·</span>
              <span>Interactive Gemini Tutor</span>
              <span aria-hidden="true">·</span>
              <span>Self-Assessment Quizzes</span>
            </div>
          </div>

          <div className="hero__visual">
            <ScientificPlate motif="hero" variant="hero" />
            <p className="hero__caption">
              Layered feed-forward computation transforming input coordinates into structured
              representations across latent manifolds.
            </p>
          </div>
        </div>
      </section>

      {/* FEATURED TOPICS */}
      <section className="section section--bordered">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="eyebrow">Curriculum</span>
              <h2 className="section-title">Featured Disciplines</h2>
            </div>
            <div className="section-header__aside">
              <p className="section-subtitle">
                Six foundational pillars of modern computational intelligence—explained from first
                principles to practical systems.
              </p>
              <Link to="/explore" className="editorial-link">
                View all 12 topics <ArrowRight size={15} />
              </Link>
            </div>
          </div>

          {loading ? (
            <LoadingState label="Loading foundational AI topics..." />
          ) : error ? (
            <ErrorState
              title="Could not load featured topics"
              message={error}
              onRetry={loadHomepageData}
            />
          ) : (
            <div className="topics-grid">
              {featuredTopics.map((topic, index) => (
                <RevealOnScroll key={topic.id} delay={index * 55}>
                  <TopicCard
                    topic={{ ...topic, number: String(index + 1).padStart(2, '0') }}
                    isStudied={progress.studiedTopicIds.includes(topic.id)}
                  />
                </RevealOnScroll>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* FEATURED ARTICLE */}
      <section className="section section--secondary section--bordered">
        <div className="container">
          <RevealOnScroll>
            <div className="featured-article">
              <div className="featured-article__media">
                <ScientificPlate motif="pattern-plate" variant="plate" />
              </div>

              <div className="featured-article__content">
                <div className="featured-article__meta">
                  <span className="eyebrow">
                    {featuredArticle?.category || 'Foundational Concepts'}
                  </span>
                  <span className="featured-article__time">
                    <Clock size={13} />
                    {featuredArticle?.readingTime || '8 min read'}
                  </span>
                </div>

                <h2 className="featured-article__title">
                  {featuredArticle?.title || 'How machines learn to recognize patterns'}
                </h2>

                <p className="featured-article__intro">
                  {featuredArticle?.summary ||
                    'From early perceptron geometry to deep hierarchical representations: how mathematical transformations carve meaning out of raw pixels, waveforms, and text.'}
                </p>

                <div className="featured-article__actions">
                  <Button
                    to="/discover/how-machines-learn-to-recognize-patterns"
                    variant="primary"
                    size="md"
                  >
                    <BookOpen size={16} />
                    Read Full Essay
                  </Button>
                  <Button to="/studio?topic=How%20do%20machines%20learn%20to%20recognize%20patterns%3F" variant="secondary" size="md">
                    Discuss with SYNAPSE AI
                  </Button>
                </div>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* DISCOVERY SECTION */}
      <section className="section section--bordered">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="eyebrow">Dispatches</span>
              <h2 className="section-title">Selected Developments in AI</h2>
            </div>
            <div className="section-header__aside">
              <p className="section-subtitle">
                Curated educational primers examining how modern architectures impact biology,
                climate simulation, interpretability, and efficient computing.
              </p>
              <Link to="/discover" className="editorial-link">
                Explore Discover <ArrowRight size={15} />
              </Link>
            </div>
          </div>

          {loading ? (
            <LoadingState label="Loading discovery dispatches..." />
          ) : error ? (
            <ErrorState
              title="Could not load discovery dispatches"
              message={error}
              onRetry={loadHomepageData}
            />
          ) : (
            <div className="discover-preview-grid">
              {discoverItems.map((article, index) => (
                <RevealOnScroll key={article.id} delay={index * 70}>
                  <ArticleCard article={article} />
                </RevealOnScroll>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* PERSONAL LEARNING LEDGER */}
      <section className="section section--dark">
        <div className="container ledger-band">
          <div className="ledger-band__intro">
            <span className="eyebrow">Personal Learning Ledger</span>
            <h2 className="ledger-band__title">Track your conceptual mastery.</h2>
            <p className="ledger-band__text">
              SYNAPSE records your studied encyclopedia topics, quiz benchmarks, and AI tutoring
              sessions locally in your browser so you can build lasting technical fluency at your
              own pace.
            </p>
            <div className="ledger-band__actions">
              <Button to="/quiz" variant="light" size="md">
                Take Knowledge Quiz
                <ArrowRight size={16} />
              </Button>
              <Button to="/about" variant="ghost" size="md" className="ledger-band__about-btn">
                How SYNAPSE Works
              </Button>
            </div>
          </div>

          <div className="ledger-stats">
            <div className="ledger-stat">
              <span className="ledger-stat__value">{progress.studiedTopicIds.length} / 12</span>
              <span className="ledger-stat__label">Topics Studied</span>
            </div>
            <div className="ledger-stat">
              <span className="ledger-stat__value">{progress.quizAttempts.length}</span>
              <span className="ledger-stat__label">Quizzes Completed</span>
            </div>
            <div className="ledger-stat">
              <span className="ledger-stat__value">
                {bestQuizScore !== null ? `${bestQuizScore}%` : '—'}
              </span>
              <span className="ledger-stat__label">Best Quiz Score</span>
            </div>
            <div className="ledger-stat">
              <span className="ledger-stat__value">{progress.aiQuestionsAsked}</span>
              <span className="ledger-stat__label">AI Tutor Inquiries</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
