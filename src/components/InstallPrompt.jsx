import React, { useState, useEffect } from 'react';

/**
 * Баннер установки PWA.
 * Появляется автоматически когда браузер готов предложить установку.
 * Пользователь может установить приложение или отклонить (не покажется снова).
 */
export default function InstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Если уже отклонил — не показываем
    if (localStorage.getItem('pwa_install_dismissed')) return;

    const handler = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setVisible(true);
    };

    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setVisible(false);
    }
    setDeferredPrompt(null);
  };

  const handleDismiss = () => {
    setVisible(false);
    localStorage.setItem('pwa_install_dismissed', '1');
  };

  if (!visible) return null;

  return (
    <div style={styles.banner}>
      <div style={styles.left}>
        <span style={styles.icon}>📲</span>
        <div>
          <div style={styles.title}>Установить приложение</div>
          <div style={styles.subtitle}>Работает офлайн, без браузера</div>
        </div>
      </div>
      <div style={styles.actions}>
        <button onClick={handleInstall} style={styles.installBtn}>
          Установить
        </button>
        <button onClick={handleDismiss} style={styles.dismissBtn}>
          ✕
        </button>
      </div>
    </div>
  );
}

const styles = {
  banner: {
    position: 'fixed',
    bottom: '20px',
    left: '50%',
    transform: 'translateX(-50%)',
    width: 'calc(100% - 40px)',
    maxWidth: '480px',
    backgroundColor: 'var(--bg-card)',
    border: '1px solid var(--accent)',
    borderRadius: '14px',
    padding: '14px 16px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '12px',
    boxShadow: '0 8px 32px rgba(108, 99, 255, 0.25)',
    zIndex: 1000,
    animation: 'slideUp 0.3s ease-out'
  },
  left: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    flex: 1,
    minWidth: 0
  },
  icon: {
    fontSize: '28px',
    flexShrink: 0
  },
  title: {
    color: 'var(--text-primary)',
    fontWeight: '600',
    fontSize: '14px'
  },
  subtitle: {
    color: 'var(--text-muted)',
    fontSize: '12px',
    marginTop: '2px'
  },
  actions: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    flexShrink: 0
  },
  installBtn: {
    padding: '8px 16px',
    backgroundColor: 'var(--accent)',
    color: '#fff',
    border: 'none',
    borderRadius: '8px',
    fontSize: '13px',
    fontWeight: '600',
    cursor: 'pointer',
    whiteSpace: 'nowrap'
  },
  dismissBtn: {
    padding: '8px 10px',
    backgroundColor: 'transparent',
    color: 'var(--text-muted)',
    border: '1px solid var(--border)',
    borderRadius: '8px',
    fontSize: '13px',
    cursor: 'pointer'
  }
};
