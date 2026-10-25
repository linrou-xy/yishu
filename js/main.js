const progressBar = document.querySelector('.progress span');
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.site-nav');
const revealItems = document.querySelectorAll('.reveal');
const cards = [...document.querySelectorAll('.work-card')];
const lightbox = document.querySelector('.lightbox');
const lightboxImage = lightbox.querySelector('img');
const lightboxCaption = lightbox.querySelector('.lightbox-content p');
let activeWork = 0;

const updateProgress = () => {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const percentage = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  progressBar.style.width = `${percentage}%`;
};

window.addEventListener('scroll', updateProgress, { passive: true });
updateProgress();

menuButton.addEventListener('click', () => {
  const open = navigation.classList.toggle('is-open');
  menuButton.setAttribute('aria-expanded', String(open));
});

navigation.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navigation.classList.remove('is-open');
    menuButton.setAttribute('aria-expanded', 'false');
  });
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealItems.forEach((item) => revealObserver.observe(item));

const showWork = (index) => {
  activeWork = (index + cards.length) % cards.length;
  const card = cards[activeWork];
  const source = card.querySelector('img');
  lightboxImage.src = source.src;
  lightboxImage.alt = source.alt;
  lightboxCaption.textContent = card.querySelector('span').textContent.trim();
};

cards.forEach((card, index) => {
  card.querySelector('button').addEventListener('click', () => {
    showWork(index);
    lightbox.showModal();
    document.body.style.overflow = 'hidden';
  });
});

const closeLightbox = () => {
  lightbox.close();
  document.body.style.overflow = '';
};

lightbox.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
lightbox.querySelector('.prev').addEventListener('click', () => showWork(activeWork - 1));
lightbox.querySelector('.next').addEventListener('click', () => showWork(activeWork + 1));
lightbox.addEventListener('click', (event) => {
  if (event.target === lightbox) closeLightbox();
});
lightbox.addEventListener('close', () => { document.body.style.overflow = ''; });
document.addEventListener('keydown', (event) => {
  if (!lightbox.open) return;
  if (event.key === 'ArrowLeft') showWork(activeWork - 1);
  if (event.key === 'ArrowRight') showWork(activeWork + 1);
});
