const dialog = document.querySelector('#viewer');
const img = document.querySelector('#viewer-image');
const title = document.querySelector('#viewer-title');
const original = document.querySelector('#original');
let previousFocus;
document.querySelectorAll('[data-image]').forEach(button => {
  button.addEventListener('click', () => {
    previousFocus = button;
    img.src = button.dataset.image;
    img.alt = button.dataset.caption;
    title.textContent = button.dataset.caption;
    original.href = button.dataset.image;
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else window.open(button.dataset.image, '_blank', 'noopener');
  });
});
document.querySelector('#close-viewer').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', e => { if(e.target === dialog) dialog.close(); });
dialog.addEventListener('close', () => { img.removeAttribute('src'); previousFocus?.focus(); });
