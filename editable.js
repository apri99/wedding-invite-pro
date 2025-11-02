['brideName', 'groomName', 'weddingDate', 'location', 'message'].forEach(id => {
  const el = document.getElementById(id);
  el.addEventListener('input', () => localStorage.setItem(id, el.value));
  el.value = localStorage.getItem(id) || '';
});
