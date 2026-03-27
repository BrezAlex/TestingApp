import React, { useState, useEffect } from 'react';
import questionsData from './data/БазаВопросов';
import { APP_STATES } from './constants';
import { useTest } from './hooks/useTest';
import { useTestHistory, useFavorites, useMistakes, useTheme } from './hooks/useLocalStorage';
import Menu from './components/Menu';
import SectionList from './components/SectionList';
import QuestionCard from './components/QuestionCard';
import TestNavigation from './components/TestNavigation';
import TestResults from './components/TestResults';
import Statistics from './components/Statistics';
import InstallPrompt from './components/InstallPrompt';
import './App.css';

export default function App() {
  const [appState, setAppState] = useState(APP_STATES.MENU);
  const [lastResults, setLastResults] = useState(null);

  const test = useTest();
  const { history, addTestResult, clearHistory, getStatistics, getSectionStats } = useTestHistory();
  const { favorites, toggleFavorite, isFavorite, clearFavorites } = useFavorites();
  const { mistakes, addMistakes, clearMistakes, hasMistakes } = useMistakes();
  const { theme, toggleTheme } = useTheme();

  const handleStartExam = () => {
    test.startExam();
    setAppState(APP_STATES.TESTING);
  };

  const handleStartPractice = (sectionName, questionCount = null) => {
    test.startPractice(sectionName, questionCount);
    setAppState(APP_STATES.TESTING);
  };

  const handleStartFavorites = () => {
    if (favorites.length === 0) return;
    test.startFavorites(favorites);
    setAppState(APP_STATES.TESTING);
  };

  const handleStartMistakes = () => {
    if (mistakes.length === 0) return;
    test.startMistakes(mistakes);
    setAppState(APP_STATES.TESTING);
  };

  const handleFinishTest = () => {
    if (window.confirm('Завершить тестирование?')) {
      const results = test.calculateResults();
      setLastResults(results);
      addTestResult(results);
      if (results.mistakeIds && results.mistakeIds.length > 0) {
        addMistakes(results.mistakeIds);
      }
      setAppState(APP_STATES.RESULTS);
    }
  };

  const handleNext = () => {
    if (test.currentIndex < test.questions.length - 1) {
      test.goToNext();
    } else {
      handleFinishTest();
    }
  };

  const handleViewStatistics = () => setAppState(APP_STATES.STATISTICS);

  const handleBackToMenu = () => {
    setAppState(APP_STATES.MENU);
    setLastResults(null);
  };

  const sectionStats = getSectionStats(test.sections);

  useEffect(() => {
    const handleFKey = (e) => {
      if (appState !== APP_STATES.TESTING) return;
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      if (e.key === 'f' || e.key === 'F' || e.key === 'а' || e.key === 'А') {
        if (test.currentQuestion) toggleFavorite(test.currentQuestion.ID);
      }
    };
    window.addEventListener('keydown', handleFKey);
    return () => window.removeEventListener('keydown', handleFKey);
  }, [appState, test.currentQuestion, toggleFavorite]);

  const renderScreen = () => {
    if (appState === APP_STATES.MENU) {
      return (
        <Menu
          totalQuestions={questionsData.length}
          favoritesCount={favorites.length}
          mistakesCount={mistakes.length}
          hasMistakes={hasMistakes}
          theme={theme}
          onToggleTheme={toggleTheme}
          onExam={handleStartExam}
          onSectionSelect={() => setAppState(APP_STATES.SECTION_SELECT)}
          onViewStatistics={handleViewStatistics}
          onStartFavorites={handleStartFavorites}
          onStartMistakes={handleStartMistakes}
        />
      );
    }

    if (appState === APP_STATES.SECTION_SELECT) {
      return (
        <SectionList
          sections={test.sections}
          questionsData={questionsData}
          sectionStats={sectionStats}
          onSelect={handleStartPractice}
          onBack={handleBackToMenu}
        />
      );
    }

    if (appState === APP_STATES.TESTING) {
      return (
        <div className="app-container">
          <div className="test-header">
            <span className={test.isPracticeMode ? 'mode-practice' : 'mode-exam'}>
              {test.testMode === 'exam'      && '📝 Экзамен'}
              {test.testMode === 'practice'  && '📚 Тренировка'}
              {test.testMode === 'favorites' && '★ Избранное'}
              {test.testMode === 'mistakes'  && '🔁 Ошибки'}
            </span>
            {test.currentSection && (
              <span className="section-name">{test.currentSection}</span>
            )}
            <span className="question-count">
              {test.currentIndex + 1} / {test.questions.length}
            </span>
          </div>

          <div className="progress-bar-wrap">
            <div
              className="progress-bar-fill"
              style={{ width: `${((test.currentIndex + 1) / test.questions.length) * 100}%` }}
            />
          </div>

          <QuestionCard
            question={test.currentQuestion}
            questionNumber={test.currentIndex + 1}
            totalQuestions={test.questions.length}
            isPracticeMode={test.isPracticeMode}
            showHint={test.showHint}
            setShowHint={test.setShowHint}
            userAnswers={test.userAnswers}
            currentIndex={test.currentIndex}
            onAnswerSelect={test.handleAnswerSelect}
            isFavorite={test.currentQuestion ? isFavorite(test.currentQuestion.ID) : false}
            onToggleFavorite={() =>
              test.currentQuestion && toggleFavorite(test.currentQuestion.ID)
            }
          />

          <TestNavigation
            currentIndex={test.currentIndex}
            totalQuestions={test.questions.length}
            isPracticeMode={test.isPracticeMode}
            testMode={test.testMode}
            onPrevious={test.goToPrevious}
            onNext={handleNext}
            onFinish={handleFinishTest}
            canGoBack={true}
          />
        </div>
      );
    }

    if (appState === APP_STATES.RESULTS && lastResults) {
      return (
        <TestResults
          results={lastResults}
          onBackToMenu={handleBackToMenu}
          onViewStatistics={handleViewStatistics}
          onStartMistakes={
            lastResults.mistakeIds?.length > 0 ? handleStartMistakes : null
          }
        />
      );
    }

    if (appState === APP_STATES.STATISTICS) {
      return (
        <Statistics
          statistics={getStatistics()}
          history={history}
          onBackToMenu={handleBackToMenu}
          onClearHistory={clearHistory}
          favoritesCount={favorites.length}
          mistakesCount={mistakes.length}
          onClearFavorites={clearFavorites}
          onClearMistakes={clearMistakes}
        />
      );
    }

    return null;
  };

  return (
    <>
      {renderScreen()}
      <InstallPrompt />
    </>
  );
}
