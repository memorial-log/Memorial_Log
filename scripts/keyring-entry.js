// Keep the studio mounted to preserve work when switching templates.
(() => {
  const entry = document.getElementById('keyringEntry');
  const editor = document.getElementById('keyringEditor');
  const frame = document.getElementById('keyringFrame');
  const shell = document.querySelector('.app-shell');
  function syncTheme() {
    const doc = frame.contentDocument;
    if (!doc?.getElementById('backTemplates')) return;
    const theme = getComputedStyle(shell);
    const style = doc.documentElement.style;
    for (const name of ['sans','mono','ui-bg','ui-surface','ui-soft','ui-soft-2','ui-text',
      'ui-dark','ui-muted','ui-accent','ui-line','ui-hover','ui-focus','ui-glass','ui-line-strong']) {
      style.setProperty('--'+name, theme.getPropertyValue('--'+name));
    }
    style.colorScheme = document.body.classList.contains('ui-dark') ? 'dark' : 'light';
  }
  new MutationObserver(syncTheme).observe(document.body, {attributes:true,attributeFilter:['class']});
  const cover = document.createElement('section');
  cover.id = 'keyringLoading';
  cover.innerHTML = `<style>
    #keyringLoading:not([hidden]){position:absolute;inset:0;display:grid;place-content:center;justify-items:center;background:var(--ui-surface);color:var(--ui-text);font:600 14px var(--sans);gap:14px}
    #keyringLoading small{font:700 11px var(--mono);letter-spacing:.13em;color:var(--ui-accent)}
    #keyringLoading i{width:35px;height:35px;border:3px solid var(--ui-line);border-top-color:var(--ui-accent);border-radius:50%;animation:keyringLoad 1s linear infinite}
    #keyringLoading button{padding:8px 16px;border:1px solid var(--ui-line);color:inherit;background:none;cursor:pointer}
    @keyframes keyringLoad{to{transform:rotate(360deg)}}
    @media(prefers-reduced-motion:reduce){#keyringLoading i{animation:none}}
  </style><i aria-hidden="true"></i><small>KEYCHAIN</small><span role="status"></span>
    <button hidden>다시 시도</button><button>템플릿 선택</button>`;
  editor.append(cover);
  const status=cover.querySelector('span'), [retry,back]=cover.querySelectorAll('button');
  back.onclick=()=>editor.close();
  let started=false, timer, observer, generation=0;
  function finish(error){
    clearTimeout(timer);
    observer?.disconnect();
    if(error){
      status.textContent=error;
      retry.hidden=false;
      cover.querySelector('i').hidden=true;
      return;
    }
    frame.inert=false;
    editor.removeAttribute('aria-busy');
    cover.hidden=true;
    if(editor.open)frame.focus();
  }
  function start(){
    const id=++generation;
    started=true;
    frame.inert=true;
    editor.setAttribute('aria-busy','true');
    status.textContent='키체인 편집기를 여는 중…';
    retry.hidden=true;
    cover.querySelector('i').hidden=false;
    const fail=()=>{if(id===generation)finish('키체인 파츠를 준비하지 못했어요. 다시 시도해 주세요.')};
    timer=setTimeout(fail,60000);
    frame.onload=async()=>{
      const doc=frame.contentDocument;
      if(!doc?.getElementById('backTemplates')||id!==generation)return;
      syncTheme();
      const font=document.querySelector('link[href*="pretendard.min.css"]');
      if(font)doc.head.append(font.cloneNode());
      const css=doc.createElement('link');
      css.rel='stylesheet';
      css.href=new URL('styles/keyring-theme.css',document.baseURI).href;
      const styled=new Promise(resolve=>{css.onload=css.onerror=resolve});
      doc.head.append(css);
      const check=async()=>{
        const {parts,engine}=doc.body.dataset;
        if(parts==='error'||engine==='error')return fail();
        if(parts!=='ready'||engine!=='ready'){
          status.textContent=parts==='ready'?'키체인 움직임을 준비하는 중…':'키체인 파츠와 재질을 불러오는 중…';
          return;
        }
        observer.disconnect();
        const thumbs=Array.from(doc.querySelectorAll('#bins img,#frames img'));
        status.textContent='키체인 파츠 미리보기 '+thumbs.length+'개 준비 중…';
        try{
          await Promise.all([styled,...thumbs.map(img=>img.decode())]);
          await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
          if(id===generation)finish();
        }catch{fail()}
      };
      observer=new MutationObserver(check);
      observer.observe(doc.body,{attributes:true,attributeFilter:['data-parts','data-engine']});
      check();
    };
    requestAnimationFrame(()=>requestAnimationFrame(()=>{
      if(frame.srcdoc){frame.srcdoc=frame.srcdoc;return}
      const script=document.createElement('script');
      script.src='data/keyring-studio.js?v=keychain-photo-6';
      script.onerror=fail;
      document.head.append(script);
    }));
  }
  retry.onclick=start;
  entry.addEventListener('click',()=>{
    editor.showModal();
    if(!started)start();
    else {
      frame.contentWindow.dispatchEvent(new Event('studioVisibility'));
      if(cover.hidden)frame.focus();
    }
  });
  editor.addEventListener('close',()=>{
    frame.contentWindow.dispatchEvent(new Event('studioVisibility'));
    entry.focus({preventScroll:true});
  });
})();
