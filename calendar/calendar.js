(() => {
  'use strict';
  const $=id=>document.getElementById(id);
  const {W,create,render,pad}=CalendarPrint;
  const C=CalendarCollection;
  const T=CalendarType;
  let H=CalendarPrint.H;
  const palette=()=>C.palette(state);
  const pageHeight=id=>C.height(state.pages[id].layout);
  const printWidth=id=>C.wide(state.pages[id].layout)?3508:2480;
  const deskRatio=id=>pageHeight(id)<W?.85:1.25;
  const P=CalendarProject,{clamp,ids,days,lastDay,validate,colors}=P;
  const inBox=(p,b)=>b && p.x>=b.x && p.x<b.x+b.w && p.y>=b.y && p.y<b.y+b.h;
  let state=P.defaults(),scale=1,hits=new Map(),drag=null,frame=0,timer,selected=null;
  const current=()=>state.pages[state.id];
  const layers=()=>current().layers;
  const active=()=>layers().find(l=>l.id===selected);
  const mode=()=>state.id==='year'?'year':'month';
  const shownDate=id=>state.pageDates?.[id]||{month:Number(id)||1,day:0};
  const monthLabel=id=>id==='year'?'연간':shownDate(id).month+'월'+(shownDate(id).day?' '+shownDate(id).day+'일':'');
  const pageFilename=id=>'memorial-calendar-'+state.year+'-'+(Number(id)?pad(shownDate(id).month)+(shownDate(id).day?'-'+pad(shownDate(id).day):''):id);
  const refresh=()=>{boundsUI();draw();autosave()};
  const commit=()=>{sync();autosave()};
  const notice=msg=>{
    clearTimeout(timer);$('notice').textContent=msg;
    timer=setTimeout(()=>$('notice').textContent='',3000);
  };

  // Store image URLs once per page. History copies only the mutable fields.
  const past=[],future=[];
  const copy=()=>P.copy(state);
  let lastField=null;
  function historyUI(){
    $('undo').disabled=!past.length;$('redo').disabled=!future.length;
  }
  function remember(field=null){
    if(field&&field===lastField)return;
    past.push(copy());if(past.length>32)past.shift();
    future.length=0;lastField=field;historyUI();
  }
  function restore(from,to){
    if(!from.length)return;
    drag=null;lastField=null;to.push(copy());state=from.pop();historyUI();sync();autosave();
  }
  $('undo').onclick=()=>restore(past,future);
  $('redo').onclick=()=>restore(future,past);
  document.addEventListener('keydown',e=>{
    if(document.querySelector('dialog[open]')||e.target.matches('input,textarea,select'))return;
    if((e.ctrlKey||e.metaKey)&&['z','y'].includes(e.key.toLowerCase())){
      e.preventDefault();$(e.shiftKey||e.key.toLowerCase()==='y'?'redo':'undo').click();
    }
  });
  const storageKey='memorial-calendar-v1';
  let database,saveTimer,dirty=false;
  function openDB(){
    return new Promise((resolve,reject)=>{
      const req=indexedDB.open(storageKey,1);
      req.onupgradeneeded=()=>req.result.createObjectStore('projects');
      req.onsuccess=()=>resolve(req.result);
      req.onerror=()=>reject(req.error);
      req.onblocked=()=>reject(new Error());
    });
  }
  function load(){
    return new Promise((resolve,reject)=>{
      const req=database.transaction('projects').objectStore('projects').get('draft');
      req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);
    });
  }
  function failedSave(){$('saveNote').classList.add('failed');$('saveNote').textContent='자동 저장 불가 · JSON으로 저장하세요'}
  function save(){
    if(!dirty)return;
    if(!database){failedSave();return}
    try{
      const tx=database.transaction('projects','readwrite');
      tx.objectStore('projects').put(state,'draft');dirty=false;
      tx.oncomplete=()=>{if(!dirty){$('saveNote').classList.remove('failed');$('saveNote').textContent='브라우저에 저장됨'}};
      tx.onabort=failedSave;
    }catch{failedSave()}
  }
  function autosave(){
    dirty=true;clearTimeout(saveTimer);
    $('saveNote').textContent='저장 중…';saveTimer=setTimeout(save,400);
  }
  window.addEventListener('pagehide',save);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)save()});
  $('back').onclick=save;
  function setTheme(dark){
    document.body.classList.toggle('ui-dark',dark);
    $('mobileTheme').textContent=$('darkBtn').textContent=dark?'라이트 모드':'다크 모드';
  }
  $('darkBtn').onclick=()=>{
    setTheme(!document.body.classList.contains('ui-dark'));
    try{localStorage.setItem(storageKey+'-dark',String(document.body.classList.contains('ui-dark')))}catch{}
  };

  // Keep small photo slots at print resolution. The original upload stays
  // in the project for JSON, replacement and larger crops.
  const annualFrames=new Map();
  function frameImage(layer){
    const limit=Math.ceil(Math.max(layer.w,layer.h)*(layer.motif?3.508:2.48)*layer.zoom/100);
    if((!layer.motif&&!layer.id.startsWith('photo-'))||limit>1000)return decode(layer.src);
    const size=limit<=512?512:1024;
    const previous=annualFrames.get(layer.id);
    if(previous?.src===layer.src&&previous.size>=size)return previous.task;
    const src=layer.src;
    const task=decode(src).then(img=>{
      const ratio=size/Math.min(img.width,img.height);
      if(ratio>=1||ratio*Math.max(img.width,img.height)>2200)return img;
      const c=create(Math.round(img.width*ratio),Math.round(img.height*ratio));
      const ctx=c.getContext('2d');ctx.imageSmoothingQuality='high';
      ctx.drawImage(img,0,0,c.width,c.height);return c;
    });
    annualFrames.set(layer.id,{src,task,size});return task;
  }
  async function imageFor(id,project=state){
    const images=new Map();
    const theme=C.palette(project,id);
    for(const l of project.pages[id].layers){
      if(l.kind!=='image'||l.hidden)continue;
      if(l.src)images.set(l.id,await layerImage(l,theme));
    }
    return images;
  }
  const decoded=new Map();
  function decode(src){
    if(!decoded.has(src)){
      const img=new Image();img.src=src;
      const task=img.decode().then(()=>img);
      decoded.set(src,task);
      if(decoded.size>5)decoded.delete(decoded.keys().next().value);
    }
    return decoded.get(src);
  }
  const processed=new WeakMap();
  async function layerImage(p,theme){
    const img=CalendarPhoto.apply(await frameImage(p),p);if(!p.effectsOn)return img;
    if(p.filter==='original')return img;
    const key=p.filter==='mono'?'mono':p.filter+theme.ink+theme.paper+theme.accent;
    if(processed.get(img)?.key===key)return processed.get(img).canvas;
    const canvas=create(img.width,img.height),ctx=canvas.getContext('2d');
    ctx.drawImage(img,0,0);
    const pixels=ctx.getImageData(0,0,img.width,img.height),a=pixels.data;
    const rgb=hex=>hex.match(/\w\w/g).map(n=>parseInt(n,16));
    const [dark,light]=p.filter==='mono'?[[0,0,0],[255,255,255]]:[rgb(p.filter==='red'?theme.accent:theme.ink),rgb(theme.paper)];
    for(let i=0;i<a.length;i+=4){
      const value=(a[i]*.299+a[i+1]*.587+a[i+2]*.114)/255;
      const t=p.filter==='mono'?value:clamp((value-.1)*1.17,0,1);
      a[i]=dark[0]+(light[0]-dark[0])*t;
      a[i+1]=dark[1]+(light[1]-dark[1])*t;
      a[i+2]=dark[2]+(light[2]-dark[2])*t;
    }
    ctx.putImageData(pixels,0,0);processed.set(img,{key,canvas});return canvas;
  }
  const viewport=$('viewport'),preview=$('preview'),paper=$('paper');
  let drawId=0;
  function sizePaper(){
    const ratio=state.view==='desk'?1/deskRatio(state.id):W/H;
    const css=getComputedStyle(viewport);
    const w=viewport.clientWidth-2*parseFloat(css.paddingLeft);
    const h=viewport.clientHeight-2*parseFloat(css.paddingTop);
    const width=Math.max(1,Math.min(w,h*ratio)*scale);
    paper.style.width=width+'px';paper.style.height=width/ratio+'px';
    paper.classList.toggle('desk',state.view==='desk');
    $('viewZoomInput').value=Math.round(scale*100);
    $('more').disabled=scale>=5;$('less').disabled=scale<=.25;
    return width;
  }
  const creditPanel=node('section');
  $('props').append(creditPanel);
  const creditLayer=MemorialCredit.mount({
    dimensions:()=>state.view==='desk'?[2400,Math.round(2400*deskRatio(state.id))]:[printWidth(state.id),Math.round(printWidth(state.id)*pageHeight(state.id)/W)],
    surface:preview,controls:creditPanel,read:()=>state.attribution,
    write:v=>{state.attribution=v;draw();autosave()},
    begin:key=>remember(key),end:()=>lastField=null,busy:()=>busy,
    select:()=>select('@credit',true)
  });
  function stampCredit(canvas,desk){
    const ctx=canvas.getContext('2d'),w=canvas.width,h=canvas.height;
    creditLayer.paint(ctx,w,h,{preview:canvas===preview});
  }
  function paint(target,id,desk,width,img){
    const sheetHeight=Math.round(width*pageHeight(id)/W);
    if(desk){
      target.width=width;target.height=Math.round(width*deskRatio(id));
      const sheet=create(width,sheetHeight);
      render(sheet,state,id,img);renderDesk(target,sheet,{stand:state.stand,binding:state.binding,paper:C.palette(state,id).paper});stampCredit(target,true);
      return {};
    }
    target.width=width;target.height=sheetHeight;
    const cells=render(target,state,id,img,undefined,target===preview);
    stampCredit(target,false);return cells;
  }
  let displayedImages=new Map();
  function cropPosition(l,axis,range){
    if(l['relative'+axis])return l['crop'+axis];
    return range?clamp(l['crop'+axis]*(axis==='X'?l.w:l.h)/range,-100,100):0;
  }
  function draw(){
    const job=++drawId;
    cancelAnimationFrame(frame);
    frame=requestAnimationFrame(async()=>{
      const id=state.id,desk=state.view==='desk';
      try{
        if(desk)await DeskStudio.prepare(pageHeight(id)<W);
        const img=await imageFor(id);
        if(job!==drawId)return;
        const width=clamp(Math.round(sizePaper()*Math.max(2,window.devicePixelRatio)),850,2480);
        displayedImages=img;hits=paint(preview,id,desk,width,img);boundsUI();
      }catch(e){
        console.error(e);notice('미리보기를 만들 수 없어요. 이미지를 확인해 주세요.');
      }
    });
  }
  function zoom(next){
    scale=clamp(next,.25,5);sizePaper();draw();
    viewport.scrollLeft=(viewport.scrollWidth-viewport.clientWidth)/2;
    viewport.scrollTop=(viewport.scrollHeight-viewport.clientHeight)/2;
  }
  $('less').onclick=()=>zoom(scale-.25);$('more').onclick=()=>zoom(scale+.25);$('fit').onclick=()=>zoom(1);
  function point(e){
    const b=preview.getBoundingClientRect();
    return {x:(e.clientX-b.left)/b.width*W,y:(e.clientY-b.top)/b.height*H};
  }

  $('viewZoomInput').onchange=e=>zoom(Number(e.target.value)/100);
  $('mobileTheme').onclick=()=>$('darkBtn').click();
  const small=matchMedia('(max-width:900px)');
  function togglePanel(side,visible){
    const cls=document.body.classList;
    cls.toggle(side+'-collapsed',!visible);
    if(small.matches&&visible)cls.add((side==='layers'?'editor':'layers')+'-collapsed');
    $('toggleLayersBtn').setAttribute('aria-pressed',!cls.contains('layers-collapsed'));
    $('toggleInspectorBtn').setAttribute('aria-pressed',!cls.contains('editor-collapsed'));
  }
  function fitPanels(){
    togglePanel('layers',!small.matches);togglePanel('editor',!small.matches);
  }
  small.addEventListener('change',fitPanels);
  for(const [id,side] of [['toggleLayersBtn','layers'],['toggleInspectorBtn','editor']]){
    $(id).onclick=()=>togglePanel(side,document.body.classList.contains(side+'-collapsed'));
  }
  function panel(tab){
    for(const b of document.querySelectorAll('.tabs button')){
      b.classList.toggle('active',b.dataset.tab===tab);
      $(b.dataset.tab).hidden=b.dataset.tab!==tab;
    }
    $('scroll').scrollTop=0;
  }
  for(const b of document.querySelectorAll('.tabs button'))b.onclick=()=>panel(b.dataset.tab);
  function node(tag,cls='',label=''){
    const n=document.createElement(tag);n.className=cls;n.textContent=label;return n;
  }
  function btn(text,action,cls=''){
    const b=node('button',cls,text);b.type='button';b.onclick=action;return b;
  }
  function options(select,items,value){
    select.replaceChildren(...Object.entries(items).map(([key,label])=>new Option(label,key)));
    selectValue(select,value);
  }
  // Old documents can still show their original choices without offering
  // retired layouts and lettering to new sheets.
  function selectValue(select,value){
    select.querySelector('option[data-retired]')?.remove();
    const styles=P.styles[select.id];
    if(C.retired(value)||value==='columns'||(styles&&value&&!Object.hasOwn(styles,value))){
      const old=new Option('이전 저장본',value);
      old.hidden=old.disabled=true;old.dataset.retired='';select.add(old);
    }
    select.value=String(value);
  }
  function tone(parent,key,name,value,apply){
    const row=node('div','tone'),label=node('label'),input=node('input'),code=node('input');
    input.type='color';input.id=key==='paper'?'paperColor':key;input.setAttribute('aria-label',name+' 색상');
    code.type='text';code.id=key+'Code';code.maxLength=7;code.setAttribute('aria-label',name+' HEX');
    code.spellcheck=false;
    const update=v=>{input.value=v;code.value=v.toUpperCase()};
    input.oninput=()=>{update(input.value);apply(input.value)};
    input.onchange=()=>lastField=null;
    code.onchange=()=>{
      const v='#'+code.value.trim().replace(/^#/,'').toLowerCase();
      if(P.validHex(v)){update(v);apply(v)}
      else {update(input.value);notice('여섯 자리 색상 코드를 입력해 주세요.')}
      lastField=null;
    };
    update(value);label.append(input,code);row.append(node('span','',name),label);parent.append(row);
    return update;
  }
  document.addEventListener('keydown',e=>{
    if(e.key==='Enter'&&e.target.matches('input[type="number"], .tone input[type="text"]')){
      e.preventDefault();e.target.blur();
    }
  });
  document.addEventListener('focusout',()=>lastField=null);
  function switches(id,val){
    for(const b of $(id).children){
      b.setAttribute('aria-pressed',b.dataset.val===val);
      b.classList.toggle('active',b.dataset.val===val);
    }
  }
  function group(id,fn){
    for(const b of $(id).children)b.onclick=()=>fn(b.dataset.val);
  }
  let monthId='1';
  for(let m=1;m<=12;m++){
    const button=document.createElement('button');
    button.textContent=m+'월';button.dataset.val=String(m);$('months').append(button);
  }
  function navigate(id){
    if(id===state.id)return;
    state.id=id;lastField=null;selected=null;commit();
  }
  group('months',navigate);
  group('format',v=>navigate(v==='month'?monthId:v));
  group('view',v=>{if(selected==='@credit')selected=null;if(v==='desk')panel('props');else if(!active())panel('config');state.view=v;scale=1;lastField=null;sync();autosave()});
  function changeYear(val){
    if(Number.isInteger(val)&&val>=1000&&val<=9999&&val!==state.year){
      remember();state.year=val;
      for(const [id,d] of Object.entries(state.pageDates))setPageDate(id,d.month,d.day);
      state.anchor=null;manual=false;commit();
    }else $('year').value=state.year;
  }
  $('year').onchange=e=>changeYear(Number(e.target.value));
  $('year').onkeydown=e=>{if(e.key==='Enter')e.target.blur()};
  $('yearPrev').onclick=()=>changeYear(state.year-1);
  $('yearNext').onclick=()=>changeYear(state.year+1);
  let manual=false,chosenDay=0;
  const monthOptions=Object.fromEntries(ids.slice(1).map(id=>[id,id+'월']));
  function setPageDate(id,month,day){
    const dates={...state.pageDates};
    if(month===+id&&!day)delete dates[id];
    else dates[id]={month,day:Math.min(day,lastDay(state.year,month))};
    state.pageDates=dates;
  }
  function changeDate(month,day){
    remember();setPageDate(state.id,month,day);commit();
  }
  $('displayMonth').onchange=e=>changeDate(+e.target.value,shownDate(state.id).day);
  $('displayDay').onchange=e=>changeDate(shownDate(state.id).month,+e.target.value);
  $('resetDate').onclick=()=>changeDate(+state.id,0);
  function syncDisplayDate(id){
    $('displayDate').hidden=id==='year';
    if(id==='year')return;
    const {month,day}=shownDate(id);
    options($('displayMonth'),monthOptions,month);
    const days={0:'강조 없음'};
    for(let i=1;i<=lastDay(state.year,month);i++)days[i]=i+'일';
    options($('displayDay'),days,day);
    $('resetDate').disabled=!state.pageDates[id];
    $('dateHint').textContent=id+'월 페이지에만 적용돼요. 날짜를 고르면 해당 일에 동그라미가 표시돼요.';
  }
  function setupDate(prefix,month,day){
    const m=$(prefix+'Month'),d=$(prefix+'Day');
    const refill=val=>{
      const count=lastDay(state.year,+m.value);
      options(d,Object.fromEntries(Array.from({length:count},(_,i)=>[i+1,(i+1)+'일'])),Math.min(val,count));
    };
    options(m,monthOptions,month);refill(day);m.onchange=()=>refill(+d.value);
  }
  function syncBasis(){
    switches('basis',manual?'manual':'auto');
    $('anchorFields').hidden=!manual;
    const a=state.anchor;
    if(manual){
      const month=a?.month||shownDate(state.id).month,day=a?.day||shownDate(state.id).day||1;
      setupDate('base',month,day);
      options($('baseWeekday'),days.map(s=>s+'요일'),a?.weekday??new Date(Date.UTC(state.year,month-1,day)).getUTCDay());
    }
    $('anchorNote').textContent=a?a.month+'월 '+a.day+'일을 '+days[a.weekday]+'요일로 맞췄어요. 연도를 바꾸면 실제 달력으로 돌아가요.':
      manual?'날짜 하나와 요일을 고르면 12개월이 함께 바뀌어요.':state.year+'년의 실제 날짜와 요일을 사용해요.';
  }
  group('basis',value=>{
    manual=value==='manual';
    if(!manual&&state.anchor){remember();state.anchor=null;refresh()}
    syncBasis();
  });
  $('applyAnchor').onclick=()=>{
    remember();
    state.anchor={month:+$('baseMonth').value,day:+$('baseDay').value,weekday:+$('baseWeekday').value};
    syncBasis();refresh();
  };
  for(const key of ['language','week','grain']){
    $(key).onchange=e=>{
      remember();
      state[key]=e.target.type==='checkbox'?e.target.checked:key==='week'?+e.target.value:e.target.value;
      syncDays();refresh();
    };
  }
  const updateTone={};
  for(const [key,name,host] of [['ink','글자','inkFields'],['accent','강조','inkFields'],['paper','바탕','inkFields'],
    ['stand','받침대','deskFields'],['binding','스프링','deskFields']]){
    updateTone[key]=tone($(host),key,name,state[key],value=>{
      remember(key);
      if(host==='inkFields'&&state.autoPalette){Object.assign(state,palette());state.autoPalette=false}
      state[key]=value;syncColors();inspect();refresh();
    });
  }
  for(const [name,ink,accent,paper] of colors){
    const b=btn('',()=>{remember();Object.assign(state,{ink,accent,paper,autoPalette:false});syncColors();inspect();refresh()});
    b.title=name;b.setAttribute('aria-label',name);
    b.style.background='linear-gradient(125deg,'+ink+' 44%,'+accent+' 44% 68%,'+paper+' 68%)';
    $('palette').append(b);
  }
  const updateDay=tone($('dayColor'),'weekdayInk','요일',state.ink,v=>{
    remember('day'+chosenDay);state.dayColors[chosenDay]=v;syncDays();refresh();
  });
  function syncDays(){
    const host=$('dayChips');host.replaceChildren();
    for(let i=0;i<7;i++){
      const index=(i+state.week)%7;
      const b=btn(days[index],()=>{chosenDay=index;syncDays()});
      b.dataset.day=index;b.style.color=state.dayColors[index]||palette().ink;b.style.background=palette().paper;
      b.setAttribute('aria-label',days[index]+'요일');b.setAttribute('aria-pressed',index===chosenDay);
      host.append(b);
    }
    $('dayColor').querySelector('span').textContent=days[chosenDay]+'요일';
    updateDay(state.dayColors[chosenDay]||palette().ink);
  }
  $('weekend').onclick=()=>{
    remember();state.dayColors[0]='#cf373b';state.dayColors[6]='#315dc2';syncDays();refresh();
  };
  $('resetDays').onclick=()=>{remember();state.dayColors.fill('');syncDays();refresh()};
  $('inheritDay').onclick=()=>{remember();state.dayColors[chosenDay]='';syncDays();refresh()};
  $('autoPalette').onchange=e=>{remember();state.autoPalette=e.target.checked;syncColors();inspect();refresh()};
  function syncColors(){
    const theme=palette();
    $('autoPalette').checked=state.autoPalette;
    for(const key in updateTone)updateTone[key](theme[key]||state[key]);
    const match=colors.findIndex(([,i,a,p])=>i===theme.ink&&a===theme.accent&&p===theme.paper);
    [...$('palette').children].forEach((b,i)=>b.setAttribute('aria-pressed',match===i));
    syncDays();listEvents();
  }
  let editing,eventColor;
  const updateEvent=tone($('eventTone'),'eventColor','표시 색상',state.accent,v=>eventColor=v);
  function openEvent(date,index=-1){
    const e=state.events[index];editing=index;
    const [,month,day]=date.split('-').map(Number);
    $('eventTitle').textContent=e?'기념일 수정':'기념일 추가';
    $('eventYear').textContent=state.year+'년';
    setupDate('event',month,day);
    $('eventName').value=e?.name||'';eventColor=e?.color||'';updateEvent(eventColor||palette().accent);
    $('removeEvent').hidden=!e;
    $('eventDialog').showModal();$('eventName').focus();
  }
  function listEvents(){
    const host=$('eventList');host.replaceChildren();
    const dates=state.events.filter(e=>e.date.startsWith(state.year+'-')).sort((a,b)=>a.date.localeCompare(b.date));
    $('clearMarks').hidden=!dates.length;
    $('clearMarks').textContent=state.year+'년 기념일 '+dates.length+'개 모두 지우기';
    for(const e of dates){
      const b=btn('',()=>openEvent(e.date,state.events.indexOf(e)));
      const marker=node('i');marker.style.background=e.color||palette().accent;
      b.append(marker,node('b','',e.date.slice(5).replace('-','.')),node('span','',e.name||'기념일'));host.append(b);
    }
  }
  $('eventForm').onsubmit=e=>{
    e.preventDefault();remember();
    const date=[state.year,pad($('eventMonth').value),pad($('eventDay').value)].join('-');
    state.events[editing<0?state.events.length:editing]={date,name:$('eventName').value.trim(),color:eventColor};
    $('eventDialog').close();listEvents();refresh();
  };
  $('removeEvent').onclick=()=>{remember();state.events.splice(editing,1);$('eventDialog').close();listEvents();refresh()};
  $('cancelEvent').onclick=()=>$('eventDialog').close();
  $('clearMarks').onclick=()=>{
    remember();state.events=state.events.filter(e=>!e.date.startsWith(state.year+'-'));
    listEvents();refresh();notice('올해 기념일을 지웠어요. 실행 취소로 복원할 수 있어요.');
  };
  $('newEvent').onclick=()=>openEvent(state.year+'-'+pad(shownDate(state.id).month)+'-'+pad(shownDate(state.id).day||1));
  // A page owns its layer stack, stored from back to front.
  let movingId=null;
  function layerName(l){
    if(l.kind==='text'&&l.id.startsWith('user-')&&l.text.trim())return l.text.trim().split('\n')[0];
    if(l.kind==='grid'&&l.month)return l.month+'월 날짜표';
    if(l.kind==='image'&&!l.src)return l.name;
    return l.name;
  }
  function listLayers(){
    const host=$('layerList'),top=host.scrollTop;
    host.replaceChildren();
    const mark=node('div','layer-row protected-layer-row');
    mark.dataset.layer=mark.dataset.layerRow='attribution';mark.classList.add('single-action');mark.classList.toggle('selected',selected==='@credit');
    const chooseMark=btn('',()=>select('@credit',true),'layer-select');
    chooseMark.dataset.layerSelect='attribution';
    const title=node('span');title.append(node('strong','','Memorial Log Credit'));
    chooseMark.append(node('i','','T'),title);const badge=node('span','layer-protected-mark','◆');badge.title='필수 출처 레이어 · 숨김 및 삭제 불가';mark.append(chooseMark,badge);host.append(mark);
    for(const l of layers().slice().reverse()){
      const row=node('div','layer-row');row.dataset.layer=l.id;row.draggable=!l.locked;
      row.classList.toggle('selected',selected===l.id);
      row.classList.toggle('layer-hidden',l.hidden);
      const choose=btn('',()=>select(l.id,true),'layer-select');
      const label=node('span');label.append(node('strong','',layerName(l)));
      choose.append(node('i','',{text:'T',shape:'◇',grid:'▦',burst:'✳',image:'▧',orbit:'◯'}[l.kind]),label);
      choose.title=layerName(l);
      row.append(node('span','layer-drag-grip','⠿'),choose);
      for(const [key,attr,desc] of [['hidden','visible',l.hidden?'표시':'숨기기'],['locked','lock',l.locked?'잠금 해제':'잠금']]){
        const b=btn('',()=>{remember();l[key]=!l[key];listLayers();inspect();refresh()},'layer-action');
        b.dataset[attr]=l.id;b.title=desc;b.setAttribute('aria-label',l.name+' '+desc);
        b.classList.toggle('off',key==='hidden'?l.hidden:!l.locked);row.append(b);
      }
      const clear=()=>row.classList.remove('drop-before','drop-after');
      const above=e=>e.clientY<row.getBoundingClientRect().top+row.offsetHeight/2;
      row.ondragstart=e=>{
        movingId=l.id;e.dataTransfer.setData('text/plain',l.name);e.dataTransfer.effectAllowed='move';row.classList.add('dragging');
      };
      row.ondragover=e=>{if(movingId){e.preventDefault();clear();row.classList.add(above(e)?'drop-before':'drop-after')}};
      row.ondragleave=clear;
      row.ondragend=()=>{movingId=null;row.classList.remove('dragging');clear()};
      row.ondrop=e=>{
        e.preventDefault();clear();if(!movingId||movingId===l.id)return;
        const a=layers(),from=a.findIndex(x=>x.id===movingId),to=a.indexOf(l);
        selected=movingId;movingId=null;reorder(to+Number(above(e))-Number(from<to));inspect();
      };
      host.append(row);
    }
    host.scrollTop=top;
    const target=active(),index=layers().indexOf(target);
    for(const id of ['layerBackward','layerBottom'])$(id).disabled=!target||target.locked||index===0;
    for(const id of ['layerForward','layerTop'])$(id).disabled=!target||target.locked||index===layers().length-1;
    $('duplicateLayerBtn').disabled=!target;$('deleteLayerBtn').disabled=!target||target.locked;
  }
  function select(id,open=false){
    if(selected!==id)frameMode=false;
    selected=id;listLayers();inspect();boundsUI();
    if(id){
      panel('props');
      const row=$('layerList').querySelector('.selected');
      if(row)row.scrollIntoView({block:'nearest'});
      if(open)togglePanel('editor',true);
    }
  }
  function reorder(index){
    const l=active(),a=layers();
    if(!l||l.locked)return;
    remember();a.splice(a.indexOf(l),1);a.splice(index,0,l);select(l.id);refresh();
  }
  $('layerBottom').onclick=()=>reorder(0);
  $('layerTop').onclick=()=>reorder(layers().length-1);
  $('layerBackward').onclick=()=>reorder(layers().indexOf(active())-1);
  $('layerForward').onclick=()=>reorder(layers().indexOf(active())+1);
  function uid(){return 'user-'+crypto.randomUUID()}
  function add(l){
    remember();layers().push(l);if(l.kind==='image')updatePhotoMarkers();select(l.id,true);refresh();
  }
  $('duplicateLayerBtn').onclick=()=>{
    const l=active();
    add({...l,id:uid(),locked:false,hidden:false,x:l.x+18,y:l.y+18,name:l.name.slice(0,75)+' 복사'});
  };
  $('deleteLayerBtn').onclick=()=>{
    const l=active();if(!l||l.locked)return;
    remember();layers().splice(layers().indexOf(l),1);updatePhotoMarkers();select(null);refresh();
  };
  $('addTextLayerBtn').onclick=()=>{
    add(P.layer('text',uid(),'텍스트',250,H/2-55,500,110,{text:'텍스트',size:56,font:'bold'}));
    $('textValue').select();
  };
  $('addGridBtn').onclick=()=>add(P.layer('grid',uid(),'날짜표',165,H/2-230,670,460,
    {showName:true,month:state.id==='year'?1:0}));
  const menu=$('shapeAddMenu');
  function menuOpen(open){menu.hidden=!open;$('addShapeLayerBtn').setAttribute('aria-expanded',open)}
  $('addShapeLayerBtn').onclick=()=>menuOpen(menu.hidden);
  document.addEventListener('click',e=>{if(!e.target.closest('.shape-add-control'))menuOpen(false)});
  for(const b of menu.children)b.onclick=()=>{
    menuOpen(false);const shape=b.dataset.shape;
    add(P.layer('shape',uid(),P.shapes[shape],360,H/2-140,280,280,{shape,color:palette().accent}));
  };
  function layoutChoices(){
    return Object.entries(P.examples[mode()]).flatMap(([type,name])=>{
      if(type==='signal')return [['signal','시그널 · 코너 망점'],['signalItalic','시그널 · 이탤릭']];
      return (C.families[type]||[type]).map(k=>[k,k===type?name:variants[k]]);
    });
  }
  const chosenLayout=()=>current().layout==='signal'&&current().nine==='01'?'signalItalic':C.design(current());
  function layoutPage(key,native){
    const italic=key==='signalItalic',type=italic?'signal':key,id=state.id;
    const nine=italic?'01':'03';
    if(!native&&type==='signal'&&current().layout==='signal'&&current().nine!==nine)
      return P.arrange(id,current(),{nine});
    const page=P.applyExample(id,current(),type,native);
    return type==='signal'&&page.nine!==nine?P.arrange(id,page,{nine}):page;
  }
  function applyLayout(key,native=false){
    remember();state.pages[state.id]=layoutPage(key,native);
    if(native)state.autoPalette=true;
    selected=null;scale=1;panel('config');commit();closeDrawers();
  }
  function arrange(changes){
    remember();state.pages[state.id]=P.arrange(state.id,current(),changes);commit();
  }
  $('posterOrder').onchange=e=>arrange({order:e.target.value});
  $('albumSide').onchange=e=>arrange({side:e.target.value});
  $('monthInsets').onchange=e=>arrange({insets:e.target.checked});
  $('blueEmblem').onchange=e=>arrange({emblem:e.target.value});
  function withStyle(changes){
    const id=state.id;
    const autoPalette=state.autoPalette||!!(changes.paletteStyle&&changes.paletteStyle!=='classic');
    return {...state,autoPalette,pages:{...state.pages,[id]:P.restyle(id,current(),changes)}};
  }
  function changeStyle(changes){
    remember();
    const shared=!state.autoPalette;
    state=withStyle(changes);
    commit();
    if(shared&&state.autoPalette)notice('페이지별 배색을 켰어요.');
  }
  CalendarStyleGallery({project:()=>state,preview:withStyle,apply:changeStyle,imageFor});
  const variants={circle:'센터 포스터',chrome:'상단 연도',collage:'투어 콜라주',album:'트윈 앨범',berry:'일러스트 앨범'};
  function styleUI(page){
    $('blueField').hidden=page.layout!=='blue';
    if(page.layout==='blue')$('blueEmblem').value=page.emblem;
    const a=P.appearance(page);
    const preset=P.styleSet(a.textStyle);
    const custom=Object.keys(P.faces).some(k=>a[k])||!state.autoPalette||Object.entries(preset).some(([k,v])=>a[k]!==v);
    $('styleName').textContent=custom?'사용자 지정':P.styles.textStyle[a.textStyle]||'기본 스타일';
    const family=C.families[page.layout];
    $('layoutOptions').hidden=!family;
    if(!family)return;
    $('orderField').hidden=$('insetsField').hidden=page.layout!=='circle';
    $('sideField').hidden=page.layout!=='album';
    if(page.layout==='circle'){
      $('posterOrder').options[0].textContent=page.variant==='circle'?'왼쪽부터 U자':'왼쪽부터 테두리';
      $('posterOrder').value=page.order;
      $('monthInsets').checked=page.insets;
    }else $('albumSide').value=page.side;
  }
  const gallery=$('layouts');
  let layoutRun=0,layoutChoice,proofRun=0;
  $('closeLayouts').onclick=$('cancelLayout').onclick=()=>gallery.close();
  $('browseLayouts').onclick=()=>{
    layoutChoice=chosenLayout();$('nativeLayout').checked=false;
    gallery.showModal();showLayouts()
  };
  $('nativeLayout').onchange=showLayouts;
  $('applyLayoutChoice').onclick=()=>{gallery.close();applyLayout(layoutChoice,$('nativeLayout').checked)};
  async function showLayouts(){
    const run=++layoutRun,native=$('nativeLayout').checked;
    const id=state.id,host=$('layoutCards'),choices=layoutChoices();
    const wide=k=>k==='signalItalic'||C.wide(k);
    if(!choices.some(([k])=>k===layoutChoice))layoutChoice=choices[0][0];
    $('layoutTitle').textContent=mode()==='year'?'연간 레이아웃':'월간 레이아웃';
    host.replaceChildren();
    const tasks=[];
    async function proof(key){
      const job=++proofRun;
      layoutChoice=key;
      for(const b of host.querySelectorAll('button'))b.setAttribute('aria-pressed',String(b.dataset.layout===key));
      $('layoutLabel').textContent=choices.find(([k])=>k===key)[1];
      const page=layoutPage(key,native),project={...state,autoPalette:native||state.autoPalette,pages:{[id]:page}};
      const images=await imageFor(id,project);
      if(job!==proofRun||!gallery.open)return;
      const out=$('layoutProof');out.width=wide(key)?1400:1000;out.height=Math.round(out.width*C.height(page.layout)/1000);
      render(out,project,id,images,undefined,true);
    }
    for(const [key,name] of choices.sort(([a],[b])=>wide(a)-wide(b))){
      const dir=wide(key)?'wide':'tall';
      if(!host.querySelector('[data-orientation="'+dir+'"]')){
        const heading=node('h3','',wide(key)?'가로 · 3508 × 2480 px':'세로 · 2480 × 3508 px');
        heading.dataset.orientation=dir;host.append(heading);
      }
      const b=btn('',()=>proof(key),dir);
      b.ondblclick=()=>$('applyLayoutChoice').click();
      b.dataset.layout=key;
      const page=layoutPage(key,native),img=create(400,Math.round(.4*C.height(page.layout))),frame=node('div');
      frame.append(img);b.append(frame,node('span','',name));host.append(b);
      tasks.push(()=>{
        const project={...state,grain:false,autoPalette:native||state.autoPalette,pages:{[id]:page}};
        render(img,project,id,new Map(),undefined,true);
      });
    }
    try{
      tasks.forEach(task=>task());
      await proof(layoutChoice);
      if(gallery.open&&run===layoutRun)host.querySelector('[aria-pressed=true]')?.scrollIntoView({block:'nearest'});
    }catch(e){console.error(e);notice('미리보기를 확인해 주세요.')}
  }
  $('applyAllMonthsBtn').onclick=()=>{
    if(mode()!=='month')return;
    const source=current(),scope=$('allMonthScope').value;
    remember();
    for(const id of ids){
      if(id!=='year'&&id!==state.id)state.pages[id]=P.monthLayout(source,state.pages[id],state.id,id,scope);
    }
    commit();
    const scopeLabel={layout:'배치만',style:'스타일만',both:'배치와 스타일을'};
    notice(state.id+'월의 '+scopeLabel[scope]+' 다른 11개월에 적용했어요. 각 달의 사진은 유지됩니다.');
  };
  $('resetTemplateBtn').onclick=()=>{
    remember();if(mode()==='month')setPageDate(state.id,+state.id,0);state.pages[state.id]=P.fresh(state.id);selected=null;commit();notice('현재 페이지의 템플릿을 초기화했어요.');
  };
  $('resetPlacementBtn').onclick=()=>{
    remember();
    for(const orig of P.baseline(state.id,current()).layers){
      const target=layers().find(l=>l.id===orig.id);
      if(target&&!target.locked)for(const k of ['x','y','w','h','rotation'])target[k]=orig[k];
    }
    commit();
  };
  let frameMode=false;
  function inspect(){
    const l=active(),root=$('inspector');
    const editingCredit=selected==='@credit';
    creditPanel.hidden=!editingCredit;creditPanel.style.display=editingCredit?'flex':'none';
    if(editingCredit)creditLayer.sync();
    $('deskSection').hidden=state.view!=='desk'||editingCredit;
    root.replaceChildren();$('empty').hidden=!!l||editingCredit||state.view==='desk';if(!l||state.view==='desk')return;
    function section(name){
      const box=node('section');box.append(node('h3','',name));root.append(box);return box;
    }
    const fields=section(l.kind==='image'?layerName(l):l.name);
    if(l.locked){
      fields.append(btn('잠금 해제',()=>{remember();l.locked=false;listLayers();inspect();refresh()}));return;
    }
    const visibility=btn('숨긴 레이어 표시',()=>{remember();l.hidden=false;listLayers();inspect();refresh()});
    visibility.hidden=!l.hidden;fields.append(visibility);
    function update(key,value){
      const axis=key==='cropX'||key==='cropY'?key.slice(-1):'';
      if(value===l[key]&&(!axis||l['relative'+axis]))return;
      remember(l.id+key);l[key]=value;
      if(axis)l['relative'+axis]=true;
      if(key==='text'&&l.hidden&&value){l.hidden=false;visibility.hidden=true}
      if(['text','month'].includes(key))listLayers();
      refresh();
    }
    function field(box,name,input){
      const label=node('label','field',name);label.append(input);box.append(label);
    }
    function num(box,key,name,min,max,type='number'){
      const input=node('input');input.type=type;input.min=min;input.max=max;input.id='prop-'+key;
      input.step=type==='range'?1:'any';input.value=+l[key].toFixed(2);
      input.oninput=()=>{if(input.value&&input.validity.valid)update(key,+input.value)};
      input.onchange=()=>{if(input.value)update(key,clamp(+input.value,min,max));input.value=+l[key].toFixed(2)};
      field(box,name,input);
    }
    function check(box,key,name){
      const input=node('input');input.type='checkbox';input.checked=l[key];input.id='prop-'+key;
      input.onchange=()=>update(key,input.checked);field(box,name,input);
    }
    function dropdown(box,key,name,items){
      const input=node('select');input.id='prop-'+key;options(input,items,l[key]??'classic');
      input.onchange=()=>{
        update(key,['month','weight','dayWeight'].includes(key)?+input.value:input.value);
        if(key==='style'||key==='effect'||key==='shape')inspect();
      };
      field(box,name,input);
    }
    const original=P.baseline(state.id,current()).layers.find(v=>v.id===l.id&&v.kind===l.kind);
    function typeReset(box,keys){
      if(!original)return;
      box.append(btn('글자 스타일 복원',()=>{
        remember();for(const key of keys)l[key]=original[key];inspect();refresh();
      },'text-btn'));
    }
    if(l.kind==='text'){
      const input=node('textarea');input.id='textValue';input.maxLength=1000;input.value=l.text;
      input.setAttribute('aria-label','텍스트 내용');input.oninput=()=>update('text',input.value);
      fields.append(input,node('p','hint','{year} 연도'+(mode()==='month'?' · {mm} 두 자리 월 · {m} 월 · {month} 월 이름 · {Month} 첫 글자 대문자 · {lowerMonth} 소문자 · {day} 강조일 · {dd} 두 자리 일':'')));
      dropdown(fields,'font','글꼴',T.fonts);
      dropdown(fields,'weight','굵기',T.weights);
      num(fields,'tracking',l.style==='panels'?'글자 좌우 %':'자간 %',-15,50);
      num(fields,'slant','기울기 °',-30,30);
      dropdown(fields,'style','문자 모양',{plain:'일반',headline:'영역에 맞춤',echo:'영역에 맞춤 · 잔상',chrome:'크롬'});
      if(l.style==='plain'){
        num(fields,'size','글자 크기',1,1500);
        dropdown(fields,'align','정렬',{left:'왼쪽',center:'가운데',right:'오른쪽'});
      }
      dropdown(fields,'effect','글자 장식',T.effects);
      if(l.effect!=='none'||l.style==='chrome'){
        tone(fields,'effectColor','장식 색상',l.effectColor||palette().accent,v=>update('effectColor',v));
      }
      typeReset(fields,['font','size','style','color','align',...T.typeKeys]);
      if(original)fields.append(btn('기본 문구 복원',()=>{
        remember();l.text=original.text;l.hidden=original.hidden;commit();
      },'text-btn'));
    }
    if(l.kind==='image'){
      fields.classList.add('photo-inspector');fields.firstChild.textContent='CURRENT IMAGE SLOT';
      const upload=btn('',()=>chooseImage(l.id),'upload-zone');
      upload.append(node('strong','',l.src?'이미지 교체':'이미지 추가'),node('small','',l.fileName||(l.src?'현재 이미지':'선택한 파일 없음')));
      upload.ondragover=e=>e.preventDefault();
      upload.ondrop=e=>{e.preventDefault();insertImages([...e.dataTransfer.files].slice(0,1),false,l.id)};
      fields.append(upload);
      if(l.src)fields.append(btn('이미지 제거',()=>{
        remember();Object.assign(l,CalendarPhoto.fields,{src:'',filter:original?.filter||'original',zoom:100,cropX:0,cropY:0,relativeX:true,relativeY:true});commit();
      },'text-btn'));
      if(l.motif)num(fields,'border','테두리 두께',0,12);
      function segments(name,values,get,set){
        const box=node('div','pair photo-switch');box.setAttribute('aria-label',name);
        function mark(){for(const b of box.children){const on=b.dataset.val===get();b.classList.toggle('active',on);b.setAttribute('aria-pressed',on)}}
        for(const [key,title] of Object.entries(values)){
          const b=btn(title,()=>{if(get()!==key)set(key);mark()});b.dataset.val=key;box.append(b);
        }
        fields.append(node('span','control-label',name),box);mark()
      }
      function slider(box,key,label,min,max,unit='',step=1){
        const row=node('label','range-field'),head=node('span'),out=node('output'),input=node('input');
        input.type='range';input.id='prop-'+key;out.id='out-'+key;
        Object.assign(input,{min,max,step,value:l[key]});input.setAttribute('aria-label',label);
        out.textContent=l[key]+unit;input.oninput=()=>{out.textContent=input.value+unit;update(key,+input.value)};
        input.onchange=()=>lastField=null;
        head.append(node('strong','',label),box.classList.contains('photo-effects')?CalendarPhoto.numberField(input,label,unit):out);row.append(head,input);box.append(row);
      }
      segments('맞춤',{contain:'전체 표시',cover:'영역 채우기'},()=>l.fit,v=>{
        remember();Object.assign(l,{fit:v,cropX:0,cropY:0});inspect();refresh()
      });
      if(l.src){
        slider(fields,'zoom','이미지 확대',10,400,'%');
        slider(fields,'cropX','가로 위치',-100,100);
        slider(fields,'cropY','세로 위치',-100,100);
        if(!l.relativeX||!l.relativeY)frameImage(l).then(img=>{
          if(active()!==l||!fields.isConnected)return;
          const box=CalendarPhoto.geometry(l,img);
          for(const axis of ['X','Y']){
            if(l['relative'+axis])continue;
            const v=Math.round(cropPosition(l,axis,axis==='X'?box.dx:box.dy));
            $('prop-crop'+axis).value=v;$('out-crop'+axis).textContent=v;
          }
        }).catch(()=>{});
        fields.append(node('p','hint','영역 채우기에서 세로 위치를 +100으로 옮기면 사진 맨 위가 보여요.'));
        segments('드래그 동작',{image:'이미지 이동',frame:'틀 이동'},()=>frameMode?'frame':'image',v=>frameMode=v==='frame');
        fields.append(node('p','hint','Shift를 누르고 끌면 이동 대상이 바뀝니다.'));
        fields.append(btn('이미지 위치 초기화',()=>{remember();Object.assign(l,{zoom:100,cropX:0,cropY:0,relativeX:true,relativeY:true});inspect();refresh()},'text-btn'));
      }
      const fx=section('IMAGE EFFECTS');fx.classList.add('photo-inspector');fx.firstChild.append(node('small','','선택한 이미지에만 적용'));
      check(fx,'effectsOn','전체 이미지 효과');
      const stack=node('div','photo-effects');fx.append(stack);
      const toggle=$('prop-effectsOn');stack.hidden=!l.effectsOn;toggle.onchange=()=>{update('effectsOn',toggle.checked);stack.hidden=!toggle.checked};
      dropdown(stack,'filter','인쇄 필터',{original:'원본',mono:'흑백',ink:'잉크',red:'강조색 인쇄'});
      for(const args of CalendarPhoto.controls)slider(stack,...args);
      tone(stack,'overlayColor','오버레이 색',l.overlayColor,v=>update('overlayColor',v));
      dropdown(stack,'overlayBlend','혼합',CalendarPhoto.blends);
      stack.append(btn('효과 초기화',()=>{remember();Object.assign(l,CalendarPhoto.defaults,{filter:'original'});inspect();refresh()},'text-btn'));
    }
    if(l.kind==='shape'){
      dropdown(fields,'shape','도형',P.shapes);
      if(!['skyPrint','birds','postage','constellation'].includes(l.shape))num(fields,'outline','선 굵기 · 0은 채움',0,100);
    }
    if(l.kind==='grid'){
      dropdown(fields,'design','날짜 스타일',P.designs);
      dropdown(fields,'month','표시 월',mode()==='year'?monthOptions:{0:'현재 월',...monthOptions});
      num(fields,'dayScale','숫자 크기 %',25,250);
      check(fields,'showName','월 이름');check(fields,'showWeek','요일');check(fields,'lines','구분선');
      if(l.sundayAccent!==undefined)check(fields,'sundayAccent','일요일 강조색');
      check(fields,'compact','축약형');fields.append(btn('요일 · 기념일 설정',()=>panel('config')));
      const typography=section('날짜표 글자'),faces={'':'스타일 기본',...T.fonts};
      dropdown(typography,'dayFont','숫자 글꼴',faces);
      dropdown(typography,'dayWeight','숫자 굵기',T.weights);
      num(typography,'dayTracking','숫자 자간 %',-15,50);
      dropdown(typography,'weekFont','요일 글꼴',faces);
      dropdown(typography,'weekStyle','요일 장식',T.headers);
      num(typography,'weekTracking','요일 자간 %',-15,50);
      dropdown(typography,'nameFont','월 이름 글꼴',faces);
      dropdown(typography,'nameStyle','월 이름 장식',T.nameStyles);
      typeReset(typography,T.gridKeys);
      if(mode()==='year')typography.append(btn('12개월 날짜표에 글자 스타일 적용',()=>{
        remember();
        for(const other of layers())if(other.kind==='grid'&&!other.locked)
          for(const key of [...T.gridKeys,'dayScale'])other[key]=l[key];
        refresh();notice('잠금 해제된 날짜표에 글자 스타일을 적용했어요.');
      }));
    }
    if(l.kind!=='image'){
      const def=l.role==='paper'?palette().paper:['orbit','burst'].includes(l.kind)?palette().accent:palette().ink;
      const set=tone(fields,'layerColor','색상',l.color||def,v=>update('color',v));
      fields.append(btn('전체 배색 따르기',()=>{update('color','');set(def)},'text-btn'));
    }
    const transform=section('위치 및 크기'),grid=node('div','geometry');
    transform.append(grid);
    for(const [key,label,min,max] of [['x','X',-6000,6000],['y','Y',-6000,6000],['w','W',1,5000],['h','H',1,5000],
      ['rotation','각도',-360,360],['opacity','불투명',0,100]])num(grid,key,label,min,max);
    const pair=node('div','pair');
    pair.append(btn('가로 중앙',()=>{update('x',(W-l.w)/2);inspect()}),btn('세로 중앙',()=>{update('y',(H-l.h)/2);inspect()}));
    transform.append(pair);
  }
  const bounds=$('bounds');
  function boundsUI(){
    const l=active();
    bounds.hidden=!l||l.hidden||l.locked||state.view==='desk';if(bounds.hidden)return;
    Object.assign(bounds.style,{left:l.x/W*100+'%',top:l.y/H*100+'%',width:l.w/W*100+'%',height:l.h/H*100+'%',
      transform:'rotate('+l.rotation+'deg)'});
    for(const k of ['x','y','w','h','rotation']){
      const input=$('prop-'+k);
      if(input&&document.activeElement!==input)input.value=+l[k].toFixed(2);
    }
  }
  const snapping={snapToggle:false,objectSnapBtn:false,centerSnapBtn:false};
  for(const key in snapping)$(key).onclick=()=>{
    snapping[key]=!snapping[key];$(key).setAttribute('aria-pressed',snapping[key]);
    $(key).classList.toggle('active',snapping[key]);
  };
  function snap(l,axis,value){
    const dim=axis==='x'?'w':'h',size=l[dim],max=axis==='x'?W:H,limit=6*W/paper.clientWidth;
    if(snapping.snapToggle)value=Math.round(value/10)*10;
    if(snapping.centerSnapBtn&&Math.abs(value+size/2-max/2)<limit)return (max-size)/2;
    if(!snapping.objectSnapBtn)return value;
    let best=limit;
    for(const obj of layers()){
      if(obj===l||obj.hidden)continue;
      for(const edge of [0,.5,1]){
        const dx=obj[axis]+obj[dim]*edge-value-size*edge;
        if(Math.abs(dx)<Math.abs(best))best=dx;
      }
    }
    return best===limit?value:value+best;
  }
  function rotate(x,y,degrees){
    const a=degrees*Math.PI/180;
    return {x:x*Math.cos(a)-y*Math.sin(a),y:x*Math.sin(a)+y*Math.cos(a)};
  }
  function pick(pos){
    for(const l of layers().slice().reverse()){
      if(l.hidden||l.locked||!l.opacity)continue;
      const pt=rotate(pos.x-l.x-l.w/2,pos.y-l.y-l.h/2,-l.rotation);
      pt.x+=l.w/2;pt.y+=l.h/2;
      if(!inBox(pt,{x:0,y:0,w:l.w,h:l.h}))continue;
      if(l.kind==='orbit'&&Math.hypot(pt.x/l.w-.5,pt.y/l.h-.5)>.58)continue;
      return {l,date:hits.get(l.id)?.find(cell=>inBox(pt,cell))?.key};
    }
    return {};
  }
  function closeDrawers(){
    if(!small.matches)return;
    togglePanel('editor',false);togglePanel('layers',false);
  }
  viewport.onpointerdown=e=>{
    if(e.target.id==='creditHandle'||drag||e.button>1)return;
    closeDrawers();
    const start=point(e),dir=e.target.dataset.dir,desk=state.view==='desk';
    const {l,date}=dir?{l:active()}:!desk&&e.target===preview&&e.button===0?pick(start):{};
    if(desk&&selected==='@credit'){select(null);panel('props')}
    if(!dir&&!desk&&e.button===0){
      if(l?.id!==selected||$('props').hidden)select(l?.id||null);
      if(!l)panel(desk?'props':'config');
    }
    if(!l&&e.target!==preview&&e.target!==viewport)return;
    if(!l&&scale<=1)return;
    e.preventDefault();viewport.setPointerCapture(e.pointerId);
    drag={crop:l?.kind==='image'&&!!l.src&&!dir&&(frameMode===e.shiftKey),id:e.pointerId,x:e.clientX,y:e.clientY,left:viewport.scrollLeft,top:viewport.scrollTop,
      l,orig:l&&{...l},dir,start,date,moved:false};
  };
  viewport.onpointermove=e=>{
    if(!drag){
      if(e.target===preview&&state.view==='sheet'){
        const {l,date}=pick(point(e));
        preview.style.cursor=date?'pointer':l?.kind==='image'&&l.src&&!frameMode?'grab':l?'move':scale>1?'grab':'default';
      }
      return;
    }
    if(drag.id!==e.pointerId)return;
    const {start,l,orig:o,dir}=drag;
    const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
    if(!drag.moved&&Math.hypot(dx,dy)<3)return;
    if(!l){viewport.scrollLeft=drag.left-dx;viewport.scrollTop=drag.top-dy;return}
    if(!drag.moved){remember();drag.moved=true}
    const pos=point(e),x=pos.x-start.x,y=pos.y-start.y;
    if(drag.crop){
      const delta=rotate(x,y,-o.rotation);
      const img=displayedImages.get(l.id);
      if(!img)return;
      const box=CalendarPhoto.geometry(o,img);
      for(const [axis,range,amount] of [['X',box.dx,delta.x],['Y',box.dy,delta.y]]){
        if(range<.001||!amount)continue;
        l['relative'+axis]=true;
        l['crop'+axis]=clamp(Math.round(cropPosition(o,axis,range)+amount*100/range),-100,100);
      }
      for(const key of ['cropX','cropY']){const input=$('prop-'+key);if(input){input.value=l[key];$('out-'+key).textContent=l[key]}}
      draw();return;
    }
    if(dir==='rotate'){
      const angle=Math.atan2(pos.y-o.y-o.h/2,pos.x-o.x-o.w/2)*180/Math.PI+90;
      l.rotation=Math.round(angle/(e.shiftKey?15:1))*(e.shiftKey?15:1);
    }else if(dir){
      const local=rotate(x,y,-o.rotation),sx=dir.endsWith('e')?1:-1,sy=dir.startsWith('s')?1:-1;
      l.w=clamp(o.w+sx*local.x,1,5000);l.h=clamp(o.h+sy*local.y,1,5000);
      if(e.shiftKey){
        const ratio=clamp(Math.max(l.w/o.w,l.h/o.h),1/Math.min(o.w,o.h),5000/Math.max(o.w,o.h));
        l.w=o.w*ratio;l.h=o.h*ratio;
      }
      const center=rotate(sx*(l.w-o.w)/2,sy*(l.h-o.h)/2,o.rotation);
      l.x=o.x+center.x+(o.w-l.w)/2;l.y=o.y+center.y+(o.h-l.h)/2;
    }else{
      l.x=snap(l,'x',o.x+x);l.y=snap(l,'y',o.y+y);
    }
    l.x=clamp(l.x,-l.w+1,W-1);l.y=clamp(l.y,-l.h+1,H-1);
    boundsUI();draw();
  };
  function finish(e){
    if(!drag||e.pointerId!==drag.id)return;
    const {date,moved}=drag;drag=null;
    if(moved)autosave();
    else if(date&&e.type==='pointerup')openEvent(date,state.events.findIndex(v=>v.date===date));
  }
  viewport.onpointerup=viewport.onpointercancel=viewport.onlostpointercapture=finish;
  document.addEventListener('keydown',e=>{
    if(busy||document.querySelector('dialog[open]')||e.target.matches('input,textarea,select'))return;
    if(e.key==='Escape'){menuOpen(false);select(null);return}
    const l=active();if(!l||drag)return;
    if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='d'){e.preventDefault();$('duplicateLayerBtn').click();return}
    if(l.locked)return;
    if(e.key==='Delete'||e.key==='Backspace'){e.preventDefault();$('deleteLayerBtn').click();return}
    const arrow={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
    if(!arrow)return;
    e.preventDefault();remember('arrows');
    l.x=clamp(l.x+arrow[0]*(e.shiftKey?10:1),-l.w+1,W-1);
    l.y=clamp(l.y+arrow[1]*(e.shiftKey?10:1),-l.h+1,H-1);refresh();
  });
  document.addEventListener('keyup',()=>{if(lastField==='arrows')lastField=null});
  function sync(){
    const id=state.id,desk=state.view==='desk';
    H=pageHeight(id);
    for(const [key,cache] of annualFrames){
      if(!layers().some(l=>l.id===key&&!l.hidden&&l.src===cache.src))annualFrames.delete(key);
    }
    drag=null;hits=new Map();
    if(!active()&&selected!=='@credit')selected=null;
    if(id!=='year')monthId=id;
    $('layerFaceTitle').textContent=id==='year'?'YEAR LAYERS':pad(shownDate(id).month)+' / MONTH LAYERS';
    $('year').value=state.year;
    $('yearPrev').disabled=state.year===1000;$('yearNext').disabled=state.year===9999;
    updatePhotoMarkers();
    preview.setAttribute('aria-label',state.year+'년 '+monthLabel(id)+(desk?' 탁상 목업':' 낱장'));
    syncPageUI(id,desk);
  }
  function updatePhotoMarkers(){
    for(const b of $('months').children){
      const hasPhoto=state.pages[b.dataset.val].layers.some(l=>l.kind==='image'&&l.src);
      b.classList.toggle('custom',hasPhoto);
    }
    $('uploadHint').hidden=!$('months').querySelector('.custom');
    const hasPhoto=photoFrame(current())?.src;
    $('monthPhoto').textContent=current().layout==='signal'?(hasPhoto?'첫 칸 사진 교체':'첫 칸 사진 넣기'):current().layout==='panels'?(hasPhoto?'배경 사진 교체':'배경 사진 넣기'):(hasPhoto?'이달 사진 교체':'이달 사진 넣기');
    $('annualPhoto').textContent=current().layout==='blue'?(hasPhoto?'1월 스티커 교체':'1월 스티커 넣기'):photoFrame(current())?.src?'연간 사진 교체':'연간 사진 넣기';
  }
  function syncPageUI(id,desk){
    $('pageNote').textContent=state.year+'년 '+monthLabel(id)+'   /   '+(desk?'탁상 목업':'낱장');
    $('gestures').textContent=desk?'낱장에서 직접 배치할 수 있어요':'빈칸 더블클릭으로 사진 넣기 · 날짜를 눌러 기념일 편집';
    if(desk&&$('deskSection').hidden)panel('props');
    $('deskSection').hidden=!desk;
    switches('view',state.view);switches('format',mode());switches('months',state.id);syncDisplayDate(id);
    $('grain').checked=state.grain;
    $('allMonthActions').hidden=$('monthPhoto').hidden=id==='year';
    $('annualPhoto').hidden=id!=='year';
    styleUI(current());
    $('uploadStickers').hidden=current().layout!=='blue'&&!current().insets;
    $('uploadSignal').hidden=$('signalHint').hidden=current().layout!=='signal';
    if(id!=='year')$('applyAllMonthsBtn').title=id+'월 기준으로 나머지 11개월에 적용합니다. 각 달의 사진은 유지됩니다.';
    for(const k of ['language','week'])$(k).value=state[k];
    $('layoutName').textContent=Object.fromEntries(layoutChoices())[chosenLayout()]||'이전 저장본';
    manual=!!state.anchor;syncBasis();syncColors();listLayers();inspect();boundsUI();draw();
  }
  async function readPhoto(file){
    if(!/^image\/(png|jpeg|webp)$/i.test(file.type)||file.size>30000000)throw Error('photo');
    const bmp=await createImageBitmap(file);
    try{
      const ratio=Math.min(1,2800/Math.max(bmp.width,bmp.height));
      const canvas=create(Math.max(1,Math.round(bmp.width*ratio)),Math.max(1,Math.round(bmp.height*ratio)));
      const c=canvas.getContext('2d');c.imageSmoothingQuality='high';
      c.drawImage(bmp,0,0,canvas.width,canvas.height);
      return canvas.toDataURL('image/webp',.94);
    }finally{bmp.close()}
  }
  let busy=false;
  async function runTask(fn,message){
    if(busy)return;
    busy=true;
    const root=$('calendar');
    root.inert=true;
    try{await fn()}catch(err){console.warn(err);notice(message)}
    finally{root.inert=false;busy=false}
  }
  let replaceId=null;
  function chooseImage(id){replaceId=id;$('inputImage').click()}
  function photoFrame(page){
    const images=page.layers.filter(l=>l.kind==='image');
    if(page.layout==='blue')return images.find(l=>l.id==='photo-1');
    const main=images.find(l=>l.id==='main');
    if(page.layout==='signal')return main;
    if(main&&!main.hidden)return main;
    return images.find(l=>!l.hidden)||main||images[0];
  }
  function insertImages(files,many,target=null){
    if(!files.length)return;
    const signal=many&&target==='signal-slots'&&current().layout==='signal';
    const sheet=many&&(target==='annual-slots'||signal);
    if(signal&&files.length>C.signalSlots.length){notice('이달 사진은 최대 9장까지 선택할 수 있어요.');return}
    if(many&&files.length>12){notice('월별 사진은 최대 12장까지 선택할 수 있어요.');return}
    if(many)files.sort((a,b)=>a.name.localeCompare(b.name,'ko',{numeric:true}));
    runTask(async()=>{
      const results=[];
      for(const f of files){
        if(many)notice('사진 준비 중  '+(results.length+1)+' / '+files.length);
        results.push(await readPhoto(f));
      }
      remember();
      results.forEach((src,i)=>{
        const page=many&&!sheet?state.pages[i+1]:current();
        if(sheet){
          const key=signal?C.signalSlots[i]:'photo-'+(i+1);
          let frame=page.layers.find(l=>l.id===key);
          if(!frame){
            frame=P.baseline(state.id,page).layers.find(l=>l.id===key);
            page.layers.unshift(frame);
          }
          Object.assign(frame,{src,fileName:files[i].name.slice(0,255),zoom:100,cropX:0,cropY:0,relativeX:true,relativeY:true,hidden:false});
          return;
        }
        const monthly=many||target==='monthly-photo';
        let l=monthly?photoFrame(page):page.layers.find(item=>item.id===target&&item.kind==='image');
        if(!l&&monthly){
          l=P.baseline(many?String(i+1):state.id,page).layers.find(item=>item.id===(page.layout==='blue'?'photo-1':'main'));
          page.layers.unshift(l);
        }
        if(!l){
          l=P.layer('image',uid(),'이미지',200,H/2-300,600,600,{fit:'contain'});page.layers.push(l);
        }
        if(!l.src&&l.stock==='flower'&&l.filter==='ink')l.filter='original';
        Object.assign(l,{src,fileName:files[i].name.slice(0,255),zoom:100,cropX:0,cropY:0,relativeX:true,relativeY:true,hidden:false});
        selected=l.id;
      });
      if(many&&!sheet)state.id='1';
      commit();if(!many)select(selected,true);
      notice(many?(signal?state.id+'월에 ':sheet?'연간 달력에 ':'1월부터 ')+files.length+'장의 사진을 넣었어요.':'사진을 넣었어요.');
    },'30MB 이하의 PNG, JPG, WebP 사진을 선택해 주세요.');
  }
  $('addImageLayerBtn').onclick=()=>chooseImage(null);
  $('monthPhoto').onclick=()=>chooseImage('monthly-photo');
  $('annualPhoto').onclick=()=>chooseImage('monthly-photo');
  $('uploadMany').onclick=()=>{replaceId=null;$('inputMany').click()};
  $('uploadStickers').onclick=()=>{replaceId='annual-slots';$('inputMany').click()};
  $('uploadSignal').onclick=()=>{replaceId='signal-slots';$('inputMany').click()};
  for(const key of ['inputImage','inputMany']){
    $(key).onchange=e=>{const files=Array.from(e.target.files);e.target.value='';insertImages(files,key==='inputMany',replaceId)};
  }
  viewport.ondragover=e=>e.preventDefault();
  viewport.ondblclick=e=>{
    if(state.view!=='sheet')return;
    const {l}=pick(point(e));
    if(l?.kind==='image')chooseImage(l.id);
  };
  viewport.ondrop=e=>{
    e.preventDefault();
    const l=state.view==='sheet'&&pick(point(e)).l;
    if(current().layout==='signal'&&e.dataTransfer.files.length>1){
      insertImages([...e.dataTransfer.files],true,'signal-slots');return;
    }
    insertImages([...e.dataTransfer.files].slice(0,1),false,l?.kind==='image'?l.id:null);
  };
  const format='memorial-calendar/1';
  $('importBtn').onclick=()=>$('inputJson').click();
  $('inputJson').onchange=e=>{
    const file=e.target.files[0];e.target.value='';if(!file)return;
    runTask(async()=>{
      const data=JSON.parse(await file.text());
      if(data.format!==format)throw Error('format');
      const imported=validate(data.state);
      for(const page of Object.values(imported.pages))for(const l of page.layers)if(l.src)await decode(l.src);
      remember();state=imported;selected=null;scale=1;sync();autosave();notice('캘린더를 불러왔어요.');
    },'캘린더에서 저장한 JSON 파일을 확인해 주세요.');
  };
  function download(blob,name){
    const a=document.createElement('a');a.download=name;a.href=URL.createObjectURL(blob);
    a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
  }
  const out=$('exports');
  function showHelp(open){
    $('exportHelp').hidden=!open;
    $('exportHelpBtn').setAttribute('aria-expanded',String(open));
  }
  out.ontoggle=()=>{
    showHelp(false);
    $('currentSpec').textContent=state.view==='desk'?'탁상 목업 PNG':'낱장 PNG';
  };
  $('exportHelpBtn').onclick=()=>showHelp($('exportHelp').hidden);
  document.addEventListener('click',e=>{if(!out.contains(e.target))out.open=false});
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&out.open){out.open=false;$('exportBtn').focus()}
  });
  function packageZip(){
    const data=P.copy(state),assets=new Map(),files={},encoder=new TextEncoder();
    for(const page of Object.values(data.pages))for(const layer of page.layers){
      if(!layer.src)continue;
      const src=layer.src;
      if(!assets.has(src)){
        const header=src.slice(0,src.indexOf(','));
        const match=/^data:image\/([\w+-]+);base64$/i.exec(header);
        if(!match)throw new Error('Invalid image data');
        const ext=match[1].replace('svg+xml','svg').replace('jpeg','jpg');
        const path='assets/photo-'+String(assets.size+1).padStart(3,'0')+'.'+ext;
        files[path]=Uint8Array.from(atob(src.slice(header.length+1)),ch=>ch.charCodeAt(0));
        assets.set(src,path);
      }
      layer.src=assets.get(src);
    }
    files['calendar.json']=encoder.encode(JSON.stringify({format,state:data}));
    files['manifest.json']=encoder.encode(JSON.stringify({format:'memorial-calendar-package/1',entry:'calendar.json',assets:[...assets.values()]}));
    return calendarZip(files);
  }
  const png=canvas=>new Promise((resolve,reject)=>canvas.toBlob(blob=>blob?resolve(blob):reject(new Error('png')),'image/png'));
  async function saveFile(action){
    if(busy)return;
    save();
    busy=true;out.open=false;$('calendar').inert=true;
    try{
      const id=state.id,canvas=create(1,1),name=pageFilename(id),base='memorial-calendar-'+state.year;
      async function render(page,desk){
        if(desk)await DeskStudio.prepare(pageHeight(page)<W);
        paint(canvas,page,desk,desk?2400:printWidth(page),await imageFor(page));
        return png(canvas);
      }
      notice('저장 준비 중…');
      if(action==='saveJson'){
        download(new Blob([JSON.stringify({format,state})],{type:'application/json'}),base+'.json');
      }else if(action==='savePackage'){
        download(packageZip(),base+'-package.zip');
      }else if(action==='saveCurrent'){
        const desk=state.view==='desk';
        download(await render(id,desk),name+(desk?'-desk':'')+'.png');
      }else{
        const files={},monthly=action==='saveZip',count=monthly?12:2;
        for(let i=1;i<=count;i++){
          notice('이미지 만드는 중  '+i+' / '+count);
          const page=monthly?String(i):id,desk=!monthly&&i===2;
          const prefix=monthly&&state.pageDates[i]?pad(i)+'-page-':'';
          const blob=await render(page,desk);
          files[prefix+pageFilename(page)+(desk?'-desk':'')+'.png']=new Uint8Array(await blob.arrayBuffer());
        }
        download(calendarZip(files),monthly?base+'-months.zip':name+'-all.zip');
      }
      notice('다운로드를 시작했어요.');
    }catch(err){
      console.error(err);notice('내보내지 못했어요. 브라우저 메모리와 사진을 확인해 주세요.');
    }finally{
      $('calendar').inert=false;busy=false;
    }
  }
  for(const key of ['saveCurrent','saveAll','saveJson','saveZip','savePackage'])$(key).onclick=()=>saveFile(key);
  async function init(){
    $('calendar').inert=true;
    const fontsReady=T.ready();
    try{
      const chosen=localStorage.getItem(storageKey+'-dark');
      setTheme(chosen===null?JSON.parse(localStorage.getItem('log-ticket-standalone-v40')||'null')?.uiTheme==='dark':chosen==='true');
    }catch{setTheme(false)}
    try{
      database=await openDB();const data=await load();
      if(data)state=validate(data);
      $('saveNote').textContent='브라우저에 자동 저장';
    }catch{failedSave()}
    await fontsReady;
    fitPanels();panel('config');sync();historyUI();
    new ResizeObserver(draw).observe(viewport);
    $('calendar').inert=false;
  }
  init();
})();
