import React from 'react';

export default function Menu({ 
  totalQuestions, 
  onExam, 
  onSectionSelect,
  onViewStatistics 
}) {
  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>1С:Профессионал</h1>
        <p style={styles.subtitle}>
          Система тестирования
        </p>
      </div>

      <div style={styles.infoBlock}>
        <div style={styles.infoItem}>
          <span style={styles.infoIcon}>📚</span>
          <div>
            <div style={styles.infoValue}>{totalQuestions}</div>
            <div style={styles.infoLabel}>Вопросов в базе</div>
          </div>
        </div>
      </div>

      <div style={styles.buttonsContainer}>
        <button 
          onClick={onExam} 
          style={{...styles.mainButton, backgroundColor: '#d32f2f'}}
        >
          📝 Сдать экзамен
          <span style={styles.buttonSubtext}>14 случайных вопросов</span>
        </button>

        <button 
          onClick={onSectionSelect} 
          style={{...styles.mainButton, backgroundColor: '#1976d2'}}
        >
          📖 Учить по разделам
          <span style={styles.buttonSubtext}>Выберите тему для изучения</span>
        </button>

        <button 
          onClick={onViewStatistics} 
          style={{...styles.mainButton, backgroundColor: '#388e3c'}}
        >
          📊 Статистика
          <span style={styles.buttonSubtext}>Просмотреть результаты</span>
        </button>
      </div>

      <div style={styles.footer}>
        <p style={styles.footerText}>
          💡 Совет: используйте горячие клавиши 1-4 для быстрого выбора ответов
        </p>
      </div>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: '600px',
    margin: '80px auto',
    textAlign: 'center',
    padding: '20px'
  },
  header: {
    marginBottom: '40px'
  },
  title: {
    color: '#fff',
    fontSize: '42px',
    margin: '0 0 10px 0',
    fontWeight: 'bold'
  },
  subtitle: {
    color: '#888',
    fontSize: '18px',
    margin: 0
  },
  infoBlock: {
    backgroundColor: '#1e1e1e',
    borderRadius: '12px',
    padding: '20px',
    marginBottom: '40px'
  },
  infoItem: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '15px'
  },
  infoIcon: {
    fontSize: '32px'
  },
  infoValue: {
    fontSize: '32px',
    fontWeight: 'bold',
    color: '#64b5f6'
  },
  infoLabel: {
    fontSize: '14px',
    color: '#888'
  },
  buttonsContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px',
    alignItems: 'center'
  },
  mainButton: {
    padding: '20px 30px',
    fontSize: '18px',
    color: '#fff',
    border: 'none',
    borderRadius: '12px',
    cursor: 'pointer',
    width: '100%',
    maxWidth: '400px',
    transition: 'transform 0.2s, box-shadow 0.2s',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '5px'
  },
  buttonSubtext: {
    fontSize: '13px',
    opacity: 0.9,
    fontWeight: 'normal'
  },
  footer: {
    marginTop: '50px',
    padding: '20px',
    borderTop: '1px solid #333'
  },
  footerText: {
    color: '#666',
    fontSize: '14px',
    margin: 0
  }
};