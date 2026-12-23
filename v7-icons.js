/* 逐站 v7 · 图标 sprite（24 网格 / 1.75 描线 / 圆头圆角 / 单色 currentColor）
   用法： <svg class="ic ic-24"><use href="#i-today"/></svg>   或   v7icon('today','ic-24') */
(function () {
  if (window.__v7iconsLoaded) return;
  window.__v7iconsLoaded = true;
  var syms = {
    'today': '<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4M8 14h3M8 17h6"/>',
    'schedule': '<path d="M6 4.5v15M12 4.5v15M18 4.5v15"/><circle cx="6" cy="8" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="18" cy="16" r="1.6"/>',
    'record': '<path d="M6 3.5h12v17l-2.5-1.5L13 20.5l-2.5-1.5L8 20.5 6 19z"/><path d="M9 8h6M9 11.5h6M9 15h4"/>',
    'map': '<path d="M9 4.5 3.5 6.5v13L9 17.5l6 2 5.5-2v-13l-5.5 2z"/><path d="M9 4.5v13M15 7.5v12"/>',
    'ticket': '<path d="M4 8.5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v1.2a2.3 2.3 0 0 0 0 4.6v1.2a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-1.2a2.3 2.3 0 0 0 0-4.6z"/><path d="M14 7v2M14 11v2M14 15v2"/>',
    'sun': '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M18.7 5.3l-1.4 1.4M6.7 17.3l-1.4 1.4"/>',
    'check': '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    'sparkle': '<path d="M12 3.5c.6 4 2.5 5.9 6.5 6.5-4 .6-5.9 2.5-6.5 6.5-.6-4-2.5-5.9-6.5-6.5 4-.6 5.9-2.5 6.5-6.5z"/><path d="M18.5 15.5c.3 1.8 1.2 2.7 3 3-1.8.3-2.7 1.2-3 3-.3-1.8-1.2-2.7-3-3 1.8-.3 2.7-1.2 3-3z"/>',
    'chev': '<path d="m9 5.5 6.5 6.5L9 18.5"/>',
    'pin': '<path d="M12 21s7-5.6 7-11.5A7 7 0 0 0 5 9.5C5 15.4 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.4"/>',
    'clock': '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    'wallet': '<path d="M4 7.5A2.5 2.5 0 0 1 6.5 5h11A2.5 2.5 0 0 1 20 7.5v9a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 16.5z"/><path d="M4 8h16"/><circle cx="16.5" cy="13" r="1.2"/>',
    'download': '<path d="M12 4v11m0 0-3.5-3.5M12 15l3.5-3.5M5 19.5h14"/>',
    'folder': '<path d="M3.5 7.5A2 2 0 0 1 5.5 5.5h4l2 2.5h7a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"/>',
    'book': '<path d="M5 5.5A2.5 2.5 0 0 1 7.5 3H19v15.5H7.5A2.5 2.5 0 0 0 5 21z"/><path d="M5 18.5A2.5 2.5 0 0 1 7.5 16H19"/>',
    'settings': '<path d="M4 7h9M17 7h3M4 12h3M11 12h9M4 17h11M19 17h1"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="17" r="2"/>',
    'plus': '<circle cx="12" cy="12" r="8.5"/><path d="M12 8v8M8 12h8"/>',
    'eyeoff': '<path d="M4 4l16 16M9.5 9.7A3 3 0 0 0 12 15a3 3 0 0 0 2.3-1.1M6.2 6.6C4.6 7.9 3.3 9.6 2.5 12c1.9 4.3 5.6 6.5 9.5 6.5 1.9 0 3.8-.5 5.4-1.6M10 5.6c.6-.1 1.3-.1 2-.1 3.9 0 7.6 2.2 9.5 6.5-.5 1.2-1.2 2.3-2.1 3.2"/>',
    'menu': '<path d="M4 7h16M4 12h16M4 17h16"/>',
    'edit': '<path d="M4 20h4L18.5 9.5 14.5 5.5 4 16z"/><path d="m13 7 4 4"/>',
    'stop': '<rect x="5" y="5" width="14" height="14" rx="2" fill="currentColor"/>',
    'trash': '<path d="M5 7h14M10 7V4.5h4V7M7 7l1 13h8l1-13M10 11v5M14 11v5"/>'
  };
  var parts = ['<svg id="v7-sprite" width="0" height="0" style="position:absolute;overflow:hidden" aria-hidden="true" focusable="false">'];
  Object.keys(syms).forEach(function (k) { parts.push('<symbol id="i-' + k + '" viewBox="0 0 24 24">' + syms[k] + '</symbol>'); });
  parts.push('</svg>');
  var svg = parts.join('');
  function inject() { if (!document.getElementById('v7-sprite')) document.body.insertAdjacentHTML('afterbegin', svg); }
  if (document.body) inject(); else document.addEventListener('DOMContentLoaded', inject);
  window.v7icon = function (name, cls) { return '<svg class="ic ' + (cls || '') + '" aria-hidden="true"><use href="#i-' + name + '"/></svg>'; };
})();
