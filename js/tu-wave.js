/* Neutral animated waves: approved hero background parameters. */
(() => {
  'use strict';
  const canvases = [...document.querySelectorAll('.tu-wave')];
  const ctxs = canvases.map(c => c.getContext('2d', {alpha:false}));
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let t = 0, last = 0, drawn = -Infinity;
  function frame(now) {
    const dt = last ? Math.min((now-last)/1000, .1) : 0;
    last = now;
    if (!motion.matches && !document.hidden) t += dt * .35;
    const active = canvases.map((c,i) => ({c,ctx:ctxs[i]})).filter(({c,ctx}) => {
      if (!ctx || !c.isConnected || document.hidden) return false;
      const r = c.getBoundingClientRect();
      return r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < innerHeight;
    });
    if (now-drawn >= 1000/30 && active.length) {
      drawn = now;
      for (const {c,ctx} of active) {
        const W = 420, H = Math.max(100, Math.round(W*c.clientHeight/Math.max(1,c.clientWidth)));
        if (motion.matches && c.width===W && c.height===H && c.dataset.drawn) continue;
        if (c.width!==W || c.height!==H) {c.width=W;c.height=H;}
        const im=ctx.createImageData(W,H), d=im.data;
        for(let y=0;y<H;y++) for(let x=0;x<W;x++) {
          const u=x/W,v=y/H;
          const p=(8.5*(v+.23*Math.sin(u*4+t*.6)+.13*Math.cos(u*7-v*2-t*.4))+u*3)/1.5+t*.5;
          const w=Math.sin(p+.9*Math.sin(u*3+v*2+t*.3));
          const ridge=Math.pow(.5+.5*w,.5);
          const shadow=Math.pow(.5-.5*w,1.5);
          const broad=Math.sin(u*3-v*2+t*.4)*.5+.5;
          const val=.55*(ridge*43-shadow*25+broad*13);
          const b=Math.max(0,12+val), i=(y*W+x)*4;
          d[i]=d[i+1]=d[i+2]=b;d[i+3]=255;
        }
        ctx.putImageData(im,0,0);c.dataset.drawn='1';
      }
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
