import './calma.js';
import viva, { semMovimento } from './viva.js';
const $ = s => document.querySelector(s), casa = $('.l-casa:not(.l-pag)');
if (casa) {
  const foto = $('.l-noite'), svg = $('.l-fio'), fios = [...svg.children], cenas = [...casa.querySelectorAll('.l-s')];
  // Pontos do fio: ponta do telhado, saída da foto, e depois um lado e outro de cada cena, até o botão do fim.
  let tab = [], total = 0, liga = [];
  const caminho = () => {
    const o = casa.getBoundingClientRect(), W = casa.clientWidth, m = parseFloat(getComputedStyle(casa).getPropertyValue('--m')) || Math.max(10, Math.min(44, W * .023)), r = e => { const b = e.getBoundingClientRect(); return { x: b.left - o.left, y: b.top - o.top, w: b.width, h: b.height, f: b.bottom - o.top }; };
    const f = r(foto), A = [f.x + f.w * .332, f.y + f.h * .0205], E = [f.x + f.w * .004, f.y + f.h * .41], k = (E[1] - A[1]) / (A[0] - E[0]), M = Math.max(10, Math.min(44, W * .023));
    const p = [A, E, [M, Math.min(E[1] + (E[0] - M) * k, r(cenas[0]).y - 30)]]; let lado = M;
    cenas.forEach((c, i) => { const s = r(c), n = cenas[i + 1]; if (!n) { const b = r(c.querySelector('.bt')); p.push([lado, b.y + b.h / 2], [lado < W / 2 ? b.x : b.x + b.w, b.y + b.h / 2]); return; } const y = (s.f + r(n).y) / 2, outro = lado === M ? W - M : M; p.push([lado, y], [outro, y]); lado = outro; });
    const R = Math.min(70, W * .06); let d = `M${p[0]}L${p[1]}`; for (let i = 2; i < p.length - 1; i++) { const [a, b, c] = [p[i - 1], p[i], p[i + 1]], v = (q, z) => { const x = q[0] - z[0], y = q[1] - z[1], l = Math.hypot(x, y) || 1, u = Math.min(R, l / 2); return [z[0] + x / l * u, z[1] + y / l * u]; }; d += `L${v(a, b)}Q${b} ${v(c, b)}`; } d += `L${p.at(-1)}`;
    fios.forEach(e => e.setAttribute('d', d)); total = fios[2].getTotalLength(); tab = Array.from({ length: 401 }, (_, i) => { const q = fios[2].getPointAtLength(total * i / 400); return q.y; });
    liga = cenas.map(c => r(c).y - 10);
  };
  let agora = 0, id = 0, p = semMovimento ? 1 : 0; const t0 = performance.now();
  const pinta = () => fios.forEach(e => { e.style.strokeDasharray = `${agora} ${total + 50}`; });
  const alvo = () => { const y = scrollY - (casa.getBoundingClientRect().top + scrollY) + innerHeight * .74; let i = 0; while (i < 400 && tab[i + 1] <= y) i++; return total * i / 400; };
  const anda = () => { id = 0; const a = alvo(), t = Math.min(1, (performance.now() - t0) / 2600), abre = t * t * (3 - 2 * t), f = foto.getBoundingClientRect(); p = Math.max(p, abre * .56, Math.min(1, (innerHeight * .8 - f.top) / f.height * abre));
    const lim = Math.min(a, t < 1 ? total * .25 * abre : total); agora += (lim - agora) * .17 + Math.sign(lim - agora) * 1.2; if (Math.abs(lim - agora) < 2) agora = lim; pinta(); const y = tab[Math.round(agora / total * 400)] || 0; cenas.forEach((c, i) => { if (y >= liga[i]) c.classList.add('acesa'); });
    if (t < 1 || agora !== lim) id = requestAnimationFrame(anda); }, chama = () => { id ||= requestAnimationFrame(anda); };
  caminho(); new ResizeObserver(() => { caminho(); semMovimento ? (agora = total, pinta()) : chama(); }).observe(casa);
  if (semMovimento) { agora = total; pinta(); } else { document.documentElement.classList.add('fio'); addEventListener('scroll', chama, { passive: true }); chama(); }
  // A luz desce da ponta do telhado até a lareira do jardim.
  viva(foto.querySelector('img'), `vec3 c=foto(uv);float f=mix(1.03,-.1,p);float m=smoothstep(f-.06,f+.02,uv.y);float b=dot(c,vec3(.3,.59,.11));vec3 e=mix(vec3(b),c,.35)*vec3(.26,.25,.36);float fio=exp(-pow((uv.y-f)*42.,2.))*smoothstep(.72,.98,b);c=pow(c,vec3(1.28));return mix(e,c,m)+fio*vec3(.5,.42,.3);`, { u: () => ({ p }), max: 1.25 });
}
// Páginas de dentro: o fio contorna cada quadro e acende quando ele chega na tela. Nas fotos, ele sai do telhado.
document.querySelectorAll('.l-quadro').forEach(q => {
  const svg = q.querySelector('.l-fio'), fios = [...svg.children], vulto = q.matches('.l-telhado') && $('.l-v-noite'); let total = 1, ok = semMovimento;
  const traca = () => {
    const W = q.clientWidth, H = q.clientHeight, r = innerWidth < 861 ? 26 : 34; let d = `M${W / 2} 0`;
    if (vulto && innerWidth > 860) { const o = q.getBoundingClientRect(), v = vulto.getBoundingClientRect(), i = v.width / 1920 * 3407, ax = v.left - o.left + v.width * .332, ay = v.top - o.top + i * .0205, k = (i * .41 - i * .0205) / (v.width * .328); d = `M${ax} ${ay}L${ax + ay / k} 0`; }
    d += `H${r}Q0 0 0 ${r}V${H - r}Q0 ${H} ${r} ${H}H${W - r}Q${W} ${H} ${W} ${H - r}V${r}Q${W} 0 ${W - r} 0`; if (!(vulto && innerWidth > 860)) d += `H${W / 2}`;
    fios.forEach(e => e.setAttribute('d', d)); total = fios[2].getTotalLength(); fios.forEach(e => { e.style.strokeDasharray = `${total} ${total}`; e.style.strokeDashoffset = ok ? 0 : total; });
  };
  traca(); new ResizeObserver(traca).observe(q);
  if (!ok) new IntersectionObserver((e, io) => { if (!e[0].isIntersecting) return; io.disconnect(); ok = true; fios.forEach(f => { f.style.transition = 'stroke-dashoffset 2.4s cubic-bezier(.4,.1,.2,1)'; f.getBoundingClientRect(); f.style.strokeDashoffset = 0; }); }, { rootMargin: '0px 0px -12%' }).observe(q);
});
