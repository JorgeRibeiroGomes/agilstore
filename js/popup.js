// Popup "Pedido de Informação": um só componente para todos os botões com data-popup
// (a réplica é estática: o formulário valida, mas não envia nada para lado nenhum)
(() => {
  let pp, box, form, msg, last;

  const servicos = lista => `
    <p class="pp-q">Que tipo de serviços necessita?</p>
    <div class="pp-serv">${lista.map(s =>
      `<label><span>${s}</span><input type="checkbox" name="servicos" value="${s}"></label>`).join('')}</div>`;

  function build() {
    pp = document.createElement('div');
    pp.className = 'pp';
    pp.setAttribute('role', 'dialog');
    pp.setAttribute('aria-modal', 'true');
    pp.setAttribute('aria-labelledby', 'pp-titulo');
    pp.innerHTML = `
      <div class="pp-box">
        <button type="button" class="pp-x" aria-label="Fechar">&times;</button>
        <h2 id="pp-titulo">Pedido de Informação</h2>
        <form novalidate>
          <div class="pp-campos">
            <input type="text" name="nome" placeholder="Nome*" required>
            <input type="email" name="email" placeholder="Email*" required>
            <input type="tel" name="contacto" placeholder="Contacto*" required>
            <input type="text" name="assunto" placeholder="Assunto" class="pp-assunto">
          </div>
          <div class="pp-servicos"></div>
          <textarea name="mensagem" placeholder="Mensagem"></textarea>
          <label class="pp-ok"><input type="checkbox" name="aceito" required>
            <span>Li e aceito a <a href="#" class="pp-pol"><b>Política de Privacidade e Consentimento para tratamento de dados</b></a></span></label>
          <p class="pp-rc">Este website é protegido pelo reCAPTCHA e a <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Política de Privacidade</a> e os <a href="https://policies.google.com/terms" target="_blank" rel="noopener noreferrer">Termos de Serviço</a> do Google aplicam-se.</p>
          <button type="submit" class="pp-send">Enviar</button>
          <div class="pp-msg" hidden></div>
        </form>
      </div>`;
    document.body.appendChild(pp);
    box = pp.querySelector('.pp-box');
    form = pp.querySelector('form');
    msg = pp.querySelector('.pp-msg');

    pp.querySelector('.pp-x').addEventListener('click', close);
    pp.querySelector('.pp-pol').addEventListener('click', e => { e.preventDefault(); document.querySelector('[data-popup-priv]')?.click(); });
    form.addEventListener('submit', e => {
      e.preventDefault();
      let ok = true;
      form.querySelectorAll('[required]').forEach(el => {
        const vazio = el.type === 'checkbox' ? !el.checked : !el.value.trim();
        const mau = el.type === 'email' && el.value.trim() && !/^\S+@\S+\.\S+$/.test(el.value.trim());
        const erro = vazio || mau;
        el.classList.toggle('err', erro);
        if (erro) ok = false;
      });
      msg.hidden = false;
      msg.classList.toggle('err', !ok);
      if (!ok) {
        msg.textContent = 'Por favor, verifique os campos assinalados.';
        return;
      }
      msg.textContent = 'Obrigado pela sua mensagem. Foi enviada com sucesso.';
      form.reset();
      setTimeout(close, 5000);            // o original fecha 5 s depois do envio
    });
  }

  function open(lista) {
    if (!pp) build();
    const com = lista.length > 0;
    box.classList.toggle('pp-com-serv', com);                    // 3 campos + serviços
    pp.querySelector('.pp-assunto').hidden = com;                // sem serviços: 4 campos (2×2)
    pp.querySelector('.pp-servicos').innerHTML = com ? servicos(lista) : '';
    msg.hidden = true;
    form.querySelectorAll('.err').forEach(el => el.classList.remove('err'));
    pp.classList.add('on');
    document.body.classList.add('no-scroll');
    pp.querySelector('input').focus({ preventScroll: true });
  }

  function close() {
    pp.classList.remove('on');
    document.body.classList.remove('no-scroll');
    if (last) last.focus({ preventScroll: true });
  }

  // qualquer botão com data-popup abre o popup; data-servicos="A|B" define os serviços
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-popup]');
    if (!b) return;
    e.preventDefault();
    last = b;
    open((b.dataset.servicos || '').split('|').filter(Boolean));
  });
})();

// Segundo popup: Política de Privacidade
(() => {
  let pp, box, last;

  function build() {
    pp = document.createElement('div');
    pp.className = 'pp pp-priv';
    pp.setAttribute('role', 'dialog');
    pp.setAttribute('aria-modal', 'true');
    pp.setAttribute('aria-labelledby', 'pp-priv-titulo');
    pp.innerHTML = `
      <div class="pp-box">
        <button type="button" class="pp-x" aria-label="Fechar">&times;</button>
        <h2 id="pp-priv-titulo">Política de Privacidade</h2>
        <div class="pp-priv-text">
          <!-- COLAR AQUI O TEXTO DO ORIGINAL -->
          <p><em>[Texto da Política de Privacidade a colar aqui.]</em></p>
        </div>
      </div>`;
    document.body.appendChild(pp);
    box = pp.querySelector('.pp-box');
    pp.querySelector('.pp-x').addEventListener('click', close);
  }

  function open(e) {
    if (e) e.preventDefault();
    if (!pp) build();
    pp.classList.add('on');
    document.body.classList.add('no-scroll');
  }
  function close() {
    pp.classList.remove('on');
    document.body.classList.remove('no-scroll');
    if (last) last.focus({ preventScroll: true });
  }

  document.addEventListener('click', e => {
    const b = e.target.closest('[data-popup-priv]');
    if (!b) return;
    last = b;
    open(e);
  });
})();