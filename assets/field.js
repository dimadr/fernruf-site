(() => {
  'use strict';
  const canvas = document.querySelector('.digital-field');
  const band = document.querySelector('.hero-band');
  const button = document.querySelector('.motion-toggle');
  if (!canvas || !band || !button) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const word = 'FERNRUF', han = '远程呼叫';
  let w=0,h=0,spacing=23,frame=0,last=null,elapsed=0;
  let visible=true,paused=reduced.matches,center=null,cells=[];
  function resize(){
    const r=band.getBoundingClientRect();w=r.width;h=r.height;
    const dpr=Math.min(devicePixelRatio||1,2);
    canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
    ctx.setTransform(dpr,0,0,dpr,0,0);
    spacing=w<600?19:23;cells=[];center=null;
    for(let row=0;row<Math.ceil(h/spacing);row++)for(let col=0;col<Math.ceil(w/spacing);col++){
      const seed=((col*37+row*61)%101)/100;
      cells.push({row,col,x:(col+.5)*spacing,y:(row+.5)*spacing,seed,
        letter:word[col%word.length],han:han[(col+row)%han.length],mix:0});
    }
    draw(0);
  }
  function draw(dt){
    ctx.clearRect(0,0,w,h);
    ctx.textAlign='center';ctx.textBaseline='middle';
    const latin=`${w<600?11:13}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;
    const chinese=`${w<600?14:16}px "PingFang SC", "Microsoft YaHei", "Noto Sans CJK SC", sans-serif`;
    for(const c of cells){
      const active=!paused&&center!==null&&Math.abs(c.row-center.row)+Math.abs(c.col-center.col)<=1;
      const target=active?1:0;
      // Time-based easing at display refresh rate. Formerly active cells fade naturally.
      const tau=active?.065:.32;
      c.mix=paused?0:target+(c.mix-target)*Math.exp(-dt/tau);
      if(Math.abs(c.mix-target)<.003)c.mix=target;
      const a=c.mix;
      const drift=(Math.sin(elapsed*.95+c.seed*7+c.y*.016)+1)*.5;
      const base=.19+c.seed*.08+drift*.09;
      if(a<1){
        ctx.font=latin;ctx.shadowBlur=0;
        ctx.fillStyle=`rgba(190,190,190,${base*(1-a)})`;
        ctx.fillText(c.letter,c.x,c.y);
      }
      if(a>0){
        ctx.font=chinese;
        ctx.shadowColor=`rgba(121,229,214,${a*.78})`;ctx.shadowBlur=8*a;
        ctx.fillStyle=`rgba(181,255,242,${a*.98})`;
        ctx.fillText(c.han,c.x,c.y);
        ctx.shadowBlur=0;
      }
    }
  }
  function tick(now){
    frame=0;if(paused||!visible||document.hidden)return;
    const dt=last===null?1/60:Math.min((now-last)/1000,.05);
    last=now;elapsed+=dt;draw(dt);
    frame=requestAnimationFrame(tick);
  }
  function clear(){center=null;}
  function sync(){
    cancelAnimationFrame(frame);frame=0;last=null;
    button.textContent=paused?button.dataset.play:button.dataset.pause;
    button.setAttribute('aria-pressed',String(paused));
    if(!paused&&visible&&!document.hidden)frame=requestAnimationFrame(tick);
    else{center=null;for(const c of cells)c.mix=0;draw(0);}
  }
  band.addEventListener('pointermove',e=>{
    if(paused)return;
    const r=band.getBoundingClientRect();const x=e.clientX-r.left,y=e.clientY-r.top;
    if(x<0||y<0||x>=w||y>=h){clear();return;}
    center={col:Math.floor(x/spacing),row:Math.floor(y/spacing)};
  });
  band.addEventListener('pointerleave',clear);
  band.addEventListener('pointerup',e=>{if(e.pointerType!=='mouse')clear();});
  band.addEventListener('pointercancel',clear);
  button.hidden=false;button.addEventListener('click',()=>{paused=!paused;sync();});
  reduced.addEventListener('change',e=>{paused=e.matches;sync();});
  document.addEventListener('visibilitychange',sync);
  if('IntersectionObserver' in window)new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync();}).observe(band);
  if('ResizeObserver' in window)new ResizeObserver(resize).observe(band);else addEventListener('resize',resize);
  resize();sync();
})();
