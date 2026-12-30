// Opens certificates and conference photos in a larger view. Without JavaScript the links open the image itself.
const box = document.querySelector('.zoom');
for (const a of document.querySelectorAll('.certgrid a, .photos a')) {
  a.addEventListener('click', (ev) => {
    if (ev.ctrlKey || ev.metaKey || ev.shiftKey) return;
    ev.preventDefault();
    const photo = a.dataset.title;
    const title = photo || a.querySelector('strong').textContent + ', ' + a.querySelector('span').textContent;
    const img = box.querySelector('img');
    img.src = a.href;
    img.alt = photo || 'Certificate: ' + title;
    box.querySelector('p').textContent = title;
    box.showModal();
  });
}
box.querySelector('button').addEventListener('click', () => box.close());
box.addEventListener('click', (ev) => { if (ev.target === box) box.close(); });
box.addEventListener('close', () => box.querySelector('img').removeAttribute('src'));
