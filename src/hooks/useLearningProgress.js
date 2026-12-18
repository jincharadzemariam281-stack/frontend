import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'synapse_learning_ledger_v1';

const DEFAULT_PROGRESS = {
  studiedTopicIds: [],
  quizAttempts: [],
  aiQuestionsAsked: 0
};

function loadProgress() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw);
    return {
      studiedTopicIds: Array.isArray(parsed.studiedTopicIds) ? parsed.studiedTopicIds : [],
      quizAttempts: Array.isArray(parsed.quizAttempts) ? parsed.quizAttempts : [],
      aiQuestionsAsked: Number.isFinite(parsed.aiQuestionsAsked) ? parsed.aiQuestionsAsked : 0
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function useLearningProgress() {
  const [progress, setProgress] = useState(loadProgress);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [progress]);

  const toggleTopicStudied = useCallback((topicId) => {
    setProgress((prev) => {
      const exists = prev.studiedTopicIds.includes(topicId);
      const studiedTopicIds = exists
        ? prev.studiedTopicIds.filter((id) => id !== topicId)
        : [...prev.studiedTopicIds, topicId];
      return { ...prev, studiedTopicIds };
    });
  }, []);

  const recordQuizAttempt = useCallback(({ category, score, total, percentage }) => {
    setProgress((prev) => ({
      ...prev,
      quizAttempts: [
        {
          id: `${Date.now()}`,
          category,
          score,
          total,
          percentage,
          completedAt: new Date().toISOString()
        },
        ...prev.quizAttempts
      ].slice(0, 15)
    }));
  }, []);

  const incrementAiSessions = useCallback(() => {
    setProgress((prev) => ({
      ...prev,
      aiQuestionsAsked: prev.aiQuestionsAsked + 1
    }));
  }, []);

  const resetProgress = useCallback(() => {
    setProgress(DEFAULT_PROGRESS);
  }, []);

  return {
    progress,
    toggleTopicStudied,
    recordQuizAttempt,
    incrementAiSessions,
    resetProgress
  };
}
