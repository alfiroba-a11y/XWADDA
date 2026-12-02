(() => {
  let telegramIdentifier = '';
  let whatsappIdentifier = '';

  const cardFor = name => document.querySelector('[data-platform="' + name + '"]');
  const setLinks = (card, selector, href) => {
    card?.querySelectorAll(selector).forEach(link => {
      link.href = href || '/contact';
      link.setAttribute('aria-disabled', href ? 'false' : 'true');
    });
  };
  const maskWhatsApp = value => {
    if (!value) return 'Number not configured';
    const match = String(value || '').match(/^\+\d{1,3}/);
    return (match ? match[0] + ' ' : '') + '•••• ••••';
  };
  const setWhatsAppVisible = visible => {
    const handle = cardFor('whatsapp')?.querySelector('[data-reveal-whatsapp]');
    if (!handle) return;
    handle.textContent = visible ? (whatsappIdentifier || 'Number not set') : maskWhatsApp(whatsappIdentifier);
    handle.dataset.revealed = String(Boolean(visible));
    handle.setAttribute('aria-label', visible ? 'Hide WhatsApp number' : 'Tap to reveal WhatsApp number');
  };

  async function copyText(value) {
    if (!value) return false;
    try {
      await navigator.clipboard.writeText(value);
      return true;
    } catch {
      const field = document.createElement('textarea');
      field.value = value;
      field.style.position = 'fixed';
      field.style.opacity = '0';
      document.body.append(field);
      field.select();
      const copied = document.execCommand('copy');
      field.remove();
      return copied;
    }
  }

  function bindContactActions() {
    document.querySelectorAll('[data-copy-handle="telegram"]').forEach(button => {
      if (button.dataset.bound) return;
      button.dataset.bound = 'true';
      button.addEventListener('click', async () => {
        const copied = await copyText(telegramIdentifier);
        button.setAttribute('aria-label', copied ? 'Telegram username copied' : 'Could not copy Telegram username');
        window.setTimeout(() => button.setAttribute('aria-label', 'Copy Telegram username'), 1600);
      });
    });

    const reveal = cardFor('whatsapp')?.querySelector('[data-reveal-whatsapp]');
    if (reveal && !reveal.dataset.bound) {
      reveal.dataset.bound = 'true';
      reveal.addEventListener('click', () => {
        setWhatsAppVisible(reveal.dataset.revealed !== 'true');
      });
    }

    const copy = cardFor('whatsapp')?.querySelector('[data-copy-whatsapp]');
    if (copy && !copy.dataset.bound) {
      copy.dataset.bound = 'true';
      copy.addEventListener('click', async () => {
        const copied = await copyText(whatsappIdentifier);
        if (copied) setWhatsAppVisible(true);
        const label = copy.querySelector('span');
        if (label) label.textContent = copied ? 'Copied' : 'Unavailable';
        window.setTimeout(() => { if (label) label.textContent = 'Copy'; }, 1800);
      });
    }
  }

  async function refreshChannels() {
    try {
      const response = await fetch('/api/public/support-contacts', { cache: 'no-store' });
      const data = await response.json();
      if (!response.ok || !data.ok) return;

      const telegram = data.bots?.telegram || {};
      const whatsapp = data.bots?.whatsapp || {};
      const contacts = data.contacts || {};
      const telegramCard = cardFor('telegram');
      const whatsappCard = cardFor('whatsapp');

      telegramIdentifier = telegram.identifier || '';
      if (telegramCard) {
        const handle = telegramCard.querySelector('[data-platform-handle]');
        const status = telegramCard.querySelector('[data-platform-status]');
        if (handle) handle.textContent = telegramIdentifier || 'Telegram bot not set';
        setLinks(telegramCard, '[data-platform-cta], [data-platform-cta-label]', telegram.url);
        if (status) {
          status.textContent = telegram.online ? 'LIVE' : 'OFFLINE';
          status.dataset.online = String(Boolean(telegram.online));
        }
      }

      whatsappIdentifier = whatsapp.identifier || '';
      const whatsappUrl = whatsapp.url || contacts.supportUsername?.url ||
        contacts.support1 || data.whatsappChannel || '';
      if (whatsappCard) {
        setWhatsAppVisible(false);
        setLinks(whatsappCard, '[data-platform-cta], [data-platform-cta-label]', whatsappUrl);
        const status = whatsappCard.querySelector('[data-platform-status]');
        if (status) {
          status.textContent = whatsapp.online ? 'LIVE' : 'OFFLINE';
          status.dataset.online = String(Boolean(whatsapp.online));
        }
      }
      bindContactActions();
    } catch {
      // Keep the last successfully loaded admin settings during a brief network issue.
    }
  }

  const track = document.getElementById('platform-card-track');
  document.querySelector('[data-platform-prev]')?.addEventListener('click', () => {
    track?.scrollBy({ left: -(track.clientWidth * 0.86), behavior: 'smooth' });
  });
  document.querySelector('[data-platform-next]')?.addEventListener('click', () => {
    track?.scrollBy({ left: track.clientWidth * 0.86, behavior: 'smooth' });
  });

  refreshChannels();
  window.setInterval(refreshChannels, 60 * 1000);
})();
