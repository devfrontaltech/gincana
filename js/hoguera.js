// Hoguera pintada: anillo de piedras, troncos y llamas de partículas
(()=>{
  const c=document.querySelector('#fuego'),g=c.getContext('2d'),S=360,base=document.createElement('canvas');
  base.width=base.height=S;const b=base.getContext('2d');
  const bola=(g,x,y,r,a,z)=>{const d=g.createRadialGradient(x,y,0,x,y,r);d.addColorStop(0,a);d.addColorStop(1,z);g.fillStyle=d;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
  bola(b,180,180,178,'#5a4638','#171213');
  for(let i=0;i<900;i++){b.fillStyle=['#0004','#8a756044','#d9e6ee22'][i%3];b.fillRect(Math.random()*300+30,Math.random()*300+30,3,3)}
  for(let i=0;i<18;i++){
    const a=i*Math.PI/9,x=180+Math.cos(a)*150,y=180+Math.sin(a)*150,r=27+Math.random()*5;
    bola(b,x+4,y+7,r+4,'#000c','#0000');
    b.save();b.translate(x,y);b.rotate(a);const d=b.createLinearGradient(-r,-r,r,r);d.addColorStop(0,'#b7c0c6');d.addColorStop(.5,'#69737b');d.addColorStop(1,'#2b3237');
    b.fillStyle=d;b.beginPath();for(let k=0;k<8;k++){const t=k*Math.PI/4,q=r*(.8+Math.random()*.3);b[k?'lineTo':'moveTo'](Math.cos(t)*q*.85,Math.sin(t)*q)}b.fill();b.restore();
  }
  for(const a of[.5,-.5,1.57]){
    b.save();b.translate(180,232);b.rotate(a);
    const d=b.createLinearGradient(0,-18,0,18);d.addColorStop(0,'#8b5a34');d.addColorStop(1,'#24130a');
    b.fillStyle=d;b.beginPath();b.roundRect?b.roundRect(-95,-17,190,34,14):b.rect(-95,-17,190,34);b.fill();
    b.strokeStyle='#1a0d0699';b.lineWidth=2;for(let y=-10;y<=10;y+=7){b.beginPath();b.moveTo(-85,y);b.bezierCurveTo(-30,y+5,30,y-5,80,y);b.stroke()}
    bola(b,95,0,16,'#d9a566','#5a3418');b.restore();
  }
  let llamas=[];
  (function arder(){
    const f=+getComputedStyle(c.parentNode).getPropertyValue('--f')||1;
    g.clearRect(0,0,S,S);g.drawImage(base,0,0);
    for(let i=0;i<4;i++)llamas.push({x:180+(Math.random()-.5)*90*f,y:240,v:1.5+Math.random()*2.4,r:(18+Math.random()*22)*f,t:1});
    g.globalCompositeOperation='lighter';
    bola(g,180,210,150*f,'#ff7a1a33','#0000');
    llamas=llamas.filter(p=>(p.t-=.025/f)>0);
    for(const p of llamas){
      p.y-=p.v;p.x+=(180-p.x)*.025+(Math.random()-.5)*2;
      bola(g,p.x,p.y,p.r*p.t+1,`hsla(${8+p.t*42},100%,${45+p.t*18}%,${p.t*.4})`,'#0000');
      if(Math.random()<.008)bola(g,p.x+(Math.random()-.5)*70,p.y-40,3,'#ffe9a0','#0000');
    }
    g.globalCompositeOperation='source-over';
    requestAnimationFrame(arder);
  })();
})();
