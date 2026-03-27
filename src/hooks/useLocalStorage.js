import { useState, useEffect } from 'react';
import questionsData from '../data/БазаВопросов.json';

export function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(`Ошибка чтения localStorage (${key}):`, error);
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch (error) {
      console.error(`Ошибка записи в localStorage (${key}):`, error);
    }
  }, [key, storedValue]);

  return [storedValue, setStoredValue];
}

// ============================================================================
// Хук для темы
// ============================================================================
export function useTheme() {
  const [theme, setTheme] = useLocalStorage('testingApp_theme', 'dark');

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  return { theme, toggleTheme };
}

// ============================================================================
// Хук для избранного
// Предзагрузка: при первом запуске берём вопросы с Избранное:true из JSON
// ============================================================================
export function useFavorites() {
  const getInitialFavorites = () => {
    try {
      const stored = window.localStorage.getItem('testingApp_favorites');
      if (stored !== null) {
        // Уже был запуск — берём из localStorage
        return JSON.parse(stored);
      }
      // Первый запуск — предзагружаем из JSON
      const fromJson = questionsData
        .filter(q => q.Избранное === true)
        .map(q => q.ID);
      return fromJson;
    } catch {
      return [];
    }
  };

  const [favorites, setFavorites] = useState(getInitialFavorites);

  // Синхронизируем с localStorage при каждом изменении
  useEffect(() => {
    try {
      window.localStorage.setItem('testingApp_favorites', JSON.stringify(favorites));
    } catch (error) {
      console.error('Ошибка сохранения избранного:', error);
    }
  }, [favorites]);

  const toggleFavorite = (questionId) => {
    setFavorites(prev =>
      prev.includes(questionId)
        ? prev.filter(id => id !== questionId)
        : [...prev, questionId]
    );
  };

  const isFavorite = (questionId) => favorites.includes(questionId);

  const clearFavorites = () => setFavorites([]);

  return { favorites, toggleFavorite, isFavorite, clearFavorites };
}

// ============================================================================
// Хук для ошибок (работа над ошибками)
// ============================================================================
export function useMistakes() {
  const [mistakes, setMistakes] = useLocalStorage('testingApp_mistakes', []);

  // Заменяем список ошибок результатами последнего теста, а не накапливаем
  const addMistakes = (questionIds) => {
    setMistakes(questionIds);
  };

  const clearMistakes = () => setMistakes([]);

  const hasMistakes = mistakes.length > 0;

  return { mistakes, addMistakes, clearMistakes, hasMistakes };
}

// ============================================================================
// Хук для истории тестирований
// ============================================================================
export function useTestHistory() {
  const [history, setHistory] = useLocalStorage('testingApp_history', []);

  const addTestResult = (testResult) => {
    const newEntry = {
      id: Date.now(),
      date: new Date().toISOString(),
      ...testResult
    };

    setHistory(prev => {
      const updated = [newEntry, ...prev];
      return updated.slice(0, 100);
    });

    return newEntry;
  };

  const clearHistory = () => {
    setHistory([]);
  };

  // FIX: теперь статистика считается из переданного history, не из localStorage напрямую
  const getStatistics = () => {
    if (history.length === 0) {
      return {
        totalTests: 0,
        averageScore: 0,
        passedTests: 0,
        failedTests: 0,
        bestScore: 0,
        bySection: {}
      };
    }

    const totalTests = history.length;
    const scores = history.map(h => h.percent);
    const averageScore = Math.round(scores.reduce((a, b) => a + b, 0) / totalTests);
    const passedTests = history.filter(h => h.passed).length;
    const failedTests = totalTests - passedTests;
    const bestScore = Math.max(...scores);

    const bySection = {};
    history.forEach(test => {
      if (test.section) {
        if (!bySection[test.section]) {
          bySection[test.section] = {
            total: 0,
            passed: 0,
            totalQuestions: 0,
            correctAnswers: 0
          };
        }
        bySection[test.section].total += 1;
        bySection[test.section].passed += test.passed ? 1 : 0;
        bySection[test.section].totalQuestions += test.total || 0;
        bySection[test.section].correctAnswers += test.correct || 0;
      }
    });

    Object.keys(bySection).forEach(section => {
      const data = bySection[section];
      data.accuracy =
        data.totalQuestions > 0
          ? Math.round((data.correctAnswers / data.totalQuestions) * 100)
          : 0;
    });

    return { totalTests, averageScore, passedTests, failedTests, bestScore, bySection };
  };

  // FIX: getSectionStats теперь использует history из хука (не localStorage напрямую)
  const getSectionStats = (sections) => {
    const stats = {};
    sections.forEach(section => {
      const sectionTests = history.filter(h => h.section === section);
      const totalTests = sectionTests.length;
      const passedTests = sectionTests.filter(h => h.passed).length;

      let totalQuestions = 0;
      let correctAnswers = 0;
      sectionTests.forEach(test => {
        totalQuestions += test.total || 0;
        correctAnswers += test.correct || 0;
      });

      const accuracy =
        totalQuestions > 0
          ? Math.round((correctAnswers / totalQuestions) * 100)
          : 0;

      stats[section] = {
        totalTests,
        passedTests,
        accuracy,
        lastAttempt: sectionTests[0]?.date || null
      };
    });
    return stats;
  };

  return { history, addTestResult, clearHistory, getStatistics, getSectionStats };
}
