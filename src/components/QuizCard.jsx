import { ArrowRight, CircleCheck, CircleX } from 'lucide-react';
import Button from './Button.jsx';
import './QuizCard.css';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

export default function QuizCard({
  question,
  questionIndex,
  totalQuestions,
  selectedOption,
  onSelectOption,
  onNext,
  isLast
}) {
  const isAnswered = selectedOption !== null && selectedOption !== undefined;
  const isCorrect = isAnswered && selectedOption === question.correctIndex;

  return (
    <div className="quiz-card">
      <div className="quiz-card__header">
        <span className="quiz-card__category">{question.category}</span>
        <span className="quiz-card__difficulty">
          {question.difficulty}
          {question.generatedByAI ? ' · AI Generated' : ''}
        </span>
      </div>

      <h2 className="quiz-card__question">
        <span className="quiz-card__qnum">Q{questionIndex + 1}.</span> {question.question}
      </h2>

      <div className="quiz-card__options" role="radiogroup" aria-label={`Question ${questionIndex + 1} options`}>
        {question.options.map((option, idx) => {
          let stateClass = '';
          if (isAnswered) {
            if (idx === question.correctIndex) {
              stateClass = 'quiz-option--correct';
            } else if (idx === selectedOption) {
              stateClass = 'quiz-option--incorrect';
            } else {
              stateClass = 'quiz-option--muted';
            }
          }

          return (
            <button
              key={`${question.id}-opt-${idx}`}
              type="button"
              role="radio"
              aria-checked={selectedOption === idx}
              disabled={isAnswered}
              onClick={() => onSelectOption(idx)}
              className={`quiz-option ${stateClass}`.trim()}
            >
              <span className="quiz-option__letter">{OPTION_LETTERS[idx] || idx + 1}</span>
              <span className="quiz-option__text">{option}</span>
              {isAnswered && idx === question.correctIndex && (
                <CircleCheck size={18} className="quiz-option__icon" aria-label="Correct option" />
              )}
              {isAnswered && idx === selectedOption && idx !== question.correctIndex && (
                <CircleX size={18} className="quiz-option__icon" aria-label="Incorrect selection" />
              )}
            </button>
          );
        })}
      </div>

      {isAnswered && (
        <div
          className={`quiz-card__feedback ${
            isCorrect ? 'quiz-card__feedback--correct' : 'quiz-card__feedback--incorrect'
          }`}
          role="status"
          aria-live="polite"
        >
          <div className="quiz-card__feedback-header">
            {isCorrect ? (
              <>
                <CircleCheck size={18} />
                <span>Correct Answer</span>
              </>
            ) : (
              <>
                <CircleX size={18} />
                <span>
                  Incorrect — Correct answer is {OPTION_LETTERS[question.correctIndex]}
                </span>
              </>
            )}
          </div>
          <p className="quiz-card__explanation">{question.explanation}</p>

          <div className="quiz-card__next">
            <Button variant="primary" size="md" onClick={onNext}>
              {isLast ? 'View Final Results' : 'Next Question'}
              <ArrowRight size={16} />
            </Button>
          </div>
        </div>
      )}

      {!isAnswered && (
        <p className="quiz-card__hint">
          Select one of the four options above to verify your answer and view the explanation.
        </p>
      )}

      <div className="quiz-card__progress-meta" aria-hidden="true">
        Question {questionIndex + 1} of {totalQuestions}
      </div>
    </div>
  );
}
