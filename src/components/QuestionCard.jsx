import React from 'react';
import AnswerButton from './AnswerButton';

export default function QuestionCard({
  question,
  questionNumber,
  totalQuestions,
  isPracticeMode,
  showHint,
  setShowHint,
  userAnswers,
  currentIndex,
  onAnswerSelect
}) {
  if (!question) {
    return <div style={styles.noQuestion}>Вопрос не найден</div>;
  }

  const selected = userAnswers[currentIndex];
  const answered = selected !== undefined;

  return (
    <div style={styles.container}>
      {/* Заголовок с номером вопроса */}
      <div style={styles.header}>
        <span style={styles.questionNumber}>
          Вопрос {questionNumber} из {totalQuestions}
        </span>
      </div>

      {/* Текст вопроса */}
      <div style={styles.questionBlock}>
        {question.ПолныйВопрос ? (
          <h2 style={styles.questionText}>{question.ПолныйВопрос}</h2>
        ) : (
          <p style={styles.questionImageText}>Вопрос на картинке:</p>
        )}
      </div>

      {/* Изображение (если есть) */}
      {question.Картинка && (
        <div style={styles.imageContainer}>
          <img 
            src={`data:image/png;base64,${question.Картинка}`} 
            alt="Схема вопроса" 
            style={styles.image}
            loading="lazy"
          />
        </div>
      )}

      {/* Варианты ответов */}
      <div style={styles.answersContainer}>
{question.ВариантыОтветов.slice(0, 6).map((ans, i) => {
  const isCorrect = ans === question.ПравильныйОтвет;
  const isSelected = selected === ans;
  
  return (
    <AnswerButton
      key={i}
      index={i}
      answer={ans}
      isSelected={isSelected}
      isCorrect={isCorrect}
      isPracticeMode={isPracticeMode}
      answered={answered}
      onClick={() => onAnswerSelect(ans)}
    />
  );
})}
      </div>

      {/* Подсказка (только в режиме практики) */}
      {isPracticeMode && question.Подсказка && (
        <div style={styles.hintSection}>
          <button 
            onClick={() => setShowHint(!showHint)} 
            style={styles.hintButton}
          >
            {showHint ? '▲ Скрыть пояснение' : '▼ Показать пояснение'}
          </button>
          
          {showHint && (
            <div style={styles.hintBox}>
              <strong style={styles.hintTitle}>💡 Пояснение:</strong>
              <p style={styles.hintText}>{question.Подсказка}</p>
            </div>
          )}
        </div>
      )}

      {/* Подсказка по горячим клавишам */}
      <div style={styles.hotkeysHint}>
        <span>Горячие клавиши: </span>
        <kbd style={styles.kbd}>1-4</kbd> выбор ответа, 
        <kbd style={styles.kbd}>←→</kbd> навигация
      </div>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: '900px',
    margin: '0 auto',
    padding: '20px',
    color: '#eee'
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    borderBottom: '1px solid #333',
    paddingBottom: '10px',
    marginBottom: '20px'
  },
  questionNumber: {
    color: '#888',
    fontSize: '14px',
    fontWeight: 'bold'
  },
  questionBlock: {
    minHeight: '80px',
    marginBottom: '20px'
  },
  questionText: {
    fontSize: '20px',
    fontWeight: '500',
    lineHeight: '1.4',
    margin: 0,
    color: '#fff'
  },
  questionImageText: {
    color: '#666',
    fontSize: '16px'
  },
  imageContainer: {
    backgroundColor: '#fff',
    padding: '10px',
    borderRadius: '8px',
    marginBottom: '20px',
    textAlign: 'center'
  },
  image: {
    maxWidth: '100%',
    height: 'auto'
  },
  answersContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px'
  },
  hintSection: {
    marginTop: '20px'
  },
  hintButton: {
    background: 'none',
    border: '1px dashed #ffca28',
    color: '#ffca28',
    padding: '8px 15px',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '14px',
    width: '100%',
    textAlign: 'center'
  },
  hintBox: {
    marginTop: '10px',
    padding: '15px',
    backgroundColor: '#1a1a1a',
    borderLeft: '4px solid #ffca28',
    color: '#ccc',
    borderRadius: '4px'
  },
  hintTitle: {
    display: 'block',
    marginBottom: '8px',
    color: '#ffca28'
  },
  hintText: {
    margin: 0,
    lineHeight: '1.6'
  },
  hotkeysHint: {
    marginTop: '20px',
    textAlign: 'center',
    color: '#666',
    fontSize: '13px'
  },
  kbd: {
    backgroundColor: '#333',
    padding: '2px 6px',
    borderRadius: '3px',
    margin: '0 4px',
    fontFamily: 'monospace',
    border: '1px solid #444'
  },
  noQuestion: {
    textAlign: 'center',
    color: '#666',
    padding: '40px'
  }
};