/* Humanity End · Director's Cut. Stage graphics are schematic, not quantitative. */
(() => {
  const frames = [
    { key:"voice", event:"Google 发布 Gemini 4 Live 与 Live Translate", type:"01 / AUDIO", name:"一句话，两个出口", note:"一段声音进入，另一种语言从另一端出来；波形是示意，不表示具体延迟。",
      draw:`<path class="dc-grid" d="M20 92H820M20 202H820M20 312H820M420 58V338"/>
      <text class="dc-micro" x="22" y="68">INPUT / SOURCE</text><text class="dc-micro" x="479" y="177">OUTPUT / TRANSLATED</text>
      <path class="dc-line dc-ink dc-trace" pathLength="1" d="M26 144H74L85 129L96 164L108 112L120 173L133 123L144 152L154 144H177L188 133L199 162L212 112L224 179L235 126L247 151L257 144H333Q375 144 402 202"/>
      <path class="dc-line dc-hot dc-trace dc-after" pathLength="1" d="M437 202Q466 250 512 250H535L548 220L559 280L572 231L582 267L593 250H620L633 233L649 269L658 215L674 280L688 232L700 264L713 250H808"/>
      <rect class="dc-hot dc-stamp" x="405" y="187" width="27" height="27" rx="1" transform="rotate(45 418.5 200.5)"/>
      <text class="dc-caption" x="22" y="367">听见原话</text><text class="dc-caption dc-accent" x="805" y="367" text-anchor="end">听见另一种语言</text>` },
    { key:"sphere", event:"宣布证伪四维光滑庞加莱猜想（OpenAI）", type:"02 / TOPOLOGY", name:"同胚，不等于微分同胚", note:"根据 OpenAI 公布的手稿与形式化材料绘制。这是两个数学条件的示意，不是奇异四维球面的投影，也不是独立核验。",
      draw:`<path class="dc-grid" d="M20 78H820M20 299H820M420 60V310"/>
      <text class="dc-micro" x="98" y="57">STANDARD</text><text class="dc-micro" x="578" y="57">CANDIDATE</text>
      <g class="dc-fade"><circle class="dc-line dc-ink" cx="223" cy="180" r="94"/><ellipse class="dc-line dc-ink" cx="223" cy="180" rx="40" ry="94"/><ellipse class="dc-line dc-ink" cx="223" cy="180" rx="94" ry="33"/></g>
      <g class="dc-fade dc-after"><circle class="dc-line dc-hot" cx="617" cy="180" r="94"/><path class="dc-line dc-hot" d="M617 86C560 134 668 131 633 182S584 242 617 274M523 180C557 149 571 208 613 187S658 149 711 180"/></g>
      <text class="dc-caption dc-accent dc-fade dc-after" x="422" y="179" text-anchor="middle">≠</text>
      <text class="dc-micro" x="420" y="221" text-anchor="middle">SMOOTH</text>
      <text class="dc-caption" x="24" y="353">拓扑可以相同</text><text class="dc-caption dc-accent" x="811" y="353" text-anchor="end">光滑结构未必相同</text>` },
    { key:"proof", event:"DeepMind 开放 Formal Papers：用 Lean 4 形式化大量数学与计算机科学文献", type:"03 / FORMALIZATION", name:"论文从纸上走进核验器", note:"Lean 可以核验形式化命题；命题有没有忠实表达原文，要另看。",
      draw:`<path class="dc-grid" d="M20 88H820M20 293H820"/>
      <text class="dc-micro" x="22" y="62">PAPER / PROSE</text><text class="dc-micro" x="650" y="62">LEAN / KERNEL</text>
      <g class="dc-fade"><path class="dc-line dc-ink" d="M46 108H250L292 150V277H46ZM250 108V150H292M81 169H222M81 197H247M81 225H188M81 251H205"/>
      <path class="dc-grid" d="M59 284H304V158M72 291H318V170"/></g>
      <path class="dc-line dc-hot dc-trace" pathLength="1" d="M258 169H341L380 140H548M258 197H562M218 225H341L380 251H548"/>
      <g class="dc-fade dc-after"><path class="dc-line dc-ink" d="M568 119H790V268H568Z"/><path class="dc-line dc-hot" d="M608 189L646 227L742 151"/><path class="dc-grid" d="M585 279H807V132"/></g>
      <text class="dc-caption" x="23" y="354">把论证交给机器检查</text><text class="dc-micro dc-accent" x="809" y="355" text-anchor="end">CHECKED ≠ FAITHFUL</text>` },
    { key:"coda", type:"CODA / AFTER THE LAST ENTRY", name:"计数还在继续", note:"尾声不占时间轴上的一条新闻。计数指档案里收录的节点，不是对人类未来的预测。",
      draw:`<path class="dc-grid" d="M20 78H820M20 282H820"/>
      <path class="dc-line dc-ink dc-trace" pathLength="1" d="M27 230H117V194H213V156H296V184H421V130H545V166H701"/>
      <path class="dc-line dc-hot dc-fade dc-after" d="M701 166H815" stroke-dasharray="7 12"/>
      <rect class="dc-hot dc-stamp" x="690" y="155" width="22" height="22" transform="rotate(45 701 166)"/>
      <text class="dc-caption" x="25" y="345">档案没有最后一条。</text><text class="dc-micro dc-accent" x="815" y="346" text-anchor="end">TO BE CONTINUED</text>` }
  ];
  function svg(f){ return `<svg class="dc-graphic" viewBox="0 0 840 400" role="img" aria-label="${f.name}">${f.draw}</svg>`; }
  window.HEDirector = { frames, svg };
})();

(() => {
  const D = window.HEDirector;
  D.install = ({timeline,pause,current,findEvent,total,estimate}) => {
    const launch = document.createElement('button');
    launch.type='button'; launch.className='cut-launch'; launch.textContent='后段正片';
    launch.setAttribute('aria-haspopup','dialog');
    const dialog = document.createElement('dialog');
    dialog.className='cut-dialog'; dialog.setAttribute('aria-label','后段正片与档案注释');
    dialog.innerHTML='<div class="cut-head"><span>HUMANITY END / 断层 · 续章</span><button type="button" class="cut-close">关闭</button></div><div class="cut-content"></div>';
    document.body.append(launch,dialog);
    const content = dialog.querySelector('.cut-content');
    const close = dialog.querySelector('.cut-close');
    let opener = launch;
    let selected = 0;
    let reel = false, timer;
    let parked = false;
    function stop(){ reel=false; clearTimeout(timer); }
    function schedule(){
      clearTimeout(timer);
      if(!reel) return;
      timer=setTimeout(()=>{
        if(selected===D.frames.length-1) stop();
        else selected++;
        select(selected);
        schedule();
      },["riemann","proofwave","oversight"].includes(D.frames[selected]?.key) ? 6500 : 4400);
    }
    function open(from){
      pause();
      if (!dialog.open) { opener=from; dialog.showModal(); }
    }
    function select(i, focus=false){
      selected=i;
      const f=D.frames[i];
      const labels=D.frames.map((frame)=>frame.short || frame.name);
      const entry = f.event && findEvent(f.event);
      content.innerHTML=`<div class="cut-tabs" role="group" aria-label="选择片段">${labels.map((n,k)=>`<button type="button" aria-pressed="${i===k}" data-cut="${k}">${n}</button>`).join('')}</div>
        <div class="cut-stage"><p class="cut-kicker">${f.type}</p><h2>${f.name}</h2>${D.svg(f)}<p>${f.note}</p></div>
        <div class="cut-actions"><div class="cut-status"><button type="button" class="cut-reel">${reel?'暂停连播':'从头连播'}</button><span class="${f.event?'':'cut-coda-score'}">${f.event ? '档案片段' : total + ' 条档案 · 人类事务剩余 ' + estimate + '%（估算）'}</span></div><div class="cut-links">${entry?.sources?.length?'<button type="button" class="cut-scene-notes">证据与注释</button>':''}${f.event?'<button type="button" class="cut-go">去时间轴看这一幕</button>':''}</div></div>`;
      if(focus) content.querySelector('[aria-pressed=true]').focus({preventScroll:true});
      content.querySelector('.cut-reel').addEventListener('click',()=>{
        if(reel) stop();
        else { reel=true; selected=0; }
        select(selected);content.querySelector('.cut-reel').focus({preventScroll:true});schedule();
      });
      const notes=content.querySelector('.cut-scene-notes');
      if(notes) notes.addEventListener('click',()=>{stop();showNotes(entry, launch, i);});
      const go=content.querySelector('.cut-go');
      if(go) go.addEventListener('click',()=>{parked=true;dialog.close();timeline(f.event);});
    }
    content.addEventListener('click',(e)=>{
      const button=e.target.closest('[data-cut]');
      if(button) {stop();select(Number(button.dataset.cut),true);}
    });
    launch.addEventListener('click',()=>{select(selected);open(launch);});
    close.addEventListener('click',()=>dialog.close());
    dialog.addEventListener('close',()=>{stop();if(!parked) opener?.focus({preventScroll:true}); parked=false;});
    dialog.addEventListener('wheel',(e)=>e.stopPropagation());
    dialog.addEventListener('keydown',(e)=>{ if(e.key!=='Escape')e.stopPropagation(); });
    const read=document.querySelector('#cut-read');
    read.addEventListener('click',()=>showNotes(current(),read));
    function showNotes(e,from,back){
      if (!e) return;
      content.replaceChildren();
      const wrap=document.createElement('article');wrap.className='cut-details';
      const h=document.createElement('h2');h.textContent=e.displayTitle || e.title;
      const p=document.createElement('p');p.textContent=e.detail || e.blurb;
      if(back!==undefined){
        const b=document.createElement('button'); b.type='button'; b.textContent='返回这一幕';
        b.addEventListener('click',()=>select(back,true));wrap.append(b);
      }
      const meta=document.createElement('p');meta.className='cut-kicker';
      meta.textContent=[e.date,e.evidence].filter(Boolean).join(' · ');
      wrap.append(h,meta,p);
      (e.sources || []).forEach((url,i)=>{
        try {
          const safe=new URL(url);if(safe.protocol!=='https:')return;
          const row=document.createElement('div');
          const a=document.createElement('a');a.href=safe.href;a.textContent=e.sourceLabels?.[i] || '来源 · '+safe.hostname;a.target='_blank';a.rel='noopener noreferrer';row.append(a);wrap.append(row);
        } catch {}
      });
      content.append(wrap);open(from);wrap.querySelector('button')?.focus({preventScroll:true});
    }
    D.showCoda=()=>{stop();select(D.frames.length-1);open(launch);};
  };
})();
