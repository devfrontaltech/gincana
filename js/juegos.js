// Minijuegos. Cada uno recibe (caja, ganar, prueba) y devuelve su función de limpieza.
const el=(t,p,txt)=>{const e=document.createElement(t);if(txt)e.textContent=txt;p.append(e);return e};
function lienzo(p,h=300){
  const c=el('canvas',p);c.width=300;c.height=h;
  const g=c.getContext('2d');
  const xy=e=>{const r=c.getBoundingClientRect();return[(e.clientX-r.left)*300/r.width,(e.clientY-r.top)*h/r.height]};
  return{c,g,xy};
}
const linea=(g,pts,ancho,color)=>{g.lineWidth=ancho;g.strokeStyle=color;g.lineCap=g.lineJoin='round';g.beginPath();pts.forEach((p,i)=>g[i?'lineTo':'moveTo'](...p));g.stroke()};
const punto=(g,x,y,r,color)=>{g.fillStyle=color;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
const JUEGOS={
  puntos(caja,ganar){ // árbol de Navidad
    const P=[[150,22],[160,48],[188,50],[166,68],[194,108],[174,108],[216,162],[190,160],[240,218],[206,218],[262,262],[170,262],[170,290],[130,290],[130,262],[38,262],[94,218],[60,218],[110,160],[84,162],[126,108],[106,108],[134,68],[112,50],[140,48]];
    const{c,g,xy}=lienzo(caja);let n=1,abajo=false;
    const pintar=()=>{
      const fin=n>P.length;g.clearRect(0,0,300,300);
      if(fin){
        g.save();g.beginPath();P.forEach((p,i)=>g[i?'lineTo':'moveTo'](...p));g.closePath();g.fillStyle='#1f6b42';g.fill();g.clip();
        g.fillStyle='#6b421f';g.fillRect(125,262,50,30);g.fillStyle='#f4c542';g.fillRect(100,0,100,66);
        linea(g,[[112,108],[190,130]],4,'#f4c542');linea(g,[[90,175],[215,205]],4,'#f4c542');linea(g,[[60,235],[230,255]],4,'#f4c542');
        [[150,90],[135,140],[175,152],[115,195],[160,190],[195,200],[90,245],[150,232],[215,245]].forEach(([x,y],i)=>{punto(g,x,y,8,['#c22f3c','#3a86c8','#e8b847'][i%3]);punto(g,x-3,y-3,2,'#fff')});
        g.restore();linea(g,[...P,P[0]],3,'#3d2813');
      }else{
        linea(g,P.slice(0,n),4,'#1f6b42');g.font='bold 12px serif';
        P.forEach(([x,y],i)=>{punto(g,x,y,5,i<n?'#1f6b42':'#3d2813');g.fillStyle='#3d2813';g.fillText(i+1,x+(x<150?-16:7),y-5)});
      }
    };
    const tocar=e=>{if(!abajo||n>P.length)return;const[x,y]=xy(e),q=P[n%P.length];
      if(Math.hypot(x-q[0],y-q[1])<15){n++;pintar();if(n>P.length)setTimeout(ganar,1800)}};
    c.onpointerdown=e=>{abajo=true;tocar(e)};c.onpointermove=tocar;c.onpointerup=c.onpointercancel=()=>abajo=false;pintar();
  },
  memoria(caja,ganar){
    const runas=[...'ᚠᚢᚦᚨᚱᚲᚷᚹ'],m=el('div',caja);m.className='cartas';
    let abiertas=[],hechas=0,quieto=true;
    const cartas=[...runas,...runas].sort(()=>Math.random()-.5).map(r=>{
      const b=el('button',m,r);
      b.onclick=()=>{
        if(quieto||b.textContent)return;
        b.textContent=r;abiertas.push([b,r]);
        if(abiertas.length<2)return;
        const[[a,x],[z,y]]=abiertas;abiertas=[];
        if(x==y){if(++hechas==8)setTimeout(ganar,700)}
        else{quieto=true;setTimeout(()=>{a.textContent=z.textContent='';quieto=false},800)}
      };
      return b;
    });
    const t=setTimeout(()=>{cartas.forEach(b=>b.textContent='');quieto=false},5000);
    return()=>clearTimeout(t);
  },
  puzle(caja,ganar,q){ // toca dos piezas para intercambiarlas
    const m=el('div',caja);m.className='piezas';
    const orden=[...Array(9).keys()];
    do orden.sort(()=>Math.random()-.5);while(orden.every((v,i)=>v==i));
    let elegida=null,hecho=false;
    const botones=orden.map((_,i)=>{
      const b=el('button',m);b.style.backgroundImage=`url("${q.foto}")`;b.setAttribute('aria-label','Pieza '+(i+1));
      b.onclick=()=>{
        if(hecho)return;
        if(elegida===null){elegida=i;b.classList.add('sel');return}
        [orden[i],orden[elegida]]=[orden[elegida],orden[i]];
        botones[elegida].classList.remove('sel');elegida=null;pintar();
        if(orden.every((v,n)=>v==n)){hecho=true;setTimeout(()=>{
          const dorso=el('button',caja,'Girar el puzle');
          dorso.onclick=()=>{m.className='dorso';m.textContent=q.respuesta;dorso.remove();ganar()};
        },300)}
      };
      return b;
    });
    function pintar(){botones.forEach((b,i)=>b.style.backgroundPosition=`${orden[i]%3*50}% ${Math.floor(orden[i]/3)*50}%`)}
    pintar();
  },
  laberinto(caja,ganar){
    const N=15,T=20,M=Array.from({length:N},()=>Array(N).fill(1));
    (function cavar(x,y){M[y][x]=0;for(const[dx,dy]of[[2,0],[-2,0],[0,2],[0,-2]].sort(()=>Math.random()-.5)){
      const a=x+dx,b=y+dy;if(M[b]&&M[b][a]){M[y+dy/2][x+dx/2]=0;cavar(a,b)}}})(1,1);
    const{c,g,xy}=lienzo(caja);
    let x=30,y=30,vx=0,vy=0,ix=0,iy=0,base=null,dedo=null,raf;
    const lim=v=>Math.max(-1,Math.min(1,v));
    const incl=e=>{if(e.gamma===null)return;base=base||[e.gamma,e.beta];ix=lim((e.gamma-base[0])/20);iy=lim((e.beta-base[1])/20)};
    const sensor=el('button',caja,'Activar el movimiento del móvil');
    sensor.onclick=async()=>{
      try{if(window.DeviceOrientationEvent&&DeviceOrientationEvent.requestPermission&&await DeviceOrientationEvent.requestPermission()!='granted')return}catch(e){return}
      base=null;addEventListener('deviceorientation',incl);sensor.textContent='Inclina el móvil';
    };
    c.onpointerdown=c.onpointermove=e=>{if(e.buttons)dedo=xy(e)};c.onpointerup=c.onpointercancel=()=>dedo=null;
    const libre=(a,b)=>[[-6,0],[6,0],[0,-6],[0,6],[-4,-4],[4,4],[-4,4],[4,-4]].every(([p,q])=>!M[Math.floor((b+q)/T)][Math.floor((a+p)/T)]);
    (function paso(){
      const ax=dedo?lim((dedo[0]-x)/60):ix,ay=dedo?lim((dedo[1]-y)/60):iy;
      vx=(vx+ax*.18)*.93;vy=(vy+ay*.18)*.93;
      if(libre(x+vx,y))x+=vx;else vx=0;
      if(libre(x,y+vy))y+=vy;else vy=0;
      M.forEach((f,j)=>f.forEach((v,i)=>{g.fillStyle=v?'#4a3a2a':'#e8d5a4';g.fillRect(i*T,j*T,T,T)}));
      punto(g,270,270,8,'#2f7a4a');punto(g,x,y,7,'#8e2a22');punto(g,x-2,y-2,2,'#fff9');
      if(Math.hypot(x-270,y-270)<9)return ganar();
      raf=requestAnimationFrame(paso);
    })();
    return()=>{cancelAnimationFrame(raf);removeEventListener('deviceorientation',incl)};
  },
  trazo(caja,ganar){
    const P=[[35,35],[260,35],[260,110],[50,110],[50,190],[260,190],[260,265],[35,265]];
    const{c,g,xy}=lienzo(caja);let k=0,activo=false,rastro=[];
    const dist=(p,a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy)));return Math.hypot(p[0]-a[0]-t*dx,p[1]-a[1]-t*dy)};
    const pintar=()=>{g.clearRect(0,0,300,300);linea(g,P,30,'#b99a62');linea(g,rastro,6,'#7a2f22');punto(g,...P[0],13,'#2f7a4a');punto(g,...P[7],13,'#8e2a22')};
    const fallo=()=>{if(!activo)return;activo=false;rastro=[];k=0;pintar()};
    c.onpointerdown=e=>{const p=xy(e);if(Math.hypot(p[0]-35,p[1]-35)<18){activo=true;k=0;rastro=[p]}};
    c.onpointermove=e=>{
      if(!activo)return;const p=xy(e);
      if(k<6&&dist(p,P[k+1],P[k+2])<dist(p,P[k],P[k+1]))k++;
      if(dist(p,P[k],P[k+1])>16)return fallo();
      rastro.push(p);pintar();
      if(k==6&&Math.hypot(p[0]-35,p[1]-265)<15){activo=false;setTimeout(ganar,500)}
    };
    c.onpointerup=c.onpointercancel=fallo;pintar();
  },
  diferencias(caja,ganar){
    // Zonas sobre la foto de 1152×864: [x, y, radio x, radio y]
    const D=[[201,146,48,38],[940,135,96,62],[63,632,62,42],[582,416,46,36],[582,535,46,68],[513,690,50,40],[752,677,48,38]];
    const ARRIBA=60,ALTO=864-ARRIBA,vistas=new Set; // recorta un poco de cielo
    const info=el('b',caja,'Encontradas: 0 / 7');
    const lupa=el('button',caja,'🔍 Ampliar');
    const vivos=[];
    const marcos=[1,2].map(n=>{
      const marco=el('div',caja);marco.className='foto';
      const c=el('canvas',marco);c.width=1152;c.height=ALTO;
      const g=c.getContext('2d'),img=new Image;
      const pintar=()=>{
        if(img.naturalWidth)g.drawImage(img,0,-ARRIBA,1152,864);
        g.lineWidth=7;g.strokeStyle='#ffd400';
        for(const i of vistas){const[x,y,a,b]=D[i];g.beginPath();g.ellipse(x,y-ARRIBA,a,b,0,0,7);g.stroke()}
      };
      img.onload=pintar;
      img.onerror=()=>{ // prueba .jpeg y, si no, .jpg
        if(img.src.endsWith('.jpeg'))img.src=`img/diferencias${n}.jpg`;
        else info.textContent=`Falta img/diferencias${n}.jpeg`;
      };
      img.src=`img/diferencias${n}.jpeg`;vivos.push(pintar);
      c.onclick=e=>{
        const r=c.getBoundingClientRect(),x=(e.clientX-r.left)*1152/r.width,y=(e.clientY-r.top)*ALTO/r.height+ARRIBA;
        const i=D.findIndex(([p,q,a,b])=>((x-p)/(a+8))**2+((y-q)/(b+8))**2<=1);
        if(i<0||vistas.has(i))return;
        vistas.add(i);info.textContent=`Encontradas: ${vistas.size} / 7`;vivos.forEach(f=>f());
        if(vistas.size==7)setTimeout(ganar,1200);
      };
      return marco;
    });
    // Al ampliar, las dos fotos se desplazan a la vez
    marcos.forEach((m,i)=>m.onscroll=()=>{const o=marcos[1-i];o.scrollLeft=m.scrollLeft;o.scrollTop=m.scrollTop});
    lupa.onclick=()=>{const z=marcos[0].classList.toggle('zoom');marcos[1].classList.toggle('zoom',z);lupa.textContent=z?'🔍 Reducir':'🔍 Ampliar'};
  },
  serpiente(caja,ganar,q){
    const info=el('b',caja),{c,g,xy}=lienzo(caja),meta=q.meta||10;
    let s,d,sig,f,t,desde;
    const fruta=()=>{do f=[Math.random()*15|0,Math.random()*15|0];while(s.some(p=>p[0]==f[0]&&p[1]==f[1]))};
    const nueva=()=>{s=[[4,7],[3,7],[2,7]];d=sig=[1,0];fruta()};
    const girar=(x,y)=>{if(x!=-d[0]||y!=-d[1])sig=[x,y]};
    const pintar=()=>{g.fillStyle='#1b2a22';g.fillRect(0,0,300,300);punto(g,f[0]*20+10,f[1]*20+10,8,'#d9481c');
      s.forEach((p,i)=>{g.fillStyle=i?'#6f9a4a':'#c5d96a';g.fillRect(p[0]*20+1,p[1]*20+1,18,18)});info.textContent=`Comidas: ${s.length-3} / ${meta}`};
    c.onpointerdown=e=>desde=xy(e);
    c.onpointerup=e=>{if(!desde)return;const[x,y]=xy(e),a=x-desde[0],b=y-desde[1];if(Math.hypot(a,b)>15)Math.abs(a)>Math.abs(b)?girar(Math.sign(a),0):girar(0,Math.sign(b));
      if(!t)t=setInterval(()=>{
        d=sig;const h=[s[0][0]+d[0],s[0][1]+d[1]];
        if(h.some(v=>v<0||v>14)||s.some(p=>p[0]==h[0]&&p[1]==h[1])){clearInterval(t);t=0;nueva();return pintar()}
        s.unshift(h);
        if(h[0]==f[0]&&h[1]==f[1])fruta();else s.pop();
        pintar();if(s.length-3>=meta){clearInterval(t);ganar()}
      },190)};
    el('small',caja,'Desliza el dedo sobre el tablero para empezar y girar.');
    nueva();pintar();
    return()=>clearInterval(t);
  }
};

// Dos dados 3D de 20 caras, numerados del 1 al 6. Devuelve una función que los tira.
function crearDados(caja){
  caja.textContent='';caja.style.cssText='display:flex;justify-content:center;gap:8px';
  const P=(1+Math.sqrt(5))/2,V=[];
  for(const a of[-1,1])for(const b of[-P,P])V.push([0,a,b],[a,b,0],[b,0,a]);
  const resta=(a,b)=>a.map((v,i)=>v-b[i]),esc=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
  const uno=a=>{const l=Math.hypot(...a);return a.map(v=>v/l)};
  const cruz=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
  const junto=(a,b)=>Math.abs(Math.hypot(...resta(V[a],V[b]))-2)<.01;
  const caras=[];
  for(let i=0;i<12;i++)for(let j=i+1;j<12;j++)for(let k=j+1;k<12;k++)if(junto(i,j)&&junto(j,k)&&junto(i,k)){
    const c=[0,1,2].map(n=>(V[i][n]+V[j][n]+V[k][n])/3);
    caras.push({v:[i,j,k],c,u:uno(resta(V[i],c)),n:uno(c),val:caras.length%6+1});
  }
  const ap=(M,v)=>M.map(r=>esc(r,v));
  const mul=(A,B)=>A.map(r=>[0,1,2].map(j=>r[0]*B[0][j]+r[1]*B[1][j]+r[2]*B[2][j]));
  const giro=([x,y,z],a)=>{const c=Math.cos(a),s=Math.sin(a),t=1-c;
    return[[t*x*x+c,t*x*y-s*z,t*x*z+s*y],[t*x*y+s*z,t*y*y+c,t*y*z-s*x],[t*x*z-s*y,t*y*z+s*x,t*z*z+c]]};
  const deFrente=f=>[cruz(f.u,f.n),f.u,f.n];
  const dados=[275,195].map((tono,i)=>{
    const cv=document.createElement('canvas');cv.width=cv.height=240;cv.style.width='46%';cv.style.maxWidth='150px';caja.append(cv);
    return{g:cv.getContext('2d'),tono,M:deFrente(caras[i*7+5])};
  });
  function pintar(d,alto){
    const g=d.g,S=240,k=50,cy=140-alto;g.clearRect(0,0,S,S);
    g.fillStyle=`rgba(0,0,0,${.4-alto/250})`;g.beginPath();g.ellipse(120,222,70-alto/2,12,0,0,7);g.fill();
    const pts=V.map(v=>ap(d.M,v)).map(([a,b])=>[120+a*k,cy-b*k]);
    for(const f of caras){
      const n=ap(d.M,f.n);if(n[2]<=0)continue;
      const luz=Math.max(0,esc(n,uno([-.5,.7,.6])));
      g.beginPath();f.v.forEach((v,i)=>g[i?'lineTo':'moveTo'](...pts[v]));g.closePath();
      g.fillStyle=`hsl(${d.tono},62%,${14+luz*46}%)`;g.fill();
      g.strokeStyle='#ffe29a';g.lineWidth=3;g.lineJoin='round';g.stroke();
      const c=ap(d.M,f.c),u=ap(d.M,f.u),frente=n[2]>.98;
      g.save();g.translate(120+c[0]*k,cy-c[1]*k);g.rotate(Math.atan2(u[0],u[1]));g.scale(n[2],n[2]);
      g.fillStyle=frente?'#fff':'#ffe9b0aa';g.font=`900 ${frente?40:22}px serif`;g.textAlign='center';g.textBaseline='middle';g.fillText(f.val,0,3);g.restore();
    }
  }
  dados.forEach(d=>pintar(d,0));
  return()=>Promise.all(dados.map(d=>new Promise(listo=>{
    const valor=1+Math.floor(Math.random()*6),opciones=caras.filter(f=>f.val==valor);
    const final=deFrente(opciones[Math.floor(Math.random()*opciones.length)]);
    const eje=uno([Math.random()-.5,Math.random()-.5,Math.random()-.5]);
    const vueltas=(3+Math.random()*2)*Math.PI*2,dura=1500+Math.random()*400,t0=performance.now();
    (function paso(){
      const p=Math.min(1,(performance.now()-t0)/dura);
      d.M=mul(giro(eje,vueltas*Math.pow(1-p,3)),final);
      pintar(d,Math.abs(Math.sin(p*Math.PI*4))*60*(1-p)); // botes
      if(p<1)requestAnimationFrame(paso);else listo(valor);
    })();
  })));
}
