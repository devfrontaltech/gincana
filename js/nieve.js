(()=>{
  const c=document.querySelector('#nieve'),g=c.getContext('2d');
  const copos=Array.from({length:110},()=>[Math.random(),Math.random(),.5+Math.random()*2.3]);
  (function nevar(){
    if(c.width!=innerWidth||c.height!=innerHeight){c.width=innerWidth;c.height=innerHeight}
    g.clearRect(0,0,c.width,c.height);g.fillStyle='#eaf6ffaa';
    for(const p of copos){p[1]=(p[1]+p[2]*.0006)%1;g.beginPath();g.arc(p[0]*c.width,p[1]*c.height,p[2],0,7);g.fill()}
    requestAnimationFrame(nevar);
  })();
})();
