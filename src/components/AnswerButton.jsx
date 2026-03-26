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
  // Проверяем, что индекс в пределах количества вариантов
  const isAnswerIndexValid = index < 6;
  
  const getStateStyle = () => {
    // Режим практики и ответ дан
    if (answered && isPracticeMode) {
      if (isCorrect) {
        return { 
          borderColor: '#4caf50', 
          backgroundColor: 'rgba(76, 175, 80, 0.2)', 
          color: '#81c784' 
        };
      }
      if (isSelected) {
        return { 
          borderColor: '#f44336', 
          backgroundColor: 'rgba(244, 67, 54, 0.2)', 
          color: '#e57373' 
        };
      }
    }
    
    // Выбран ответ (не в режиме практики или еще не ответил)
    if (isSelected) {
      return { 
        borderColor: '#1976d2', 
        backgroundColor: 'rgba(25, 118, 210, 0.2)', 
        color: '#64b5f6' 
      };
    }
    
    // Стандартное состояние
    return { 
      borderColor: '#444', 
      backgroundColor: '#2a2a2a', 
      color: '#eee' 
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
    fontSize: '16px',
    textAlign: 'left',
    lineHeight: '1.5',
    borderRadius: '8px',
    border: '2px solid',
    transition: 'all 0.2s ease',
    minHeight: '50px',
    marginBottom: '10px'
  },
  answerNumber: {
    marginRight: '12px',
    fontWeight: 'bold',
    minWidth: '24px'
  },
  answerText: {
    flex: 1
  }
};