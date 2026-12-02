(() => {
  const refreshChannels = async () => {
    try {
      const response = await fetch('/api/public/support-contacts', { cache: 'no-store' });
      const data = await response.json();
      if (!response.ok || !data.ok) return;

      const telegram = data.bots?.telegram || {};
      const whatsapp = data.bots?.whatsapp || {};
      const contacts = data.contacts || {};
      const telegramCard = document.querySelector('[data-platform="telegram"]');
      const whatsappCard = document.querySelector('[data-platform="whatsapp"]');

      if (telegramCard) {
        const link = telegramCard.querySelector('[data-platform-cta]');
        const handle = telegramCard.querySelector('[data-platform-handle]');
        const status = telegramCard.querySelector('[data-platform-status]');
        if (link) {
          link.href = telegram.url || '/contact';
          link.textContent = telegram.url ? 'Open Telegram →' : 'Contact support →';
        }
        if (handle) handle.textContent = telegram.identifier || 'Not set in admin settings';
        if (status) {
          status.textContent = telegram.online ? 'LIVE' : 'OFFLINE';
          status.dataset.online = String(Boolean(telegram.online));
        }
      }

      if (whatsappCard) {
        const link = whatsappCard.querySelector('[data-platform-cta]');
        const handle = whatsappCard.querySelector('[data-platform-handle]');
        const status = whatsappCard.querySelector('[data-platform-status]');
        const target = whatsapp.url || contacts.supportUsername?.url ||
          contacts.support1 || data.whatsappChannel || '';
        if (link) {
          link.href = target || '/contact';
          link.textContent = target ? 'Open WhatsApp →' : 'Contact support →';
        }
        if (handle) handle.textContent = whatsapp.identifier || contacts.supportUsername?.username || 'Not set in admin settings';
        if (status) {
          status.textContent = whatsapp.online ? 'LIVE' : 'OFFLINE';
          status.dataset.online = String(Boolean(whatsapp.online));
        }
      }
    } catch {
      // Keep the last successfully loaded admin settings visible during a brief network issue.
    }
  };

  refreshChannels();
  window.setInterval(refreshChannels, 60 * 1000);
})();
