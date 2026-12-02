const $ = s => document.querySelector(s);
const topo = $('#topo'), menu = $('#menu'), barra = $('#barra');

// topo: sólido depois do hero, some ao descer e volta ao subir
let antes = scrollY;
const aoRolar = () => {
  const y = scrollY, passou = y > innerHeight * .7;
  topo.classList.toggle('solido', passou);
  if (Math.abs(y - antes) > 6) {
    topo.classList.toggle('oculto', y > antes && passou);
    antes = y;
  }
};
addEventListener('scroll', aoRolar, { passive: true });
aoRolar();

// menu do celular: <dialog> já cuida de foco e Esc
$('#menu-abre').onclick = () => menu.showModal();
$('#menu-fecha').onclick = () => menu.close();
menu.onclick = e => e.target.closest('a') && menu.close();
matchMedia('(min-width: 1081px)').onchange = e => e.matches && menu.close();

// revelações
const rev = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting || e.boundingClientRect.top < 0) { e.target.classList.add('viu'); rev.unobserve(e.target); }
}), { rootMargin: '0px 0px -8%' });
document.querySelectorAll('[data-r]').forEach(el => rev.observe(el));

// barra do WhatsApp: some no hero e no bloco de agendamento, que já têm o botão
const comBotao = new Set();
const obs = new IntersectionObserver(es => {
  es.forEach(e => comBotao[e.isIntersecting ? 'add' : 'delete'](e.target));
  barra.classList.toggle('ativa', !comBotao.size);
}, { threshold: .05 });
obs.observe($('.hero'));
obs.observe($('.agendar'));

// item ativo da navegação
const nav = new IntersectionObserver(es => es.forEach(e => {
  const a = $(`.nav a[href="#${e.target.id}"]`);
  if (a) e.isIntersecting ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current');
}), { rootMargin: '-45% 0px -54%' });
document.querySelectorAll('main section[id]').forEach(s => nav.observe(s));

// setas da galeria
const trilho = $('#trilho');
document.querySelectorAll('[data-dir]').forEach(b => b.onclick = () =>
  trilho.scrollBy({ left: b.dataset.dir * innerWidth * .6, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }));
