// Slider do Centro de Reparações: mosaico de quadrados + camadas com "wipe"
(() => {
  const root = document.getElementById('cr-slider');
  if (!root) return;
  const bgs = [...root.querySelectorAll('.cr-bg')];
  const sls = [...root.querySelectorAll('.cr-sl')];
  const dots = [...root.querySelectorAll('.cr-dot')];
  const layers = root.querySelector('.cr-layers');
  const N = sls.length, COLS = 5, ROWS = 5, HOLD = 8200;
  let cur = -1, busy = false, timer;

  function go(i) {
    if (busy || i === cur) return;
    busy = true;
    clearTimeout(timer);
    const old = cur;
    if (old >= 0) sls[old].classList.add('out');
    dots.forEach((d, k) => d.classList.toggle('on', k === i));

    // mosaico: cada quadrado mostra o fundo novo e aparece com atraso aleatório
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

    // camadas novas entram a meio do mosaico
    setTimeout(() => {
      if (old >= 0) sls[old].classList.remove('on', 'out');
      sls[i].classList.add('on');
    }, 450);

    // fim: fundo definitivo, remove o mosaico e agenda o próximo slide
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

  go(0); // abertura: o mosaico revela o slide 1 sobre o branco
})();

// Produtos em destaque: carrossel em cascata (2 páginas de 5 produtos)
(() => {
  const car = document.getElementById('pr-car');
  if (!car) return;

  const BASE = 'https://www.agilstore.pt/produto/';
  // [título, endereço do produto, imagens em img/centro/ (a 2.ª aparece em hover)]
  const produtos = [
    ['HP Spectre XT Pro Ultrabook', 'hp-spectre-xt-pro-ultrabook', ['hp-spectre']],
    ['Huawei P30 Lite – 256GB', 'huawei-p30-lite-256gb', ['huawei-p30-lite']],
    ['iPhone 11 Pro – Recondicionado', 'iphone-11-pro-recondicionado', ['iphone11']],
    ['Portátil HP 840 G3', 'portatil-hp-840-g3', ['hp-840-g3']],
    ['MacBook Pro 13&quot; – Recondicionado', 'macbook-pro-13-recondicionado', ['macbook-pro']],
    ['Portátil ASUS ROG Strix SCAR 15.6&quot; G533QR-R95B37PB1', 'portatil-asus-rog-strix-scar-15-6-g533qr-r95b37pb1', ['portatil-asus1', 'portatil-asus2']],
    ['Auriculares Xiaomi Mi True Wireless Earphones 2 Basic Brancos', 'auriculares-xiaomi-mi-true-wireless-earphones-2-basic-brancos', ['xiaomi-earphone1', 'xiaomi-earphone2']],
    ['Amazfit GTR Smartwatch', 'amazfit-gtr-smartwatch', ['gtr']],
    ['Impressora Multifunções HP DeskJet 2710', 'impressoras-multifuncoes-hp-deskjet-2710', ['impressora']],
    ['Desktop Gaming', 'desktop-gaming', ['gaming']]
  ];

  const card = ([t, slug, imgs]) => {
    const a = `href="${BASE}${slug}/" target="_blank" rel="noopener noreferrer"`;
    const fotos = imgs.map((f, i) => `<img src="img/centro/${f}.webp" alt="${i ? '' : t}">`).join('');
    return `<article class="pr-card"><a class="pr-img${imgs.length > 1 ? ' two' : ''}" ${a} aria-label="${t}">${fotos}</a>` +
           `<h3 class="pr-title"><a ${a}>${t}</a></h3><a class="pr-btn" ${a}>Ver Mais</a></article>`;
  };

  const paginas = [0, 1].map(p =>
    `<div class="pr-pg ${p ? 'r' : 'cur'}">${produtos.slice(p * 5, p * 5 + 5).map(card).join('')}</div>`).join('');
  car.insertAdjacentHTML('afterbegin', `<div class="pr-viewport">${paginas}</div>`);

  const pgs = [...car.querySelectorAll('.pr-pg')];
  const N = pgs.length, EVERY = 2750, DUR = 950;
  let cur = 0, busy = false, over = false, timer;

  function go(dir) {
    if (busy || N < 2) return;
    busy = true;
    const out = pgs[cur], nxt = (cur + dir + N) % N, inn = pgs[nxt];
    car.classList.toggle('p', dir < 0);              // inverte a ordem da cascata

    // a página nova começa do lado de onde entra, sem transição
    inn.classList.add('nt');
    inn.classList.remove('cur', 'l', 'r');
    inn.classList.add(dir > 0 ? 'r' : 'l', 'show');
    void inn.offsetWidth;
    inn.classList.remove('nt');

    // anima: a atual sai e a nova entra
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

// Marcas: carrossel infinito, 1 logótipo de cada vez (autoplay a cada 5,5 s)
(() => {
  const car = document.getElementById('mk-car');
  if (!car) return;
  const track = car.querySelector('.mk-track');

  // [ficheiro em img/centro/marcas/<nome>-thegem-person.webp, texto alternativo]
  const marcas = [
    ['nos', 'NOS'], ['meo', 'MEO'], ['acer', 'Acer'], ['brother', 'Brother'], ['canon', 'Canon'],
    ['dell', 'Dell'], ['konica-minolta', 'Konica Minolta'], ['kyocera', 'Kyocera'], ['lenovo', 'Lenovo'],
    ['microsoft', 'Microsoft'], ['msi', 'MSI'], ['oki', 'OKI'], ['wiko', 'Wiko'], ['xerox', 'Xerox'],
    ['zebra', 'Zebra'], ['apple', 'Apple'], ['asus', 'ASUS'], ['huawei', 'Huawei'], ['samsung', 'Samsung'],
    ['mi', 'Xiaomi'], ['hp', 'HP'], ['epson', 'Epson'], ['predator', 'Predator'], ['razer', 'Razer'], ['omen', 'Omen']
  ];
  track.innerHTML = marcas.map(([f, alt]) =>
    `<div class="mk-item"><img src="img/centro/marcas/${f}-thegem-person.webp" alt="${alt}"></div>`).join('');

  const DUR = 500, EVERY = 5500, EASE = 'cubic-bezier(.25,.6,.3,1)';
  let busy = false, timer;
  const step = () => track.firstElementChild.getBoundingClientRect().width;

  function next() {                       // o carrossel anda para a esquerda
    if (busy) return;
    busy = true;
    track.style.transition = `transform ${DUR}ms ${EASE}`;
    track.style.transform = `translateX(${-step()}px)`;
    setTimeout(() => {                    // o 1.º vai para o fim e repõe-se a posição
      track.style.transition = 'none';
      track.appendChild(track.firstElementChild);
      track.style.transform = 'translateX(0)';
      void track.offsetWidth;
      busy = false;
    }, DUR);
  }

  function prev() {                       // o último passa para o início e entra pela esquerda
    if (busy) return;
    busy = true;
    track.style.transition = 'none';
    track.insertBefore(track.lastElementChild, track.firstElementChild);
    track.style.transform = `translateX(${-step()}px)`;
    void track.offsetWidth;
    track.style.transition = `transform ${DUR}ms ${EASE}`;
    track.style.transform = 'translateX(0)';
    setTimeout(() => { busy = false; }, DUR);
  }

  function play() {
    clearInterval(timer);
    timer = setInterval(next, EVERY);
  }

  car.querySelector('.mk-next').addEventListener('click', () => { next(); play(); });
  car.querySelector('.mk-prev').addEventListener('click', () => { prev(); play(); });
  play();
})();