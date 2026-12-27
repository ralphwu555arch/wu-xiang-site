  // 導覽列捲動陰影
  const header=document.getElementById('site-header');
  addEventListener('scroll',()=>header.classList.toggle('scrolled',scrollY>20));
  // 手機選單收合
  function closeMenu(){document.getElementById('navlist').classList.remove('open')}
  // 進場捲動顯示
  const io=new IntersectionObserver((es)=>{
    es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})
  },{threshold:.12});
  document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
  // 年份
  document.getElementById('yr').textContent=new Date().getFullYear();

  // 燈箱：從畫廊 DOM 讀取圖與說明（依 data-idx 排序，涵蓋所有分頁）
  const figs=[...document.querySelectorAll('.gallery-grid .art')]
    .sort((a,b)=>(+a.dataset.idx)-(+b.dataset.idx));
  const lbData=figs.map(f=>({
    src:f.querySelector('img').src,
    t:f.querySelector('.art-cap .t')?.textContent||'',
    d:f.querySelector('.art-cap .d')?.textContent||''
  }));

  // ---------- 作品分頁 ----------
  const PER_PAGE=10;
  const pages=Math.ceil(figs.length/PER_PAGE);
  let curPage=1;
  const pager=document.getElementById('galleryPager');
  function renderPage(p){
    curPage=Math.min(Math.max(1,p),pages);
    figs.forEach((f,i)=>{
      const inPage=(i>=(curPage-1)*PER_PAGE && i<curPage*PER_PAGE);
      f.classList.toggle('hide',!inPage);
      // 重新觸發進場動畫
      if(inPage){f.classList.remove('in');io.observe(f);}
    });
    buildPager();
  }
  function buildPager(){
    if(pages<=1){pager.innerHTML='';return;}
    let html='';
    html+=`<button class="nav-arrow" ${curPage===1?'disabled':''} onclick="gotoPage(${curPage-1})" aria-label="上一頁">‹</button>`;
    for(let i=1;i<=pages;i++){
      html+=`<button class="${i===curPage?'active':''}" onclick="gotoPage(${i})">${i}</button>`;
    }
    html+=`<button class="nav-arrow" ${curPage===pages?'disabled':''} onclick="gotoPage(${curPage+1})" aria-label="下一頁">›</button>`;
    pager.innerHTML=html;
  }
  function gotoPage(p){
    renderPage(p);
    // 捲回藝廊頂端
    document.getElementById('gallery')?.scrollIntoView({behavior:'smooth',block:'start'});
  }
  renderPage(1);

  let lbIdx=0;
  const lb=document.getElementById('lightbox');
  const lbImg=document.getElementById('lb-img');
  const lbCap=document.getElementById('lb-cap');
  function showLb(i){
    lbIdx=(i+lbData.length)%lbData.length;
    const d=lbData[lbIdx];
    lbImg.src=d.src;lbImg.alt=d.t;
    lbCap.innerHTML=d.t+'<small>'+d.d+'</small>';
  }
  function openLightbox(i){showLb(i);lb.classList.add('open');document.body.style.overflow='hidden';}
  function closeLightbox(e){
    // 只有點到背景遮罩或關閉鈕才關閉；點圖片或箭頭不關
    if(e){const t=e.target;if(t!==lb && !t.classList.contains('lb-close'))return;}
    lb.classList.remove('open');document.body.style.overflow='';
  }
  function navLightbox(e,dir){e.stopPropagation();showLb(lbIdx+dir);}
  document.addEventListener('keydown',e=>{
    if(!lb.classList.contains('open'))return;
    if(e.key==='Escape'){lb.classList.remove('open');document.body.style.overflow='';}
    if(e.key==='ArrowLeft')showLb(lbIdx-1);
    if(e.key==='ArrowRight')showLb(lbIdx+1);
  });
