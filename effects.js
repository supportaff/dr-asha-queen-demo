/* Soul Skin — premium interaction layer */
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) return;

  // Load the real uploaded Before/After images from GitHub-stored base64 assets.
  const loadComparisonImages = async () => {
    try {
      const [beforeText, afterText] = await Promise.all([
        fetch('assets/before-acne.b64').then(r => r.text()),
        fetch('assets/after-acne.b64').then(r => r.text())
      ]);
      const beforeUrl = `url("data:image/jpeg;base64,${beforeText.trim()}")`;
      const afterUrl = `url("data:image/jpeg;base64,${afterText.trim()}")`;
      const compare = document.getElementById('compare');
      const after = document.getElementById('after');
      if (compare) {
        compare.style.backgroundImage = beforeUrl;
        compare.style.backgroundSize = 'cover';
        compare.style.backgroundPosition = 'center';
      }
      if (after) {
        after.style.backgroundImage = afterUrl;
        after.style.backgroundSize = 'cover';
        after.style.backgroundPosition = 'center';
        after.style.backgroundColor = 'transparent';
      }
    } catch (e) {
      console.error('Comparison images failed to load', e);
    }
  };
  loadComparisonImages();

  const root = document.documentElement;
  const cursor = document.getElementById('cursor');
  let mx = innerWidth / 2, my = innerHeight / 2, cx = mx, cy = my;

  const glow = document.createElement('div');
  glow.className = 'lux-glow';
  document.body.appendChild(glow);
  addEventListener('pointermove', e => { mx=e.clientX; my=e.clientY; });
  const tick = () => {
    cx += (mx-cx)*.16; cy += (my-cy)*.16;
    glow.style.transform = `translate3d(${cx}px,${cy}px,0)`;
    requestAnimationFrame(tick);
  }; tick();

  let lastY=scrollY, velocity=0;
  addEventListener('scroll', () => {
    velocity = scrollY-lastY; lastY=scrollY;
    root.style.setProperty('--scroll-v', Math.max(-12,Math.min(12,velocity))+'px');
    document.querySelectorAll('.hero .reveal').forEach(el => {
      const r=el.getBoundingClientRect();
      const p=Math.max(0,Math.min(1,1-r.top/innerHeight));
      el.style.setProperty('--hero-p',p);
    });
  }, {passive:true});

  document.querySelectorAll('.tile,.contactCard,.review').forEach(card => {
    card.addEventListener('pointermove', e => {
      const r=card.getBoundingClientRect();
      card.style.setProperty('--mx',`${e.clientX-r.left}px`);
      card.style.setProperty('--my',`${e.clientY-r.top}px`);
      card.style.setProperty('--rx',`${(e.clientY-r.top-r.height/2)/18}deg`);
      card.style.setProperty('--ry',`${(r.width/2-(e.clientX-r.left))/18}deg`);
    });
    card.addEventListener('pointerleave',()=>{card.style.removeProperty('--rx');card.style.removeProperty('--ry');});
  });

  document.querySelectorAll('.btn').forEach(btn=>{
    btn.addEventListener('pointermove',e=>{
      const r=btn.getBoundingClientRect();
      const x=(e.clientX-r.left-r.width/2)*.16, y=(e.clientY-r.top-r.height/2)*.16;
      btn.style.setProperty('--bx',`${x}px`); btn.style.setProperty('--by',`${y}px`);
    });
    btn.addEventListener('pointerleave',()=>{btn.style.setProperty('--bx','0px');btn.style.setProperty('--by','0px');});
    btn.addEventListener('click',()=>{btn.classList.remove('lux-ripple'); void btn.offsetWidth; btn.classList.add('lux-ripple');});
  });

  const orb=document.querySelector('.orb');
  if(orb) addEventListener('pointermove',e=>{
    const r=orb.getBoundingClientRect(); if(e.clientX<r.left-80||e.clientX>r.right+80||e.clientY<r.top-80||e.clientY>r.bottom+80)return;
    const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
    orb.style.setProperty('--px',`${x*18}px`);orb.style.setProperty('--py',`${y*18}px`);
    orb.style.setProperty('--rx',`${-y*4}deg`);orb.style.setProperty('--ry',`${x*5}deg`);
  });

  const field=document.createElement('div'); field.className='particle-field'; document.querySelector('.hero')?.appendChild(field);
  for(let i=0;i<24;i++){
    const p=document.createElement('i'); p.style.left=Math.random()*100+'%'; p.style.top=Math.random()*100+'%';
    p.style.setProperty('--d',`${5+Math.random()*8}s`); p.style.setProperty('--delay',`${-Math.random()*10}s`); field.appendChild(p);
  }

  document.querySelectorAll('.head h2,.doctor h2,.contact h2').forEach(el=>{
    const text=el.textContent; el.setAttribute('aria-label',text);
    el.innerHTML=text.split(' ').map(w=>`<span class="word">${w}</span>`).join(' ');
    const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){el.classList.add('words-in');io.unobserve(el)}}),{threshold:.3});io.observe(el);
  });

  document.addEventListener('pointerdown',e=>{
    const b=e.target.closest('button,.btn,.filter,.choice'); if(!b)return;
    const r=b.getBoundingClientRect(), s=document.createElement('span'); s.className='click-ripple';
    s.style.left=(e.clientX-r.left)+'px';s.style.top=(e.clientY-r.top)+'px';b.appendChild(s);setTimeout(()=>s.remove(),700);
  });
})();
