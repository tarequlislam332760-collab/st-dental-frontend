document.addEventListener('click', (e) => {
  const t = e.target;
  if (t && t.tagName === 'INPUT' && (t.type === 'date' || t.type === 'time') && typeof t.showPicker === 'function') {
    try { t.showPicker(); } catch (err) { /* ignore */ }
  }
});
