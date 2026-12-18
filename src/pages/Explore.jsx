import { useCallback, useEffect, useMemo, useState } from 'react';
import { BookOpen, RotateCcw, Search } from 'lucide-react';
import TopicCard from '../components/TopicCard.jsx';
import LoadingState from '../components/LoadingState.jsx';
import ErrorState from '../components/ErrorState.jsx';
import Button from '../components/Button.jsx';
import { extractApiErrorMessage, fetchTopics } from '../services/api.js';
import { useLearningProgress } from '../hooks/useLearningProgress.js';
import './Explore.css';

const DIFFICULTIES = ['All', 'Beginner', 'Intermediate', 'Advanced'];

export default function Explore() {
  const [topics, setTopics] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState('All');

  const { progress } = useLearningProgress();

  const loadTopics = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetchTopics();
      setTopics(res.topics || []);
    } catch (err) {
      setError(extractApiErrorMessage(err, 'Unable to load AI encyclopedia topics.'));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTopics();
  }, [loadTopics]);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(topics.map((topic) => topic.category)));
    return ['All', ...unique];
  }, [topics]);

  const filteredTopics = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return topics.filter((topic) => {
      const matchesCategory =
        selectedCategory === 'All' || topic.category === selectedCategory;
      const matchesDifficulty =
        selectedDifficulty === 'All' || topic.difficulty === selectedDifficulty;
      const matchesSearch =
        !q ||
        topic.title.toLowerCase().includes(q) ||
        topic.description.toLowerCase().includes(q) ||
        topic.keyConcepts.some((concept) => concept.toLowerCase().includes(q));
      return matchesCategory && matchesDifficulty && matchesSearch;
    });
  }, [topics, searchQuery, selectedCategory, selectedDifficulty]);

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedDifficulty('All');
  };

  return (
    <div className="page-enter">
      <section className="explore-header section--secondary">
        <div className="container">
          <div className="explore-header__grid">
            <div>
              <span className="eyebrow">AI Encyclopedia</span>
              <h1 className="explore-header__title">Explore Artificial Intelligence</h1>
              <p className="explore-header__subtitle">
                A structured reference covering core learning paradigms, neural architectures,
                visual and linguistic modalities, and frontier generative systems.
              </p>
            </div>

            <div className="explore-progress-box">
              <div className="explore-progress-box__top">
                <BookOpen size={16} />
                <span>Your Reading Progress</span>
              </div>
              <div className="explore-progress-box__count">
                {progress.studiedTopicIds.length} <span>of {topics.length || 12} topics studied</span>
              </div>
              <div className="explore-progress-box__bar" aria-hidden="true">
                <div
                  className="explore-progress-box__fill"
                  style={{
                    width: `${topics.length ? Math.round((progress.studiedTopicIds.length / topics.length) * 100) : 0}%`
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {/* Search & Filters */}
          <div className="explore-controls">
            <div className="explore-search">
              <Search size={17} className="explore-search__icon" aria-hidden="true" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by topic, mechanism, or concept (e.g. backpropagation, transformers)..."
                aria-label="Search AI topics"
                className="explore-search__input"
              />
            </div>

            <div className="explore-filters">
              <div className="filter-group">
                <span className="filter-group__label">Category</span>
                <div className="filter-pills" role="group" aria-label="Filter by category">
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

              <div className="filter-group">
                <span className="filter-group__label">Difficulty</span>
                <div className="filter-pills" role="group" aria-label="Filter by difficulty">
                  {DIFFICULTIES.map((level) => (
                    <button
                      key={level}
                      type="button"
                      onClick={() => setSelectedDifficulty(level)}
                      className={`filter-pill ${
                        selectedDifficulty === level ? 'filter-pill--active' : ''
                      }`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="explore-results-bar">
            <p className="explore-results-bar__count">
              Showing <strong>{filteredTopics.length}</strong> of {topics.length} topics
            </p>
            {(searchQuery || selectedCategory !== 'All' || selectedDifficulty !== 'All') && (
              <Button variant="ghost" size="sm" onClick={resetFilters}>
                <RotateCcw size={14} />
                Clear filters
              </Button>
            )}
          </div>

          {loading ? (
            <LoadingState label="Loading encyclopedia topics..." />
          ) : error ? (
            <ErrorState
              title="Unable to load topics"
              message={error}
              onRetry={loadTopics}
            />
          ) : filteredTopics.length === 0 ? (
            <div className="explore-empty">
              <h3>No matching topics found</h3>
              <p>
                Try broadening your search term or resetting the active category and difficulty
                filters.
              </p>
              <Button variant="secondary" size="sm" onClick={resetFilters}>
                Reset all filters
              </Button>
            </div>
          ) : (
            <div className="explore-grid">
              {filteredTopics.map((topic) => (
                <TopicCard
                  key={topic.id}
                  topic={topic}
                  isStudied={progress.studiedTopicIds.includes(topic.id)}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
