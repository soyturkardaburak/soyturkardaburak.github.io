const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');
const filterLinks = document.querySelectorAll('[data-filter-link]');
const year = document.querySelector('#year');
const copyEmailButton = document.querySelector('#copy-email');

if (year) {
  year.textContent = new Date().getFullYear();
}

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

function applyFilter(filter) {
  filterButtons.forEach((button) => {
    button.classList.toggle('active', button.dataset.filter === filter);
  });

  projectCards.forEach((card) => {
    const categories = card.dataset.category || '';
    const isVisible = filter === 'all' || categories.includes(filter);
    card.classList.toggle('hidden', !isVisible);
  });
}

filterButtons.forEach((button) => {
  button.addEventListener('click', () => applyFilter(button.dataset.filter));
});

filterLinks.forEach((link) => {
  link.addEventListener('click', () => {
    const filter = link.dataset.filterLink;
    window.setTimeout(() => applyFilter(filter), 150);
  });
});

if (copyEmailButton) {
  copyEmailButton.addEventListener('click', async () => {
    const email = copyEmailButton.dataset.email;
    try {
      await navigator.clipboard.writeText(email);
      copyEmailButton.textContent = 'Email copied';
      window.setTimeout(() => {
        copyEmailButton.textContent = 'Copy email';
      }, 1600);
    } catch (error) {
      copyEmailButton.textContent = email;
    }
  });
}
