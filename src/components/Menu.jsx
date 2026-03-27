import React from 'react';

export default function Menu({
  totalQuestions,
  favoritesCount,
  mistakesCount,
  hasMistakes,
  theme,
  onToggleTheme,
  onExam,
  onSectionSelect,
  onViewStatistics,
  onStartFavorites,
  onStartMistakes
}) {
  return (
    <div style={styles.container(theme)}>
      {/* Переключатель темы */}
      <button onClick={onToggleTheme} style={styles.themeToggle(theme)} title="Сменить тему">
        {theme === 'dark' ? '☀️' : '🌙'}
      </button>

      <div style={styles.header}>
        <h1 style={styles.title}>1С:Профессионал</h1>
        <p style={styles.subtitle}>Система тестирования</p>
      </div>

      <div style={styles.infoBlock(theme)}>
        <div style={styles.infoGrid}>
          <div style={styles.infoItem}>
            <div style={styles.infoValue}>📚</div>
            <div style={styles.infoNumber(theme)}>{totalQuestions}</div>
            <div style={styles.infoLabel(theme)}>вопросов</div>
          </div>
          <div style={styles.infoItem}>
            <div style={styles.infoValue}>★</div>
            <div style={styles.infoNumber(theme)}>{favoritesCount}</div>
            <div style={styles.infoLabel(theme)}>избранных</div>
          </div>
          <div style={styles.infoItem}>
            <div style={styles.infoValue}>🔁</div>
            <div style={styles.infoNumber(theme)}>{mistakesCount}</div>
            <div style={styles.infoLabel(theme)}>ошибок</div>
          </div>
        </div>
      </div>

      <div style={styles.buttonsContainer}>
        <button onClick={onExam} style={styles.mainButton('#c0392b', '#e74c3c')}>
          📝 Сдать экзамен
          <span style={styles.buttonSubtext}>14 случайных вопросов</span>
        </button>

        <button onClick={onSectionSelect} style={styles.mainButton('#1565c0', '#1976d2')}>
          📖 Учить по разделам
          <span style={styles.buttonSubtext}>Выберите тему для изучения</span>
        </button>

        <button
          onClick={onStartFavorites}
          disabled={favoritesCount === 0}
          style={styles.mainButton(
            favoritesCount > 0 ? '#e65100' : '#555',
            favoritesCount > 0 ? '#f57c00' : '#666',
            favoritesCount === 0
          )}
        >
          ★ Избранное
          <span style={styles.buttonSubtext}>
            {favoritesCount > 0
              ? `${favoritesCount} вопросов в избранном`
              : 'Нет избранных вопросов'}
          </span>
        </button>

        <button
          onClick={onStartMistakes}
          disabled={!hasMistakes}
          style={styles.mainButton(
            hasMistakes ? '#6a1b9a' : '#555',
            hasMistakes ? '#8e24aa' : '#666',
            !hasMistakes
          )}
        >
          🔁 Работа над ошибками
          <span style={styles.buttonSubtext}>
            {hasMistakes
              ? `${mistakesCount} вопросов для повторения`
              : 'Пока нет сохранённых ошибок'}
          </span>
        </button>

        <button onClick={onViewStatistics} style={styles.mainButton('#1b5e20', '#2e7d32')}>
          📊 Статистика
          <span style={styles.buttonSubtext}>Просмотреть результаты</span>
        </button>
      </div>

      <div style={styles.footer(theme)}>
        <p style={styles.footerText(theme)}>
          💡 Горячие клавиши: 1–6 выбор ответа, ←→ навигация, ★ добавить в избранное
        </p>
      </div>
    </div>
  );
}

const styles = {
  container: (theme) => ({
    maxWidth: '600px',
    margin: '60px auto',
    textAlign: 'center',
    padding: '20px',
    position: 'relative'
  }),
  themeToggle: (theme) => ({
    position: 'absolute',
    top: 0,
    right: '20px',
    background: 'none',
    border: `1px solid var(--border)`,
    borderRadius: '8px',
    padding: '8px 12px',
    cursor: 'pointer',
    fontSize: '18px',
    color: 'var(--text-secondary)',
    transition: 'all 0.2s'
  }),
  header: {
    marginBottom: '32px'
  },
  title: {
    color: 'var(--text-primary)',
    fontSize: '40px',
    margin: '0 0 8px 0',
    fontWeight: '700',
    letterSpacing: '-0.5px'
  },
  subtitle: {
    color: 'var(--text-secondary)',
    fontSize: '16px',
    margin: 0
  },
  infoBlock: (theme) => ({
    backgroundColor: 'var(--bg-card)',
    borderRadius: '14px',
    padding: '20px',
    marginBottom: '28px',
    border: '1px solid var(--border)',
    boxShadow: 'var(--shadow-sm)'
  }),
  infoGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr 1fr',
    gap: '16px'
  },
  infoItem: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '4px'
  },
  infoValue: {
    fontSize: '24px'
  },
  infoNumber: (theme) => ({
    fontSize: '28px',
    fontWeight: '700',
    color: 'var(--accent)',
    lineHeight: 1
  }),
  infoLabel: (theme) => ({
    fontSize: '12px',
    color: 'var(--text-muted)'
  }),
  buttonsContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    alignItems: 'center'
  },
  mainButton: (colorFrom, colorTo, disabled = false) => ({
    padding: '16px 28px',
    fontSize: '16px',
    fontWeight: '600',
    color: '#fff',
    background: disabled
      ? 'var(--bg-card-2)'
      : `linear-gradient(135deg, ${colorFrom}, ${colorTo})`,
    border: 'none',
    borderRadius: '12px',
    cursor: disabled ? 'not-allowed' : 'pointer',
    width: '100%',
    maxWidth: '420px',
    transition: 'transform 0.15s, box-shadow 0.15s',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '4px',
    opacity: disabled ? 0.6 : 1,
    boxShadow: disabled ? 'none' : '0 2px 12px rgba(0,0,0,0.2)'
  }),
  buttonSubtext: {
    fontSize: '12px',
    opacity: 0.85,
    fontWeight: '400'
  },
  footer: (theme) => ({
    marginTop: '40px',
    padding: '16px',
    borderTop: '1px solid var(--border)'
  }),
  footerText: (theme) => ({
    color: 'var(--text-muted)',
    fontSize: '13px',
    margin: 0
  })
};
