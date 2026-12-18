import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Clock, Info, RotateCcw, Search, Sparkles } from 'lucide-react';
import ArticleCard from '../components/ArticleCard.jsx';
import Button from '../components/Button.jsx';
import ScientificPlate from '../components/ScientificPlate.jsx';
import LoadingState from '../components/LoadingState.jsx';
import ErrorState from '../components/ErrorState.jsx';
import {
  extractApiErrorMessage,
  fetchDiscoverArticleById,
  fetchDiscoverArticles
} from '../services/api.js';
import './Discover.css';

export default function Discover() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [articles, setArticles] = useState([]);
  const [activeArticle, setActiveArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const loadDiscoverData = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      if (id) {
        const res = await fetchDiscoverArticleById(id);
        setActiveArticle(res.article);
      } else {
        setActiveArticle(null);
        const res = await fetchDiscoverArticles();
        setArticles(res.articles || []);
      }
    } catch (err) {
      setError(extractApiErrorMessage(err, 'Unable to load curated discovery dispatches.'));
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadDiscoverData();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [loadDiscoverData]);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(articles.map((article) => article.category)));
    return ['All', ...unique];
  }, [articles]);

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return articles.filter((article) => {
      const matchesCategory =
        selectedCategory === 'All' || article.category === selectedCategory;
      const matchesSearch =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.summary.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [articles, searchQuery, selectedCategory]);

  // Individual Article View (/discover/:id)
  if (id) {
    return (
      <div className="page-enter">
        <section className="section">
          <div className="container container--narrow">
            <Link to="/discover" className="discover-back-link">
              <ArrowLeft size={15} />
              All Discovery Dispatches
            </Link>

            {loading ? (
              <LoadingState label="Loading editorial dispatch..." />
            ) : error || !activeArticle ? (
              <ErrorState
                title="Dispatch unavailable"
                message={error || 'The requested article could not be found.'}
                onRetry={loadDiscoverData}
              />
            ) : (
              <article className="dispatch-reader">
                <div className="dispatch-reader__meta">
                  <span className="eyebrow">{activeArticle.category}</span>
                  <span className="dispatch-reader__time">
                    <Clock size={13} />
                    {activeArticle.readingTime}
                  </span>
                </div>

                <h1 className="dispatch-reader__title">{activeArticle.title}</h1>
                <p className="dispatch-reader__summary">{activeArticle.summary}</p>
                <p className="dispatch-reader__source">{activeArticle.sourceLabel}</p>

                <div className="dispatch-reader__plate">
                  <ScientificPlate
                    motif={
                      activeArticle.id === 'how-machines-learn-to-recognize-patterns'
                        ? 'pattern-plate'
                        : activeArticle.motif
                    }
                    variant={
                      activeArticle.id === 'how-machines-learn-to-recognize-patterns'
                        ? 'plate'
                        : 'motif'
                    }
                  />
                </div>

                <div className="dispatch-reader__sections">
                  {activeArticle.sections.map((section) => (
                    <section key={section.heading} className="dispatch-reader__section">
                      <h2>{section.heading}</h2>
                      <p>{section.body}</p>
                    </section>
                  ))}
                </div>

                <div className="dispatch-reader__footer">
                  <Button
                    to={`/studio?topic=${encodeURIComponent(
                      `Summarize and explore the scientific ideas behind: ${activeArticle.title}`
                    )}`}
                    variant="primary"
                    size="md"
                  >
                    <Sparkles size={15} />
                    Discuss this dispatch in AI Studio
                  </Button>
                  <Button to="/discover" variant="secondary" size="md">
                    Back to Discover
                  </Button>
                </div>
              </article>
            )}
          </div>
        </section>
      </div>
    );
  }

  // Discovery Catalog View (/discover)
  return (
    <div className="page-enter">
      <section className="discover-header section--secondary">
        <div className="container">
          <span className="eyebrow">Curated Dispatches</span>
          <h1 className="discover-header__title">Discover What&apos;s Next</h1>
          <p className="discover-header__subtitle">
            Editorial primers on AI research highlights, computational science breakthroughs,
            interpretability, and real-world engineering applications.
          </p>

          <div className="discover-notice">
            <Info size={16} aria-hidden="true" />
            <span>
              Curated educational series: articles below are original SYNAPSE synthesis essays
              grounded in established scientific literature rather than a live news wire.
            </span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="discover-controls">
            <div className="discover-search">
              <Search size={17} className="discover-search__icon" aria-hidden="true" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search dispatches by topic or domain..."
                aria-label="Search discovery articles"
                className="discover-search__input"
              />
            </div>

            <div className="filter-pills" role="group" aria-label="Filter dispatches by category">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`filter-pill ${
                    selectedCategory === category ? 'filter-pill--active' : ''
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {loading ? (
            <LoadingState label="Loading curated dispatches..." />
          ) : error ? (
            <ErrorState
              title="Unable to load discovery dispatches"
              message={error}
              onRetry={loadDiscoverData}
            />
          ) : filteredArticles.length === 0 ? (
            <div className="discover-empty">
              <h3>No matching dispatches</h3>
              <p>Try clearing your search query or switching to another category.</p>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All');
                }}
              >
                <RotateCcw size={14} />
                Reset filters
              </Button>
            </div>
          ) : (
            <div className="discover-grid">
              {filteredArticles.map((article) => (
                <ArticleCard
                  key={article.id}
                  article={article}
                  onSelect={(selected) => navigate(`/discover/${selected.id}`)}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
