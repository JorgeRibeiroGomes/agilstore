(() => {
  // Equipa
  const team = [
    ['Rui Machado', 'CEO', 'rui'],
    ['Lano Abreu', 'Project Manager', 'lano'],
    ['Miguel Machado', 'Photographer', 'miguel'],
    ['Fábio Gomes', 'Business Consultant', 'fabio-gomes'],
    ['Rafael Machado', 'IT Technician', 'rafael'],
    ['Luís Rodrigues', 'Full-stack Developer', 'luis'],
    ['Jorge Rodrigues', 'Full-stack Developer', 'jorge'],
    ['Liliana Oliveira', 'Coach', 'liliana'],
    ['Fábio Oliveira', 'Full-stack Developer', 'fabio-oliveira'],
    ['Joana Pacheco', 'Marketeer', 'silhueta-mulher'],
    ['Eduardo Machado', 'Multimedia Technician', 'eduardo'],
    ['António Vivas', 'Full-stack Developer', 'antonio'],
    ['Rodrigo Gudaites', 'Full-stack Developer', 'rodrigo'],
    ['Oleksandr Chelleniak', 'Full-stack Developer', 'oleksandr']
  ];
  document.querySelector('.team-grid').innerHTML = team.map(([n, r, f]) =>
    `<div class="member"><div class="ph"><img src="img/staff/${f}.png" alt="${n}"></div><h4>${n}</h4><p>${r}</p></div>`).join('');

  // Testemunhos (troca automática e setas)
  const slides = [...document.querySelectorAll('.slide')];
  let k = 0, timer;
  function show(n) { slides[k].classList.remove('on'); k = (n + slides.length) % slides.length; slides[k].classList.add('on'); }
  function auto() { clearInterval(timer); timer = setInterval(() => show(k + 1), 6000); }
  document.querySelector('.t-prev').onclick = () => { show(k - 1); auto(); };
  document.querySelector('.t-next').onclick = () => { show(k + 1); auto(); };
  auto();

  // Galeria: hover e janela de ampliação
  document.querySelectorAll('.gallery img').forEach(img => {
    const a = document.createElement('a');
    a.href = img.getAttribute('src');
    a.className = 'g-item';
    img.replaceWith(a);
    a.append(img);
    a.insertAdjacentHTML('beforeend', '<span class="g-ico"><i class="fa-solid fa-camera"></i></span>');
  });

  const items = [...document.querySelectorAll('.g-item')];
  const lb = document.createElement('div');
  lb.className = 'lb';
  lb.innerHTML = '<button class="lb-x" aria-label="Fechar">&times;</button><button class="lb-p" aria-label="Anterior"><i class="fa-solid fa-chevron-left"></i></button><img alt=""><button class="lb-n" aria-label="Seguinte"><i class="fa-solid fa-chevron-right"></i></button>';
  document.body.append(lb);

  let cur = 0;
  function openLb(i) {
    cur = (i + items.length) % items.length;
    lb.querySelector('img').src = items[cur].href;
    lb.classList.add('on');
    document.body.classList.add('no-scroll');
  }
  function closeLb() {
    lb.classList.remove('on');
    document.body.classList.remove('no-scroll');
  }
  items.forEach((a, i) => a.onclick = e => { e.preventDefault(); openLb(i); });
  lb.querySelector('.lb-x').onclick = closeLb;
  lb.querySelector('.lb-p').onclick = () => openLb(cur - 1);
  lb.querySelector('.lb-n').onclick = () => openLb(cur + 1);
  lb.onclick = e => { if (e.target === lb) closeLb(); };
  document.addEventListener('keydown', e => {
    if (!lb.classList.contains('on')) return;
    if (e.key === 'Escape') closeLb();
    if (e.key === 'ArrowLeft') openLb(cur - 1);
    if (e.key === 'ArrowRight') openLb(cur + 1);
  });
})();