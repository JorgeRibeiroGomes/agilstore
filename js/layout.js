// Cabeçalho, menu, rodapé e WhatsApp partilhados pelas páginas interiores
const page = location.pathname.split('/').pop() || 'index.html';
const nav = [['index.html','Home'],['sobrenos.html','Sobre nós'],
  ['#','Informática',[['centrodereparacoes.html','Centro de Reparações'],['assistencia-tecnica.html','Assistência Técnica'],['softwares.html','Softwares'],['consultoria.html','Consultoria Empresarial']]],
  ['agencia-digital.html','Agência Digital'],['projetos.html','Projetos'],['revendedores.html','Revendedores'],['blog.html','Blog'],['contactos.html','Contactos']];
const item = ([h, t, sub]) => {
  if (!sub) return `<li><a href="${h}"${h === page ? ' class="active"' : ''}>${t}</a></li>`;
  const on = sub.some(([a]) => a === page);
  return `<li class="has-sub${on ? ' open' : ''}"><a href="#" id="sub-toggle"${on ? ' class="active"' : ''}>${t} <span class="plus"></span></a><ul class="sub">${sub.map(([a, b]) => `<li><a href="${a}"${a === page ? ' class="active"' : ''}>${b}</a></li>`).join('')}</ul></li>`;
};

document.body.insertAdjacentHTML('afterbegin', `
<header id="header">
  <a href="index.html" class="logo"><img src="img/corporativo/logo-cor.png" alt="agilstore"></a>
  <button id="menu-btn" class="burger" aria-label="Abrir menu"><span></span><span></span><span></span></button>
</header>
<nav id="overlay" aria-hidden="true">
  <a href="index.html" class="logo"><img src="img/corporativo/logo-branco.png" alt="agilstore"></a>
  <button id="menu-close" class="close" aria-label="Fechar menu">&times;</button>
  <ul>${nav.map(item).join('')}</ul>
  <button class="search" aria-label="Pesquisar"><i class="fa-solid fa-magnifying-glass"></i></button>
</nav>`);

document.body.insertAdjacentHTML('beforeend', `
<footer><div class="container">
  <img class="f-logo" src="img/corporativo/logo-branco.png" alt="agilstore">
  <div class="f-cols">
    <address>Rua Central, Loja Nº261<br>Selho São Jorge<br>4835-314 Guimarães<br>Portugal</address>
    <div><a href="tel:+351253527532">+351 253 527 532</a><small>(Chamada para a rede fixa nacional)</small>
    <a href="tel:+351914370243">+351 914 370 243</a><small>(Chamada para a rede móvel nacional)</small>
    <a href="mailto:geral@agilstore.pt">geral@agilstore.pt</a></div>
  </div>
  <p class="eyebrow">Fica a par de todas as novidades</p>
  <form class="newsletter" onsubmit="return false"><h3>Newsletter</h3>
    <div><input type="email" aria-label="Email"><button>Subscrever</button>
    <small>Ao subscrever está a aceitar a nossa Política de Privacidade</small></div></form>
  <p class="social"><strong>Siga-nos</strong>
    <a href="https://www.facebook.com/AgilstoreAgenciaDigital"><i class="fa-brands fa-facebook-f"></i> Facebook</a>
    <a href="https://www.instagram.com/agilstore.pt/"><i class="fa-brands fa-instagram"></i> Instagram</a>
    <a href="https://www.linkedin.com/company/agilstore"><i class="fa-brands fa-linkedin-in"></i> Linkedin</a></p>
  <p class="legal"><a href="#">Parceiros</a> <a href="#">Recrutamento</a> <a href="#">Política de Privacidade</a> <a href="#">Política de Cookies</a> <a href="#">Resolução de Litígios</a></p>
  <div class="selos"><img src="img/corporativo/livro-reclamacoes.svg" alt="Livro de Reclamações"><img src="img/corporativo/livro-elogios.svg" alt="Livro de Elogios"><img src="img/corporativo/egoi.svg" alt="E-goi Agency Partner"></div>
  <p class="copy">© Copyright 2023 <a href="index.html">agilstore</a></p>
</div></footer>
<div class="wa-wrap">
  <div class="wa-menu" aria-hidden="true">
    <a href="https://wa.me/351910662002" target="_blank" rel="noopener noreferrer"><strong>Informática</strong>+351 910 662 002</a>
    <a href="https://wa.me/351913001280" target="_blank" rel="noopener noreferrer"><strong>Agência Digital</strong>+351 913 001 280</a>
  </div>
  <button class="wa-btn" aria-label="WhatsApp"><i class="fa-brands fa-whatsapp"></i></button>
</div>`);
