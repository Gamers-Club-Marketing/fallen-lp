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
  /* Tributo em altar: o HTML sai com os textos de teaser. A partir de
     ALTAR_LIVE_AT (estreia da homenagem, fim de quinta 10/12 em SP) o JS
     restaura os textos definitivos sem precisar de novo deploy. */
  const ALTAR_LIVE_AT='2026-12-11T00:00:00-03:00';
  if(Date.parse(ALTAR_LIVE_AT)<=Date.now()){
    const tributeBody=document.getElementById('tribute-body');
    const tributeCaption=document.getElementById('tribute-caption');
    const tributeDialogText=document.getElementById('tribute-dialog-text');
    if(tributeBody)tributeBody.textContent='No altar da Inferno, uma homenagem celebra o novo capítulo da história de FalleN. Passe por lá e continue explorando: Overpass, Train e Cobble também escondem easter eggs para você descobrir.';
    if(tributeCaption)tributeCaption.textContent='Encontre a homenagem no altar.';
    if(tributeDialogText)tributeDialogText.textContent='Entre na Inferno e encontre essa homenagem dentro do mapa.';
  }
  /* Carrossel de partidas do PGL Major Singapore (tournament 1801) da Draft5.
     O fetch vai para /d5/ same-origin, proxado pelo nginx para api.draft5.gg
     (a API nao envia CORS). Se falhar ou vier vazia, a secao fica oculta. */
  (function loadDraft5Matches(){
    const section=document.getElementById('draft5-content');
    const rail=document.getElementById('news-rail');
    if(!section||!rail)return;
    const wrap=rail.parentElement;
    const MAX_CARDS=10;
    const logoBase='https://static.draft5.gg/';
    const TZ='America/Sao_Paulo';
    const dateFmt=new Intl.DateTimeFormat('pt-BR',{timeZone:TZ,day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit',hour12:false});
    function isTba(team){return !team||!team.teamName||team.teamName.toUpperCase()==='TBA';}
    function teamRow(team,score){
      const row=document.createElement('div');
      row.className='match-team';
      if(isTba(team)){
        const tba=document.createElement('span');
        tba.className='match-team-tba';
        tba.textContent='A definir';
        row.appendChild(tba);
      }else{
        const img=document.createElement('img');
        img.src=logoBase+team.teamLogo;
        img.alt='';
        img.loading='lazy';
        img.decoding='async';
        img.addEventListener('error',()=>{img.remove();});
        row.appendChild(img);
        const name=document.createElement('span');
        name.className='match-team-name';
        name.textContent=team.teamName;
        row.appendChild(name);
      }
      const pts=document.createElement('b');
      pts.className='match-team-score';
      pts.textContent=isTba(team)?'–':score;
      row.appendChild(pts);
      return row;
    }
    function slugify(s){
      return String(s||'')
        .normalize('NFD').replace(/[̀-ͯ]/g,'')
        .replace(/[^a-zA-Z0-9]+/g,'-')
        .replace(/^-+|-+$/g,'');
    }
    function buildCard(m){
      const teamAName=(m.teamA&&m.teamA.teamName)||'TBA';
      const teamBName=(m.teamB&&m.teamB.teamName)||'TBA';
      const tournName=(m.tournament&&m.tournament.tournamentName)||'DRAFT5';
      const a=document.createElement('a');
      a.className='match-card';
      a.href='https://draft5.gg/partida/'+m.matchId+'-'+slugify(teamAName)+'-vs-'+slugify(teamBName)+'-'+slugify(tournName);
      a.target='_blank';
      a.rel='noopener noreferrer';
      a.dataset.action='draft5_match';
      a.dataset.placement='draft5';
      const top=document.createElement('div');
      top.className='match-card-top';
      const tourn=document.createElement('span');
      tourn.className='match-tournament';
      tourn.textContent=tournName;
      top.appendChild(tourn);
      const md=document.createElement('span');
      md.className='match-md';
      md.textContent='MD'+(m.bestOf||3);
      top.appendChild(md);
      a.appendChild(top);
      const teams=document.createElement('div');
      teams.className='match-teams';
      teams.appendChild(teamRow(m.teamA,m.seriesScoreA));
      teams.appendChild(teamRow(m.teamB,m.seriesScoreB));
      a.appendChild(teams);
      const bottom=document.createElement('div');
      bottom.className='match-card-bottom';
      if(m.matchParticularity){
        const phase=document.createElement('span');
        phase.className='match-phase';
        phase.textContent=String(m.matchParticularity).split('<br>')[0].trim();
        bottom.appendChild(phase);
      }
      const meta=document.createElement('span');
      meta.className='match-meta';
      const now=Date.now()/1000;
      if(m.isFinished===0&&m.matchDate<=now){
        const live=document.createElement('span');
        live.className='match-live';
        live.textContent='AO VIVO';
        meta.appendChild(live);
      }else if(m.matchDate){
        const time=document.createElement('time');
        time.dateTime=new Date(m.matchDate*1000).toISOString();
        time.textContent=dateFmt.format(new Date(m.matchDate*1000));
        meta.appendChild(time);
      }
      if(m.isStreamed===1&&m.mainStream&&m.mainStream.streamInternal){
        const stream=document.createElement('span');
        stream.className='match-stream';
        stream.textContent=m.mainStream.streamInternal;
        meta.appendChild(stream);
      }
      bottom.appendChild(meta);
      a.appendChild(bottom);
      return a;
    }
    function render(items){
      const cards=items.filter(m=>m&&m.matchId).slice(0,MAX_CARDS);
      if(!cards.length)return;
      cards.forEach(m=>rail.appendChild(buildCard(m)));
      section.hidden=false;
      rail.classList.add('is-visible');
      buildControls();
    }
    function scrollBy(dir){
      const card=rail.querySelector('.match-card');
      const step=card?card.offsetWidth+18:320;
      rail.scrollBy({left:dir*step,behavior:'smooth'});
    }
    function buildControls(){
      const prev=document.createElement('button');
      prev.type='button';prev.className='rail-arrow rail-prev';prev.setAttribute('aria-label','Partidas anteriores');prev.textContent='‹';
      const next=document.createElement('button');
      next.type='button';next.className='rail-arrow rail-next';next.setAttribute('aria-label','Próximas partidas');next.textContent='›';
      prev.addEventListener('click',()=>scrollBy(-1));
      next.addEventListener('click',()=>scrollBy(1));
      const dots=document.createElement('div');
      dots.className='rail-dots';
      dots.setAttribute('aria-hidden','true');
      const cards=rail.querySelectorAll('.match-card');
      cards.forEach((_,i)=>{
        const dot=document.createElement('span');
        dot.className='rail-dot'+(i===0?' is-active':'');
        dots.appendChild(dot);
      });
      const dotEls=[...dots.children];
      function updateDots(){
        const center=rail.scrollLeft+rail.clientWidth/2;
        let best=0,bd=Infinity;
        cards.forEach((c,i)=>{
          const cc=c.offsetLeft+c.offsetWidth/2;
          const d=Math.abs(cc-center);
          if(d<bd){bd=d;best=i;}
        });
        dotEls.forEach((d,i)=>d.classList.toggle('is-active',i===best));
      }
      rail.addEventListener('scroll',updateDots,{passive:true});
      wrap.appendChild(prev);wrap.appendChild(next);wrap.appendChild(dots);
      wrap.classList.add('has-controls');
    }
    fetch('/d5/matches?page=1&amount=10&finished=0&tournament=1801',{headers:{Accept:'application/json'}})
      .then(res=>{if(!res.ok)throw new Error('draft5 '+res.status);return res.json();})
      .then(payload=>{
        const items=payload&&payload.data&&payload.data.list;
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
