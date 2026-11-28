document.documentElement.classList.add('js');

const toggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.site-header nav');
const header = document.querySelector('[data-header]');

const setMenu = (open) => {
  toggle?.setAttribute('aria-expanded', String(open));
  nav?.classList.toggle('is-open', open);
};
toggle?.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
nav?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', (event) => { if (event.key === 'Escape') setMenu(false); });

const onScroll = () => header?.classList.toggle('is-scrolled', window.scrollY > 18);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

const year = document.querySelector('[data-year]');
if (year) year.textContent = new Date().getFullYear();

// Pedido de orçamento: compõe a mensagem e abre o WhatsApp (sem backend).
const form = document.querySelector('[data-quote-form]');
form?.addEventListener('submit', (event) => {
  event.preventDefault();
  const nome = form.querySelector('[data-field="nome"]')?.value.trim();
  const tipo = form.querySelector('[data-field="tipo"]')?.value;
  const mensagem = form.querySelector('textarea')?.value.trim();
  const { intro = 'Olá David, gostaria de pedir um orçamento.', nameLabel = 'Nome', needLabel = 'Preciso de' } = form.dataset;
  const linhas = [
    intro,
    nome ? `${nameLabel}: ${nome}` : '',
    tipo ? `${needLabel}: ${tipo}` : '',
    mensagem ? `\n${mensagem}` : '',
  ].filter(Boolean);
  const url = `${form.action}?text=${encodeURIComponent(linhas.join('\n'))}`;
  window.open(url, '_blank', 'noopener');
});
