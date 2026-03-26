import React from 'react';

export default function TestResults({ 
  results, 
  onBackToMenu, 
  onViewStatistics 
}) {
  const { percent, correct, total, passed, section, mode } = results;

  const getMessage = () => {
    if (passed) {
      return mode === 'practice' 
        ? 'Отличная работа! 🎉' 
        : 'Тест сдан! Поздравляем! 🎉';
    }
    return mode === 'practice'
      ? 'Не расстраивайтесь, попробуйте еще раз! 💪'
      : 'Тест не сдан. Попробуйте еще раз! 💪';
  };

  const getResultColor = () => {
    if (percent >= 85) return '#81c784';
    if (percent >= 60) return '#ffb74d';
    return '#e57373';
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={{ ...styles.title, color: getResultColor() }}>
          {getMessage()}
        </h1>

        <div style={styles.scoreBlock}>
          <div style={{ ...styles.score, color: getResultColor() }}>
            {percent}%
          </div>
          <div style={styles.scoreText}>
            Правильных ответов: {correct} из {total}
          </div>
        </div>

        {section && (
          <div style={styles.sectionInfo}>
            Раздел: <strong>{section}</strong>
          </div>
        )}

        <div style={styles.modeInfo}>
          Режим: {mode === 'practice' ? '📚 Тренировка' : '📝 Экзамен'}
        </div>

        <div style={styles.buttons}>
          <button 
            onClick={onViewStatistics} 
            style={styles.secondaryButton}
          >
            📊 Статистика
          </button>
          
          <button 
            onClick={onBackToMenu} 
            style={styles.primaryButton}
          >
            В главное меню
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: '600px',
    margin: '50px auto',
    padding: '20px'
  },
  card: {
    backgroundColor: '#1e1e1e',
    borderRadius: '12px',
    padding: '40px',
    textAlign: 'center',
    boxShadow: '0 4px 20px rgba(0,0,0,0.3)'
  },
  title: {
    margin: '0 0 30px 0',
    fontSize: '32px'
  },
  scoreBlock: {
    marginBottom: '30px'
  },
  score: {
    fontSize: '72px',
    fontWeight: 'bold',
    margin: '0 0 10px 0'
  },
  scoreText: {
    fontSize: '20px',
    color: '#888'
  },
  sectionInfo: {
    fontSize: '16px',
    color: '#aaa',
    marginBottom: '10px'
  },
  modeInfo: {
    fontSize: '14px',
    color: '#666',
    marginBottom: '30px'
  },
  buttons: {
    display: 'flex',
    gap: '15px',
    justifyContent: 'center',
    flexWrap: 'wrap'
  },
  primaryButton: {
    padding: '15px 30px',
    fontSize: '16px',
    backgroundColor: '#1976d2',
    color: '#fff',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'background 0.2s'
  },
  secondaryButton: {
    padding: '15px 30px',
    fontSize: '16px',
    backgroundColor: '#333',
    color: '#fff',
    border: '1px solid #444',
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'background 0.2s'
  }
};