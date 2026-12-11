// Página Projetos: Layout Masonry e Filtros Funcionais
(() => {
  const grid = document.getElementById('pj-grid');
  if (!grid) return;

  const BASE = 'https://www.agilstore.pt/pf/';

  // Lista de Projetos [Título, Slug, Imagem, Categorias]
  const projetos = [
    ['Salpicos D’Glamour – Imóveis', 'salpicos-dglamour-imoveis', 'p1',  ['website']],
    ['GSM & PC Solutions', 'gsm-pc-solutions', 'p2',  ['website']],
    ['Finiconde', 'finiconde', 'p3',  ['website']],
    ['Motofundador', 'motofundador', 'p4',  ['e-commerce']],
    ['Great Gentlemen’s', 'great-gentlemens', 'p5',  ['branding','design-grafico','e-commerce']],
    ['GUPI – Home Textiles', 'gupi-textiles', 'p6',  ['website']],
    ['Freguesia de Selho S. Jorge', 'freguesia-de-selho-s-jorge', 'p7',  ['website']],
    ['PC Convida', 'pc-convida-2', 'p8',  ['e-commerce']],
    ['AMEG – MOTORPARTS', 'ameg-motorparts', 'p9',  ['branding','e-commerce']],
    ['Xícara Confeitaria', 'xicara-confeitaria', 'p10', ['e-commerce']],
    ['YES TRAVEL', 'yes-travel', 'p11', ['design-grafico']],
    ['Options Seguros', 'options-seguros', 'p12', ['social-media']],
    ['PM Créditos', 'pm-creditos', 'p13', ['branding','website']],
    ['DV Sousa Têxteis', 'dv-sousa-texteis', 'p14', ['branding','website']],
    ['ISLUZ', 'isluz', 'p15', ['social-media']],
    ['J. Mano & Cardante', 'j-mano-cardante', 'p16', ['branding','website']],
    ['Além Jóias', 'alem-joias', 'p17', ['e-commerce','foto-video']],
    ['Elenco Completo', 'elenco-completo', 'p18', ['social-media']],
    ['agilpower – Software de Gestão', 'agilpower', 'p19', ['branding']],
    ['PC Convida', 'pc-convida', 'p20', ['social-media']],
    ['Ourivesaria Lapide Azul', 'ourivesaria-lapide-azul', 'p21', ['e-commerce']],
    ['i9kasa', 'i9kasa', 'p22', ['e-commerce']],
    ['White Deer', 'white-deer', 'p23', ['e-commerce']],
    ['ANAGUI – Hotel Textiles', 'anagui-hotel-textiles', 'p24', ['branding']],
    ['Pitanga Home', '8593', 'p25', ['e-commerce']],
    ['Aruna Yoga Shala', 'aruna-yoga-shala', 'p26', ['branding','e-commerce']],
    ['Luxury Clovers', 'luxury-clovers', 'p27', ['website']],
    ['Ana Leite – Interior Design Studio', 'ana-leite-decoracao-de-interiores', 'p28', ['branding','website']],
    ['agilstore', 'rebranding-agilstore', 'p29', ['branding']],
    ['Portuguese Cellar 16-10', 'portuguese-cellar-16-10', 'p30', ['branding','e-commerce']],
    ['Stor’y – Faz a Tua História', 'story-loja-online', 'p31', ['e-commerce','social-media']],
    ['Urentel', 'urentel', 'p32', ['foto-video']],
    ['Options – Mediação de Seguros', 'options-mediacao-de-seguros', 'p33', ['branding','website']],
    ['Taberna Burguesa', 'taberna-burguesa', 'p34', ['branding']],
    ['Confort Animal', 'confort-animal', 'p35', ['e-commerce']],
    ['Caravela', 'caravela', 'p36', ['e-commerce']],
    ['Têxteis Penedo', 'texteis-penedo', 'p37', ['pub']],
    ['Fotografia', 'fotografia', 'p38', ['foto-video']]
  ];

  // Injetar HTML na grelha
  grid.innerHTML = projetos.map(([titulo, slug, img, cats]) => {
    const href = BASE + slug + '/';
    return `
      <a class="pj-card" href="${href}" target="_blank" rel="noopener noreferrer" data-cats="${cats.join(' ')}">
        <div class="pj-card-inner">
          <img src="img/projetos/${img}.jpg" alt="${titulo}" loading="lazy">
        </div>
        <div class="pj-card-title">${titulo}</div>
      </a>
    `;
  }).join('');

  // Inicializar Isotope (Layout Masonry)
  const iso = new Isotope(grid, {
    itemSelector: '.pj-card',
    layoutMode: 'masonry',
    percentPosition: true,
    masonry: {
      columnWidth: '.pj-card'
    }
  });

  // Lógica dos Filtros
  const filtros = [...document.querySelectorAll('.pj-filter')];
  const vazio = document.querySelector('.pj-empty');

  filtros.forEach(btn => {
    btn.addEventListener('click', () => {
      filtros.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      const f = btn.dataset.filter;
      const filterValue = f === '*' ? '*' : `.${f}`;
      
      iso.arrange({ filter: filterValue });

      setTimeout(() => {
        vazio.hidden = iso.filteredItems.length > 0;
      }, 100);
    });
  });
})();