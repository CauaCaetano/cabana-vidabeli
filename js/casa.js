import './calma.js';
import viva, { semMovimento } from './viva.js';
const $ = s => document.querySelector(s), casa = $('.l-home');
// Liga os pontos com cantos redondos.
const curva = (p, R) => { let d = `M${p[0]}`; for (let i = 1; i < p.length - 1; i++) { const [a, b, c] = [p[i - 1], p[i], p[i + 1]], v = q => { const x = q[0] - b[0], y = q[1] - b[1], l = Math.hypot(x, y) || 1, u = Math.min(R, l / 2); return [b[0] + x / l * u, b[1] + y / l * u]; }; d += `L${v(a)}Q${b} ${v(c)}`; } return d + `L${p.at(-1)}`; };
if (casa) {
  const topo = $('.topo'), cheio = () => topo.classList.toggle('cheio', scrollY > innerWidth * .06); addEventListener('scroll', cheio, { passive: true }); cheio();
  const foto = $('.l-noite'), fx = [...casa.querySelectorAll('.l-b')], fios = [...casa.querySelectorAll('.l-fio')].map(s => ({ t: [...s.children], agora: 0, total: 1, tab: [0] })), t0 = performance.now(); let id = 0, p = semMovimento ? 1 : 0;
  const mede = () => {
    const o = casa.getBoundingClientRect(), W = casa.clientWidth, cel = W < 861, r = e => { const b = e.getBoundingClientRect(); return { x: b.left - o.left, y: b.top - o.top, w: b.width, h: b.height, f: b.bottom - o.top }; }, f = r(foto), b = fx.map(r), m = cel ? 13 : W * .055, R = cel ? 34 : W * .05;
    const A = [f.x + f.w * .332, f.y + f.h * .0205], E = [f.x + f.w * .004, f.y + f.h * .41], fim = b[0].y - (cel ? 14 : W * .012), k = (A[0] - E[0]) / (E[1] - A[1]), pe = cel ? [m, E[1] - 10] : [E[0] - (fim - E[1]) * k, fim];
    const um = [A, ...(cel ? [[f.x + f.w * .1, A[1] + (f.w * .232) / k]] : [E, pe]), [m, cel ? E[1] + 20 : fim], [m, b[0].f], [W + 30, b[0].f]], dois = [[W * .34, b[2].y], [W - m, b[2].y], [W - m, b[2].f], [m, b[2].f], [m, b[3].f], [W + 30, b[3].f]];
    [um, dois].forEach((pts, i) => { const g = fios[i], d = curva(pts, R); g.t.forEach(e => e.setAttribute('d', d)); g.total = g.t.at(-1).getTotalLength(); g.tab = Array.from({ length: 301 }, (_, n) => g.t.at(-1).getPointAtLength(g.total * n / 300).y); }); casa.liga = b.map(q => q.y + Math.min(q.h * .3, 160));
  };
  const pinta = g => g.t.forEach(e => { e.style.strokeDasharray = `${g.agora} ${g.total + 99}`; e.style.visibility = g.agora < 1 ? 'hidden' : ''; });
  const anda = () => {
    id = 0; const y = innerHeight * .8 - casa.getBoundingClientRect().top, t = Math.min(1, (performance.now() - t0) / 2400), abre = t * t * (3 - 2 * t), f = foto.getBoundingClientRect(); let mais = t < 1; p = Math.max(p, abre * .7, Math.min(1, (innerHeight - f.top) / f.height * 1.5) * abre);
    for (const g of fios) { let i = 0; if (y < g.tab[0]) i = 0; else while (i < 300 && g.tab[i + 1] <= y + 1) i++; const a = Math.min(g.total * i / 300, t < 1 ? g.total * .5 * abre : g.total); g.agora += (a - g.agora) * .16 + Math.sign(a - g.agora) * 1.5; if (Math.abs(a - g.agora) < 3) g.agora = a; else mais = true; pinta(g); }
    fx.forEach((e, i) => { if (y >= casa.liga[i]) e.classList.add('acesa'); }); if (mais) id = requestAnimationFrame(anda);
  }, chama = () => { id ||= requestAnimationFrame(anda); };
  mede(); new ResizeObserver(() => { mede(); if (semMovimento) fios.forEach(g => { g.agora = g.total; pinta(g); }); else chama(); }).observe(casa);
  if (!semMovimento) { document.documentElement.classList.add('fio'); addEventListener('scroll', chama, { passive: true }); chama(); }
  // A luz desce da ponta do telhado até a lareira do jardim.
  viva(foto.querySelector('img'), `vec3 c=pow(foto(uv),vec3(1.16));float f=mix(1.03,-.1,p);float m=smoothstep(f-.07,f+.02,uv.y);float b=dot(c,vec3(.3,.59,.11));vec3 e=vec3(b)*vec3(.13,.13,.19);float fio=exp(-pow((uv.y-f)*36.,2.))*smoothstep(.7,.97,b);return mix(e,c,m)+fio*vec3(.6,.42,.2);`, { u: () => ({ p }), max: 1.25 });
}
// Páginas de dentro: o fio contorna cada quadro e acende quando ele chega na tela. Nas fotos, ele sai do telhado.
document.querySelectorAll('.l-quadro').forEach(q => {
  const svg = q.querySelector('.l-fio'), fios = [...svg.children], vulto = q.matches('.l-telhado') && $('.l-v-acesa'); let total = 1, ok = semMovimento;
  const traca = () => {
    const W = q.clientWidth, H = q.clientHeight, r = innerWidth < 861 ? 26 : 34; let d = `M${W / 2} 0`;
    if (vulto && innerWidth > 860) { const o = q.getBoundingClientRect(), v = vulto.getBoundingClientRect(), i = v.width / 1920 * 3407, ax = v.left - o.left + v.width * .332, ay = v.top - o.top + i * .0205, k = (i * .41 - i * .0205) / (v.width * .328); d = `M${ax} ${ay}L${ax + ay / k} 0`; }
    d += `H${r}Q0 0 0 ${r}V${H - r}Q0 ${H} ${r} ${H}H${W - r}Q${W} ${H} ${W} ${H - r}V${r}Q${W} 0 ${W - r} 0`; if (!(vulto && innerWidth > 860)) d += `H${W / 2}`;
    fios.forEach(e => e.setAttribute('d', d)); total = fios.at(-1).getTotalLength(); fios.forEach(e => { e.style.strokeDasharray = `${total} ${total}`; e.style.strokeDashoffset = ok ? 0 : total; });
  };
  traca(); new ResizeObserver(traca).observe(q);
  if (!ok) new IntersectionObserver((e, io) => { if (!e[0].isIntersecting) return; io.disconnect(); ok = true; fios.forEach(f => { f.style.transition = 'stroke-dashoffset 2.4s cubic-bezier(.4,.1,.2,1)'; f.getBoundingClientRect(); f.style.strokeDashoffset = 0; }); }, { rootMargin: '0px 0px -12%' }).observe(q);
});
