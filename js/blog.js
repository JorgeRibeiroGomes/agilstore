// Página Blog: artigos, filtros e paginação
(() => {
  const grid = document.getElementById('bl-grid');
  if (!grid) return;

  const BASE = 'https://www.agilstore.pt/';
  const POR_PAGINA = 6;
  const CATS = { agencia: 'Agência Digital', informatica: 'Informática', noticias: 'Notícias', incentivos: 'Sistemas de Incentivos' };

  // [título, endereço, imagem, categoria, data]
  const artigos = [
    ['A importância dos Backups nas empresas', 'a-importancia-dos-backups-nas-empresas', 'backup-blog-min', 'informatica', '22 de Fevereiro, 2023'],
    ['10 tendências de consumo que vão moldar 2023', '10-tendencias-de-consumo-que-vao-moldar-2023', 'artigo', 'agencia', '3 de Janeiro, 2023'],
    ['5 Dicas para preparar o seu e-commerce para a Black Friday.', '5-dicas-para-preparar-o-seu-e-commerce-para-a-black-friday', 'black-friday', 'agencia', '4 de Novembro, 2022'],
    ['Porque o Estacionário Corporativo é Importante?', 'porque-o-estacionario-corporativo-e-importante', 'imagem-artigo', 'agencia', '30 de Agosto, 2022'],
    ['5 Vantagens de uma Gestão de Redes Sociais Eficiente', '5-vantagens-de-uma-gestao-de-redes-sociais-eficiente', 'foto-destaque', 'agencia', '3 de Agosto, 2022'],
    ['A importância da fotografia para o seu ecommerce', 'a-importancia-da-fotografia-para-o-seu-ecommerce', 'thumbnail', 'agencia', '27 de Maio, 2022'],
    ['O seu e-commerce está preparado para crescer?', 'o-seu-e-commerce-esta-preparado-para-crescer', 'ecommerce', 'agencia', '5 de Maio, 2022'],
    ['agilstore – TOP 5% Melhores PME', 'agilstore-top-5-melhores-pme', 'img-pincipal2', 'noticias', '23 de Fevereiro, 2022'],
    ['Sistemas de Incentivos', 'sistemas-de-incentivos', 'sistema-incentivos', 'incentivos', '9 de Fevereiro, 2022'],
    ['Novo ano, novas mudanças no sistema de faturação', 'novo-ano-novas-mudancas-no-sistema-de-faturacao', 'qrcode', 'informatica', '7 de Janeiro, 2022'],
    ['Os benefícios do Linkedin para o seu negócio!', 'os-beneficios-do-linkedin-para-o-seu-negocio', 'linkedin', 'agencia', '17 de Dezembro, 2021'],
    ['O Atena Software à disposição do seu negócio!', 'atena-software-disposicao-seu-negocio', 'thumbnail-atena-artigo-1', 'informatica', '1 de Setembro, 2021'],
    ['5 razões para investir em marketing digital', '5-razoes-investir-marketing-digital', 'marketing1', 'agencia', '1 de Setembro, 2021'],
    ['O Poder do Branding ao serviço do seu negócio', 'poder-branding-servico-seu-negocio', 'capa-branding', 'agencia', '1 de Setembro, 2021']
  ];

  const pag = document.querySelector('.bl-pag');
  const vazio = document.querySelector('.pj-empty');
  const filtros = [...document.querySelectorAll('.pj-filter')];
  let filtro = '*', atual = 1;

  function mostrar() {
    const lista = artigos.filter(a => filtro === '*' || a[3] === filtro);
    const total = Math.ceil(lista.length / POR_PAGINA);
    const inicio = (atual - 1) * POR_PAGINA;

    grid.innerHTML = lista.slice(inicio, inicio + POR_PAGINA).map(([t, slug, img, cat, data]) => `
      <a class="bl-card" href="${BASE}${slug}/" target="_blank" rel="noopener noreferrer">
        <img src="img/blog/${img}-thegem-portfolio-masonry.webp" alt="">
        <time>${data}</time>
        <h3>${t}</h3>
        <span>${CATS[cat]}</span>
      </a>`).join('');
    vazio.hidden = lista.length > 0;

    const botao = (p, texto, ativo) => `<button data-p="${p}"${ativo ? ' class="active"' : ''}>${texto}</button>`;
    pag.innerHTML = total < 2 ? '' :
      (atual > 1 ? botao(atual - 1, '&lsaquo;') : '') +
      Array.from({ length: total }, (_, i) => botao(i + 1, i + 1, i + 1 === atual)).join('') +
      (atual < total ? botao(atual + 1, '&rsaquo;') : '');
  }

  filtros.forEach(btn => btn.addEventListener('click', () => {
    filtros.forEach(b => b.classList.toggle('active', b === btn));
    filtro = btn.dataset.filter;
    atual = 1;
    mostrar();
  }));

  pag.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    atual = Number(b.dataset.p);
    mostrar();
    document.querySelector('.pj-band').scrollIntoView();
  });

  mostrar();
})();
