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
  onAnswerSelect,
  isFavorite,
  onToggleFavorite
}) {
  if (!question) {
    return <div style={styles.noQuestion}>Вопрос не найден</div>;
  }

  const selected = userAnswers[currentIndex];
  const answered = selected !== undefined;

  return (
    <div style={styles.container}>
      {/* Заголовок */}
      <div style={styles.header}>
        <span style={styles.questionNumber}>
          Вопрос {questionNumber} из {totalQuestions}
        </span>
        {/* Кнопка избранного */}
        <button
          onClick={onToggleFavorite}
          style={{
            ...styles.favoriteBtn,
            color: isFavorite ? '#ffca28' : 'var(--text-muted)',
            borderColor: isFavorite ? '#ffca28' : 'var(--border)'
          }}
          title={isFavorite ? 'Убрать из избранного' : 'Добавить в избранное'}
        >
          {isFavorite ? '★' : '☆'}
        </button>
      </div>

      {/* Текст вопроса */}
      <div style={styles.questionBlock}>
        {question.ПолныйВопрос ? (
          <h2 style={styles.questionText}>{question.ПолныйВопрос}</h2>
        ) : (
          <p style={styles.questionImageText}>Вопрос на картинке:</p>
        )}
      </div>

      {/* Изображение */}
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
        {question.ВариантыОтветов.slice(0, 6).map((ans, i) => (
          <AnswerButton
            key={i}
            index={i}
            answer={ans}
            isSelected={selected === ans}
            isCorrect={ans === question.ПравильныйОтвет}
            isPracticeMode={isPracticeMode}
            answered={answered}
            onClick={() => onAnswerSelect(ans)}
          />
        ))}
      </div>

      {/* Подсказка */}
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
        <kbd style={styles.kbd}>1–6</kbd> выбор,
        <kbd style={styles.kbd}>←→</kbd> навигация,
        <kbd style={styles.kbd}>★ F</kbd> избранное
      </div>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: '900px',
    margin: '0 auto',
    padding: '20px',
    color: 'var(--text-primary)'
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottom: '1px solid var(--border)',
    paddingBottom: '10px',
    marginBottom: '20px'
  },
  questionNumber: {
    color: 'var(--text-muted)',
    fontSize: '13px',
    fontWeight: '600'
  },
  favoriteBtn: {
    background: 'none',
    border: '1px solid',
    borderRadius: '6px',
    padding: '4px 10px',
    cursor: 'pointer',
    fontSize: '18px',
    lineHeight: 1,
    transition: 'all 0.2s'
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
    color: 'var(--text-primary)'
  },
  questionImageText: {
    color: 'var(--text-muted)',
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
    border: '1px dashed var(--yellow)',
    color: 'var(--yellow)',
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
    backgroundColor: 'var(--yellow-bg)',
    borderLeft: '4px solid var(--yellow)',
    color: 'var(--text-secondary)',
    borderRadius: '0 4px 4px 0'
  },
  hintTitle: {
    display: 'block',
    marginBottom: '8px',
    color: 'var(--yellow)'
  },
  hintText: {
    margin: 0,
    lineHeight: '1.6',
    color: 'var(--text-primary)'
  },
  hotkeysHint: {
    marginTop: '20px',
    textAlign: 'center',
    color: 'var(--text-muted)',
    fontSize: '12px'
  },
  kbd: {
    backgroundColor: 'var(--bg-input)',
    color: 'var(--text-secondary)',
    padding: '2px 6px',
    borderRadius: '3px',
    margin: '0 3px',
    fontFamily: 'monospace',
    border: '1px solid var(--border)',
    fontSize: '11px'
  },
  noQuestion: {
    textAlign: 'center',
    color: 'var(--text-muted)',
    padding: '40px'
  }
};
