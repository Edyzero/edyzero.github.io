// A tube swept around a parametric trefoil, projected as a cloud of points.
(() => {
  const canvas = document.querySelector('#knot');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const art = canvas.parentElement;
  art.hidden = false;
  const button = document.querySelector('#pause');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const {PI, sin, cos, hypot} = Math;
  const tau = 2 * PI;
  const points = [];
  const rings = 340, perRing = 56;
  for (let i = 0; i < rings; i++) {
    const t = i * tau / rings;
    const x = sin(t) + 2 * sin(2*t), y = cos(t) - 2 * cos(2*t), z = -sin(3*t);
    const dx = cos(t) + 4 * cos(2*t), dy = -sin(t) + 4 * sin(2*t), dz = -3 * cos(3*t);
    const m = hypot(dx,dy), len = hypot(m,dz);
    // Build the normal plane at this position along the curve.
    for (let j = 0; j < perRing; j++) {
      const a = tau * j / perRing + 2*t;
      const nx = (dy*cos(a) + dx*dz/len*sin(a))/m;
      const ny = (-dx*cos(a) + dy*dz/len*sin(a))/m;
      const nz = -m/len*sin(a);
      points.push([x+.71*nx, y+.71*ny, z+.71*nz, nx, ny, nz]);
    }
  }
  const swatches = Array.from({length:22},()=>[]);
  let width, height, yaw = -.21, pitch = -.23, time = .1, drag = null;
  let playing = !reduce.matches, visible = false, frame = 0, last = 0;
  const scaleX = cos(.35), scaleY = sin(.35);
  function paint() {
    const dark = document.documentElement.dataset.theme === 'dark';
    const unit = Math.min(width / 7.65,height / 7.8);
    const a = yaw + .32*sin(time), b = pitch + .22*cos(time*.8);
    const ca=cos(a), sa=sin(a), cb=cos(b), sb=sin(b);
    const r = Math.max(.61,unit*.0175);
    ctx.clearRect(0,0,width,height);
    for (const bucket of swatches) bucket.length = 0;
    let left=Infinity,top=Infinity,right=-Infinity,bottom=-Infinity;
    for (const p of points) {
      const xx = ca*p[0]+sa*p[2], zz = ca*p[2]-sa*p[0];
      const yy = cb*p[1]-sb*zz, depth = cb*zz+sb*p[1];
      const x = (xx*scaleX-yy*scaleY)*unit, y = (yy*scaleX+xx*scaleY)*unit;
      const face = cb*(ca*p[5]-sa*p[3])+sb*p[4];
      const mix = .5 + .098*depth + .26*face + .105*p[4];
      const bucket = Math.max(0,Math.min(21,Math.round(21*mix)));
      swatches[bucket].push(x,y);
      left=Math.min(left,x);right=Math.max(right,x);
      top=Math.min(top,y);bottom=Math.max(bottom,y);
    }
    ctx.save();
    ctx.translate((width-right-left)*.5,(height-top-bottom)*.5-12);
    for(let i=0;i<swatches.length;i++){
      const f=i/21, arr=swatches[i], radius=r*(.59+.7*f);
      ctx.fillStyle = 'hsla('+(228+9*f)+', 98%,'+(dark? 54+30*f : 71-26*f)+'%,'+(.12+.88*f**1.55)+')';
      ctx.beginPath();
      for(let j=0;j<arr.length;j+=2){
        ctx.moveTo(arr[j]+radius,arr[j+1]);
        ctx.arc(arr[j],arr[j+1],radius,0,tau);
      }
      ctx.fill();
    }
    ctx.restore();
  }
  function resize(){
    const dpr = Math.min(devicePixelRatio || 1,2);
    width=canvas.clientWidth; height=canvas.clientHeight;
    canvas.width=width*dpr;canvas.height=height*dpr;
    ctx.setTransform(dpr,0,0,dpr,0,0);
    paint();
  }
  function tick(now){
    if (now-last>=40) {
      time+=Math.min(now-last,80)*.00043;
      last=now;
      paint();
    }
    frame=requestAnimationFrame(tick);
  }
  function sync(){
    cancelAnimationFrame(frame);
    const es=document.documentElement.lang==='es';
    const label=playing ? (es?'Pausar rotación':'Pause rotation') : (es?'Iniciar rotación':'Start rotation');
    button.title=label;button.setAttribute('aria-label',label);
    document.querySelector('#motion').setAttribute('d',playing?'M8 6v12m8-12v12':'M7 5l11 7-11 7Z');
    if(playing && visible && !document.hidden && !drag) frame=requestAnimationFrame(tick);
  }
  new ResizeObserver(resize).observe(art);
  new IntersectionObserver(([entry])=>{ visible=entry.isIntersecting;sync(); }).observe(canvas);
  new MutationObserver(paint).observe(document.documentElement,{attributeFilter:['data-theme']});
  document.addEventListener('visibilitychange',sync);
  reduce.addEventListener('change',()=>{playing=!reduce.matches;sync();});
  button.addEventListener('click',()=>{playing=!playing;sync();});
  canvas.addEventListener('pointerdown',e=>{
    canvas.setPointerCapture(e.pointerId);
    drag={x:e.clientX,y:e.clientY,a:yaw,b:pitch};sync();
  });
  canvas.addEventListener('pointermove',e=>{
    if(!drag) return;
    yaw=drag.a+(e.clientX-drag.x)*.009;
    pitch=drag.b+(e.clientY-drag.y)*.009;
    paint();
  });
  canvas.addEventListener('lostpointercapture',()=>{drag=null;sync();});
  canvas.addEventListener('keydown',e=>{
    if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)) return;
    e.preventDefault();
    yaw+=e.key==='ArrowRight'?.14:e.key==='ArrowLeft'?-.14:0;
    pitch+=e.key==='ArrowDown'?.14:e.key==='ArrowUp'?-.14:0;
    paint();
  });
  resize(); sync();
})();