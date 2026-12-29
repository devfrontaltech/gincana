// Las letras aparecen una a una, como en la historia inicial
(()=>{
  let n=0;
  for(const id of ['titulo','texto']){
    const caja=document.getElementById(id);
    for(const trozo of FINAL[id].split(/(\s+)/)){
      if(!trozo.trim()){caja.append(trozo);continue}
      const palabra=document.createElement('b');
      palabra.style.cssText='font-weight:inherit;display:inline-block';
      for(const letra of trozo){
        const s=document.createElement('span');
        s.textContent=letra;s.style.cssText=`opacity:0;animation:escarcha .9s ${n++*45}ms forwards`;
        palabra.append(s);
      }
      caja.append(palabra);
    }
  }
  // Un toque muestra todo de golpe
  document.querySelector('#escena').onclick=()=>document.querySelectorAll('#escena span').forEach(s=>{s.style.animation='none';s.style.opacity=1});
})();
