// Página Contactos: valida o formulário (réplica estática, não envia dados)
(() => {
  const form = document.getElementById('ct-form');
  if (!form) return;
  const msg = form.querySelector('.pp-msg');

  form.addEventListener('submit', e => {
    e.preventDefault();
    let ok = true;
    form.querySelectorAll('[required]').forEach(el => {
      const valido = el.type === 'checkbox' ? el.checked : el.value.trim() !== '' && el.checkValidity();
      el.classList.toggle('err', !valido);
      if (!valido) ok = false;
    });
    msg.hidden = false;
    msg.classList.toggle('err', !ok);
    msg.textContent = ok
      ? 'Obrigado pela sua mensagem. Foi enviada com sucesso.'
      : 'Por favor, verifique os campos assinalados.';
    if (ok) form.reset();
  });
})();
