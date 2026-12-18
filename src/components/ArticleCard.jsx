import { Link } from 'react-router-dom';
import { ArrowRight, Clock } from 'lucide-react';
import ScientificPlate from './ScientificPlate.jsx';
import './ArticleCard.css';

export default function ArticleCard({ article, onSelect }) {
  return (
    <article className="article-card">
      <ScientificPlate motif={article.motif} variant="motif" />

      <div className="article-card__body">
        <div className="article-card__meta">
          <span className="article-card__category">{article.category}</span>
          <span className="article-card__time">
            <Clock size={12} />
            {article.readingTime}
          </span>
        </div>

        <h3 className="article-card__title">
          {onSelect ? (
            <button type="button" className="article-card__title-btn" onClick={() => onSelect(article)}>
              {article.title}
            </button>
          ) : (
            <Link to={`/discover/${article.id}`}>{article.title}</Link>
          )}
        </h3>

        <p className="article-card__summary">{article.summary}</p>

        <div className="article-card__footer">
          <span className="article-card__source">{article.sourceLabel}</span>
          {onSelect ? (
            <button type="button" className="article-card__read" onClick={() => onSelect(article)}>
              Read dispatch
              <ArrowRight size={14} />
            </button>
          ) : (
            <Link to={`/discover/${article.id}`} className="article-card__read">
              Read dispatch
              <ArrowRight size={14} />
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
