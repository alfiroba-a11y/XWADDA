(() => {
  const setMetric = (name, value) => {
    document.querySelectorAll('[data-live-stat="' + name + '"]').forEach(node => {
      node.textContent = value;
    });
  };
  const number = value => Number(value || 0).toLocaleString('en-US');
  const track = document.querySelector('.live-stats-track');
  const firstGroup = track?.querySelector('.live-stats-group');
  if (track && firstGroup && track.children.length < 2) {
    const duplicate = firstGroup.cloneNode(true);
    duplicate.setAttribute('aria-hidden', 'true');
    duplicate.querySelectorAll('[data-live-stat]').forEach(node => node.removeAttribute('data-live-stat'));
    track.append(duplicate);
  }

  const refresh = async () => {
    try {
      const [statsResponse, currencyResponse, quoteResponse] = await Promise.all([
        fetch('/api/public/homepage-stats', { cache: 'no-store' }),
        fetch('/api/public/currencies', { cache: 'no-store' }),
        fetch('/api/public/market-quotes', { cache: 'no-store' }).catch(() => null)
      ]);
      const [stats, currencyData, quote] = await Promise.all([
        statsResponse.json(),
        currencyResponse.json(),
        quoteResponse?.json().catch(() => null)
      ]);
      if (stats.ok) {
        setMetric('deals', number(stats.dealsProtected));
        setMetric('reports', number(stats.verifiedScamReports));
        setMetric('walletChecks', number(stats.walletChecks));
        const kesPerUsd = Number(currencyData?.rates?.KES);
        const usdtPerUsd = Number(currencyData?.rates?.USDT);
        const securedKes = Number(stats.secured?.KES || 0);
        const securedUsdt = Number(stats.secured?.USDT || 0);
        const usdtKes = Number(quote?.ok && quote.mid) || (kesPerUsd && usdtPerUsd ? kesPerUsd * usdtPerUsd : 0);
        if (usdtKes > 0) {
          const usdTotal = securedKes / usdtKes + securedUsdt;
          setMetric('secured', '$' + number(Math.round(usdTotal)));
        } else {
          setMetric('secured', 'KES ' + number(Math.round(securedKes)) + ' · USDT ' + number(securedUsdt));
        }
      }
      if (currencyData?.ok && Array.isArray(currencyData.currencies)) {
        setMetric('currencies', number(currencyData.currencies.length));
      }
    } catch {
      // Keep the last values shown when a refresh is temporarily unavailable.
    }
  };

  refresh();
  window.setInterval(refresh, 60 * 1000);
})();
