// Página Projetos: Layout Masonry e Filtros Funcionais
(() => {
  const grid = document.getElementById('pj-grid');
  if (!grid) return;

  const BASE = 'https://www.agilstore.pt/pf/';

  // Lista de Projetos [Título, Slug, Imagem, Categorias]
  const projetos = [
    ['Salpicos D’Glamour – Imóveis', 'salpicos-dglamour-imoveis', 'pf-salpicos',  ['website']],
    ['GSM & PC Solutions', 'gsm-pc-solutions', 'pf-gsm',  ['website']],
    ['Finiconde', 'finiconde', 'pf-finiconde',  ['website']],
    ['Motofundador', 'motofundador', 'pf-motofundador',  ['e-commerce']],
    ['Great Gentlemen’s', 'great-gentlemens', 'pf-great-gentlemen',  ['branding','design-grafico','e-commerce']],
    ['GUPI – Home Textiles', 'gupi-textiles', 'pf-gupi',  ['website']],
    ['Freguesia de Selho S. Jorge', 'freguesia-de-selho-s-jorge', 'pf-freguesia',  ['website']],
    ['PC Convida', 'pc-convida-2', 'pf-pc-convida',  ['e-commerce']],
    ['AMEG – MOTORPARTS', 'ameg-motorparts', 'pf-ameg',  ['branding','e-commerce']],
    ['Xícara Confeitaria', 'xicara-confeitaria', 'pf-xicara', ['e-commerce']],
    ['YES TRAVEL', 'yes-travel', 'pf-yestravel', ['design-grafico']],
    ['Options Seguros', 'options-seguros', 'pf-options-seguros', ['social-media']],
    ['PM Créditos', 'pm-creditos', 'pf-pmcreditos', ['branding','website']],
    ['DV Sousa Têxteis', 'dv-sousa-texteis', 'pf-dvsousa', ['branding','website']],
    ['ISLUZ', 'isluz', 'pf-isluz', ['social-media']],
    ['J. Mano & Cardante', 'j-mano-cardante', 'pf-jmano-cardante', ['branding','website']],
    ['Além Jóias', 'alem-joias', 'pf-alem-joias', ['e-commerce','foto-video']],
    ['Elenco Completo', 'elenco-completo', 'pf-elenco-completo', ['social-media']],
    ['agilpower – Software de Gestão', 'agilpower', 'pf-agilpower', ['branding']],
    ['PC Convida', 'pc-convida', 'pf-pc-convida', ['social-media']],
    ['Ourivesaria Lapide Azul', 'ourivesaria-lapide-azul', 'pf-lapide-azul', ['e-commerce']],
    ['i9kasa', 'i9kasa', 'pf-i9kasa', ['e-commerce']],
    ['White Deer', 'white-deer', 'pf-white-deer', ['e-commerce']],
    ['ANAGUI – Hotel Textiles', 'anagui-hotel-textiles', 'pf-anagui', ['branding']],
    ['Luxury Clovers', 'luxury-clovers', 'pf-luxury-clovers', ['website']],
    ['Ana Leite – Interior Design Studio', 'ana-leite-decoracao-de-interiores', 'pf-ana-leite', ['branding','website']],
    ['agilstore', 'rebranding-agilstore', 'pf-agilstore', ['branding']],
    ['Portuguese Cellar 16-10', 'portuguese-cellar-16-10', 'pf-portuguese-cellar', ['branding','e-commerce']],
    ['Stor’y – Faz a Tua História', 'story-loja-online', 'pf-story', ['e-commerce','social-media']],
    ['Urentel', 'urentel', 'pf-urentel', ['foto-video']],
    ['Options – Mediação de Seguros', 'options-mediacao-de-seguros', 'pf-options-seguros', ['branding','website']],
    ['Taberna Burguesa', 'taberna-burguesa', 'pf-burguesa', ['branding']],
    ['Confort Animal', 'confort-animal', 'pf-confort-animal', ['e-commerce']],
    ['Caravela', 'caravela', 'pf-caravela', ['e-commerce']],
    ['Têxteis Penedo', 'texteis-penedo', 'pf-texteis-penedo', ['pub']],
    ['Fotografia', 'fotografia', 'pf-fotografia', ['foto-video']]
  ];

  // Injetar HTML na grelha
  grid.insertAdjacentHTML('beforeend', projetos.map(([titulo, slug, img, cats]) => {
    const href = BASE + slug + '/';
    return `
      <a class="pj-card" href="${href}" target="_blank" rel="noopener noreferrer" data-cats="${cats.join(' ')}">
        <div class="pj-card-inner">
          <img src="img/projetos/${img}.webp" alt="${titulo}" loading="lazy">
        </div>
        <div class="pj-card-title">${titulo}</div>
      </a>
    `;
  }).join(''));

  // Inicializar Isotope (Layout Masonry)
  const iso = new Isotope(grid, {
    itemSelector: '.pj-intro, .pj-card',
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
      iso.arrange({ filter: el => f === '*' || el.classList.contains('pj-intro') || el.dataset.cats.split(' ').includes(f) });

      setTimeout(() => {
        vazio.hidden = iso.filteredItems.length > 1;
      }, 100);
    });
  });
})();