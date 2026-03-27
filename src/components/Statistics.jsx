import React from 'react';

export default function Statistics({
  statistics,
  history,
  onBackToMenu,
  onClearHistory,
  favoritesCount,
  mistakesCount,
  onClearFavorites,
  onClearMistakes
}) {
  const { totalTests, averageScore, passedTests, failedTests, bestScore, bySection } = statistics;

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
    if (score >= 85) return 'var(--green)';
    if (score >= 60) return 'var(--yellow)';
    return 'var(--red)';
  };

  const modeLabel = (mode) => ({
    exam: 'Экзамен',
    practice: 'Тренировка',
    favorites: 'Избранное',
    mistakes: 'Ошибки'
  }[mode] || mode);

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>📊 Статистика</h1>
        <button onClick={onBackToMenu} style={styles.backButton}>← В меню</button>
      </div>

      {/* Общая статистика */}
      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>Общая статистика</h2>
        <div style={styles.statsGrid}>
          {[
            { value: totalTests, label: 'Всего тестов', color: 'var(--accent)' },
            { value: `${averageScore}%`, label: 'Средний результат', color: getScoreColor(averageScore) },
            { value: passedTests, label: 'Сдано', color: 'var(--green)' },
            { value: failedTests, label: 'Не сдано', color: 'var(--red)' },
            { value: `${bestScore}%`, label: 'Лучший результат', color: 'var(--blue)' }
          ].map((item, i) => (
            <div key={i} style={styles.statCard}>
              <div style={{ ...styles.statValue, color: item.color }}>{item.value}</div>
              <div style={styles.statLabel}>{item.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Избранное и ошибки */}
      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>Мои данные</h2>
        <div style={styles.dataRow}>
          <div style={styles.dataCard}>
            <span style={styles.dataIcon}>★</span>
            <div style={styles.dataInfo}>
              <div style={styles.dataValue}>{favoritesCount}</div>
              <div style={styles.dataLabel}>Избранных вопросов</div>
            </div>
            {favoritesCount > 0 && (
              <button onClick={onClearFavorites} style={styles.clearSmall}>
                Очистить
              </button>
            )}
          </div>
          <div style={styles.dataCard}>
            <span style={styles.dataIcon}>🔁</span>
            <div style={styles.dataInfo}>
              <div style={styles.dataValue}>{mistakesCount}</div>
              <div style={styles.dataLabel}>Вопросов с ошибками</div>
            </div>
            {mistakesCount > 0 && (
              <button onClick={onClearMistakes} style={styles.clearSmall}>
                Очистить
              </button>
            )}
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
                  <span style={{ ...styles.sectionAccuracy, color: getScoreColor(data.accuracy) }}>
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
            <button onClick={onClearHistory} style={styles.clearButton}>
              Очистить историю
            </button>
          )}
        </div>

        {history.length === 0 ? (
          <div style={styles.emptyHistory}>История пуста. Пройдите первый тест!</div>
        ) : (
          <div style={styles.historyList}>
            {history.slice(0, 20).map((test) => (
              <div key={test.id} style={styles.historyItem}>
                <div style={styles.historyMain}>
                  <span style={{ ...styles.historyScore, color: getScoreColor(test.percent) }}>
                    {test.percent}%
                  </span>
                  <span style={{ ...styles.historyStatus, color: test.passed ? 'var(--green)' : 'var(--red)' }}>
                    {test.passed ? '✓ Сдан' : '✗ Не сдан'}
                  </span>
                </div>
                <div style={styles.historyDetails}>
                  <span>{formatDate(test.date)}</span>
                  {test.section && <span>• {test.section}</span>}
                  <span>• {modeLabel(test.mode)}</span>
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
    color: 'var(--text-primary)'
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '28px'
  },
  title: { margin: 0, fontSize: '30px', fontWeight: '600', color: 'var(--text-primary)' },
  backButton: {
    padding: '10px 20px',
    backgroundColor: 'var(--bg-card)',
    color: 'var(--text-primary)',
    border: '1px solid var(--border)',
    borderRadius: '8px',
    cursor: 'pointer'
  },
  section: {
    marginBottom: '28px',
    backgroundColor: 'var(--bg-card)',
    borderRadius: '14px',
    padding: '24px',
    border: '1px solid var(--border)'
  },
  sectionTitle: { margin: '0 0 18px 0', fontSize: '20px', fontWeight: '500', color: 'var(--text-primary)' },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
    gap: '12px'
  },
  statCard: {
    backgroundColor: 'var(--bg-card-2)',
    borderRadius: '10px',
    padding: '18px',
    textAlign: 'center'
  },
  statValue: { fontSize: '32px', fontWeight: '700', marginBottom: '4px' },
  statLabel: { fontSize: '12px', color: 'var(--text-muted)' },
  dataRow: { display: 'flex', gap: '12px', flexWrap: 'wrap' },
  dataCard: {
    flex: 1,
    minWidth: '200px',
    backgroundColor: 'var(--bg-card-2)',
    borderRadius: '10px',
    padding: '16px',
    display: 'flex',
    alignItems: 'center',
    gap: '12px'
  },
  dataIcon: { fontSize: '28px' },
  dataInfo: { flex: 1 },
  dataValue: { fontSize: '24px', fontWeight: '700', color: 'var(--accent)' },
  dataLabel: { fontSize: '12px', color: 'var(--text-muted)' },
  clearSmall: {
    padding: '6px 12px',
    fontSize: '12px',
    background: 'none',
    border: '1px solid var(--red)',
    color: 'var(--red)',
    borderRadius: '6px',
    cursor: 'pointer'
  },
  sectionsList: { display: 'flex', flexDirection: 'column', gap: '12px' },
  sectionCard: {
    backgroundColor: 'var(--bg-card-2)',
    borderRadius: '8px',
    padding: '14px'
  },
  sectionHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '6px'
  },
  sectionName: { fontSize: '14px', fontWeight: '500', color: 'var(--text-primary)' },
  sectionAccuracy: { fontSize: '16px', fontWeight: '700' },
  sectionDetails: {
    display: 'flex',
    gap: '14px',
    fontSize: '12px',
    color: 'var(--text-muted)',
    marginBottom: '8px'
  },
  progressBar: { height: '6px', backgroundColor: 'var(--bg-input)', borderRadius: '3px', overflow: 'hidden' },
  progressFill: { height: '100%', transition: 'width 0.3s ease' },
  historyHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '16px'
  },
  clearButton: {
    padding: '8px 14px',
    background: 'transparent',
    color: 'var(--red)',
    border: '1px solid var(--red)',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '13px'
  },
  emptyHistory: {
    textAlign: 'center',
    color: 'var(--text-muted)',
    padding: '28px',
    fontSize: '15px'
  },
  historyList: { display: 'flex', flexDirection: 'column', gap: '10px' },
  historyItem: {
    backgroundColor: 'var(--bg-card-2)',
    borderRadius: '8px',
    padding: '14px'
  },
  historyMain: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '6px'
  },
  historyScore: { fontSize: '22px', fontWeight: '700' },
  historyStatus: { fontSize: '13px', fontWeight: '600' },
  historyDetails: {
    display: 'flex',
    gap: '8px',
    fontSize: '12px',
    color: 'var(--text-muted)',
    flexWrap: 'wrap'
  }
};
