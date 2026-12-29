// MENÚ DE PRUEBAS: para quitarlo, borra este archivo y su línea <script> en juego.html
(()=>{
  const boton=document.createElement('button'),panel=document.createElement('div');
  boton.textContent='⚙';boton.setAttribute('aria-label','Menú de pruebas');
  boton.style.cssText='position:fixed;left:8px;top:max(8px,env(safe-area-inset-top));z-index:7;width:38px;height:38px;border-radius:50%;border:2px solid #b99248;background:#10171e;color:#e9d9a8;font-size:20px';
  panel.hidden=true;
  panel.style.cssText='position:fixed;left:8px;top:54px;z-index:7;width:260px;max-height:75vh;overflow:auto;padding:10px;background:#10171ef2;border:2px solid #b99248;border-radius:10px';
  const rejilla=document.createElement('div');
  rejilla.style.cssText='display:grid;grid-template-columns:repeat(5,1fr);gap:6px';
  PRUEBAS.forEach((q,i)=>{
    const b=document.createElement('button');
    b.textContent=q.tipo=='regalo'?'🎁':i+1;b.title=q.texto;
    b.style.cssText='height:40px;border:1px solid #8d9ba6;border-radius:6px;background:#2b3844;color:#fff;font-size:15px';
    b.onclick=()=>{
      try{localStorage.setItem('senda-progreso',i)}catch(e){}
      location.href=location.pathname;
    };
    rejilla.append(b);
  });
  panel.append(rejilla);
  boton.onclick=()=>panel.hidden=!panel.hidden;
  document.body.append(boton,panel);
})();
