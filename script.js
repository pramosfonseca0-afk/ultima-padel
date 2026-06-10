const yearNode = document.getElementById('current-year');

document.querySelectorAll('[data-target]').forEach((button) => {
  button.addEventListener('click', () => {
    const target = button.getAttribute('data-target');
    const section = target ? document.querySelector(`.${target}`) : null;

    section?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

if (yearNode) {
  yearNode.textContent = new Date().getFullYear();
}