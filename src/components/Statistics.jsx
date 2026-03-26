import React from 'react';

export default function Statistics({ 
  statistics, 
  history, 
  onBackToMenu,
  onClearHistory 
}) {
  const { 
    totalTests, 
    averageScore, 
    passedTests, 
    failedTests, 
    bestScore,
    bySection 
  } = statistics;

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ru-RU', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getScoreColor = (score) => {
    if (score >= 85) return '#81c784';
    if (score >= 60) return '#ffb74d';
    return '#e57373';
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>📊 Статистика</h1>
        <button onClick={onBackToMenu} style={styles.backButton}>
          ← В меню
        </button>
      </div>

      {/* Общая статистика */}
      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>Общая статистика</h2>
        
        <div style={styles.statsGrid}>
          <div style={styles.statCard}>
            <div style={styles.statValue}>{totalTests}</div>
            <div style={styles.statLabel}>Всего тестов</div>
          </div>
          
          <div style={styles.statCard}>
            <div style={{ ...styles.statValue, color: getScoreColor(averageScore) }}>
              {averageScore}%
            </div>
            <div style={styles.statLabel}>Средний результат</div>
          </div>
          
          <div style={styles.statCard}>
            <div style={{ ...styles.statValue, color: '#81c784' }}>
              {passedTests}
            </div>
            <div style={styles.statLabel}>Сдано тестов</div>
          </div>
          
          <div style={styles.statCard}>
            <div style={{ ...styles.statValue, color: '#e57373' }}>
              {failedTests}
            </div>
            <div style={styles.statLabel}>Не сдано</div>
          </div>
          
          <div style={styles.statCard}>
            <div style={{ ...styles.statValue, color: '#64b5f6' }}>
              {bestScore}%
            </div>
            <div style={styles.statLabel}>Лучший результат</div>
          </div>
        </div>
      </div>

      {/* Статистика по разделам */}
      {Object.keys(bySection).length > 0 && (
        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>По разделам</h2>
          <div style={styles.sectionsList}>
            {Object.entries(bySection).map(([sectionName, data]) => (
              <div key={sectionName} style={styles.sectionCard}>
                <div style={styles.sectionHeader}>
                  <span style={styles.sectionName}>{sectionName}</span>
                  <span style={{ 
                    ...styles.sectionAccuracy, 
                    color: getScoreColor(data.accuracy) 
                  }}>
                    {data.accuracy}%
                  </span>
                </div>
                <div style={styles.sectionDetails}>
                  <span>Тестов: {data.total}</span>
                  <span>✓ {data.passed} | ✗ {data.total - data.passed}</span>
                </div>
                <div style={styles.progressBar}>
                  <div 
                    style={{
                      ...styles.progressFill,
                      width: `${data.accuracy}%`,
                      backgroundColor: getScoreColor(data.accuracy)
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* История тестирований */}
      <div style={styles.section}>
        <div style={styles.historyHeader}>
          <h2 style={styles.sectionTitle}>История тестирований</h2>
          {history.length > 0 && (
            <button 
              onClick={onClearHistory}
              style={styles.clearButton}
            >
              Очистить историю
            </button>
          )}
        </div>
        
        {history.length === 0 ? (
          <div style={styles.emptyHistory}>
            История пуста. Пройдите первый тест!
          </div>
        ) : (
          <div style={styles.historyList}>
            {history.slice(0, 20).map((test) => (
              <div key={test.id} style={styles.historyItem}>
                <div style={styles.historyMain}>
                  <span style={{
                    ...styles.historyScore,
                    color: getScoreColor(test.percent)
                  }}>
                    {test.percent}%
                  </span>
                  <span style={styles.historyStatus}>
                    {test.passed ? '✓ Сдан' : '✗ Не сдан'}
                  </span>
                </div>
                <div style={styles.historyDetails}>
                  <span>{formatDate(test.date)}</span>
                  {test.section && <span>• {test.section}</span>}
                  <span>• {test.mode === 'practice' ? 'Тренировка' : 'Экзамен'}</span>
                  <span>• {test.correct}/{test.total}</span>
                </div>
              </div>
            ))}
          </div>
        )}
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
    alignItems: 'center',
    marginBottom: '30px'
  },
  title: {
    margin: 0,
    fontSize: '32px',
    color: '#fff'
  },
  backButton: {
    padding: '10px 20px',
    backgroundColor: '#333',
    color: '#fff',
    border: '1px solid #444',
    borderRadius: '6px',
    cursor: 'pointer'
  },
  section: {
    marginBottom: '40px',
    backgroundColor: '#1e1e1e',
    borderRadius: '12px',
    padding: '25px'
  },
  sectionTitle: {
    margin: '0 0 20px 0',
    fontSize: '24px',
    color: '#fff'
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
    gap: '15px'
  },
  statCard: {
    backgroundColor: '#2a2a2a',
    borderRadius: '8px',
    padding: '20px',
    textAlign: 'center'
  },
  statValue: {
    fontSize: '36px',
    fontWeight: 'bold',
    marginBottom: '5px',
    color: '#64b5f6'
  },
  statLabel: {
    fontSize: '14px',
    color: '#888'
  },
  sectionsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px'
  },
  sectionCard: {
    backgroundColor: '#2a2a2a',
    borderRadius: '8px',
    padding: '15px'
  },
  sectionHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '8px'
  },
  sectionName: {
    fontSize: '16px',
    fontWeight: 'bold',
    color: '#fff'
  },
  sectionAccuracy: {
    fontSize: '18px',
    fontWeight: 'bold'
  },
  sectionDetails: {
    display: 'flex',
    gap: '15px',
    fontSize: '14px',
    color: '#888',
    marginBottom: '10px'
  },
  progressBar: {
    height: '8px',
    backgroundColor: '#333',
    borderRadius: '4px',
    overflow: 'hidden'
  },
  progressFill: {
    height: '100%',
    transition: 'width 0.3s ease'
  },
  historyHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '20px'
  },
  clearButton: {
    padding: '8px 16px',
    backgroundColor: 'transparent',
    color: '#e57373',
    border: '1px solid #e57373',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '14px'
  },
  emptyHistory: {
    textAlign: 'center',
    color: '#666',
    padding: '30px',
    fontSize: '16px'
  },
  historyList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px'
  },
  historyItem: {
    backgroundColor: '#2a2a2a',
    borderRadius: '8px',
    padding: '15px'
  },
  historyMain: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '8px'
  },
  historyScore: {
    fontSize: '24px',
    fontWeight: 'bold'
  },
  historyStatus: {
    fontSize: '14px',
    color: '#888'
  },
  historyDetails: {
    display: 'flex',
    gap: '10px',
    fontSize: '13px',
    color: '#666',
    flexWrap: 'wrap'
  }
};