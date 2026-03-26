import { useState, useEffect } from 'react';

export function useLocalStorage(key, initialValue) {
  // Чтение из localStorage при инициализации
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(`Ошибка чтения localStorage (${key}):`, error);
      return initialValue;
    }
  });

  // Сохранение в localStorage при изменении
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch (error) {
      console.error(`Ошибка записи в localStorage (${key}):`, error);
    }
  }, [key, storedValue]);

  return [storedValue, setStoredValue];
}

// Хук для работы с историей тестирований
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
      // Оставляем только последние MAX_HISTORY_ITEMS записей
      return updated.slice(0, 100);
    });
    
    return newEntry;
  };

  const clearHistory = () => {
    setHistory([]);
  };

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

    // Статистика по разделам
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
        bySection[test.section].totalQuestions += test.totalQuestions || 0;
        bySection[test.section].correctAnswers += test.correctAnswers || 0;
      }
    });

    // Добавляем процент правильных ответов по разделам
    Object.keys(bySection).forEach(section => {
      const data = bySection[section];
      data.accuracy = data.totalQuestions > 0 
        ? Math.round((data.correctAnswers / data.totalQuestions) * 100) 
        : 0;
    });

    return {
      totalTests,
      averageScore,
      passedTests,
      failedTests,
      bestScore,
      bySection
    };
  };

  return { history, addTestResult, clearHistory, getStatistics };
}