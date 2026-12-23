(() => {
  'use strict';
  const api = typeof browser !== 'undefined' ? browser : chrome;

  // Fills each [data-i18n] element with its translation; **word** in a message becomes bold
  const i18n = globalThis.SAUDALABS_I18N;
  function fillTexts() {
    document.documentElement.lang = i18n.getUILanguage();
    document.querySelectorAll('[data-i18n]').forEach((node) => {
      const msg = i18n.getMessage(node.getAttribute('data-i18n'));
      if (!msg) return;
      node.replaceChildren(...msg.split('**').map((part, i) => {
        if (i % 2 === 0) return document.createTextNode(part);
        const strong = document.createElement('strong');
        strong.textContent = part;
        return strong;
      }));
    });
  }
  fillTexts();
  i18n.onChange(fillTexts);
  document.querySelector('.foot').append(i18n.picker());

  if (!api || !api.tabs) return;
  const say = (key) => { document.getElementById('statusBox').textContent = i18n.getMessage(key); };

  // Opens someone's profile with our window already on it
  const handle = document.getElementById('handle');
  const nameField = () => {
    handle.placeholder = i18n.getMessage('x_popupHandle');
    handle.setAttribute('aria-label', handle.placeholder);
  };
  nameField();
  i18n.onChange(nameField);
  document.getElementById('profileForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = handle.value.trim().replace(/^https?:\/\/(www\.)?(x|twitter)\.com\//i, '').replace(/^@/, '').split(/[/?#]/)[0];
    if (!/^[A-Za-z0-9_]{1,15}$/.test(name)) { say('x_popupBadHandle'); return; }
    api.tabs.create({ url: `https://x.com/${name}#saudalabs-export` });
    window.close();
  });

  api.tabs.query({ active: true, currentWindow: true }).then((tabs) => {
    const tab = tabs && tabs[0];
    if (!tab || !tab.id) return;
    api.tabs.sendMessage(tab.id, { type: 'SAUDALABS_XBM_OPEN' }).then((resp) => {
      if (resp && resp.opened) {
        window.close();
      } else if (resp && resp.reason) {
        const box = document.getElementById('statusBox');
        if (box) box.textContent = resp.reason;
      }
    }).catch(() => {
      // On X, but the page was opened before the extension was installed or updated
      if (/^https:\/\/(x|twitter)\.com\//.test(tab.url || '')) say('x_popupReload');
    });
  }).catch(() => {});
})();
