import { useCallback, useEffect, useState } from 'react';
import { Award, Check, RotateCcw, Sparkles } from 'lucide-react';
import Button from '../components/Button.jsx';
import QuizCard from '../components/QuizCard.jsx';
import LoadingState from '../components/LoadingState.jsx';
import ErrorState from '../components/ErrorState.jsx';
import {
  extractApiErrorMessage,
  fetchQuizQuestions,
  generateAiQuiz
} from '../services/api.js';
import { useLearningProgress } from '../hooks/useLearningProgress.js';
import './Quiz.css';

const QUIZ_CATEGORIES = [
  'All',
  'AI Fundamentals',
  'Machine Learning',
  'Neural Networks',
  'Deep Learning',
  'Generative AI'
];

const AI_CATEGORIES = [
  'AI Fundamentals',
  'Machine Learning',
  'Neural Networks',
  'Deep Learning',
  'Generative AI'
];

function getPerformanceMessage(percentage) {
  if (percentage >= 90) {
    return 'Exceptional command of the material. Your grasp of core mechanisms and nuances is publication-ready.';
  }
  if (percentage >= 75) {
    return 'Strong conceptual fluency. Review the few nuanced edge cases in the explanations to solidify mastery.';
  }
  if (percentage >= 50) {
    return 'Solid foundation. Revisiting the corresponding entries in Explore AI or asking SYNAPSE AI for worked examples will sharpen these concepts.';
  }
  return 'A useful diagnostic baseline. Spend some time in the encyclopedia and AI Studio, then retake this assessment to track your growth.';
}

export default function Quiz() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [isFinished, setIsFinished] = useState(false);

  const [loading, setLoading] = useState(true);
  const [isGeneratingAi, setIsGeneratingAi] = useState(false);
  const [error, setError] = useState('');
  const [aiError, setAiError] = useState('');
  const [quizSourceLabel, setQuizSourceLabel] = useState('Curated Assessment');

  const { recordQuizAttempt } = useLearningProgress();

  const loadCuratedQuiz = useCallback(async (category = 'All') => {
    setLoading(true);
    setError('');
    setAiError('');
    try {
      const params = category !== 'All' ? { category } : {};
      const res = await fetchQuizQuestions(params);
      setQuestions(res.questions || []);
      setCurrentIndex(0);
      setAnswers({});
      setIsFinished(false);
      setQuizSourceLabel('Curated Assessment');
    } catch (err) {
      setError(extractApiErrorMessage(err, 'Unable to load quiz questions.'));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadCuratedQuiz(selectedCategory);
  }, [loadCuratedQuiz, selectedCategory]);

  const handleGenerateAiQuiz = async () => {
    const targetCategory =
      selectedCategory === 'All' ? 'AI Fundamentals' : selectedCategory;
    setIsGeneratingAi(true);
    setAiError('');

    try {
      const res = await generateAiQuiz({
        category: targetCategory,
        difficulty: 'Intermediate',
        count: 5
      });
      setQuestions(res.questions || []);
      setCurrentIndex(0);
      setAnswers({});
      setIsFinished(false);
      setQuizSourceLabel(`Gemini Generated · ${targetCategory}`);
    } catch (err) {
      setAiError(
        extractApiErrorMessage(
          err,
          'Unable to generate an AI quiz right now. You can continue using the curated assessment.'
        )
      );
    } finally {
      setIsGeneratingAi(false);
    }
  };

  const currentQuestion = questions[currentIndex];
  const selectedOption = currentQuestion ? answers[currentQuestion.id] ?? null : null;

  const handleSelectOption = (optionIndex) => {
    if (!currentQuestion || selectedOption !== null) return;
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: optionIndex
    }));
  };

  const correctCount = questions.reduce((sum, q) => {
    return answers[q.id] === q.correctIndex ? sum + 1 : sum;
  }, 0);

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      const percentage = questions.length
        ? Math.round((correctCount / questions.length) * 100)
        : 0;
      recordQuizAttempt({
        category: selectedCategory === 'All' ? 'Mixed Disciplines' : selectedCategory,
        score: correctCount,
        total: questions.length,
        percentage
      });
      setIsFinished(true);
    }
  };

  const handleRestartQuiz = () => {
    setCurrentIndex(0);
    setAnswers({});
    setIsFinished(false);
  };

  const progressPercentage = questions.length
    ? Math.round(((currentIndex + (isFinished ? 1 : 0)) / questions.length) * 100)
    : 0;
  const finalPercentage = questions.length
    ? Math.round((correctCount / questions.length) * 100)
    : 0;

  return (
    <div className="page-enter">
      <section className="quiz-header section--secondary">
        <div className="container">
          <div className="quiz-header__grid">
            <div>
              <span className="eyebrow">Self-Assessment</span>
              <h1 className="quiz-header__title">AI Knowledge Quiz</h1>
              <p className="quiz-header__subtitle">
                Test your understanding across AI fundamentals, machine learning, neural
                networks, deep architectures, and generative systems with immediate explanations.
              </p>
            </div>

            <div className="quiz-ai-box">
              <div className="quiz-ai-box__label">Optional Gemini Mode</div>
              <p className="quiz-ai-box__desc">
                Generate 5 fresh multiple-choice questions for{' '}
                <strong>
                  {selectedCategory === 'All' ? 'AI Fundamentals' : selectedCategory}
                </strong>{' '}
                via the backend Gemini service.
              </p>
              <Button
                variant="accent"
                size="sm"
                onClick={handleGenerateAiQuiz}
                disabled={isGeneratingAi || loading}
              >
                <Sparkles size={14} />
                {isGeneratingAi ? 'Generating via Gemini...' : 'Generate AI Quiz'}
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container container--narrow">
          {/* Category Filter */}
          <div className="quiz-categories" role="group" aria-label="Quiz categories">
            {QUIZ_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                disabled={isGeneratingAi}
                onClick={() => setSelectedCategory(category)}
                className={`filter-pill ${
                  selectedCategory === category ? 'filter-pill--active' : ''
                }`}
              >
                {category === 'All' ? 'All Categories' : category}
              </button>
            ))}
          </div>

          {aiError && (
            <div className="quiz-ai-error">
              <ErrorState title="AI Quiz Generation Unavailable" message={aiError} />
            </div>
          )}

          {loading || isGeneratingAi ? (
            <LoadingState
              label={
                isGeneratingAi
                  ? 'Generating and validating Gemini quiz questions...'
                  : 'Loading quiz questions...'
              }
            />
          ) : error ? (
            <ErrorState
              title="Unable to load quiz"
              message={error}
              onRetry={() => loadCuratedQuiz(selectedCategory)}
            />
          ) : questions.length === 0 ? (
            <div className="quiz-empty">
              <h3>No questions available for this category</h3>
              <Button variant="secondary" size="sm" onClick={() => setSelectedCategory('All')}>
                View all categories
              </Button>
            </div>
          ) : isFinished ? (
            <div className="quiz-results">
              <div className="quiz-results__badge">
                <Award size={20} />
                <span>Assessment Complete · {quizSourceLabel}</span>
              </div>

              <h2 className="quiz-results__score">{finalPercentage}%</h2>
              <p className="quiz-results__summary">
                You answered <strong>{correctCount}</strong> out of{' '}
                <strong>{questions.length}</strong> questions correctly.
              </p>

              <p className="quiz-results__message">{getPerformanceMessage(finalPercentage)}</p>

              <div className="quiz-results__stats">
                <div className="quiz-stat">
                  <span className="quiz-stat__value">{questions.length}</span>
                  <span className="quiz-stat__label">Total Questions</span>
                </div>
                <div className="quiz-stat">
                  <span className="quiz-stat__value">{correctCount}</span>
                  <span className="quiz-stat__label">Correct Answers</span>
                </div>
                <div className="quiz-stat">
                  <span className="quiz-stat__value">{finalPercentage}%</span>
                  <span className="quiz-stat__label">Final Percentage</span>
                </div>
              </div>

              <div className="quiz-results__review">
                <h3>Question Breakdown</h3>
                <ul className="quiz-review-list">
                  {questions.map((q, idx) => {
                    const userCorrect = answers[q.id] === q.correctIndex;
                    return (
                      <li key={q.id} className="quiz-review-item">
                        <span
                          className={`quiz-review-item__status ${
                            userCorrect
                              ? 'quiz-review-item__status--ok'
                              : 'quiz-review-item__status--miss'
                          }`}
                        >
                          {userCorrect ? <Check size={14} /> : '×'}
                        </span>
                        <div>
                          <div className="quiz-review-item__q">
                            {idx + 1}. {q.question}
                          </div>
                          <div className="quiz-review-item__ans">
                            Correct answer: {q.options[q.correctIndex]}
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="quiz-results__actions">
                <Button variant="primary" size="md" onClick={handleRestartQuiz}>
                  <RotateCcw size={15} />
                  Restart Quiz
                </Button>
                <Button
                  variant="secondary"
                  size="md"
                  onClick={() =>
                    loadCuratedQuiz(
                      AI_CATEGORIES.includes(selectedCategory) ? selectedCategory : 'All'
                    )
                  }
                >
                  Load Curated Questions
                </Button>
                <Button to="/studio" variant="ghost" size="md">
                  Review Concepts in AI Studio
                </Button>
              </div>
            </div>
          ) : (
            <div className="quiz-stage">
              <div className="quiz-statusbar">
                <span className="quiz-statusbar__source">{quizSourceLabel}</span>
                <span className="quiz-statusbar__score">
                  Score: <strong>{correctCount}</strong> / {questions.length}
                </span>
              </div>

              <div
                className="quiz-progress-track"
                role="progressbar"
                aria-valuenow={progressPercentage}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <div
                  className="quiz-progress-fill"
                  style={{
                    width: `${Math.round(((currentIndex + 1) / questions.length) * 100)}%`
                  }}
                />
              </div>

              <QuizCard
                question={currentQuestion}
                questionIndex={currentIndex}
                totalQuestions={questions.length}
                selectedOption={selectedOption}
                onSelectOption={handleSelectOption}
                onNext={handleNext}
                isLast={currentIndex === questions.length - 1}
              />
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
