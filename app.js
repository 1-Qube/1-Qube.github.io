// Highlight current page link in navbar
const currentPage = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
document.querySelectorAll('.nav-link').forEach(link => {
  if (link.dataset.page === currentPage) link.classList.add('active');
});

// Add background to navbar on scroll
const nav = document.querySelector('.nav');
const updateNav = () => nav.classList.toggle('scrolled', window.scrollY > 30);
updateNav();
window.addEventListener('scroll', updateNav, { passive: true });

// Mobile menu toggle
document.querySelector('.burger').addEventListener('click', () => {
  document.body.classList.toggle('menu-open');
});
document.querySelectorAll('.nav-menu a').forEach(link => {
  link.addEventListener('click', () => document.body.classList.remove('menu-open'));
});

// Fade in elements as they scroll into view
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('[data-reveal]').forEach(el => revealObserver.observe(el));

// Close all overlays (drawer, search, menu, video modal)
function closeAll() {
  document.body.classList.remove('drawer-open', 'search-open', 'menu-open', 'modal-open');
  const demoVideo = document.getElementById('demoVideo');
  if (demoVideo) demoVideo.pause();
}
document.querySelectorAll('[data-close]').forEach(btn => btn.addEventListener('click', closeAll));
window.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeAll();
});

// Contact drawer & form
document.querySelectorAll('[data-contact]').forEach(btn => {
  btn.addEventListener('click', e => {
    e.preventDefault();
    document.body.classList.add('drawer-open');
  });
});

document.getElementById('contactForm').addEventListener('submit', e => {
  e.preventDefault();
  const data = new FormData(e.target);
  const name = String(data.get('name')).replace(/[<>&]/g, '');
  document.getElementById('sentBox').innerHTML =
    `Thank you, ${name}.<br><br>Your inquiry regarding <strong>${data.get('track')}</strong> has been received.`;
  document.querySelector('.drawer').classList.add('done');
});

// Site search
const searchItems = [
  ['Foundry', 'products.html#foundry', 'Products'],
  ['Gotham', 'products.html#gotham', 'Products'],
  ['Apollo', 'products.html#apollo', 'Products'],
  ['Artificial Intelligence Platform (AIP)', 'products.html#aip', 'Products'],
  ['Defense & Intelligence', 'solutions.html#sectors', 'Solutions'],
  ['Commercial Operations', 'solutions.html#sectors', 'Solutions'],
  ['Public Sector', 'solutions.html#sectors', 'Solutions'],
  ['Multi-Modal Sensing', 'solutions.html#vision', 'Solutions'],
  ['Our Mission', 'about.html#mission', 'About'],
  ['The Seeing Stone', 'about.html#record', 'About'],
  ['Privacy & Civil Liberties', 'about.html#privacy', 'About'],
  ['Blog & Essays', 'resources.html#latest', 'Resources'],
  ['Careers', 'resources.html#careers', 'Resources']
];
const searchInput = document.getElementById('searchInput');
const searchResults = document.getElementById('searchRes');

function renderSearch(query) {
  const q = query.trim().toLowerCase();
  const matches = searchItems
    .filter(([title, , section]) => !q || `${title} ${section}`.toLowerCase().includes(q))
    .slice(0, 8);

  searchResults.innerHTML = matches.length
    ? matches.map(([title, url, section]) => `<a href="${url}">${title}<span>${section}</span></a>`).join('')
    : '<p class="lede" style="padding:20px 0">No results found.</p>';

  searchResults.querySelectorAll('a').forEach(link => link.addEventListener('click', closeAll));
}

document.querySelectorAll('[data-search]').forEach(btn => {
  btn.addEventListener('click', e => {
    e.preventDefault();
    document.body.classList.add('search-open');
    renderSearch('');
    setTimeout(() => searchInput.focus(), 60);
  });
});
searchInput.addEventListener('input', () => renderSearch(searchInput.value));
