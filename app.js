(() => {
  'use strict';
  const asset=name=>window.CAMPAIGN_ASSETS?.[name]||'assets/'+name;
  const chapters = [
    {id:'tab-origem',title:'Origem',map:'Inferno',image:'chapter-inferno.webp',alt:'Lacre de Inferno com uma fonte cercada por arcos',milestone:'Katowice 2015 · DH Summer 2017',tagline:'Antes das taças, a coragem de acreditar.',history:'Em 2015, o 16 a 3 sobre a Dignitas garantiu à KaBuM a classificação para Katowice, o primeiro Major de CS:GO de FalleN. Na mesma Inferno, ele protagonizaria o clutch 1v3 contra a fnatic na final da DreamHack Summer 2017.',mission:'Complete 3 das 4 missões de Origem para desbloquear O Sonho.'},
    {id:'tab-sonho',title:'O Sonho',map:'Overpass',image:'chapter-overpass.webp',alt:'Lacre prateado de Overpass com viaduto e túnel',milestone:'Katowice 2016 · Columbus 2016',tagline:'O sonho de uma geração virou conquista.',history:'Do clutch que eternizou o “stop blowing my mind” em Katowice ao 16 a 2 sobre a NAVI na final de Columbus 2016. Na Overpass, FalleN surpreendeu o mundo e conquistou com a Luminosity o primeiro Major brasileiro de CS:GO.',mission:'Complete 3 das 4 missões de O Sonho para desbloquear Era Dourada.'},
    {id:'tab-era',title:'Era Dourada',map:'Train',image:'chapter-train.webp',alt:'Lacre dourado de Train com vagão, roda e sinal ferroviário',milestone:'Cologne 2016 · Sydney 2017',tagline:'O Brasil no topo. O mundo na mira.',history:'A vitória por 16 a 7 sobre a Liquid abriu a final de Cologne 2016, no caminho para o bicampeonato. Em Sydney 2017, o pulante de FalleN contra a FaZe colocou mais uma jogada inesquecível na história da Train.',mission:'Complete 3 das 4 missões de Era Dourada para desbloquear Legado.'},
    {id:'tab-legado',title:'Legado',map:'Cobble',image:'chapter-cobble.webp',alt:'Lacre vermelho de Cobble com armadura, torres e livro aberto',milestone:'Cologne 2016 · O bicampeonato',tagline:'Uma conquista que atravessa gerações.',history:'No mapa escolhido pela Liquid, a SK fechou a final de Cologne 2016 com um 16 a 6 e conquistou seu segundo Major consecutivo. A Cobble carrega a lembrança do bi e de uma equipe que marcou o CS brasileiro.',mission:'Complete 3 das 4 missões de Legado para concluir a jornada e resgatar a medalha.'}
  ];
  const tabs=[...document.querySelectorAll('[data-chapter]')];
  const panel=document.getElementById('chapter-panel');
  let current=0;
  function selectChapter(index,focus=false){
    current=(index+chapters.length)%chapters.length;
    const chapter=chapters[current];
    tabs.forEach((tab,i)=>{const active=i===current;tab.classList.toggle('is-active',active);tab.setAttribute('aria-selected',String(active));tab.tabIndex=active?0:-1;});
    panel.setAttribute('aria-labelledby',chapter.id);
    const img=document.getElementById('chapter-seal');img.src=asset(chapter.image);img.alt=chapter.alt;
    document.getElementById('chapter-title').textContent=chapter.title;
    document.getElementById('chapter-map-name').textContent=chapter.map;
    document.getElementById('chapter-milestone').textContent=chapter.milestone;
    document.getElementById('chapter-tagline').textContent=chapter.tagline;
    document.getElementById('chapter-history').textContent=chapter.history;
    document.getElementById('chapter-mission').textContent=chapter.mission;
    document.getElementById('next-chapter').textContent=current===3?'Rever Origem':'Conhecer '+chapters[current+1].title;
    if(focus)tabs[current].focus();
  }
  tabs.forEach((tab,i)=>{tab.addEventListener('click',()=>selectChapter(i));tab.addEventListener('keydown',event=>{let index=i;if(event.key==='ArrowRight')index=i+1;else if(event.key==='ArrowLeft')index=i-1;else if(event.key==='Home')index=0;else if(event.key==='End')index=3;else return;event.preventDefault();selectChapter(index,true);});});
  document.getElementById('next-chapter').addEventListener('click',()=>selectChapter(current+1));
  const menu=document.getElementById('menu-toggle');const nav=document.getElementById('main-nav');
  function closeMenu(){menu.setAttribute('aria-expanded','false');nav.classList.remove('is-open');}
  menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));nav.classList.toggle('is-open',open);});
  nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',closeMenu));
  document.addEventListener('keydown',event=>{if(event.key==='Escape')closeMenu();});
  window.matchMedia('(min-width:621px)').addEventListener('change',event=>{if(event.matches)closeMenu();});
  const dialog=document.getElementById('tribute-dialog');const openDialog=document.getElementById('open-tribute');
  openDialog.addEventListener('click',()=>{if(typeof dialog.showModal==='function')dialog.showModal();else window.open(asset('inferno-tribute.webp'),'_blank','noopener');});
  document.getElementById('close-tribute').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',event=>{if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();}});
  dialog.addEventListener('close',()=>openDialog.focus());
  /* Carrossel de noticias da Draft5 (PGL Major Singapore, tournament 1801).
     O fetch vai para /d5/ same-origin, proxado pelo nginx para api.draft5.gg
     (a API nao envia CORS). Se falhar ou vier vazia, a secao fica oculta. */
  (function loadDraft5News(){
    const section=document.getElementById('acompanhar');
    const rail=document.getElementById('news-rail');
    if(!section||!rail)return;
    const TOURNAMENT='1801';
    const MAX_CARDS=10;
    const MIN_FILTERED=4;
    function buildCard(item){
      const article=document.createElement('article');
      article.className='news-card';
      const img=document.createElement('img');
      img.src=item.postImage;
      img.alt=item.postTitle||'';
      img.loading='lazy';
      img.decoding='async';
      article.appendChild(img);
      const body=document.createElement('div');
      body.className='news-card-body';
      const title=document.createElement('h3');
      title.textContent=item.postTitle||'';
      body.appendChild(title);
      if(item.postExcerpt){
        const excerpt=document.createElement('p');
        excerpt.textContent=item.postExcerpt;
        body.appendChild(excerpt);
      }
      if(item.postSlug){
        const link=document.createElement('a');
        link.className='news-more';
        link.href='https://draft5.gg/noticia/'+encodeURIComponent(item.postSlug);
        link.target='_blank';
        link.rel='noopener noreferrer';
        link.dataset.action='draft5_news';
        link.dataset.placement='draft5';
        link.textContent='Ver mais';
        body.appendChild(link);
      }
      article.appendChild(body);
      return article;
    }
    function render(items){
      const filtered=items.filter(item=>{
        const meta=item&&item.meta||{};
        const tournaments=String(meta.post_tournaments||'').split(',').map(t=>t.trim());
        return tournaments.indexOf(TOURNAMENT)!==-1;
      });
      const hasImage=item=>item&&item.postImage&&item.postTitle&&item.postSlug;
      let cards=filtered.filter(hasImage).slice(0,MAX_CARDS);
      if(cards.length<MIN_FILTERED){
        const extra=items.filter(item=>hasImage(item)&&filtered.indexOf(item)===-1);
        cards=cards.concat(extra.slice(0,MAX_CARDS-cards.length));
      }
      if(!cards.length)return;
      cards.forEach(item=>rail.appendChild(buildCard(item)));
      section.hidden=false;
      rail.classList.add('is-visible');
    }
    fetch('/d5/news?page=1&amount=20',{headers:{Accept:'application/json'}})
      .then(res=>{if(!res.ok)throw new Error('draft5 '+res.status);return res.json();})
      .then(payload=>{
        const items=payload&&payload.data&&payload.data.news;
        if(Array.isArray(items))render(items);
      })
      .catch(()=>{section.hidden=true;});
  })();
  if('IntersectionObserver' in window&&!window.matchMedia('(prefers-reduced-motion:reduce)').matches){
    document.documentElement.classList.add('js-ready');
    const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target);}});},{threshold:.08});
    document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
  }
})();
