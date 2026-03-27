import React, { useState } from 'react';

export default function SectionList({
  sections,
  onSelect,
  onBack,
  questionsData,
  sectionStats
}) {
  const [selectedSection, setSelectedSection] = useState(null);

  const getQuestionsCount = (sectionName) => {
    if (!questionsData) return 0;
    return questionsData.filter(q => q.Раздел === sectionName).length;
  };

  if (selectedSection) {
    const totalQuestions = getQuestionsCount(selectedSection);
    const stats = sectionStats?.[selectedSection] || { accuracy: 0, totalTests: 0 };

    return (
      <div style={styles.container}>
        <div style={styles.header}>
          <button onClick={() => setSelectedSection(null)} style={styles.backButton}>
            ← Назад
          </button>
          <h2 style={styles.title}>{selectedSection}</h2>
        </div>

        {stats.totalTests > 0 && (
          <div style={styles.statsCard}>
            <div style={styles.statsRow}>
              <span style={styles.statLabel}>📊 Пройдено тестов:</span>
              <span style={styles.statValue}>{stats.totalTests}</span>
            </div>
            <div style={styles.statsRow}>
              <span style={styles.statLabel}>✅ Точность:</span>
              <span style={{ ...styles.statValue, color: getAccuracyColor(stats.accuracy) }}>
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

        <div style={styles.modeSection}>
          <h3 style={styles.modeTitle}>Выберите режим:</h3>

          <button onClick={() => onSelect(selectedSection, 14)} style={styles.modeButton}>
            <div style={styles.modeIcon}>📝</div>
            <div style={styles.modeContent}>
              <span style={styles.modeName}>Экзамен (14 вопросов)</span>
              <span style={styles.modeDesc}>Случайные 14 вопросов из раздела</span>
            </div>
          </button>

          <button onClick={() => onSelect(selectedSection, null)} style={styles.modeButton}>
            <div style={styles.modeIcon}>📚</div>
            <div style={styles.modeContent}>
              <span style={styles.modeName}>Все вопросы ({totalQuestions})</span>
              <span style={styles.modeDesc}>Пройти все вопросы раздела</span>
            </div>
          </button>

          {totalQuestions > 14 && (
            <>
              <button onClick={() => onSelect(selectedSection, 20)} style={styles.modeButton}>
                <div style={styles.modeIcon}>🎯</div>
                <div style={styles.modeContent}>
                  <span style={styles.modeName}>20 вопросов</span>
                  <span style={styles.modeDesc}>Расширенная тренировка</span>
                </div>
              </button>

              <button onClick={() => onSelect(selectedSection, 5)} style={styles.modeButton}>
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
                      <span style={{ ...styles.lastScore, color: getAccuracyColor(stats.accuracy) }}>
                        {stats.accuracy}%
                      </span>
                    )}
                  </div>
                </div>
                <span style={styles.sectionArrow}>→</span>
              </div>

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
        <p style={styles.footerText}>Всего разделов: {sections.length}</p>
      </div>
    </div>
  );
}

function getAccuracyColor(accuracy) {
  if (accuracy >= 85) return 'var(--green)';
  if (accuracy >= 60) return 'var(--yellow)';
  return 'var(--red)';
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
    color: 'var(--text-primary)',
    margin: 0,
    fontSize: '26px',
    fontWeight: '600'
  },
  backButton: {
    padding: '10px 20px',
    backgroundColor: 'var(--bg-card)',
    color: 'var(--text-primary)',
    border: '1px solid var(--border)',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '14px'
  },
  sectionsGrid: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px'
  },
  sectionButton: {
    padding: '16px 20px',
    backgroundColor: 'var(--bg-card)',
    color: 'var(--text-primary)',
    border: '1px solid var(--border)',
    borderRadius: '10px',
    cursor: 'pointer',
    fontSize: '15px',
    textAlign: 'left',
    transition: 'border-color 0.15s, background 0.15s',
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
    gap: '4px',
    alignItems: 'flex-start'
  },
  sectionName: {
    fontWeight: '500',
    fontSize: '15px',
    color: 'var(--text-primary)'
  },
  sectionMeta: {
    display: 'flex',
    gap: '14px',
    fontSize: '12px'
  },
  questionCount: { color: 'var(--text-muted)' },
  lastScore: { fontWeight: '700' },
  sectionArrow: { color: 'var(--accent)', fontSize: '18px' },
  miniProgressBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '3px',
    backgroundColor: 'var(--border)'
  },
  miniProgressFill: {
    height: '100%',
    transition: 'width 0.3s ease'
  },
  footer: {
    marginTop: '28px',
    textAlign: 'center',
    padding: '16px',
    borderTop: '1px solid var(--border)'
  },
  footerText: { color: 'var(--text-muted)', fontSize: '13px', margin: 0 },
  // режим выбора
  modeSection: { marginTop: '24px' },
  modeTitle: {
    color: 'var(--text-primary)',
    fontSize: '18px',
    marginBottom: '16px',
    fontWeight: '500'
  },
  statsCard: {
    backgroundColor: 'var(--bg-card)',
    borderRadius: '10px',
    padding: '18px',
    marginBottom: '20px',
    border: '1px solid var(--border)'
  },
  statsRow: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '8px'
  },
  statLabel: { color: 'var(--text-secondary)', fontSize: '14px' },
  statValue: { color: 'var(--text-primary)', fontWeight: '700', fontSize: '15px' },
  progressBar: {
    height: '6px',
    backgroundColor: 'var(--bg-input)',
    borderRadius: '3px',
    overflow: 'hidden',
    marginTop: '8px'
  },
  progressFill: { height: '100%', transition: 'width 0.3s ease' },
  modeButton: {
    display: 'flex',
    alignItems: 'center',
    gap: '14px',
    width: '100%',
    padding: '18px 20px',
    backgroundColor: 'var(--bg-card)',
    border: '1px solid var(--border)',
    borderRadius: '10px',
    cursor: 'pointer',
    marginBottom: '10px',
    transition: 'border-color 0.15s',
    textAlign: 'left'
  },
  modeIcon: { fontSize: '28px', flexShrink: 0 },
  modeContent: { display: 'flex', flexDirection: 'column', gap: '3px' },
  modeName: { color: 'var(--text-primary)', fontSize: '15px', fontWeight: '500' },
  modeDesc: { color: 'var(--text-muted)', fontSize: '12px' }
};
