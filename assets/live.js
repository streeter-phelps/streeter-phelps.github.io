// Live maps are heavy, so they load only when the visitor asks for them.
for (const b of document.querySelectorAll('.live button')) {
  b.addEventListener('click', () => {
    const f = document.createElement('iframe');
    f.src = b.dataset.src;
    f.title = b.dataset.title;
    f.allow = 'fullscreen; geolocation';
    b.parentElement.append(f);
    b.remove();
    f.focus();
  });
}
