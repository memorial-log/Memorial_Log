// The swatches use consistent sample frames. The large sheet uses the exact
// page and style merge that will be committed, including photos and edits.
'use strict';
function CalendarStyleGallery({project,preview,apply,imageFor}){
  const $=id=>document.getElementById(id);
  const P=CalendarProject,C=CalendarCollection,T=CalendarType,R=CalendarPrint;
  const dialog=$('styleGallery'),host=$('styleCards'),sheet=$('styleSheet');
  const tabs=$('styleTabs'),target=$('previewFontTarget');
  const fonts={'':'스타일 기본',...T.fonts};
  let initial,changes,category,serial=0;
  const key=()=>category==='fonts'?target.value:category;
  const choices=()=>category==='set'?P.styles.textStyle:P.styles[key()]||fonts;
  const selection=value=>category==='set'?P.styleSet(value):{[key()]:value};
  function selected(){
    if(category!=='set')return changes[key()]??initial[key()];
    const style={...initial,...changes};
    return Object.entries(P.styleSet(style.textStyle)).every(([k,v])=>style[k]===v)?style.textStyle:'';
  }
  function specimen(canvas,state){
    const id=state.id,style=P.appearance(state.pages[id]);
    const {ink,accent,paper}=C.palette(state);
    const field=key();
    const layers=[];
    let height=570;
    function label(text,x,y,w,h,attributes){
      layers.push(P.layer('text','sample-'+layers.length,'',x,y,w,h,
        {...attributes,x,y,w,h,rotation:0,hidden:false,text,style:attributes.style==='echo'?'echo':'headline'}));
    }
    if(field==='set'){
      // Compare one month without the page's photos or layer positions.
      const month=id==='year'?'1':String(state.pageDates?.[id]?.month||id);
      height=1000;
      const year=P.baseline('year',{layout:'circle',...style}).layers.find(l=>l.id==='year');
      layers.push({...year,x:165,y:45,w:670,h:128,size:122,align:'center',text:'{year}',style:'headline',color:''});
      const sample=P.baseline(month,{layout:'photo',...style});
      const title=sample.layers.find(l=>l.id==='monthName');
      const grid=sample.layers.find(l=>l.kind==='grid');
      layers.push({...title,x:86,y:215,w:828,h:120,size:98,align:'center',text:'{Month}',color:''});
      layers.push({...grid,x:70,y:383,w:860,h:554,month:+month,design:'clean',showName:false,showWeek:true,dayScale:98});
    }else if(field==='paletteStyle'){
      const row=(x,w,color)=>layers.push(P.layer('shape','chip-'+x,'',x,443,w,127,{color}));
      label('{year}',95,95,810,252,{font:'didone',tracking:-5,color:ink});
      row(0,550,ink);row(550,250,accent);row(800,200,paper);
    }else if(field==='dateStyle'){
      height=855;
      const grid=P.baseline(id,{layout:'photo',...style}).layers.find(l=>l.kind==='grid');
      layers.push({...grid,x:65,y:46,w:870,h:770,showWeek:true,showName:true,compact:true,month:state.pageDates?.[id]?.month||+id||1});
    }else if(category==='fonts'){
      const sample=P.baseline(id,{layout:id==='year'?'circle':'album',...style});
      const text=sample.layers.find(l=>l.id===(id==='year'?'year':'monthName'));
      const grid=sample.layers.find(l=>l.kind==='grid');
      const face=field==='titleFace'?text.font:grid[P.faces[field]];
      const ko=state.language==='ko';
      const value={numberFace:'0123456789',weekdayFace:ko?'일 월 화 수 목 금 토':'S M T W T F S',
        monthFace:'{Month}',titleFace:ko?'기록  '+state.year:'Aa  '+state.year}[field];
      const size={numberFace:150,weekdayFace:105,monthFace:173,titleFace:194}[field];
      height=430;
      layers.push(P.layer('text','sample','',44,40,912,350,{text:value,font:face||'sans',size,
        weight:field==='numberFace'?grid.dayWeight:field==='titleFace'?text.weight:0}));
    }else{
      const annual=id==='year';
      const sample=P.baseline(id,{layout:annual?'circle':'photo',...style});
      const face=k=>sample.layers.find(l=>l.id===k);
      if(annual){
        label('{year}',140,74,720,220,face('year'));
        label('Memorial',235,350,530,123,face('caption'));
      }else{
        label('{mm}',122,150,259,257,face('month'));
        label('{Month}',453,111,411,149,face('monthName'));
        label('MEMORIAL',458,336,404,91,face('caption'));
      }
    }
    canvas.width=470;canvas.height=Math.round(height*.47);
    const page={...state.pages[id],layers};
    R.render(canvas,{...state,pages:{[id]:page},grain:false,events:[]},id,null,height);
  }

  function markSelection(){
    const value=selected(),hasChanges=Object.keys(changes).length>0;
    for(const b of host.children)b.setAttribute('aria-pressed',b.dataset.value===value);
    $('applyStyles').disabled=$('resetStylePreview').disabled=!hasChanges;
    $('styleSelection').textContent=choices()[value]??(category==='set'?'사용자 조합':'이전 저장본');
  }
  async function proof(){
    const job=++serial,state=preview(changes),id=state.id,page=state.pages[id];
    const h=C.height(page.layout),width=Math.round(1380*Math.min(1,1000/h));
    const hint=$('styleHint');
    const hidden=key()==='weekdayFace'?'showWeek':key()==='monthFace'?'showName':'';
    const override=category==='set'?Object.keys(P.faces).some(k=>page[k]):category==='textStyle'?page.titleFace:category==='dateStyle'&&
      (page.numberFace||page.weekdayFace||page.monthFace);
    hint.textContent=hidden&&!page.layers.some(l=>l.kind==='grid'&&!l.hidden&&l[hidden])?
      '이 페이지에는 '+(hidden==='showWeek'?'요일이':'표 안 월 이름이')+' 숨겨져 있어요.':
      state.autoPalette&&!project().autoPalette?'적용하면 페이지별 배색을 켜요.':
      override?'따로 지정한 글꼴이 우선 적용돼요.':'';
    const layout=page.variant==='berry'?'일러스트 앨범':page.layout==='signal'?(page.nine==='01'?'시그널 · 이탤릭':'시그널 · 코너 망점'):C.definition(C.design(page))?.[0]??P.examples[id==='year'?'year':'month'][page.layout];
    $('stylePage').textContent=state.year+'년 '+(id==='year'?'연간':(state.pageDates?.[id]?.month||id)+'월')+' · '+layout;
    sheet.setAttribute('aria-busy','true');
    try{
      const images=await imageFor(id,state);
      if(job!==serial||!dialog.open)return;
      sheet.width=width;sheet.height=Math.round(width*h/1000);
      R.render(sheet,state,id,images,undefined,true);
    }catch(error){
      if(job===serial){console.error(error);hint.textContent='미리보기를 불러오지 못했어요.'}
    }finally{
      if(job===serial)sheet.removeAttribute('aria-busy');
    }
  }

  function populate(){
    for(const b of tabs.children)b.setAttribute('aria-pressed',b.dataset.category===category);
    $('previewFontField').hidden=category!=='fonts';
    const list=document.createDocumentFragment();
    for(const [value,name] of Object.entries(choices())){
      const b=document.createElement('button'),caption=document.createElement('span');
      b.type='button';b.dataset.value=value;caption.textContent=name;
      const canvas=R.create(1,1);
      canvas.setAttribute('aria-hidden','true');
      const state=project();
      // Only metadata is needed for the common comparison frames. Do not
      // rebuild a photo-heavy page once per thumbnail.
      const pick=selection(value);
      const page={...initial,...changes,...pick};
      specimen(canvas,{...state,autoPalette:true,pages:{[state.id]:page}});
      b.append(canvas,caption);
      b.onclick=()=>{
        for(const [field,choice] of Object.entries(pick)){
          if(choice===initial[field])delete changes[field];
          else changes[field]=choice;
        }
        markSelection();proof();
      };
      b.ondblclick=()=>$('applyStyles').click();
      list.append(b);
    }
    host.replaceChildren(list);host.scrollTop=0;
    markSelection();proof();
  }
  for(const tab of tabs.children)tab.onclick=()=>{
    category=tab.dataset.category;populate();
  };
  target.onchange=populate;
  $('browseStyles').onclick=()=>{
    const state=project();
    initial=P.appearance(state.pages[state.id]);
    if(!state.autoPalette)initial.paletteStyle='classic';
    changes={};category='set';target.value='titleFace';
    dialog.showModal();populate();
  };
  $('originalStyle').onclick=()=>{
    const state=project();
    changes=P.appearance({layout:C.design(state.pages[state.id])});
    category='set';populate();
  };
  $('resetStylePreview').onclick=()=>{changes={};populate()};
  $('applyStyles').onclick=()=>{
    dialog.close();
    if(Object.keys(changes).length)apply(changes);
  };
  $('closeStyles').onclick=$('cancelStyles').onclick=()=>dialog.close();
  dialog.onclose=()=>{
    if(dialog.open)return;
    serial++;host.replaceChildren();sheet.width=sheet.height=1;
  };
}
