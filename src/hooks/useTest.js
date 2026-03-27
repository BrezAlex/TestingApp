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
  const extractNumber = (str) => {
    const match = str.match(/^\d+/);
    return match ? parseInt(match[0], 10) : 0;
  };
  const numA = extractNumber(a);
  const numB = extractNumber(b);
  if (numA === numB) {
    return a.localeCompare(b, 'ru-RU', { sensitivity: 'base' });
  }
  return numA - numB;
}

// ============================================================================
// Хук useTest — основная логика тестирования
// ============================================================================
export function useTest() {
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState({});
  const [isPracticeMode, setIsPracticeMode] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [currentSection, setCurrentSection] = useState(null);
  const [practiceQuestionCount, setPracticeQuestionCount] = useState(null);
  const [testMode, setTestMode] = useState(TEST_MODES.EXAM);

  const sections = useMemo(() => {
    const unique = [...new Set(questionsData.map(q => q.Раздел))];
    return unique.filter(Boolean).sort(naturalSort);
  }, []);

  const getCurrentQuestion = () => questions[currentIndex];

  const isAnswered = () => userAnswers[currentIndex] !== undefined;

  // eslint-disable-next-line no-unused-vars
  const getSelectedAnswer = () => userAnswers[currentIndex];

  const getQuestionsBySection = (sectionName) =>
    questionsData.filter(q => q.Раздел === sectionName);

  // Запуск экзамена
  const startExam = () => {
    const shuffled = shuffleArray(questionsData);
    setQuestions(shuffled.slice(0, TEST_CONFIG.EXAM_QUESTION_COUNT));
    resetTest(TEST_MODES.EXAM);
    setCurrentSection(null);
    setPracticeQuestionCount(null);
    setTestMode(TEST_MODES.EXAM);
  };

  // Запуск тренировки по разделу
  const startPractice = (sectionName, questionCount = null) => {
    const filtered = getQuestionsBySection(sectionName);
    const shuffled = shuffleArray(filtered);
    setQuestions(questionCount ? shuffled.slice(0, questionCount) : shuffled);
    resetTest(TEST_MODES.PRACTICE);
    setCurrentSection(sectionName);
    setPracticeQuestionCount(questionCount);
    setTestMode(TEST_MODES.PRACTICE);
  };

  // Запуск тренировки по избранному
  const startFavorites = (favoriteIds) => {
    const filtered = questionsData.filter(q => favoriteIds.includes(q.ID));
    const shuffled = shuffleArray(filtered);
    setQuestions(shuffled);
    resetTest(TEST_MODES.FAVORITES);
    setCurrentSection(null);
    setPracticeQuestionCount(null);
    setTestMode(TEST_MODES.FAVORITES);
  };

  // Запуск работы над ошибками
  const startMistakes = (mistakeIds) => {
    const filtered = questionsData.filter(q => mistakeIds.includes(q.ID));
    const shuffled = shuffleArray(filtered);
    setQuestions(shuffled);
    resetTest(TEST_MODES.MISTAKES);
    setCurrentSection(null);
    setPracticeQuestionCount(null);
    setTestMode(TEST_MODES.MISTAKES);
  };

  const resetTest = (mode) => {
    setCurrentIndex(0);
    setUserAnswers({});
    setIsPracticeMode(
      mode === TEST_MODES.PRACTICE ||
      mode === TEST_MODES.FAVORITES ||
      mode === TEST_MODES.MISTAKES
    );
    setShowHint(false);
  };

  const handleAnswerSelect = (answer) => {
    if (isPracticeMode && userAnswers[currentIndex] !== undefined) return;
    setUserAnswers(prev => ({ ...prev, [currentIndex]: answer }));
  };

  const goToNext = () => {
    setShowHint(false);
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
    }
  };

  const goToPrevious = () => {
    setShowHint(false);
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    }
  };

  // Подсчёт результатов — возвращает также массив ID неправильных ответов
  const calculateResults = () => {
    let correct = 0;
    const mistakeIds = [];

    questions.forEach((q, i) => {
      if (userAnswers[i] === q.ПравильныйОтвет) {
        correct++;
      } else if (userAnswers[i] !== undefined) {
        // В ошибки только если ответ был дан, но неверный
        mistakeIds.push(q.ID);
      }
      // Пропущенные вопросы (undefined) не считаются ошибкой
    });

    const percent = Math.round((correct / questions.length) * 100);
    const passed = percent >= TEST_CONFIG.PASSING_PERCENT;

    return {
      correct,
      total: questions.length,
      percent,
      passed,
      section: currentSection,
      mode: testMode,
      date: new Date().toISOString(),
      mistakeIds,
      // Для разбора ошибок — полные данные по каждому вопросу
      questionsReview: questions.map((q, i) => ({
        question: q,
        userAnswer: userAnswers[i] || null,
        isCorrect: userAnswers[i] === q.ПравильныйОтвет
      }))
    };
  };

  // Горячие клавиши
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

      if (e.key >= '1' && e.key <= '6') {
        const index = parseInt(e.key) - 1;
        const currentQ = getCurrentQuestion();
        if (currentQ?.ВариантыОтветов && index < currentQ.ВариантыОтветов.length) {
          handleAnswerSelect(currentQ.ВариантыОтветов[index]);
        }
      }

      if (e.key === 'ArrowRight') { e.preventDefault(); goToNext(); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); goToPrevious(); }
      if (e.key === 'Enter' && isAnswered()) { e.preventDefault(); goToNext(); }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentIndex, questions.length, isPracticeMode]);

  return {
    questions,
    currentIndex,
    sections,
    currentQuestion: getCurrentQuestion(),
    currentSection,
    practiceQuestionCount,
    testMode,

    isPracticeMode,
    showHint,
    setShowHint,
    userAnswers,

    startExam,
    startPractice,
    startFavorites,
    startMistakes,
    handleAnswerSelect,
    goToNext,
    goToPrevious,
    calculateResults,
    isAnswered,
    getSelectedAnswer,
    setCurrentIndex,
    getQuestionsBySection,
  };
}
