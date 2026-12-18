import { Link } from 'react-router-dom';
import { ArrowUpRight, Check, Clock } from 'lucide-react';
import ScientificPlate from './ScientificPlate.jsx';
import './TopicCard.css';

export default function TopicCard({ topic, isStudied = false, showMotif = true }) {
  return (
    <article className="topic-card">
      {showMotif && <ScientificPlate motif={topic.motif} variant="motif" />}

      <div className="topic-card__body">
        <div className="topic-card__meta">
          <span className="topic-card__number">{topic.number}</span>
          <span className="topic-card__category">{topic.category}</span>
          {isStudied && (
            <span className="topic-card__studied" title="Marked as studied">
              <Check size={12} strokeWidth={2.4} />
              Studied
            </span>
          )}
        </div>

        <h3 className="topic-card__title">
          <Link to={`/explore/${topic.id}`} className="topic-card__title-link">
            {topic.title}
          </Link>
        </h3>

        <p className="topic-card__description">{topic.description}</p>

        <div className="topic-card__footer">
          <div className="topic-card__tags">
            <span className={`topic-card__difficulty topic-card__difficulty--${topic.difficulty.toLowerCase()}`}>
              {topic.difficulty}
            </span>
            <span className="topic-card__time">
              <Clock size={12} />
              {topic.readingTime}
            </span>
          </div>

          <Link to={`/explore/${topic.id}`} className="topic-card__explore">
            Explore
            <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>
    </article>
  );
}
