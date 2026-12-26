import './calma.js';
import viva, { passo, entra, semMovimento } from './viva.js';
const $ = s => document.querySelector(s);
// Vento: só a parte de baixo da foto (as lavandas) se mexe, mais nas pontas que estão perto. O mouse abre passagem.
viva($('.v-cena>img'), `float k=smoothstep(.52,.12,uv.y);float r=ruido(vec2(uv.x*3.-T*.55,uv.y*2.+T*.12));float o=sin(uv.x*26.+uv.y*9.-T*1.7+r*5.)*.5+r-.5;vec2 d=vec2(uv.x-M.x,(uv.y-M.y)/A);float m=exp(-dot(d,d)*90.);vec2 q=uv+vec2(o*.0062,o*.0014)*k;q.x-=sign(d.x)*m*.018*k;return foto(q);`, { max: 1 });
// A luz desce da ponta do telhado conforme a página rola.
const cena = $('.v-acende');
if (cena) { let p = semMovimento ? 1 : 0; const li = [...cena.querySelectorAll('li')], dentro = $('.v-luz>div'), caixa = $('.v-luz');
  const anda = v => { p = v; const s = Math.max(0, dentro.offsetHeight - caixa.offsetHeight); dentro.style.transform = `translateY(${-s * Math.min(1, Math.max(0, (v - .42) / .45))}px)`; const i = v < .4 ? 0 : v < .68 ? 1 : 2; li.forEach((e, k) => e.classList.toggle('on', k === i)); };
  if (semMovimento) li.forEach(e => e.classList.add('on')); else passo(cena, anda);
  viva($('.v-luz img'), `vec3 c=foto(uv);float f=mix(.9,-.08,smoothstep(.0,.66,p));float m=smoothstep(f-.05,f+.02,uv.y);float b=dot(c,vec3(.3,.59,.11));vec3 e=mix(vec3(b),c,.35)*vec3(.24,.24,.36);float fio=exp(-pow((uv.y-f)*42.,2.))*smoothstep(.72,.98,b);return mix(e,c,m)+fio*vec3(.5,.42,.3);`, { u: () => ({ p }), max: 1.25 }); }
// A água azul da hidro ondula; o resto da foto fica parado.
viva($('.v-tina>img'), `vec3 c=foto(uv);float a=smoothstep(.22,.42,c.b-c.r)*smoothstep(.02,.2,c.g-c.r);vec2 q=uv+vec2(sin(uv.y*70.+T*1.3+ruido(uv*9.+T*.4)*6.),cos(uv.x*52.-T*1.1+ruido(uv*8.-T*.3)*6.))*.0045*a;vec3 w=foto(q);float l=pow(ruido(uv*vec2(22.*A,30.)+vec2(T*.5,-T*.35))*ruido(uv*vec2(17.*A,24.)-vec2(T*.4,T*.3)),2.);return mix(c,w+l*.55,a);`, { max: 1.25 });
// O comentário: cada trecho marcado mostra a sua foto.
const b = [...document.querySelectorAll('.v-carta blockquote [role=button]')], f = [...document.querySelectorAll('.v-telas>div')], vai = i => { b.forEach((e, k) => e.setAttribute('aria-pressed', k === i)); f.forEach((e, k) => { if (e.hidden !== (k !== i)) e.hidden = k !== i; }); };
b.forEach((e, i) => { e.addEventListener('click', () => vai(i)); e.addEventListener('keydown', v => { if (v.key === 'Enter' || v.key === ' ') { v.preventDefault(); vai(i); } }); e.addEventListener('pointerenter', v => v.pointerType === 'mouse' && vai(i)); }); if (b.length) vai(1);
entra('.v-canteiro figure');
