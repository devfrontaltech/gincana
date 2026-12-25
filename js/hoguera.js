// Hoguera: base pintada (img/hoguera.png) y llamas generadas en la tarjeta gráfica
(()=>{
  const c=document.querySelector('#fuego'),gl=c.getContext('webgl',{premultipliedAlpha:true});
  if(!gl)return;
  const prog=gl.createProgram();
  for(const[tipo,src]of[[gl.VERTEX_SHADER,'attribute vec2 p;varying vec2 u;void main(){u=p*.5+.5;gl_Position=vec4(p,0,1);}'],
  [gl.FRAGMENT_SHADER,`precision mediump float;varying vec2 u;uniform float t,f;
  float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*4375.5);}
  float n(vec2 p){vec2 i=floor(p),d=fract(p);d=d*d*(3.-2.*d);return mix(mix(h(i),h(i+vec2(1,0)),d.x),mix(h(i+vec2(0,1)),h(i+1.),d.x),d.y);}
  float fbm(vec2 p){float v=0.,a=.55;for(int i=0;i<5;i++){v+=a*n(p);p*=2.05;a*=.5;}return v;}
  void main(){
    vec2 q=vec2((u.x-.5)/f,(u.y-.36)/f);
    float w=fbm(vec2(q.x*5.,q.y*4.-t*1.6));
    float r=fbm(vec2(q.x*8.+w*1.8,q.y*6.-t*3.2));
    float ancho=.27*(1.-clamp(q.y/.62,0.,1.))+.02;
    float x=abs(q.x+(w-.5)*.22*(q.y+.2))/ancho;
    float i=clamp((1.-x*x)*1.15+(r-.62)*2.1-max(q.y,0.)*1.5,0.,1.)*smoothstep(-.13,.02,q.y);
    vec3 col=mix(vec3(.55,.03,0),vec3(1,.38,0),smoothstep(.08,.45,i));
    col=mix(col,vec3(1,.78,.18),smoothstep(.45,.75,i));
    col=mix(col,vec3(1,.97,.8),smoothstep(.78,1.,i));
    float a=smoothstep(0.,.35,i);
    vec2 s=vec2(q.x*22.+sin(q.y*14.+t*2.)*.6,q.y*16.-t*7.),k=floor(s);
    float chispa=step(.965,h(k))*smoothstep(.22,0.,length(fract(s)-.5))*smoothstep(.45,.05,abs(q.x))*step(.15,q.y)*(1.-smoothstep(.4,.62,q.y));
    float halo=.22*exp(-length(vec2(q.x,q.y-.05))*6.);
    gl_FragColor=vec4(col*a+vec3(1,.7,.25)*chispa+vec3(1,.4,.05)*halo,max(a*.95,chispa));
  }`]]){const s=gl.createShader(tipo);gl.shaderSource(s,src);gl.compileShader(s);gl.attachShader(prog,s)}
  gl.linkProgram(prog);gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
  const t=gl.getUniformLocation(prog,'t'),f=gl.getUniformLocation(prog,'f');
  (function arder(ms){
    gl.uniform1f(t,(ms/1000)%600);
    gl.uniform1f(f,+getComputedStyle(c.parentNode).getPropertyValue('--f')||1);
    gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
    requestAnimationFrame(arder);
  })(0);
})();
