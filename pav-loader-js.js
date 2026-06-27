/**
 * Purpose Alignment Vault™ — Embed Loader
 * by ELVT Social
 *
 * USAGE:
 * <div id="purpose-vault"></div>
 * <script src="https://YOUR-GITHUB-USERNAME.github.io/purpose-alignment-vault/pav-loader.js"></script>
 *
 * OPTIONS (data attributes on the div):
 *   data-width="100%"       — container width (default: 100%)
 *   data-height="700px"     — container height (default: 100vh)
 *   data-border="none"      — border style (default: none)
 *   data-radius="0"         — border radius (default: 0)
 */
(function () {
  'use strict';

  const VAULT_URL_BASE = (function () {
    const scripts = document.querySelectorAll('script[src]');
    for (const s of scripts) {
      if (s.src.includes('pav-loader')) {
        return s.src.substring(0, s.src.lastIndexOf('/') + 1);
      }
    }
    return './';
  })();

  const VAULT_PAGE = VAULT_URL_BASE + 'purpose-alignment-vault.html';

  function init() {
    const container = document.getElementById('purpose-vault');
    if (!container) {
      console.warn('[PAV] No element with id="purpose-vault" found.');
      return;
    }

    const width = container.getAttribute('data-width') || '100%';
    const height = container.getAttribute('data-height') || '100vh';
    const border = container.getAttribute('data-border') || 'none';
    const radius = container.getAttribute('data-radius') || '0';

    const iframe = document.createElement('iframe');
    iframe.src = VAULT_PAGE;
    iframe.style.cssText = `
      width: ${width};
      height: ${height};
      border: ${border};
      border-radius: ${radius};
      display: block;
      overflow: hidden;
    `;
    iframe.setAttribute('allowfullscreen', '');
    iframe.setAttribute('loading', 'lazy');
    iframe.setAttribute('title', 'Purpose Alignment Vault™ by ELVT Social');

    container.innerHTML = '';
    container.appendChild(iframe);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();