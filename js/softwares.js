// Slider do topo da página Softwares (mosaico + camadas)
(() => {
  const root = document.getElementById('sw-slider');
  if (!root) return;
  const bgs = [...root.querySelectorAll('.cr-bg')];
  const sls = [...root.querySelectorAll('.cr-sl')];
  const dots = [...root.querySelectorAll('.cr-dot')];
  const layers = root.querySelector('.cr-layers');
  const N = sls.length, COLS = 5, ROWS = 5, HOLD = 8200;
  let cur = 0, busy = false, timer;

  function go(i) {
    if (busy || i === cur) return;
    busy = true;
    clearTimeout(timer);
    const old = cur;
    if (old >= 0) sls[old].classList.add('out');
    dots.forEach((d, k) => d.classList.toggle('on', k === i));

    const W = root.clientWidth, H = root.clientHeight;
    const img = getComputedStyle(bgs[i]).backgroundImage;
    const wrap = document.createElement('div');
    wrap.className = 'cr-tiles';
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const x0 = Math.round(c * W / COLS), x1 = Math.round((c + 1) * W / COLS);
        const y0 = Math.round(r * H / ROWS), y1 = Math.round((r + 1) * H / ROWS);
        const tile = document.createElement('div');
        tile.className = 'cr-tile';
        tile.style.cssText = `left:${x0}px;top:${y0}px;width:${x1 - x0}px;height:${y1 - y0}px;transition-delay:${Math.round(100 + Math.random() * 600)}ms`;
        const inner = document.createElement('div');
        inner.style.cssText = `left:${-x0}px;top:${-y0}px;width:${W}px;height:${H}px;background-image:${img}`;
        tile.appendChild(inner);
        wrap.appendChild(tile);
      }
    }
    root.insertBefore(wrap, layers);
    requestAnimationFrame(() => requestAnimationFrame(() => wrap.classList.add('go')));

    setTimeout(() => {
      if (old >= 0) sls[old].classList.remove('on', 'out');
      sls[i].classList.add('on');
    }, 450);

    setTimeout(() => {
      bgs.forEach((b, k) => b.classList.toggle('on', k === i));
      wrap.remove();
      cur = i;
      busy = false;
      timer = setTimeout(() => go((i + 1) % N), HOLD);
    }, 1300);
  }

  dots.forEach((d, k) => d.addEventListener('click', () => go(k)));
  root.querySelector('.cr-prev').addEventListener('click', () => go((cur - 1 + N) % N));
  root.querySelector('.cr-next').addEventListener('click', () => go((cur + 1) % N));

  go(0);
})();

// Produtos em destaque: carrossel em cascata (3 páginas de 5 produtos)
(() => {
  const car = document.getElementById('pr-car');
  if (!car) return;

  const BASE = 'https://www.agilstore.pt/produto/';
  // [título, slug, imagens em img/softwares/ (a 2.ª aparece em hover)]
  const produtos = [
    ['Agilpower – Software de Assistências', 'agilpower-software-de-assistencias', ['carrossel1.1']],
    ['Agilpower – Software de Fidelização', 'agilpower-software-de-fidelizacao', ['carrossel2.1']],
    ['Agilpower – Software de Gestão de Férias', 'agilpower-software-de-gestao-de-ferias', ['carrossel3.1']],
    ['Agilpower – Software de Planeamento de Produção', 'agilpower-software-de-planeamento-de-producao', ['carrossel4.1']],
    ['Agilpower – Software de Reparações', 'agilpower-software-de-reparacoes', ['carrossel5.1']],
    ['ATENA – Software Gestão Comercial', 'atena-software-gestao-comercial', ['carrossel6.1']],
    ['Atena POS – Software Gestão Retail', 'atena-pos-software-gestao-retail', ['carrossel7.1']],
    ['Sistema POS Completo', 'sistema-pos-completo', ['carrossel8.1']],
    ['Impressora Go-Infinity Portátil Bluetooth USB 80MM', 'impressora-go-infinity-portatil-bluetooth-usb-80mm', ['carrossel9.1', 'carrossel9.2']],
    ['Zebra – TC210K-01D221-A6', 'zebra-tc210k-01d221-a6', ['carrossel10.1', 'carrossel10.2']],
    ['Gaveta de Dinheiro MK-410', 'gaveta-de-dinheiro-mk-410', ['carrossel11.1', 'carrossel11.2']],
    ['Leitor Código de Barras USB', 'leitor-codigo-de-barras-usb', ['carrossel12.1', 'carrossel12.2']],
    ['Impressora Talões Go-Infinity', 'impressora-taloes-go-infinity', ['carrossel13.1', 'carrossel13.2']],
    ['Balança XTA', 'balanca-xta', ['carrossel14.1', 'carrossel14.2']],
    ['Impressora QL-700', 'impressora-ql-700', ['carrossel15.1', 'carrossel15.2']]
  ];

  const card = ([t, slug, imgs]) => {
    const a = `href="${BASE}${slug}/" target="_blank" rel="noopener noreferrer"`;
    const fotos = imgs.map((f, i) => `<img src="img/softwares/${f}.webp" alt="${i ? '' : t}">`).join('');
    return `<article class="pr-card"><a class="pr-img${imgs.length > 1 ? ' two' : ''}" ${a} aria-label="${t}">${fotos}</a>` +
           `<h3 class="pr-title"><a ${a}>${t}</a></h3><a class="pr-btn" ${a}>Ver Mais</a></article>`;
  };

  const paginas = [0, 1, 2].map(p =>
    `<div class="pr-pg ${p ? 'r' : 'cur'}">${produtos.slice(p * 5, p * 5 + 5).map(card).join('')}</div>`).join('');
  car.insertAdjacentHTML('afterbegin', `<div class="pr-viewport">${paginas}</div>`);

  const pgs = [...car.querySelectorAll('.pr-pg')];
  const N = pgs.length, EVERY = 2750, DUR = 950;
  let cur = 0, busy = false, over = false, timer;

  function go(dir) {
    if (busy || N < 2) return;
    busy = true;
    const out = pgs[cur], nxt = (cur + dir + N) % N, inn = pgs[nxt];
    car.classList.toggle('p', dir < 0);

    inn.classList.add('nt');
    inn.classList.remove('cur', 'l', 'r');
    inn.classList.add(dir > 0 ? 'r' : 'l', 'show');
    void inn.offsetWidth;
    inn.classList.remove('nt');

    out.classList.add('show');
    out.classList.remove('cur');
    out.classList.add(dir > 0 ? 'l' : 'r');
    inn.classList.remove('l', 'r');
    inn.classList.add('cur');
    cur = nxt;

    setTimeout(() => { out.classList.remove('show'); busy = false; }, DUR);
  }

  function play() {
    clearInterval(timer);
    timer = setInterval(() => { if (!over) go(1); }, EVERY);
  }

  car.querySelector('.pr-next').addEventListener('click', () => { go(1); play(); });
  car.querySelector('.pr-prev').addEventListener('click', () => { go(-1); play(); });
  car.addEventListener('mouseenter', () => { over = true; });
  car.addEventListener('mouseleave', () => { over = false; });
  play();
})();