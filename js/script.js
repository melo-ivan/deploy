
// Accessible interactivity: theme, contrast, menu, form
(function(){
  const menuToggle = document.getElementById('menu-toggle');
  const menu = document.getElementById('primary-menu');
  const themeBtn = document.getElementById('theme-toggle');
  const contrastBtn = document.getElementById('contrast-toggle');
  const form = document.getElementById('demo-form');
  const msg = document.getElementById('form-message');

  menuToggle.addEventListener('click', function(){
    const expanded = this.getAttribute('aria-expanded') === 'true';
    this.setAttribute('aria-expanded', String(!expanded));
    if(menu.hidden){ menu.hidden = false; menu.querySelector('a')?.focus(); } else { menu.hidden = true; menuToggle.focus(); }
  });

  themeBtn.addEventListener('click', function(){
    document.documentElement.classList.toggle('dark-mode');
    const pressed = this.getAttribute('aria-pressed') === 'true';
    this.setAttribute('aria-pressed', String(!pressed));
    this.setAttribute('aria-label', document.documentElement.classList.contains('dark-mode') ? 'Desativar tema escuro' : 'Ativar tema escuro');
  });

  contrastBtn.addEventListener('click', function(){
    document.documentElement.classList.toggle('high-contrast');
    const pressed = this.getAttribute('aria-pressed') === 'true';
    this.setAttribute('aria-pressed', String(!pressed));
    this.setAttribute('aria-label', document.documentElement.classList.contains('high-contrast') ? 'Desativar alto contraste' : 'Ativar alto contraste');
  });

  // Keyboard accessible shortcuts: Alt+M toggles menu, Alt+T toggles theme
  window.addEventListener('keydown', function(e){
    if(e.altKey && e.key.toLowerCase() === 'm'){ menuToggle.click(); }
    if(e.altKey && e.key.toLowerCase() === 't'){ themeBtn.click(); }
  });

  form.addEventListener('submit', function(e){
    e.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    if(!name || !email){ msg.textContent = 'Preencha os campos obrigatórios.'; msg.focus(); return; }
    msg.textContent = 'Formulário enviado com sucesso (demo).';
    form.reset();
    setTimeout(()=>{ msg.textContent = ''; }, 4000);
  });
})();
