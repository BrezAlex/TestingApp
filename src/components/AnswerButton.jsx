import React from 'react';

export default function AnswerButton({
  answer,
  index,
  isSelected,
  isCorrect,
  isPracticeMode,
  answered,
  onClick,
  disabled = false
}) {
  const isAnswerIndexValid = index < 6;

  const getStateStyle = () => {
    if (answered && isPracticeMode) {
      if (isCorrect) {
        return {
          borderColor: 'var(--green)',
          backgroundColor: 'var(--green-bg)',
          color: 'var(--green)'
        };
      }
      if (isSelected) {
        return {
          borderColor: 'var(--red)',
          backgroundColor: 'var(--red-bg)',
          color: 'var(--red)'
        };
      }
    }

    if (isSelected) {
      return {
        borderColor: 'var(--accent)',
        backgroundColor: 'var(--accent-bg)',
        color: 'var(--accent)'
      };
    }

    return {
      borderColor: 'var(--border)',
      backgroundColor: 'var(--bg-card)',
      color: 'var(--text-primary)'
    };
  };

  const isDisabled = disabled || (answered && isPracticeMode);

  return (
    <button
      onClick={isAnswerIndexValid ? onClick : undefined}
      disabled={isDisabled || !isAnswerIndexValid}
      style={{
        ...styles.answerBtn,
        ...getStateStyle(),
        opacity: isDisabled ? 0.7 : 1,
        cursor: isDisabled ? 'not-allowed' : 'pointer'
      }}
    >
      <span style={styles.answerNumber}>{index + 1}.</span>
      <span style={styles.answerText}>{answer}</span>
    </button>
  );
}

const styles = {
  answerBtn: {
    display: 'flex',
    alignItems: 'flex-start',
    width: '100%',
    padding: '14px 18px',
    fontSize: '15px',
    textAlign: 'left',
    lineHeight: '1.5',
    borderRadius: '8px',
    border: '2px solid',
    transition: 'all 0.15s ease',
    minHeight: '50px',
    marginBottom: '2px'
  },
  answerNumber: {
    marginRight: '12px',
    fontWeight: '700',
    minWidth: '22px',
    flexShrink: 0
  },
  answerText: {
    flex: 1
  }
};
