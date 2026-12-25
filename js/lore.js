const texto=document.querySelector('#texto'),escena=document.querySelector('#escena'),empezar=document.querySelector('#empezar'),pista=document.querySelector('#pista');
let i=0,escribiendo,fin;

function mostrar(){
  texto.textContent='';
  let n=0;
  // Las letras van agrupadas por palabra para no partirlas al saltar de línea
  for(const trozo of LORE[i].split(/(\s+)/)){
    if(!trozo.trim()){texto.append(trozo);continue}
    const palabra=document.createElement('b');
    palabra.style.cssText='font-weight:inherit;display:inline-block';
    for(const letra of trozo){
      const s=document.createElement('span');
      s.textContent=letra;s.style.animationDelay=n++*45+'ms';
      palabra.append(s);
    }
    texto.append(palabra);
  }
  escribiendo=true;
  clearTimeout(fin);fin=setTimeout(completar,n*45+900);
}
function completar(){
  clearTimeout(fin);escribiendo=false;
  texto.querySelectorAll('span').forEach(s=>{s.style.animation='none';s.style.opacity=1});
  if(i==LORE.length-1){empezar.hidden=false;pista.hidden=true}
}
function avanzar(){
  if(escribiendo)completar();
  else if(i<LORE.length-1){i++;mostrar()}
}
function irAlJuego(e){
  e.preventDefault();e.stopPropagation();
  document.body.classList.add('salir');
  setTimeout(()=>location.href='juego.html',600);
}
escena.onclick=avanzar;
escena.onkeydown=e=>{if(e.target==escena&&(e.key=='Enter'||e.key==' ')){e.preventDefault();avanzar()}};
empezar.onclick=document.querySelector('#saltar').onclick=irAlJuego;
// Al volver con el botón "atrás" la página no debe quedarse fundida
addEventListener('pageshow',()=>document.body.classList.remove('salir'));
mostrar();

/* Ventisca */
const c=document.querySelector('#nieve'),g=c.getContext('2d');
function medir(){c.width=innerWidth;c.height=innerHeight}
addEventListener('resize',medir);medir();
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
  const copos=Array.from({length:140},()=>({x:Math.random(),y:Math.random(),r:.5+Math.random()*2.5}));
  (function nevar(t){
    g.clearRect(0,0,c.width,c.height);g.fillStyle='#eaf6ffaa';
    const viento=.0008+Math.sin(t/2500)*.0008;
    for(const p of copos){
      p.y=(p.y+p.r*.0007)%1;p.x=(p.x+viento*p.r*.6+1)%1;
      g.beginPath();g.arc(p.x*c.width,p.y*c.height,p.r,0,7);g.fill();
    }
    requestAnimationFrame(nevar);
  })(0);
}
