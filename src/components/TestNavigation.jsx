import React from 'react';

export default function TestNavigation({
  currentIndex,
  totalQuestions,
  isPracticeMode,
  onPrevious,
  onNext,
  onFinish,
  canGoBack = true
}) {
  const isFirst = currentIndex === 0;
  const isLast = currentIndex === totalQuestions - 1;

  return (
    <div style={styles.container}>
      <button
        onClick={onPrevious}
        disabled={isFirst || !canGoBack}
        style={{
          ...styles.navButton,
          opacity: (isFirst || !canGoBack) ? 0.5 : 1,
          cursor: (isFirst || !canGoBack) ? 'not-allowed' : 'pointer'
        }}
      >
        ← Назад
      </button>

      <button
        onClick={isLast ? onFinish : onNext}
        style={isLast ? styles.finishButton : styles.nextButton}
      >
        {isLast ? 'Завершить' : 'Далее →'}
      </button>
    </div>
  );
}

const styles = {
  container: {
    display: 'flex',
    justifyContent: 'space-between',
    marginTop: '40px',
    borderTop: '1px solid #333',
    paddingTop: '20px',
    gap: '15px'
  },
  navButton: {
    padding: '12px 25px',
    backgroundColor: '#333',
    color: '#fff',
    border: '1px solid #444',
    borderRadius: '6px',
    fontSize: '15px',
    transition: 'all 0.2s'
  },
  nextButton: {
    padding: '12px 25px',
    backgroundColor: '#1976d2',
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    fontSize: '15px',
    cursor: 'pointer',
    transition: 'all 0.2s'
  },
  finishButton: {
    padding: '12px 25px',
    backgroundColor: '#d32f2f',
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    fontSize: '15px',
    cursor: 'pointer',
    transition: 'all 0.2s'
  }
};