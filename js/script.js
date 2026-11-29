const header = document.getElementById('header');
const overlay = document.getElementById('overlay');

// Menu em ecrã inteiro
function toggleMenu(open) {
  overlay.classList.toggle('open', open);
  overlay.setAttribute('aria-hidden', !open);
  document.body.classList.toggle('no-scroll', open);
}
document.getElementById('menu-btn').onclick = () => toggleMenu(true);
document.getElementById('menu-close').onclick = () => toggleMenu(false);
document.addEventListener('keydown', e => e.key === 'Escape' && toggleMenu(false));

// Submenu "Informática"
const subToggle = document.getElementById('sub-toggle');
subToggle.onclick = e => {
  e.preventDefault();
  const li = subToggle.parentElement;
  li.classList.toggle('open');
};

// Cabeçalho fixo e branco após scroll
const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 80);
window.addEventListener('scroll', onScroll);
onScroll();

// Carrossel do portfólio (infinito, com autoplay)
const carousel = document.querySelector('.carousel');
if (carousel) {
  const track = carousel.querySelector('.track');
  const total = track.children.length;
  [...track.children].slice(0, 4).forEach(el => track.appendChild(el.cloneNode(true)));

  let index = 0, timer;
  const per = () => (window.innerWidth < 900 ? 2 : 4);

  function move(animate = true) {
    track.style.transition = animate ? 'transform .6s ease' : 'none';
    track.style.transform = `translateX(-${index * 100 / per()}%)`;
  }
  function next() { index++; move(); }
  function prev() {
    if (index === 0) { index = total; move(false); track.offsetWidth; }
    index--; move();
  }
  function start() { clearInterval(timer); timer = setInterval(next, 2400); }

  track.addEventListener('transitionend', e => {
    if (e.target === track && index >= total) { index = 0; move(false); }
  });
  carousel.querySelector('.next').onclick = () => { next(); start(); };
  carousel.querySelector('.prev').onclick = () => { prev(); start(); };
  window.addEventListener('resize', () => move(false));
  start();
}

// Animação de entrada ao fazer scroll
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
  });
}, { threshold: 0.05, rootMargin: '0px 0px -10% 0px' });

document.querySelectorAll('.about-img, .about-text, .services .col, .portfolio .container, .cta .container, .blog .container')
  .forEach(el => { el.classList.add('reveal'); io.observe(el); });

document.querySelectorAll('.reveal').forEach(el => io.observe(el));  

// WhatsApp: menu com dois departamentos
(() => {
  const wrap = document.querySelector('.wa-wrap');
  if (!wrap) return;
  const btn = wrap.querySelector('.wa-btn');
  const menu = wrap.querySelector('.wa-menu');
  btn.addEventListener('click', () => menu.classList.toggle('on'));
  document.addEventListener('click', e => {
    if (!wrap.contains(e.target)) menu.classList.remove('on');
  });
})();

// Aviso de cookies (uma vez por browser, guardado em localStorage)
(() => {
  if (localStorage.getItem('agilstore-cookies')) return;
  const bar = document.createElement('div');
  bar.className = 'ck';
  bar.innerHTML = `
    <div class="container">
      <p>Este site utiliza cookies para melhorar a sua experiência. Ao continuar a navegar, está a concordar com a nossa <a href="#" data-popup-priv>Política de Cookies</a>.</p>
      <button class="ck-btn">Aceitar</button>
    </div>`;
  document.body.appendChild(bar);
  requestAnimationFrame(() => bar.classList.add('on'));
  bar.querySelector('.ck-btn').addEventListener('click', () => {
    localStorage.setItem('agilstore-cookies', '1');
    bar.classList.remove('on');
    setTimeout(() => bar.remove(), 400);
  });
})();

