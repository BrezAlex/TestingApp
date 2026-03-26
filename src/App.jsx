import React, { useState } from 'react';
import questionsData from './data/БазаВопросов';
import { APP_STATES } from './constants';
import { useTest } from './hooks/useTest';
import { useTestHistory } from './hooks/useLocalStorage';
import Menu from './components/Menu';
import SectionList from './components/SectionList';
import QuestionCard from './components/QuestionCard';
import TestNavigation from './components/TestNavigation';
import TestResults from './components/TestResults';
import Statistics from './components/Statistics';
import './App.css';

export default function App() {
  const [appState, setAppState] = useState(APP_STATES.MENU);
  const [lastResults, setLastResults] = useState(null);
  
  const test = useTest();
  const { history, addTestResult, clearHistory, getStatistics } = useTestHistory();

  const handleStartExam = () => {
    test.startExam();
    setAppState(APP_STATES.TESTING);
  };

  const handleStartPractice = (sectionName, questionCount = null) => {
    test.startPractice(sectionName, questionCount);
    setAppState(APP_STATES.TESTING);
  };

  const handleFinishTest = () => {
    if (window.confirm('Завершить тестирование?')) {
      const results = test.calculateResults();
      setLastResults(results);
      addTestResult(results);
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

  const handleViewStatistics = () => {
    setAppState(APP_STATES.STATISTICS);
  };

  const handleBackToMenu = () => {
    setAppState(APP_STATES.MENU);
    setLastResults(null);
  };

  if (appState === APP_STATES.MENU) {
    return (
      <Menu
        totalQuestions={questionsData.length}
        onExam={handleStartExam}
        onSectionSelect={() => setAppState(APP_STATES.SECTION_SELECT)}
        onViewStatistics={handleViewStatistics}
      />
    );
  }

  if (appState === APP_STATES.SECTION_SELECT) {
    return (
      <SectionList
        sections={test.sections}
        questionsData={questionsData}
        sectionStats={test.getSectionStats()}
        onSelect={handleStartPractice}
        onBack={handleBackToMenu}
      />
    );
  }

  if (appState === APP_STATES.TESTING) {
    return (
      <div className="app-container">
        <div className="test-header">
          {/* eslint-disable-next-line no-unused-vars */}
          <span className={test.isPracticeMode ? 'mode-practice' : 'mode-exam'}>
            {test.isPracticeMode ? '📚 Тренировка ' : '📝 Экзамен '}
          </span>
          {test.currentSection && (
            <span className="section-name">
              {test.currentSection} 
            </span>
          )}
          <span className="question-count">
            {test.currentIndex + 1} / {test.questions.length}
          </span>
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
        />

        <TestNavigation
          currentIndex={test.currentIndex}
          totalQuestions={test.questions.length}
          isPracticeMode={test.isPracticeMode}
          onPrevious={test.goToPrevious}
          onNext={handleNext}
          onFinish={handleFinishTest}
          canGoBack={!test.isPracticeMode}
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
      />
    );
  }

  return null;
}