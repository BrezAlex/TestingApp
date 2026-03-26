import { useState, useMemo, useEffect } from 'react';
import questionsData from '../data/БазаВопросов.json';
import { TEST_CONFIG, TEST_MODES } from '../constants';

// ============================================================================
// Функция перемешивания Фишера-Йетса
// ============================================================================
export function shuffleArray(array) {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

// ============================================================================
// Функция естественной сортировки строк с числами (1, 2, 3, 10, 11...)
// ============================================================================
export function naturalSort(a, b) {
  // Извлекаем номер раздела из строки (например, "1. Общие механизмы")
  const extractNumber = (str) => {
    const match = str.match(/^\d+/);
    return match ? parseInt(match[0], 10) : 0;
  };
  
  const numA = extractNumber(a);
  const numB = extractNumber(b);
  
  // Если номера совпадают - сортируем по алфавиту
  if (numA === numB) {
    return a.localeCompare(b, 'ru-RU', { sensitivity: 'base' });
  }
  
  return numA - numB;
}

// ============================================================================
// Хук useTest — основная логика тестирования
// ============================================================================
export function useTest() {
  // --- Состояния ---
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState({});
  const [isPracticeMode, setIsPracticeMode] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [currentSection, setCurrentSection] = useState(null);
  const [practiceQuestionCount, setPracticeQuestionCount] = useState(null);

  // --- Вычисляемые значения ---
  
  // Получаем список уникальных разделов с ЕСТЕСТВЕННОЙ сортировкой
  const sections = useMemo(() => {
    const unique = [...new Set(questionsData.map(q => q.Раздел))];
    return unique.filter(Boolean).sort(naturalSort);
  }, []);

  // Статистика по разделам (из localStorage)
  const getSectionStats = () => {
    try {
      const history = JSON.parse(localStorage.getItem('testingApp_history') || '[]');
      const stats = {};
      
      sections.forEach(section => {
        const sectionTests = history.filter(h => h.section === section);
        const totalTests = sectionTests.length;
        const passedTests = sectionTests.filter(h => h.passed).length;
        
        // Считаем общий процент правильных ответов
        let totalQuestions = 0;
        let correctAnswers = 0;
        sectionTests.forEach(test => {
          totalQuestions += test.total || 0;
          correctAnswers += test.correct || 0;
        });
        
        const accuracy = totalQuestions > 0 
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
    } catch (e) {
      return {};
    }
  };

  // --- Вспомогательные функции ---

  // Получаем текущий вопрос
  const getCurrentQuestion = () => {
    return questions[currentIndex];
  };

  // eslint-disable-next-line no-unused-vars
  const isAnswered = () => {
    return userAnswers[currentIndex] !== undefined;
  };

  // eslint-disable-next-line no-unused-vars
  const getSelectedAnswer = () => {
    return userAnswers[currentIndex];
  };

  // Получаем вопросы по разделу
  const getQuestionsBySection = (sectionName) => {
    return questionsData.filter(q => q.Раздел === sectionName);
  };

  // --- Методы ---

  // Запуск экзамена (14 случайных вопросов из всей базы)
  const startExam = () => {
    const shuffled = shuffleArray(questionsData);
    setQuestions(shuffled.slice(0, TEST_CONFIG.EXAM_QUESTION_COUNT));
    resetTest(TEST_MODES.EXAM);
    setCurrentSection(null);
    setPracticeQuestionCount(null);
  };

  // Запуск тренировки по разделу с выбором количества вопросов
  const startPractice = (sectionName, questionCount = null) => {
    const filtered = getQuestionsBySection(sectionName);
    const shuffled = shuffleArray(filtered);
    
    // Если указано количество - берём только N вопросов, иначе все
    setQuestions(questionCount ? shuffled.slice(0, questionCount) : shuffled);
    resetTest(TEST_MODES.PRACTICE);
    setCurrentSection(sectionName);
    setPracticeQuestionCount(questionCount);
  };

  const resetTest = (mode) => {
    setCurrentIndex(0);
    setUserAnswers({});
    setIsPracticeMode(mode === TEST_MODES.PRACTICE);
    setShowHint(false);
  };

  // Выбор ответа на вопрос
  const handleAnswerSelect = (answer) => {
    // В режиме практики блокируем после первого ответа
    if (isPracticeMode && userAnswers[currentIndex] !== undefined) {
      return;
    }
    
    setUserAnswers(prev => ({
      ...prev,
      [currentIndex]: answer
    }));
  };

  // Переход к следующему вопросу
  const goToNext = () => {
    setShowHint(false);
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
    }
  };

  // Переход к предыдущему вопросу
  const goToPrevious = () => {
    setShowHint(false);
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    }
  };

  // Подсчёт результатов тестирования
  const calculateResults = () => {
    let correct = 0;
    questions.forEach((q, i) => {
      if (userAnswers[i] === q.ПравильныйОтвет) {
        correct++;
      }
    });
    
    const percent = Math.round((correct / questions.length) * 100);
    const passed = percent >= TEST_CONFIG.PASSING_PERCENT;
    
    return {
      correct,
      total: questions.length,
      percent,
      passed,
      section: currentSection,
      mode: isPracticeMode ? TEST_MODES.PRACTICE : TEST_MODES.EXAM,
      date: new Date().toISOString()
    };
  };

  // --- Горячие клавиши ---
  useEffect(() => {
  const handleKeyPress = (e) => {
    // Игнорируем нажатия, если фокус в поле ввода
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
      return;
    }

    // Цифры 1-6 для выбора ответа
    if (e.key >= '1' && e.key <= '6') {
      const index = parseInt(e.key) - 1;
      const currentQ = getCurrentQuestion();
      
      // Проверяем, что индекс в пределах количества вариантов
      if (currentQ && currentQ.ВариантыОтветов && index < currentQ.ВариантыОтветов.length) {
        handleAnswerSelect(currentQ.ВариантыОтветов[index]);
      }
    }
    
    // Стрелки для навигации
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goToNext();
    }
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goToPrevious();
    }
    
    // Enter для перехода к следующему вопросу
    if (e.key === 'Enter' && isAnswered()) {
      e.preventDefault();
      goToNext();
    }
  };

  window.addEventListener('keydown', handleKeyPress);
  return () => window.removeEventListener('keydown', handleKeyPress);
  // eslint-disable-next-line react-hooks/exhaustive-deps
}, [currentIndex, questions.length, isPracticeMode]);

  // --- Возвращаемый интерфейс ---
  return {
    // Данные
    questions,
    currentIndex,
    sections,
    currentQuestion: getCurrentQuestion(),
    currentSection,
    practiceQuestionCount,

    // Состояния
    isPracticeMode,
    showHint,
    setShowHint,
    userAnswers,

    // Методы
    startExam,
    startPractice,
    handleAnswerSelect,
    goToNext,
    goToPrevious,
    calculateResults,
    isAnswered,
    getSelectedAnswer,
    setCurrentIndex,
    getQuestionsBySection,
    getSectionStats
  };
}