import React from 'react';

export default function TestNavigation({
  currentIndex,
  totalQuestions,
  testMode,
  onPrevious,
  onNext,
  onFinish,
  canGoBack = true
}) {
  const isFirst = currentIndex === 0;
  const isLast = currentIndex === totalQuestions - 1;

  return (
    <div style={styles.container}>
      {/* Кнопка назад */}
      <button
        onClick={onPrevious}
        disabled={isFirst || !canGoBack}
        style={{
          ...styles.navButton,
          opacity: isFirst || !canGoBack ? 0.4 : 1,
          cursor: isFirst || !canGoBack ? 'not-allowed' : 'pointer'
        }}
      >
        ← Назад
      </button>

      {/* Правая группа: Завершить + Далее */}
      <div style={styles.rightGroup}>
        {/* Завершить — всегда видна */}
        <button onClick={onFinish} style={styles.finishButton}>
          Завершить
        </button>

        {/* Далее — только если не последний вопрос */}
        {!isLast && (
          <button onClick={onNext} style={styles.nextButton}>
            Далее →
          </button>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: '32px',
    borderTop: '1px solid var(--border)',
    paddingTop: '20px',
    gap: '12px'
  },
  navButton: {
    padding: '12px 24px',
    backgroundColor: 'var(--bg-card)',
    color: 'var(--text-primary)',
    border: '1px solid var(--border)',
    borderRadius: '8px',
    fontSize: '14px',
    transition: 'all 0.15s'
  },
  rightGroup: {
    display: 'flex',
    gap: '10px',
    alignItems: 'center'
  },
  finishButton: {
    padding: '12px 22px',
    backgroundColor: 'transparent',
    color: 'var(--red)',
    border: '1px solid var(--red)',
    borderRadius: '8px',
    fontSize: '14px',
    fontWeight: '500',
    cursor: 'pointer',
    transition: 'all 0.15s'
  },
  nextButton: {
    padding: '12px 28px',
    backgroundColor: 'var(--accent)',
    color: '#fff',
    border: 'none',
    borderRadius: '8px',
    fontSize: '14px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.15s'
  }
};
