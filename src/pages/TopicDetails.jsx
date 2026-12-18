import { useCallback, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  ChevronUp,
  Clock,
  Sparkles
} from 'lucide-react';
import Button from '../components/Button.jsx';
import LoadingState from '../components/LoadingState.jsx';
import ErrorState from '../components/ErrorState.jsx';
import ScientificPlate from '../components/ScientificPlate.jsx';
import { extractApiErrorMessage, fetchTopicById } from '../services/api.js';
import { useLearningProgress } from '../hooks/useLearningProgress.js';
import './TopicDetails.css';

export default function TopicDetails() {
  const { id } = useParams();
  const [topic, setTopic] = useState(null);
  const [navigation, setNavigation] = useState({ previous: null, next: null });
  const [related, setRelated] = useState([]);
  const [openExampleIdx, setOpenExampleIdx] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const { progress, toggleTopicStudied } = useLearningProgress();

  const loadTopic = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetchTopicById(id);
      setTopic(res.topic);
      setNavigation(res.navigation || { previous: null, next: null });
      setRelated(res.related || []);
      setOpenExampleIdx(0);
    } catch (err) {
      setError(extractApiErrorMessage(err, 'Unable to load this topic.'));
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadTopic();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [loadTopic]);

  if (loading) {
    return (
      <div className="container section">
        <LoadingState label="Loading topic entry..." />
      </div>
    );
  }

  if (error || !topic) {
    return (
      <div className="container section">
        <div className="topic-back-wrap">
          <Link to="/explore" className="topic-back-link">
            <ArrowLeft size={15} /> Back to Explore AI
          </Link>
        </div>
        <ErrorState
          title="Topic unavailable"
          message={error || 'The requested encyclopedia entry could not be found.'}
          onRetry={loadTopic}
        />
      </div>
    );
  }

  const isStudied = progress.studiedTopicIds.includes(topic.id);
  const aiTutorQuery = encodeURIComponent(
    `Explain ${topic.title} clearly, including its core intuition and a practical example.`
  );

  return (
    <div className="page-enter">
      <section className="topic-hero section--secondary">
        <div className="container container--narrow">
          <Link to="/explore" className="topic-back-link">
            <ArrowLeft size={15} />
            Back to Encyclopedia
          </Link>

          <div className="topic-hero__meta">
            <span className="topic-hero__number">Entry {topic.number}</span>
            <span className="topic-hero__pill">{topic.category}</span>
            <span className="topic-hero__pill">{topic.difficulty}</span>
            <span className="topic-hero__time">
              <Clock size={13} />
              {topic.readingTime}
            </span>
          </div>

          <h1 className="topic-hero__title">{topic.title}</h1>
          <p className="topic-hero__lead">{topic.description}</p>

          <div className="topic-hero__actions">
            <Button
              variant={isStudied ? 'accent' : 'primary'}
              size="md"
              onClick={() => toggleTopicStudied(topic.id)}
            >
              <Check size={16} />
              {isStudied ? 'Marked as Studied' : 'Mark as Studied'}
            </Button>

            <Button to={`/studio?topic=${aiTutorQuery}`} variant="secondary" size="md">
              <Sparkles size={16} />
              Ask SYNAPSE AI about this
            </Button>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container container--narrow topic-body-layout">
          {/* Visual Motif & Key Concepts */}
          <aside className="topic-summary-panel">
            <div className="topic-summary-panel__plate">
              <ScientificPlate motif={topic.motif} variant="motif" />
            </div>
            <div className="topic-summary-panel__concepts">
              <h2 className="topic-summary-panel__heading">Key Concepts</h2>
              <ul className="concept-list">
                {topic.keyConcepts.map((concept) => (
                  <li key={concept}>{concept}</li>
                ))}
              </ul>
            </div>
          </aside>

          {/* Detailed Editorial Explanation */}
          <article className="topic-prose">
            {topic.detailedExplanation.map((section) => (
              <section key={section.heading} className="topic-prose__section">
                <h2 className="topic-prose__heading">{section.heading}</h2>
                <p className="topic-prose__paragraph">{section.body}</p>
              </section>
            ))}
          </article>

          {/* Practical Examples Accordion */}
          <section className="topic-examples" aria-labelledby="practical-examples-heading">
            <span className="eyebrow">Applied Context</span>
            <h2 id="practical-examples-heading" className="topic-examples__title">
              Practical Examples
            </h2>
            <div className="examples-accordion">
              {topic.practicalExamples.map((example, idx) => {
                const isOpen = openExampleIdx === idx;
                return (
                  <div key={example.title} className="accordion-item">
                    <button
                      type="button"
                      className="accordion-item__trigger"
                      aria-expanded={isOpen}
                      onClick={() => setOpenExampleIdx(isOpen ? -1 : idx)}
                    >
                      <span>{example.title}</span>
                      {isOpen ? <ChevronUp size={17} /> : <ChevronDown size={17} />}
                    </button>
                    {isOpen && (
                      <div className="accordion-item__panel">
                        <p>{example.detail}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* Related Topics */}
          {related.length > 0 && (
            <section className="topic-related">
              <h2 className="topic-related__title">Connected Disciplines</h2>
              <div className="topic-related__grid">
                {related.map((item) => (
                  <Link key={item.id} to={`/explore/${item.id}`} className="related-chip">
                    <span className="related-chip__num">{item.number}</span>
                    <div>
                      <div className="related-chip__title">{item.title}</div>
                      <div className="related-chip__meta">
                        {item.category} · {item.difficulty}
                      </div>
                    </div>
                    <ArrowRight size={15} className="related-chip__arrow" />
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* Previous / Next Navigation */}
          <nav className="topic-pager" aria-label="Topic pagination">
            {navigation.previous ? (
              <Link to={`/explore/${navigation.previous.id}`} className="topic-pager__link">
                <span className="topic-pager__dir">
                  <ArrowLeft size={14} /> Previous Topic
                </span>
                <span className="topic-pager__name">{navigation.previous.title}</span>
              </Link>
            ) : (
              <div />
            )}

            {navigation.next ? (
              <Link
                to={`/explore/${navigation.next.id}`}
                className="topic-pager__link topic-pager__link--next"
              >
                <span className="topic-pager__dir">
                  Next Topic <ArrowRight size={14} />
                </span>
                <span className="topic-pager__name">{navigation.next.title}</span>
              </Link>
            ) : (
              <div />
            )}
          </nav>
        </div>
      </section>
    </div>
  );
}
