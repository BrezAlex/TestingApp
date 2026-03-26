import React, { useState } from 'react';

export default function SectionList({ 
  sections, 
  onSelect, 
  onBack, 
  questionsData,
  sectionStats 
}) {
  const [selectedSection, setSelectedSection] = useState(null);

  // Считаем количество вопросов в разделе
  const getQuestionsCount = (sectionName) => {
    if (!questionsData) return 0;
    return questionsData.filter(q => q.Раздел === sectionName).length;
  };

  // Если выбран раздел - показываем выбор режима
  if (selectedSection) {
    const totalQuestions = getQuestionsCount(selectedSection);
    const stats = sectionStats?.[selectedSection] || { accuracy: 0, totalTests: 0 };

    return (
      <div style={styles.container}>
        <div style={styles.header}>
          <button onClick={() => setSelectedSection(null)} style={styles.backButton}>
            ← Выбор раздела
          </button>
          <h2 style={styles.title}>{selectedSection}</h2>
        </div>

        {/* Статистика по разделу */}
        {stats.totalTests > 0 && (
          <div style={styles.statsCard}>
            <div style={styles.statsRow}>
              <span style={styles.statLabel}>📊 Пройдено тестов:</span>
              <span style={styles.statValue}>{stats.totalTests}</span>
            </div>
            <div style={styles.statsRow}>
              <span style={styles.statLabel}>✅ Процент правильных:</span>
              <span style={{...styles.statValue, color: getAccuracyColor(stats.accuracy)}}>
                {stats.accuracy}%
              </span>
            </div>
            <div style={styles.progressBar}>
              <div 
                style={{
                  ...styles.progressFill,
                  width: `${stats.accuracy}%`,
                  backgroundColor: getAccuracyColor(stats.accuracy)
                }}
              />
            </div>
          </div>
        )}

        {/* Выбор количества вопросов */}
        <div style={styles.modeSection}>
          <h3 style={styles.modeTitle}>Выберите режим:</h3>
          
          <button
            onClick={() => onSelect(selectedSection, 14)}
            style={styles.modeButton}
          >
            <div style={styles.modeIcon}>📝</div>
            <div style={styles.modeContent}>
              <span style={styles.modeName}>Экзамен (14 вопросов)</span>
              <span style={styles.modeDesc}>Случайные 14 вопросов из раздела</span>
            </div>
          </button>

          <button
            onClick={() => onSelect(selectedSection, null)}
            style={styles.modeButton}
          >
            <div style={styles.modeIcon}>📚</div>
            <div style={styles.modeContent}>
              <span style={styles.modeName}>Все вопросы ({totalQuestions})</span>
              <span style={styles.modeDesc}>Пройти все вопросы раздела</span>
            </div>
          </button>

          {/* Дополнительные опции */}
          {totalQuestions > 14 && (
            <>
              <button
                onClick={() => onSelect(selectedSection, 20)}
                style={styles.modeButton}
              >
                <div style={styles.modeIcon}>🎯</div>
                <div style={styles.modeContent}>
                  <span style={styles.modeName}>20 вопросов</span>
                  <span style={styles.modeDesc}>Расширенная тренировка</span>
                </div>
              </button>

              <button
                onClick={() => onSelect(selectedSection, 5)}
                style={styles.modeButton}
              >
                <div style={styles.modeIcon}>⚡</div>
                <div style={styles.modeContent}>
                  <span style={styles.modeName}>5 вопросов</span>
                  <span style={styles.modeDesc}>Быстрая проверка</span>
                </div>
              </button>
            </>
          )}
        </div>
      </div>
    );
  }

  // Список разделов
  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2 style={styles.title}>Выберите раздел</h2>
        <button onClick={onBack} style={styles.backButton}>
          ← В меню
        </button>
      </div>

      <div style={styles.sectionsGrid}>
        {sections.map((section, index) => {
          const count = getQuestionsCount(section);
          const stats = sectionStats?.[section] || { accuracy: 0, totalTests: 0 };
          
          return (
            <button
              key={index}
              onClick={() => setSelectedSection(section)}
              style={styles.sectionButton}
            >
              <div style={styles.sectionContent}>
                <div style={styles.sectionLeft}>
                  <span style={styles.sectionName}>{section}</span>
                  <div style={styles.sectionMeta}>
                    <span style={styles.questionCount}>{count} вопросов</span>
                    {stats.totalTests > 0 && (
                      <span style={{
                        ...styles.lastScore,
                        color: getAccuracyColor(stats.accuracy)
                      }}>
                        {stats.accuracy}%
                      </span>
                    )}
                  </div>
                </div>
                <span style={styles.sectionArrow}>→</span>
              </div>
              
              {/* Прогресс бар если есть статистика */}
              {stats.totalTests > 0 && (
                <div style={styles.miniProgressBar}>
                  <div 
                    style={{
                      ...styles.miniProgressFill,
                      width: `${stats.accuracy}%`,
                      backgroundColor: getAccuracyColor(stats.accuracy)
                    }}
                  />
                </div>
              )}
            </button>
          );
        })}
      </div>

      <div style={styles.footer}>
        <p style={styles.footerText}>
          Всего разделов: {sections.length}
        </p>
      </div>
    </div>
  );
}

// Вспомогательная функция для цвета прогресса
function getAccuracyColor(accuracy) {
  if (accuracy >= 85) return '#81c784';
  if (accuracy >= 60) return '#ffb74d';
  return '#e57373';
}

const styles = {
  container: {
    maxWidth: '800px',
    margin: '40px auto',
    padding: '20px'
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '30px'
  },
  title: {
    color: '#fff',
    margin: 0,
    fontSize: '28px'
  },
  backButton: {
    padding: '10px 20px',
    backgroundColor: '#333',
    color: '#fff',
    border: '1px solid #444',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '15px'
  },
  sectionsGrid: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px'
  },
  sectionButton: {
    padding: '18px 24px',
    backgroundColor: '#2a2a2a',
    color: '#eee',
    border: '2px solid #444',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '16px',
    textAlign: 'left',
    transition: 'all 0.2s',
    position: 'relative',
    overflow: 'hidden'
  },
  sectionContent: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  sectionLeft: {
    display: 'flex',
    flexDirection: 'column',
    gap: '5px',
    alignItems: 'flex-start'
  },
  sectionName: {
    fontWeight: '500',
    fontSize: '16px'
  },
  sectionMeta: {
    display: 'flex',
    gap: '15px',
    fontSize: '13px'
  },
  questionCount: {
    color: '#888'
  },
  lastScore: {
    fontWeight: 'bold'
  },
  sectionArrow: {
    color: '#64b5f6',
    fontSize: '20px'
  },
  miniProgressBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '3px',
    backgroundColor: '#333'
  },
  miniProgressFill: {
    height: '100%',
    transition: 'width 0.3s ease'
  },
  footer: {
    marginTop: '30px',
    textAlign: 'center',
    padding: '20px',
    borderTop: '1px solid #333'
  },
  footerText: {
    color: '#666',
    fontSize: '14px',
    margin: 0
  },
  // Стили для экрана выбора режима
  modeSection: {
    marginTop: '30px'
  },
  modeTitle: {
    color: '#fff',
    fontSize: '20px',
    marginBottom: '20px'
  },
  statsCard: {
    backgroundColor: '#1e1e1e',
    borderRadius: '8px',
    padding: '20px',
    marginBottom: '25px',
    border: '1px solid #333'
  },
  statsRow: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '10px'
  },
  statLabel: {
    color: '#888',
    fontSize: '14px'
  },
  statValue: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: '16px'
  },
  progressBar: {
    height: '8px',
    backgroundColor: '#333',
    borderRadius: '4px',
    overflow: 'hidden',
    marginTop: '10px'
  },
  progressFill: {
    height: '100%',
    transition: 'width 0.3s ease'
  },
  modeButton: {
    display: 'flex',
    alignItems: 'center',
    gap: '15px',
    width: '100%',
    padding: '20px',
    backgroundColor: '#2a2a2a',
    border: '2px solid #444',
    borderRadius: '8px',
    cursor: 'pointer',
    marginBottom: '12px',
    transition: 'all 0.2s',
    textAlign: 'left'
  },
  modeIcon: {
    fontSize: '32px'
  },
  modeContent: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px'
  },
  modeName: {
    color: '#fff',
    fontSize: '16px',
    fontWeight: '500'
  },
  modeDesc: {
    color: '#888',
    fontSize: '13px'
  }
};