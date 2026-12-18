import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { RotateCcw, Send, SlidersHorizontal, Sparkles, Trash2 } from 'lucide-react';
import Button from '../components/Button.jsx';
import ChatMessage from '../components/ChatMessage.jsx';
import LoadingState from '../components/LoadingState.jsx';
import ErrorState from '../components/ErrorState.jsx';
import { extractApiErrorMessage, sendAiChat } from '../services/api.js';
import { useLearningProgress } from '../hooks/useLearningProgress.js';
import './AIStudio.css';

const LEARNING_LEVELS = [
  { value: 'beginner', label: 'Beginner' },
  { value: 'intermediate', label: 'Intermediate' },
  { value: 'advanced', label: 'Advanced' }
];

const RESPONSE_STYLES = [
  { value: 'simple', label: 'Simple explanation' },
  { value: 'detailed', label: 'Detailed explanation' },
  { value: 'step-by-step', label: 'Step-by-step' },
  { value: 'scientific', label: 'Scientific explanation' }
];

const SUGGESTED_PROMPTS = [
  'Explain neural networks simply.',
  'What is the difference between AI and machine learning?',
  'How does deep learning work?',
  'Explain backpropagation.',
  'What are large language models?',
  'Give me an example of supervised learning.'
];

export default function AIStudio() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [level, setLevel] = useState('intermediate');
  const [style, setStyle] = useState('detailed');
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([]);
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState('');
  const [lastFailedPrompt, setLastFailedPrompt] = useState('');

  const messagesEndRef = useRef(null);
  const { incrementAiSessions } = useLearningProgress();

  useEffect(() => {
    const prefilledTopic = searchParams.get('topic');
    if (prefilledTopic) {
      setInput(prefilledTopic);
      setSearchParams({}, { replace: true });
    }
  }, [searchParams, setSearchParams]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isSending]);

  const submitMessage = async (promptText) => {
    const trimmed = promptText.trim();
    if (!trimmed || isSending) return;

    setError('');
    setLastFailedPrompt('');

    const historyPayload = messages.map((msg) => ({
      role: msg.role,
      text: msg.text
    }));

    const userMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: trimmed
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsSending(true);

    try {
      const response = await sendAiChat({
        message: trimmed,
        level,
        style,
        history: historyPayload
      });

      const assistantMessage = {
        id: `model-${Date.now()}`,
        role: 'model',
        text: response.reply,
        level,
        style
      };

      setMessages((prev) => [...prev, assistantMessage]);
      incrementAiSessions();
    } catch (err) {
      setError(
        extractApiErrorMessage(
          err,
          'SYNAPSE AI could not generate a response right now. Please try again.'
        )
      );
      setLastFailedPrompt(trimmed);
    } finally {
      setIsSending(false);
    }
  };

  const handleFormSubmit = (event) => {
    event.preventDefault();
    submitMessage(input);
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      submitMessage(input);
    }
  };

  const handleClearConversation = () => {
    setMessages([]);
    setError('');
    setLastFailedPrompt('');
  };

  const handleRetryLast = () => {
    if (!lastFailedPrompt) return;
    // Remove the trailing failed user message before retrying cleanly
    setMessages((prev) => prev.slice(0, -1));
    submitMessage(lastFailedPrompt);
  };

  return (
    <div className="page-enter">
      <section className="studio-header section--secondary">
        <div className="container">
          <div className="studio-header__inner">
            <div>
              <span className="eyebrow">Interactive AI Tutor</span>
              <h1 className="studio-header__title">SYNAPSE AI Studio</h1>
              <p className="studio-header__subtitle">
                Ask questions about artificial intelligence, neural architectures, mathematics,
                and emerging research. Adapt depth and pedagogical format to match your background.
              </p>
            </div>
            {messages.length > 0 && (
              <Button variant="secondary" size="sm" onClick={handleClearConversation}>
                <Trash2 size={14} />
                Clear conversation
              </Button>
            )}
          </div>
        </div>
      </section>

      <section className="section studio-workspace-section">
        <div className="container studio-layout">
          {/* Sidebar Controls */}
          <aside className="studio-sidebar" aria-label="Tutor configuration">
            <div className="studio-panel">
              <div className="studio-panel__header">
                <SlidersHorizontal size={15} />
                <h2>Pedagogical Controls</h2>
              </div>

              <div className="studio-control-group">
                <label className="studio-control-label" htmlFor="learning-level-group">
                  Learning Level
                </label>
                <div id="learning-level-group" className="studio-option-grid" role="group">
                  {LEARNING_LEVELS.map((item) => (
                    <button
                      key={item.value}
                      type="button"
                      onClick={() => setLevel(item.value)}
                      className={`studio-choice ${
                        level === item.value ? 'studio-choice--active' : ''
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="studio-control-group">
                <label className="studio-control-label" htmlFor="response-style-select">
                  Response Style
                </label>
                <select
                  id="response-style-select"
                  value={style}
                  onChange={(e) => setStyle(e.target.value)}
                  className="studio-select"
                >
                  {RESPONSE_STYLES.map((item) => (
                    <option key={item.value} value={item.value}>
                      {item.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="studio-panel">
              <div className="studio-panel__header">
                <Sparkles size={15} />
                <h2>Suggested Inquiries</h2>
              </div>
              <div className="suggested-prompts">
                {SUGGESTED_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    disabled={isSending}
                    onClick={() => submitMessage(prompt)}
                    className="suggested-prompt-btn"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          </aside>

          {/* Chat Thread & Composer */}
          <div className="studio-chat">
            <div className="studio-messages" aria-live="polite">
              {messages.length === 0 ? (
                <div className="studio-empty">
                  <span className="eyebrow">Ready to Explore</span>
                  <h2>Start a guided inquiry with SYNAPSE AI</h2>
                  <p>
                    Select your learning level and explanation style on the left, choose a
                    suggested question, or ask anything about machine learning and computational
                    science below.
                  </p>
                </div>
              ) : (
                messages.map((msg) => <ChatMessage key={msg.id} message={msg} />)
              )}

              {isSending && (
                <div className="studio-loading">
                  <LoadingState label="SYNAPSE AI is composing an explanation..." compact />
                </div>
              )}

              {error && (
                <div className="studio-error">
                  <ErrorState
                    title="Unable to reach SYNAPSE AI"
                    message={error}
                    onRetry={lastFailedPrompt ? handleRetryLast : undefined}
                    retryLabel="Retry prompt"
                  />
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            <form className="studio-composer" onSubmit={handleFormSubmit}>
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask a question about AI, neural networks, backpropagation, or transformers..."
                aria-label="Message SYNAPSE AI"
                rows={2}
                maxLength={2500}
                disabled={isSending}
                className="studio-composer__input"
              />
              <div className="studio-composer__footer">
                <span className="studio-composer__hint">
                  Enter to send · Shift+Enter for new line · Powered via backend Gemini proxy
                </span>
                <div className="studio-composer__actions">
                  {messages.length > 0 && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={handleClearConversation}
                      disabled={isSending}
                    >
                      <RotateCcw size={14} />
                      Reset
                    </Button>
                  )}
                  <Button
                    type="submit"
                    variant="primary"
                    size="sm"
                    disabled={isSending || !input.trim()}
                  >
                    <Send size={14} />
                    {isSending ? 'Thinking...' : 'Send'}
                  </Button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
