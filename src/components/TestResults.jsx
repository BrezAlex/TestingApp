import React, { useState } from 'react';

export default function TestResults({
  results,
  onBackToMenu,
  onViewStatistics,
  onStartMistakes
}) {
  const { percent, correct, total, passed, section, mode, questionsReview } = results;
  const [showReview, setShowReview] = useState(false);
  const [expandedIndex, setExpandedIndex] = useState(null);

  const getMessage = () => {
    if (passed) {
      return mode === 'practice' ? 'Отличная работа! 🎉' : 'Тест сдан! Поздравляем! 🎉';
    }
    return mode === 'practice'
      ? 'Не расстраивайтесь, попробуйте ещё раз! 💪'
      : 'Тест не сдан. Попробуйте ещё раз! 💪';
  };

  const getResultColor = () => {
    if (percent >= 85) return 'var(--green)';
    if (percent >= 60) return 'var(--yellow)';
    return 'var(--red)';
  };

  const wrongAnswers = questionsReview?.filter(q => !q.isCorrect) || [];
  const rightAnswers = questionsReview?.filter(q => q.isCorrect) || [];

  const modeLabel = {
    exam: '📝 Экзамен',
    practice: '📚 Тренировка',
    favorites: '★ Избранное',
    mistakes: '🔁 Работа над ошибками'
  }[mode] || mode;

  return (
    <div style={styles.container}>
      {/* Карточка результата */}
      <div style={styles.card}>
        <h1 style={{ ...styles.title, color: getResultColor() }}>{getMessage()}</h1>

        <div style={styles.scoreBlock}>
          <div style={{ ...styles.score, color: getResultColor() }}>{percent}%</div>
          <div style={styles.scoreText}>
            Правильных: {correct} из {total}
          </div>
        </div>

        {/* Мини-прогресс-бар */}
        <div style={styles.miniBarWrap}>
          <div
            style={{
              ...styles.miniBarFill,
              width: `${percent}%`,
              backgroundColor: getResultColor()
            }}
          />
        </div>

        {section && (
          <div style={styles.meta}>Раздел: <strong>{section}</strong></div>
        )}
        <div style={styles.meta}>Режим: {modeLabel}</div>

        <div style={styles.buttons}>
          {onStartMistakes && wrongAnswers.length > 0 && (
            <button onClick={onStartMistakes} style={styles.mistakeButton}>
              🔁 Работа над ошибками ({wrongAnswers.length})
            </button>
          )}
          <button onClick={onViewStatistics} style={styles.secondaryButton}>
            📊 Статистика
          </button>
          <button onClick={onBackToMenu} style={styles.primaryButton}>
            В меню
          </button>
        </div>
      </div>

      {/* Разбор ответов */}
      {questionsReview && questionsReview.length > 0 && (
        <div style={styles.reviewSection}>
          <button
            onClick={() => setShowReview(!showReview)}
            style={styles.reviewToggle}
          >
            {showReview ? '▲ Скрыть разбор' : `▼ Разбор ответов (${wrongAnswers.length} ошибок)`}
          </button>

          {showReview && (
            <div style={styles.reviewList}>
              {/* Сначала ошибки */}
              {wrongAnswers.length > 0 && (
                <>
                  <div style={styles.reviewGroupLabel}>
                    ✗ Неверные ответы ({wrongAnswers.length})
                  </div>
                  {questionsReview.map((item, idx) => {
                    if (item.isCorrect) return null;
                    const isOpen = expandedIndex === idx;
                    return (
                      <div key={idx} style={styles.reviewItem(false)}>
                        <button
                          onClick={() => setExpandedIndex(isOpen ? null : idx)}
                          style={styles.reviewItemHeader(false)}
                        >
                          <span style={styles.reviewMark(false)}>✗</span>
                          <span style={styles.reviewQuestion}>
                            {item.question.ПолныйВопрос || '(вопрос с картинкой)'}
                          </span>
                          <span style={styles.reviewChevron}>{isOpen ? '▲' : '▼'}</span>
                        </button>

                        {isOpen && (
                          <div style={styles.reviewBody}>
                            {item.question.Картинка && (
                              <div style={styles.reviewImageWrap}>
                                <img
                                  src={`data:image/png;base64,${item.question.Картинка}`}
                                  alt="Вопрос"
                                  style={styles.reviewImage}
                                />
                              </div>
                            )}
                            <div style={styles.answersGrid}>
                              {item.question.ВариантыОтветов.map((ans, ai) => {
                                const isCorrect = ans === item.question.ПравильныйОтвет;
                                const isUser = ans === item.userAnswer;
                                return (
                                  <div
                                    key={ai}
                                    style={styles.reviewAnswer(isCorrect, isUser && !isCorrect)}
                                  >
                                    <span style={styles.reviewAnsNum}>{ai + 1}.</span>
                                    <span>{ans}</span>
                                    {isCorrect && <span style={styles.tag('var(--green)')}>✓ верно</span>}
                                    {isUser && !isCorrect && <span style={styles.tag('var(--red)')}>✗ ваш</span>}
                                  </div>
                                );
                              })}
                            </div>
                            {item.userAnswer === null && (
                              <div style={styles.noAnswer}>Ответ не был дан</div>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </>
              )}

              {/* Потом правильные */}
              {rightAnswers.length > 0 && (
                <>
                  <div style={{ ...styles.reviewGroupLabel, marginTop: '20px' }}>
                    ✓ Верные ответы ({rightAnswers.length})
                  </div>
                  {questionsReview.map((item, idx) => {
                    if (!item.isCorrect) return null;
                    const isOpen = expandedIndex === `r${idx}`;
                    return (
                      <div key={`r${idx}`} style={styles.reviewItem(true)}>
                        <button
                          onClick={() => setExpandedIndex(isOpen ? null : `r${idx}`)}
                          style={styles.reviewItemHeader(true)}
                        >
                          <span style={styles.reviewMark(true)}>✓</span>
                          <span style={styles.reviewQuestion}>
                            {item.question.ПолныйВопрос || '(вопрос с картинкой)'}
                          </span>
                          <span style={styles.reviewChevron}>{isOpen ? '▲' : '▼'}</span>
                        </button>
                        {isOpen && (
                          <div style={styles.reviewBody}>
                            <div style={styles.answersGrid}>
                              {item.question.ВариантыОтветов.map((ans, ai) => (
                                <div key={ai} style={styles.reviewAnswer(false, false)}>
                                  <span style={styles.reviewAnsNum}>{ai + 1}.</span>
                                  <span>{ans}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    maxWidth: '700px',
    margin: '40px auto',
    padding: '20px'
  },
  card: {
    backgroundColor: 'var(--bg-card)',
    borderRadius: '16px',
    padding: '40px',
    textAlign: 'center',
    boxShadow: 'var(--shadow)',
    border: '1px solid var(--border)',
    marginBottom: '20px'
  },
  title: {
    margin: '0 0 24px 0',
    fontSize: '28px',
    fontWeight: '600'
  },
  scoreBlock: { marginBottom: '16px' },
  score: {
    fontSize: '72px',
    fontWeight: '700',
    margin: '0 0 8px 0',
    lineHeight: 1
  },
  scoreText: {
    fontSize: '18px',
    color: 'var(--text-secondary)'
  },
  miniBarWrap: {
    height: '6px',
    background: 'var(--bg-input)',
    borderRadius: '3px',
    overflow: 'hidden',
    margin: '16px 0 20px'
  },
  miniBarFill: {
    height: '100%',
    borderRadius: '3px',
    transition: 'width 0.6s ease'
  },
  meta: {
    fontSize: '14px',
    color: 'var(--text-secondary)',
    marginBottom: '8px'
  },
  buttons: {
    display: 'flex',
    gap: '12px',
    justifyContent: 'center',
    flexWrap: 'wrap',
    marginTop: '28px'
  },
  primaryButton: {
    padding: '12px 28px',
    fontSize: '15px',
    backgroundColor: 'var(--accent)',
    color: '#fff',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer'
  },
  secondaryButton: {
    padding: '12px 28px',
    fontSize: '15px',
    backgroundColor: 'var(--bg-card-2)',
    color: 'var(--text-primary)',
    border: '1px solid var(--border)',
    borderRadius: '8px',
    cursor: 'pointer'
  },
  mistakeButton: {
    padding: '12px 28px',
    fontSize: '15px',
    backgroundColor: 'var(--bg-card-2)',
    color: 'var(--yellow)',
    border: '1px solid var(--yellow)',
    borderRadius: '8px',
    cursor: 'pointer'
  },
  reviewSection: {
    backgroundColor: 'var(--bg-card)',
    borderRadius: '14px',
    border: '1px solid var(--border)',
    overflow: 'hidden'
  },
  reviewToggle: {
    width: '100%',
    padding: '16px 20px',
    background: 'none',
    border: 'none',
    color: 'var(--accent)',
    fontSize: '15px',
    cursor: 'pointer',
    textAlign: 'left',
    fontWeight: '500'
  },
  reviewList: {
    padding: '0 16px 16px'
  },
  reviewGroupLabel: {
    fontSize: '13px',
    fontWeight: '600',
    color: 'var(--text-muted)',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
    marginBottom: '8px',
    paddingTop: '8px'
  },
  reviewItem: (correct) => ({
    backgroundColor: 'var(--bg-card-2)',
    borderRadius: '8px',
    marginBottom: '8px',
    border: `1px solid ${correct ? 'var(--border)' : 'var(--red-bg)'}`,
    overflow: 'hidden'
  }),
  reviewItemHeader: (correct) => ({
    display: 'flex',
    alignItems: 'flex-start',
    gap: '10px',
    width: '100%',
    padding: '12px 14px',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    textAlign: 'left',
    color: 'var(--text-primary)'
  }),
  reviewMark: (correct) => ({
    flexShrink: 0,
    fontWeight: '700',
    color: correct ? 'var(--green)' : 'var(--red)',
    fontSize: '14px'
  }),
  reviewQuestion: {
    flex: 1,
    fontSize: '14px',
    lineHeight: '1.4',
    color: 'var(--text-primary)'
  },
  reviewChevron: {
    flexShrink: 0,
    color: 'var(--text-muted)',
    fontSize: '11px'
  },
  reviewBody: {
    padding: '0 14px 14px',
    borderTop: '1px solid var(--border)'
  },
  reviewImageWrap: {
    backgroundColor: '#fff',
    borderRadius: '6px',
    padding: '8px',
    marginBottom: '12px',
    marginTop: '12px',
    textAlign: 'center'
  },
  reviewImage: {
    maxWidth: '100%',
    height: 'auto'
  },
  answersGrid: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
    marginTop: '12px'
  },
  reviewAnswer: (isCorrect, isWrong) => ({
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '8px 12px',
    borderRadius: '6px',
    fontSize: '14px',
    backgroundColor: isCorrect
      ? 'var(--green-bg)'
      : isWrong
      ? 'var(--red-bg)'
      : 'var(--bg-input)',
    color: isCorrect
      ? 'var(--green)'
      : isWrong
      ? 'var(--red)'
      : 'var(--text-secondary)',
    border: `1px solid ${
      isCorrect ? 'var(--green)' : isWrong ? 'var(--red)' : 'transparent'
    }`
  }),
  reviewAnsNum: {
    fontWeight: '700',
    flexShrink: 0,
    minWidth: '20px'
  },
  tag: (color) => ({
    marginLeft: 'auto',
    fontSize: '11px',
    fontWeight: '700',
    color,
    flexShrink: 0
  }),
  noAnswer: {
    marginTop: '10px',
    fontSize: '13px',
    color: 'var(--text-muted)',
    fontStyle: 'italic'
  },
  reviewHint: {
    marginTop: '12px',
    padding: '12px',
    backgroundColor: 'var(--yellow-bg)',
    borderLeft: '3px solid var(--yellow)',
    borderRadius: '0 6px 6px 0',
    fontSize: '13px',
    color: 'var(--text-secondary)',
    lineHeight: '1.5'
  },
  correctAnswerLine: {
    marginTop: '10px',
    fontSize: '14px',
    color: 'var(--green)'
  }
};
