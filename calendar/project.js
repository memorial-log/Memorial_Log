// Calendar data and editable layout examples. Coordinates use a 1000-unit page.
const CalendarProject=(()=>{
  const ids=['year',...Array.from({length:12},(_,i)=>String(i+1))];
  const days=['일','월','화','수','목','금','토'];
  const colors=[
    ['잉크 블랙','#191919','#191919','#f5f2eb'],
    ['체리 레드','#191919','#b83129','#f5f2eb'],
    ['코발트','#163ab4','#163ab4','#f2f3ec'],
    ['세이지','#224b40','#c35a3c','#e9efdc'],
    ['로즈','#642539','#a13a55','#f9e3e8'],
    ['미드나잇','#f2efe6','#bfd3ff','#192437']
  ];
  const examples={
    year:{...CalendarCollection.labels('year'),photo:'파노라마'},
    month:{...Object.fromEntries(Object.entries(CalendarCollection.labels('month')).filter(([key])=>key!=='duo')),photo:'포토 저널',poster:'플라워',minimal:'그리드 노트'}
  };
  const fonts=Object.keys(CalendarType.fonts);
  const shapes={rect:'사각형',ellipse:'타원',triangle:'삼각형',star:'별',heart:'하트',spark:'반짝임',fade:'그라데이션',stripe:'사선 테이프',stamp:'우표',crease:'접는 선',
    halftone:'코너 망점',skyPrint:'하늘 · 망점',birds:'새 실루엣',postage:'우표 테두리',constellation:'별자리'};
  const designs={classic:'기본',clean:'모던',serif:'세리프',label:'월 이름 띠',planner:'다이어리',type:'타자기',strip:'가로 한 줄',
    vertical:'세로 한 줄',stripStart:'한 줄 · 1~12일',stripEnd:'한 줄 · 13일~말일',almanac:'작은 활자'};
  const {retired}=CalendarCollection;
  const validHex=v=>typeof v==='string'&&/^#[a-f0-9]{6}$/i.test(v);
  const lastDay=(year,month)=>new Date(Date.UTC(year,month,0)).getUTCDate();
  const validDate=(y,m,d)=>Number.isInteger(y)&&y>=1000&&y<=9999&&Number.isInteger(m)&&m>=1&&m<=12&&Number.isInteger(d)&&d>=1&&d<=lastDay(y,m);
  const clamp=(x,min,max)=>Math.max(min,Math.min(max,x));
  function layer(kind,id,name,x,y,w,h,props={}){
    const item={kind,id,name,x,y,w,h,rotation:0,opacity:100,hidden:false,locked:false,color:''};
    if(kind==='image')Object.assign(item,{...CalendarPhoto.fields,src:'',stock:'',filter:'original',fit:'cover',zoom:100,cropX:0,cropY:0});
    if(kind==='text')Object.assign(item,{text:'',font:'sans',size:38,align:'center',style:'plain'});
    if(kind==='shape')Object.assign(item,{shape:'rect',outline:0});
    if(kind==='grid')Object.assign(item,{month:0,compact:false,dayScale:100,showWeek:true,showName:false,lines:false});
    return Object.assign(item,CalendarType.fields(kind),props);
  }
  const birthNames=['카네이션','제비꽃','수선화','데이지','은방울꽃','장미','참제비고깔','양귀비','나팔꽃','코스모스','국화','페이퍼화이트 수선화'];
  const birthLabel=id=>id+'월 탄생화 · '+birthNames[Number(id)-1];
  function rawLayout(id,type,options={}){
    if(retired(type)||Object.hasOwn(CalendarCollection.entries,type))return CalendarCollection.layout(id,type,layer,true,options);
    const annual=id==='year',poster=type==='poster',minimal=!annual&&type==='minimal';
    if(annual&&type==='minimal')type='photo';
    const layers=[];
    function add(...args){const l=layer(...args);layers.push(l);return l}
    function text(key,name,value,x,y,w,h,font,size,align='center',style='plain'){
      return add('text',key,name,x,y,w,h,{text:value,font,size,align,style});
    }
    function title(key,name,value,x,y,w,h){
      text(key,name,value,x,y,w,h,'bold',h,'center',poster?'echo':'headline');
    }
    function burst(i,x,y,r,rotation){
      add('burst','burst-'+i,'별 장식 '+i,x-r,y-r,2*r,2*r,{rotation});
    }
    function grid(m,x,y,w,h){
      add('grid','grid-'+m,annual?m+'월 날짜표':'날짜표',x,y,w,h,
        {month:m,compact:annual,showName:annual,lines:minimal&&!annual});
    }
    function picture(...box){
      add('image','main','메인 이미지',...box,{stock:poster?'flower':annual?'stairs':'port',
        filter:poster?'ink':'original',fit:poster?'contain':'cover',hidden:minimal});
    }
    if(annual){
      if(poster){
        picture(538,150,448,1163);
        title('year','연도','{year}',44,48,510,275);
        add('orbit','orbit','타원 장식',47,272,510,38,{rotation:-6.47});
        burst(1,519,262,33,7.45);burst(2,629,205,38,-8.6);burst(3,902,1255,33,12.6);
        text('caption','대표 문구','The days unfold,\none petal at a time.',592,44,358,80,'italic',25);
        for(let i=0;i<12;i++)grid(i+1,45+i%2*253,369+Math.floor(i/2)*161,218,156);
      }else{
        picture(0,0,1000,416);
        title('year','연도','{year}',47,448,253,84);
        text('caption','대표 문구','The days unfold,\none petal at a time.',384,450,563,80,'italic',24,'right');
        add('shape','rule','구분선',48,570,904,1.6);
        for(let i=0;i<12;i++)grid(i+1,45+i%3*316,597+Math.floor(i/3)*180,272,168);
      }
    }else if(poster&&!options.legacyFlower){
      const split=478;
      add('shape','photoPaper','이미지 바탕',split,0,1000-split,CalendarCollection.height(type),{shape:'rect',color:'#e3ded4'});
      add('image','main','세로 이미지',split,0,1000-split,CalendarCollection.height(type),{stock:'flower',fit:'cover',filter:'original'});
      if(!options.previousFlower){
        Object.assign(text('year','연도','{year}',45,116,388,46,'prata',27),{tracking:36});
        text('monthName','월 이름','{Month}',28,167,422,107,'prata',76);
        add('image','birth',birthLabel(id),139,309,200,246,{stock:'birth'+id,fit:'contain',filter:'ink'});
        add('grid','grid-0','날짜표',32,597,414,382,{month:0,design:'clean',weekFont:'serif',
          dayFont:'prata',dayWeight:400,dayScale:86,sundayAccent:true});
        text('paragraph','본문','The days unfold,\none petal at a time.',49,1012,380,151,'italic',32);
        Object.assign(text('credit','하단 문구','MEMORIAL LOG',45,1270,388,42,'serif',15),{tracking:14});
        return {layout:type,layers};
      }
      title('month','월 숫자','{mm}',46,56,386,353);
      text('monthName','월 이름','{month}',46,472,280,54,'bold',40,'left');
      text('year','연도','{year}',332,473,100,52,'mono',32,'right');
      add('shape','rule','구분선',46,548,386,1.5);
      grid(0,32,584,414,415);
      burst(1,66,1090,22,0);
      text('paragraph','본문','The days unfold,\none petal at a time.',46,1130,386,135,'italic',32,'left');
    }else if(poster){
      picture(538,150,448,1163);
      title('month','월 숫자','{mm}',45,57,448,391);
      text('caption','대표 문구','',559,42,394,80,'italic',26,'center').hidden=true;
      burst(1,595,210,46,-7.4);burst(2,902,1255,33,12.6);burst(3,262,1192,69,10.3);
      text('monthName','월 이름','{month}',48,509,309,54,'bold',42,'left');
      text('year','연도','{year}',362,509,135,52,'mono',36,'right');
      add('shape','rule','구분선',48,583,449,1.6);
      grid(0,42,613,465,446);
    }else{
      picture(0,0,1000,minimal?304:698);
      title('month','월 숫자','{mm}',52,minimal?64:741,minimal?216:139,minimal?148:94);
      text('monthName','월 이름','{month}',minimal?300:215,minimal?153:781,276,48,'bold',minimal?31:24,'left');
      text('year','연도','{year}',747,minimal?138:760,204,64,'bold',44,'right');
      if(minimal)grid(0,50,267,900,851);
      else grid(0,123,874,754,375);
      text('caption','대표 문구','',132,minimal?1162:1250,737,minimal?134:66,'italic',minimal?30:20).hidden=true;
    }
    text('credit','하단 문구','MEMORIAL LOG',46,1341,355,38,'mono',15,'left');
    if(annual||!poster||options.legacyFlower)text('folio','하단 연월',annual?'JAN — DEC   /   {year}':'{mm}   /   {year}',595,1341,358,38,'mono',15,'right');
    return {layout:type,layers};
  }
  // A page owns its style choices. Older projects start with the combination
  // they were drawn with, without re-styling any of their saved layers.
  const collection={...CalendarCollection.styleOnly,...CalendarCollection.entries};
  // The frames are still editable. Only the original style presets are retired.
  const formerStyles=new Set(['chrome','album','mini','brew','berry']);
  const presetNames=Object.fromEntries(Object.entries(collection)
    .filter(([key])=>!formerStyles.has(key)).map(([k,v])=>[k,v[0]]));
  presetNames.signal='시그널 블루';
  const styles={
    textStyle:{...presetNames,poster:'플라워 · 잔상',photo:'기본 · 블랙'},
    dateStyle:{...presetNames,classic:'기본'},
    paletteStyle:{...presetNames,classic:'공통 배색'}
  };
  const faces={titleFace:'font',numberFace:'dayFont',weekdayFace:'weekFont',monthFace:'nameFont'};
  function styleSet(key){
    return {textStyle:key,dateStyle:Object.hasOwn(styles.dateStyle,key)?key:'classic',
      paletteStyle:Object.hasOwn(styles.paletteStyle,key)?key:'classic'};
  }
  function appearance(page,original=false){
    const type=CalendarCollection.design(page);
    const result={};
    for(const [key,names] of Object.entries(styles))
      result[key]=page[key]??(retired(type)||(original&&formerStyles.has(type))||Object.hasOwn(names,type)
        ?type:key==='textStyle'?'photo':'classic');
    for(const key of Object.keys(faces))result[key]=page[key]??'';
    return result;
  }
  const textKeys=['font',...CalendarType.typeKeys];
  function copyKeys(target,source,keys){
    for(const k of keys)target[k]=source[k];
  }
  // Use a corresponding title when a style has no matching layer (for
  // example an annual poster's year on a monthly sheet with only a month).
  function textSource(id,type){
    if(Object.hasOwn(CalendarCollection.styleOnly,type)){
      return l=>{
        const sample=layer('text',l.id,'',0,0,1,1);
        // On monthly sheets the small year acts as a secondary label.
        CalendarType.styleLayer(type,sample);
        if(id!=='year'&&l.id==='year')Object.assign(sample,{effect:'none',tracking:6});
        return sample;
      };
    }
    const mode=CalendarCollection.definition(type)?.[1],annual=mode?mode==='year':id==='year';
    const sample=rawLayout(annual?'year':'1',type,type==='blue'?{emblem:'orbit'}:{});
    const text=Object.fromEntries(sample.layers.filter(l=>l.kind==='text').map(l=>[l.id,l]));
    const title=annual?text.year:text.month||text.monthName||text.year;
    const note=text.credit||text.folio||text.caption||title;
    return l=>{
      if(l.id==='year'&&id==='year'&&!annual)return title;
      if(l.id==='monthName'&&annual)return text.year;
      return text[l.id]||(['credit','folio','year'].includes(l.id)?note:
        l.id==='sub'?text.caption||title:title);
    };
  }
  // Keep large decorative fills close to the paper so dates printed over them
  // remain legible when moving between light and dark palettes.
  function decoration(l,key){
    const [accent,paper]=CalendarCollection.styleDefinition(key)?.slice(3,5)??colors[1].slice(2);
    if(!['pink','pink2','tint','fold','film','window','shine'].includes(l.id))return accent;
    const mix=l.id==='tint'?.12:l.id.startsWith('pink')?.29:.42;
    return '#'+[1,3,5].map(i=>Math.round(parseInt(paper.slice(i,i+2),16)*(1-mix)+
      parseInt(accent.slice(i,i+2),16)*mix).toString(16).padStart(2,'0')).join('');
  }
  function baseline(id,page){
    const type=CalendarCollection.design(page);
    const legacyAlbum=type==='album'&&page.layers?.some(l=>l.id==='binding'||(l.id==='seal'&&!l.hidden));
    const base=rawLayout(id,type,legacyAlbum?{...page,legacyAlbum}:page);
    const a=appearance(page),native=appearance(base,true);
    const source=a.textStyle!==native.textStyle&&textSource(id,a.textStyle);
    const paletteText=a.paletteStyle!==native.paletteStyle&&a.paletteStyle!=='classic'&&textSource(id,a.paletteStyle);
    for(const l of base.layers){
      if(l.kind==='text'){
        if(source&&l.id!=='paragraph'){
          const sample=source(l);
          copyKeys(l,sample,textKeys);
          // The fit mode and the seven cuts belong to the frame.
          if(['headline','echo'].includes(l.style))l.style=sample.style==='echo'?'echo':'headline';
        }
        if(l.id!=='paragraph'&&a.paletteStyle!==native.paletteStyle)l.color=paletteText?paletteText(l).color:'';
      }else if(l.kind==='grid'){
        if(a.dateStyle!==native.dateStyle){
          Object.assign(l,CalendarType.fields('grid'));
          CalendarType.styleLayer(a.dateStyle,l);
          if(a.dateStyle==='classic')Object.assign(l,{nameFont:'sans',weekFont:'sans',dayFont:id==='year'?'mono':'sans',dayWeight:id==='year'?500:400});
        }
      }else{
        if(l.kind==='shape'&&l.color&&a.paletteStyle!==native.paletteStyle)l.color=decoration(l,a.paletteStyle);
        continue;
      }
      for(const [key,attr] of Object.entries(faces))if(a[key]&&Object.hasOwn(l,attr))l[attr]=a[key];
    }
    // The italic title is part of the second nine-frame composition.
    if(type==='signal'&&base.nine==='01'){
      const title=base.layers.find(l=>l.id==='monthName');
      if(title&&!title.slant)title.slant=-24;
    }
    return {...base,...a};
  }
  function layout(id,type,options={}){
    return baseline(id,CalendarCollection.settings(type,options));
  }
  const fresh=id=>layout(id,id==='year'?'circle':'album');
  // Apply only the requested properties in place on the existing layer stack.
  // This also works after moving, hiding, removing or adding elements.
  function restyle(id,page,changes){
    const before=baseline(id,page),after=baseline(id,{...page,...changes});
    const layers=page.layers.map(item=>{
      if(item.locked||!['text','grid','shape'].includes(item.kind))return item;
      const next=after.layers.find(l=>l.id===item.id&&l.kind===item.kind);
      if(!next)return item;
      const l={...item};
      if(l.kind==='text'){
        if('textStyle' in changes&&l.id!=='paragraph'){
          copyKeys(l,next,textKeys);
          if(['echo','headline'].includes(l.style)&&['echo','headline'].includes(next.style))l.style=next.style;
        }
      }else if(l.kind==='grid'&&'dateStyle' in changes)copyKeys(l,next,CalendarType.gridKeys);
      if('paletteStyle' in changes&&l.color===before.layers.find(v=>v.id===l.id)?.color)l.color=next.color;
      for(const [key,attr] of Object.entries(faces))if(key in changes&&Object.hasOwn(l,attr))l[attr]=next[attr];
      return l;
    });
    return {...page,...appearance(after),layers};
  }
  function defaults(){
    const now=new Date();
    return {edition:5,pageDates:{},autoPalette:true,year:now.getFullYear()+Number(now.getMonth()>=10),id:'year',view:'sheet',
      ink:colors[1][1],accent:colors[1][2],paper:colors[1][3],stand:'#22211f',binding:'#191b22',
      language:'en',week:0,anchor:null,dayColors:Array(7).fill(''),grain:true,events:[],
      pages:Object.fromEntries(ids.map(id=>[id,fresh(id)]))};
  }
  function applyExample(id,old,type,native=false){
    const settings=CalendarCollection.settings(type,type===CalendarCollection.design(old)?old:{});
    const next=baseline(id,native?settings:{...settings,...appearance(old)}),original=baseline(id,old);
    const oldHeight=CalendarCollection.height(old.layout),newHeight=CalendarCollection.height(type);
    for(const l of next.layers){
      const item=old.layers.find(o=>o.id===l.id),was=original.layers.find(o=>o.id===l.id);
      if(!item||item.kind!==l.kind)continue;
      if(!was){
        if(l.id==='paragraph')l.text=item.text;
        if(l.kind==='image'&&item.src)Object.assign(l,{...Object.fromEntries(Object.keys(CalendarPhoto.fields).map(k=>[k,item[k]])),src:item.src,cropX:item.cropX,cropY:item.cropY,zoom:item.zoom,filter:item.filter,hidden:false});
        continue;
      }
      const props=['color','opacity','locked','hidden'];
      if(l.border!==undefined&&was.border!==undefined)props.push('border');
      if(l.kind==='text')props.push('text','font','align','style','size',...CalendarType.typeKeys);
      if(l.kind==='grid'){
        props.push('dayScale','showWeek','showName','lines','compact',...CalendarType.gridKeys);
        // A split row represents part of a month. Don't carry that range to or
        // from a layout with one full date grid.
        if(next.layout===old.layout||![old.layout,next.layout].includes('corner'))props.push('design');
      }
      if(l.sundayAccent!==undefined&&was.sundayAccent!==undefined)props.push('sundayAccent');
      if(l.kind==='image'&&item.src){
        l.src=item.src;
        l.hidden=item.hidden&&(!was.hidden||l.hidden);
        for(const k of [...Object.keys(CalendarPhoto.fields),'filter','cropX','cropY','zoom','opacity','locked'])l[k]=item[k];
        if(item.fit!==was.fit)l.fit=item.fit;
        if(item.border!==undefined&&l.border!==undefined)l.border=item.border;
        continue;
      }
      for(const k of props)if(item[k]!==was[k])l[k]=item[k];
    }
    for(const l of old.layers){
      if(l.id.startsWith('user-')){
        const scale=Math.min(1,newHeight/l.h);
        const y=clamp((l.y+l.h/2)*newHeight/oldHeight-l.h*scale/2,0,newHeight-l.h*scale);
        next.layers.push(newHeight===oldHeight?l:{...l,x:l.x+(1-scale)*l.w/2,y,w:l.w*scale,h:l.h*scale});
      }
      else if(l.id==='paragraph'&&l.kind==='text'&&!next.layers.some(n=>n.id===l.id)){
        next.layers.push({...l,hidden:true});
      }
      else if(l.kind==='image'&&l.src&&!next.layers.some(n=>n.id===l.id)){
        next.layers.push({...l,hidden:true});
      }
    }
    return next;
  }
  // Move a month and its images together, retaining local edits, layer order and
  // deleted elements. Only the inset switch needs to add or remove layers.
  function arrange(id,page,changes){
    const before=baseline(id,page),after=baseline(id,{...page,...changes});
    if(page.layout==='signal'&&changes.nine){
      const layers=page.layers.filter(l=>!['sun','sky','birds','rule'].includes(l.id));
      const keys=['x','y','w','h','size','align','style','font',...CalendarType.typeKeys,...CalendarType.gridKeys];
      const result=layers.map(item=>{
        if(item.kind==='image'||item.locked)return item;
        const old=before.layers.find(l=>l.id===item.id),next=after.layers.find(l=>l.id===item.id);
        if(!old||!next)return item;
        const layer={...item};
        for(const key of keys)if(key in next&&item[key]===old[key])layer[key]=next[key];
        return layer;
      });
      const sun=after.layers.find(l=>l.id==='sun');
      if(sun)result.splice(result.findIndex(l=>l.id==='year'),0,sun);
      if(!result.some(l=>l.id==='paragraph')&&page.layers.some(l=>l.id==='sky'))result.push(after.layers.find(l=>l.id==='paragraph'));
      return {...after,layers:result};
    }
    if(page.layout==='blue'&&changes.emblem){
      const keys=new Set(['year','orbit','star-1','star-2','emblem']);
      const layers=page.layers.filter(l=>!keys.has(l.id));
      const old=page.layers.find(l=>l.id==='year');
      const group=after.layers.filter(l=>keys.has(l.id));
      if(old){
        const year=group.find(l=>l.id==='year');
        Object.assign(year,{text:old.text,hidden:old.hidden,opacity:old.opacity,color:old.color,locked:old.locked});
      }
      const index=page.layers.findIndex(l=>keys.has(l.id));
      layers.splice(Math.max(0,index),0,...group);
      return {...page,emblem:changes.emblem,layers};
    }
    const prior=new Map(before.layers.map(l=>[l.id,l]));
    const frames=new Map(after.layers.map(l=>[l.id,l]));
    const layers=[];
    for(const item of page.layers){
      const old=prior.get(item.id),next=frames.get(item.id);
      if(!old){if(!next)layers.push(item);continue}
      if(!next){
        if(item.kind==='image'&&item.src)layers.push({...item,hidden:true});
        continue;
      }
      const l={...item};
      for(const key of ['x','y'])l[key]+=next[key]-old[key];
      for(const key of ['w','h','showWeek','design'])if(next[key]!==old[key]&&l[key]===old[key])l[key]=next[key];
      layers.push(l);
    }
    for(const l of after.layers){
      if(prior.has(l.id))continue;
      const saved=page.layers.find(v=>v.id===l.id);
      if(saved?.src)for(const k of [...Object.keys(CalendarPhoto.fields),'src','zoom','cropX','cropY','opacity','locked','fit','filter'])l[k]=saved[k];
      const month=l.kind==='image'?Number(l.id.slice(6)):Number(l.id.slice(4))+1;
      const index=layers.findIndex(v=>v.id==='grid-'+month);
      layers.splice(index<0?layers.length:index,0,l);
    }
    return {...after,layers};
  }
  // Carry the chosen presets and any per-layer edits across different layouts.
  // Structural options (for example a split date range) stay with the frame.
  function monthStyle(source,target,sourceId,targetId,layoutOnly=false){
    const from=baseline(sourceId,source);
    const a=appearance(source),base=baseline(targetId,{...target,...a});
    const layers=target.layers.map(item=>{
      if(item.locked&&!layoutOnly)return item;
      const next=base.layers.find(l=>l.id===item.id&&l.kind===item.kind);
      if(!next)return item;
      const match=source.layers.find(l=>l.id===item.id&&l.kind===item.kind);
      const original=from.layers.find(l=>l.id===item.id&&l.kind===item.kind);
      const l={...item};
      const keys=l.kind==='text'?textKeys:l.kind==='grid'?CalendarType.gridKeys:[];
      for(const k of [...keys,'color']){
        if(match&&original&&match[k]!==original[k])l[k]=match[k];
        else l[k]=next[k];
      }
      if(l.kind==='text'&&['echo','headline'].includes(l.style)&&['echo','headline'].includes(next.style))l.style=next.style;
      return l;
    });
    return {...target,...a,layers};
  }
  // Reuse the frame geometry, never another month's uploaded photo.
  function monthLayout(source,target,sourceId,targetId,scope='both'){
    if(scope==='style')return monthStyle(source,target,sourceId,targetId);
    if(scope==='layout')source=monthStyle(target,source,targetId,sourceId,true);
    const photos=target.layers.filter(l=>l.kind==='image'&&l.src);
    const slots=source.layers.filter(l=>l.kind==='image');
    const remaining=new Set(photos);
    const matches=new Map();
    function assign(slot,photo){
      if(photo){matches.set(slot,photo);remaining.delete(photo)}
    }
    // Fill visible frames first. Match by ID before falling back to layer order
    // for extra images that were added independently on two pages.
    for(const hidden of [false,true]){
      const frames=slots.filter(l=>l.hidden===hidden);
      for(const slot of frames)assign(slot,photos.find(p=>remaining.has(p)&&p.id===slot.id));
      for(const slot of frames){
        if(matches.has(slot)||slot.id==='birth')continue;
        assign(slot,photos.find(p=>p.id!=='birth'&&remaining.has(p)&&p.hidden===hidden)||photos.find(p=>p.id!=='birth'&&remaining.has(p)));
      }
    }
    const layers=source.layers.map(item=>{
      const l={...item};
      if(l.kind==='image'){
        const photo=matches.get(item);
        l.src=photo?.src||'';
        for(const key of Object.keys(CalendarPhoto.fields))l[key]=(photo||CalendarPhoto.fields)[key];
        if(l.id==='birth'&&targetId){l.stock='birth'+targetId;l.name=birthLabel(targetId)}
        if(source.layout==='mini'&&targetId&&l.id==='main')l.stock='icon'+targetId;
        if(photo){
          Object.assign(l,{zoom:photo.zoom,cropX:photo.cropX,cropY:photo.cropY});
          if(scope==='layout')l.filter=photo.filter;
        }
        else if(item.src){
          const defaults=baseline(String(targetId||sourceId),source).layers.find(o=>o.id===l.id);
          l.zoom=defaults?.zoom??100;l.cropX=defaults?.cropX??0;l.cropY=defaults?.cropY??0;
        }
      }else if(l.kind==='grid'&&l.month===Number(sourceId)){
        l.month=0;
      }else if(l.id==='caption'&&l.kind==='text'){
        const caption=target.layers.find(t=>t.id==='caption'&&t.kind==='text');
        const base=baseline(String(targetId||sourceId),target).layers.find(t=>t.id==='caption');
        if(caption?.text&&caption.text!==base?.text){
          if(!l.text)l.hidden=caption.hidden;
          l.text=caption.text;
        }
      }
      return l;
    });
    // Keep any surplus photos recoverable when the new layout has fewer frames.
    for(const photo of remaining){
      const id=layers.some(l=>l.id===photo.id)?'user-'+crypto.randomUUID():photo.id;
      layers.push({...photo,id,hidden:true});
    }
    return {...source,layers};
  }
  function copy(state){
    return {...state,anchor:state.anchor&&{...state.anchor},dayColors:[...state.dayColors],
      events:state.events.map(e=>({...e})),
      pages:Object.fromEntries(ids.map(id=>[id,{...state.pages[id],layers:state.pages[id].layers.map(l=>({...l}))}]))};
  }
  // Convert page records made before free placement. Cover pages are retired.
  function fromLegacy(data,id){
    const old=data.pages[id];
    const page=rawLayout(id,old.layout);
    for(const l of page.layers){
      if(l.id==='main'){
        Object.assign(l,{src:old.src,hidden:!old.photo,fit:old.fit,filter:old.filter,
          zoom:old.zoom,cropX:old.x,cropY:old.y});
        if(data.edition===2&&!l.src&&l.stock==='flower'){l.fit='contain';l.filter='ink'}
      }else if(l.id==='caption'){
        if(data.edition!==2||old.caption!=='A year by the sea')l.text=old.caption;
        l.hidden=!old.copy||!l.text;
      }else if(l.id==='credit'){l.text=data.credit;l.hidden=!old.copy}
      else if(l.id==='folio')l.hidden=!old.copy;
      else if(l.kind==='grid'||l.id==='rule')l.hidden=!old.grid;
      else if(l.kind==='burst'||l.kind==='orbit')l.hidden=!old.ornament;
      else {
        l.hidden=!old.title;
        if(l.style==='echo'||l.style==='headline')l.font=data.edition===2&&data.font==='serif'?'bold':data.font;
      }
    }
    return page;
  }
  function check(condition){if(!condition)throw Error('Invalid calendar project')}
  function parseLayer(obj,oldDefaults){
    check(['image','grid','text','shape','orbit','burst'].includes(obj.kind));
    check(/^[a-zA-Z0-9-]{1,60}$/.test(obj.id)&&typeof obj.id==='string');
    check(typeof obj.name==='string'&&obj.name.length<=80);
    const l=layer(obj.kind,obj.id,obj.name,0,0,1,1);
    for(const key of Object.keys(l)){
      if(obj[key]===undefined&&(Object.hasOwn(CalendarType.fields(l.kind),key)||(l.kind==='image'&&Object.hasOwn(CalendarPhoto.fields,key))))continue;
      check(typeof obj[key]===typeof l[key]);
      if(typeof l[key]==='number')check(Number.isFinite(obj[key])&&Math.abs(obj[key])<=10000);
      l[key]=obj[key];
    }
    check(CalendarType.valid(l));
    check(l.w>0&&l.h>0&&l.opacity>=0&&l.opacity<=100&&(!l.color||validHex(l.color)));
    if(l.kind==='text')check(l.text.length<=1000&&fonts.includes(l.font)&&l.size>0&&l.size<=1500&&
      ['plain','headline','echo','chrome','panels'].includes(l.style)&&['left','center','right'].includes(l.align));
    if(l.kind==='image')check(CalendarPhoto.valid(l)&&['','flower','stairs',...CalendarCollection.samples].includes(l.stock)&&['original','mono','ink','red'].includes(l.filter)&&
      ['contain','cover'].includes(l.fit)&&l.zoom>0&&l.zoom<=400&&(!l.src||/^data:image\/(png|jpeg|webp);base64,/.test(l.src)));
    if(l.kind==='image'&&obj.motif!==undefined){
      check(Number.isInteger(obj.motif)&&obj.motif>=1&&obj.motif<=9);
      check(Number.isFinite(obj.border)&&obj.border>=0&&obj.border<=12);
      l.motif=obj.motif;l.border=obj.border;
    }
    // Earlier drafts kept the birds in a full-width utility pole illustration.
    if(l.kind==='shape'&&l.shape==='powerLines'){
      const a=l.rotation*Math.PI/180,dx=-.346*l.w,dy=-.05*l.h;
      l.x+=.45*l.w+dx*Math.cos(a)-dy*Math.sin(a);
      l.y+=.31*l.h+dx*Math.sin(a)+dy*Math.cos(a);
      l.w*=.1;l.h*=.38;l.shape='birds';l.name=shapes.birds;
      if(l.id==='wires')l.id='birds';
    }
    if(l.kind==='shape')check(Object.hasOwn(shapes,l.shape)&&l.outline>=0);
    if(l.kind==='shape'&&obj.role==='paper')l.role='paper';
    if(l.kind==='grid'&&obj.design!==undefined){check(['proof','columns'].includes(obj.design)||Object.hasOwn(designs,obj.design));l.design=obj.design}
    if(l.kind==='grid'&&obj.sundayAccent!==undefined){check(typeof obj.sundayAccent==='boolean');l.sundayAccent=obj.sundayAccent}
    if(l.kind==='grid')check(Number.isInteger(l.month)&&l.month>=0&&l.month<=12&&l.dayScale>=25&&l.dayScale<=250);
    // Upgrade only untouched typography from the first collection. Keep custom text,
    // font choices, colors, positions and imported images on the user's layer.
    if(oldDefaults&&Object.keys(CalendarType.fields(l.kind)).every(k=>obj[k]===undefined)){
      const original=oldDefaults.layers.find(v=>v.kind===l.kind&&v.id===l.id);
      const test=l.kind==='text'?['font','style','size']:['design','compact','dayScale'];
      if(original&&(l.kind==='grid'||l.kind==='text')&&test.every(k=>l[k]===original[k]))
        CalendarType.styleLayer(CalendarCollection.design(oldDefaults),l);
    }
    return l;
  }
  // Edition 4 used three different portrait ratios. Reflow untouched frames
  // and keep edits relative to their original anchors when reading old saves.
  const previousFrames={
    mini:{top:[56,58,888,5],monthName:[57,99,739,108],year:[806,115,137,81],main:[65,277,870,815],
      divide:[58,1153,884,6],'grid-0':[53,1200,894,561],base:[56,1819,888,4],month:[56,1864,110,78],credit:[397,1881,551,47]},
    corner:{main:[42,384,814,1000*3508/2120-384],monthName:[111,224,464,86],'grid-0':[85,80,826,82],'grid-end':[279,879,1280,82]},
    brew:{sealGround:[393,108,214,214],sealRing:[393,108,214,214],bean:[419,139,162,155],
      monthName:[152,415,696,86],'grid-0':[230,548,540,325],main:[76,931,848,591]}
  };
  function resizeSavedPage(id,page){
    const type=page.layout,h=CalendarCollection.height(type);
    if(type==='panels'){
      const old=1000*3508/3200;
      for(const l of page.layers){
        if((l.id==='main'||l.shape==='crease')&&l.y===0&&l.h===old)l.h=h;
        else l.y+=(h-old)/2;
      }
      return;
    }
    const frames=previousFrames[type];
    if(!frames)return;
    const ratio=h/(type==='mini'?2000:1000*3508/2120);
    const updated=baseline(id,page);
    for(const l of page.layers){
      const box=frames[l.id],frame=updated.layers.find(v=>v.id===l.id&&v.kind===l.kind);
      if(box&&frame){
        const [x,y,w,height]=box;
        l.x=frame.x+l.x-x;l.y=frame.y+(l.y-y)*ratio;
        l.w=frame.w*(l.w/w);l.h=frame.h*(l.h/height);
        if(l.kind==='text'&&l.size===height)l.size=frame.size;
      }else{
        // Preserve aspect ratios on free layers, including extra pictures.
        l.x+=l.w*(1-ratio)/2;l.y*=ratio;l.w*=ratio;l.h*=ratio;
        if(l.kind==='text')l.size*=ratio;
      }
    }
  }
  function validate(data){
    const result=defaults(),legacy=!data.edition||data.edition<4;
    check([undefined,2,3,4,5].includes(data.edition)&&validDate(data.year,1,1));
    result.autoPalette=data.autoPalette!==false;
    check(ids.includes(data.id)||(legacy&&data.id==='cover'));
    result.id=ids.includes(data.id)?data.id:'year';result.year=data.year;result.attribution=MemorialCredit.clean(data.attribution);
    for(const id of ids.slice(1)){
      const d=data.pageDates?.[id];
      if(!d)continue;
      check(Number.isInteger(d.day)&&d.day>=0&&validDate(result.year,d.month,d.day||1));
      result.pageDates[id]={month:d.month,day:d.day};
    }
    if(data.binding!==undefined){check(validHex(data.binding));result.binding=data.binding}
    check(['sheet','desk'].includes(data.view)&&['ko','en'].includes(data.language)&&[0,1].includes(data.week));
    for(const key of ['language','week','view','grain']){
      check(typeof data[key]===typeof result[key]);result[key]=data[key];
    }
    for(const [key,old] of Object.entries({ink:'#132b57',accent:'#3568ba',paper:'#f6f7f3',stand:'#243453'})){
      check(validHex(data[key]));if(data.edition!==2||data[key]!==old)result[key]=data[key];
    }
    if(legacy){
      if(data.weekend)result.dayColors[0]=result.dayColors[6]=result.accent;
    }else{
      check(Array.isArray(data.dayColors)&&data.dayColors.length===7&&data.dayColors.every(v=>v===''||validHex(v)));
      result.dayColors=[...data.dayColors];
      if(data.anchor){
        const {month,day,weekday}=data.anchor;
        check(validDate(result.year,month,day)&&Number.isInteger(weekday)&&weekday>=0&&weekday<7);
        result.anchor={month,day,weekday};
      }
    }
    const events=legacy?data.marks.map(date=>({date,name:'',color:''})):data.events;
    check(Array.isArray(events));
    result.events=events.map(({date,name,color})=>{
      check(typeof date==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(date)&&validDate(...date.split('-').map(Number)));
      check(typeof name==='string'&&name.length<=36&&(color===''||validHex(color)));
      return {date,name,color};
    });
    for(const id of ids){
      const page=legacy?fromLegacy(data,id):data.pages[id];
      // Old JSON used one layout ID per style. Retain its layer stack verbatim,
      // including hand-placed content from the discontinued annual type layout.
      const type=id==='year'&&page.layout==='minimal'?'photo':CalendarCollection.design(page);
      check(typeof type==='string'&&typeof page.layout==='string');
      const settings=CalendarCollection.settings(type,page);
      if(type==='blue'){
        if(page.emblem===undefined)settings.emblem='orbit';
        check(['orbit','stars','postage'].includes(settings.emblem));
      }
      check((id==='year'?settings.layout==='poster':(settings.layout==='duo'||retired(settings.layout)))||Object.hasOwn(examples[id==='year'?'year':'month'],settings.layout));
      if(page.variant!==undefined)check(page.layout===settings.layout&&page.variant===settings.variant);
      if(settings.layout==='circle')check(['around','rows'].includes(settings.order)&&typeof settings.insets==='boolean');
      if(settings.layout==='signal')check(['01','03'].includes(settings.nine));
      if(settings.layout==='album')check(['left','right'].includes(settings.side));
      check(Array.isArray(page.layers)&&new Set(page.layers.map(l=>l.id)).size===page.layers.length);
      const oldDefaults=(retired(type)||Object.hasOwn(CalendarCollection.entries,type))&&page.layers.some(l=>
        l.kind==='text'&&l.effect===undefined||l.kind==='grid'&&l.dayFont===undefined)
        ?CalendarCollection.layout(id,type,layer,false,settings):null;
      const a=appearance({...page,...settings},true);
      for(const [key,names] of Object.entries(styles))check(typeof a[key]==='string'&&
        (retired(a[key])||formerStyles.has(a[key])||Object.hasOwn(names,a[key])));
      for(const key of Object.keys(faces))check(a[key]===''||fonts.includes(a[key]));
      result.pages[id]={...settings,...a,layers:page.layers.map(l=>parseLayer(l,oldDefaults))};
      if(a.textStyle==='circle'){
        const caption=result.pages[id].layers.find(l=>l.id==='caption'&&l.kind==='text');
        if(caption?.effect==='script'&&caption.effectColor==='#b3343d'&&caption.font==='bodoni'
           &&caption.slant===-16&&caption.tracking===-5&&!caption.locked)caption.effect='spark';
      }
      if(data.edition===4)resizeSavedPage(id,result.pages[id]);
      if(type==='poster'&&id!=='year'&&result.pages[id].layers.some(l=>l.id==='burst-1')){
        const page=result.pages[id],legacyFlower=page.layers.some(l=>l.id==='burst-3');
        const old=baseline(id,{...page,legacyFlower,previousFlower:true}).layers;
        if(page.layers.length===old.length&&page.layers.every((l,i)=>l.id===old[i].id&&
          ((!legacyFlower&&l.id==='main')||Object.keys({...l,...old[i]}).every(k=>l[k]===old[i][k])))){
          const next=baseline(id,page);
          if(!legacyFlower)Object.assign(next.layers.find(l=>l.id==='main'),page.layers.find(l=>l.id==='main'));
          result.pages[id]=next;
        }
      }
      if(type==='corner'){
        const page=result.pages[id],layers=page.layers;
        if(layers.length===4&&layers.some(l=>l.id==='grid-end')){
          const old=baseline(id,{...page,legacyCorner:true}).layers;
          if(layers.every((l,i)=>Object.keys({...old[i],...l}).every(k=>old[i][k]===l[k])))
            result.pages[id]=baseline(id,page);
        }
      }
      if(type==='cafe'){
        const original={caption:'Café   /   Stereo',credit:'M E M O R I A L    L O G    /    C A F É'};
        const defaults=baseline(id,result.pages[id]).layers;
        for(const l of result.pages[id].layers){
          if(l.kind!=='text'||l.locked)continue;
          if(l.text!==original[l.id]&&!(l.id==='caption'&&l.text==='봇 / 페르소나'))continue;
          const preset=defaults.find(v=>v.id===l.id);
          l.text=preset.text;
          if(l.id==='caption'&&l.name==='카페 이름')l.name=preset.name;
        }
      }
      if(type==='strip'){
        const page=result.pages[id],layers=page.layers;
        const caption=layers.find(l=>l.id==='caption'&&l.kind==='text');
        if(caption?.text==='TRACK  {mm}   /   LIVE SESSION'&&!caption.locked)
          caption.text=baseline(id,page).layers.find(l=>l.id==='caption').text;
        const boxes={film:[0,0,1000,566],main:[0,0,1000,566],monthName:[40,579,440,40],caption:[523,592,432,22],'grid-0':[37,625,926,55]};
        if(layers.length===5&&layers.every(l=>!l.locked&&!l.rotation&&boxes[l.id]?.every((n,i)=>n===[l.x,l.y,l.w,l.h][i]))){
          const frames=baseline(id,page).layers;
          for(const l of layers){
            const {x,y,w,h,cropY}=frames.find(f=>f.id===l.id);
            Object.assign(l,{x,y,w,h});
            if(l.id==='main'&&!l.src&&l.cropY===29)l.cropY=cropY;
          }
        }
      }
      if(type==='album'&&result.pages[id].layers.some(l=>l.id==='binding')){
        const saved=result.pages[id],original=baseline(id,saved);
        // Only replace stock spreads. Keep custom crops, text and decorations intact.
        if(saved.layers.length===original.layers.length&&saved.layers.every((l,i)=>{
          const ref=original.layers[i];
          return Object.keys({...ref,...l}).every(k=>ref[k]===l[k]);
        })){
          result.pages[id]=baseline(id,{...saved,layers:[]});
        }
      }
      // Reflow only untouched center posters from before the paragraph layer.
      if(id==='year'&&type==='circle'){
        const list=result.pages[id].layers;
        const main=list.find(l=>l.id==='main'),caption=list.find(l=>l.id==='caption');
        if(main?.y===338&&main.h===663&&caption?.y===1039&&caption.h===77&&
           !main.locked&&!caption.locked&&!list.some(l=>l.id==='paragraph'||l.id.startsWith('user-'))){
          const fresh=baseline(id,result.pages[id]).layers;
          main.y=fresh.find(l=>l.id==='main').y;
          const title=fresh.find(l=>l.id==='caption');
          caption.y=title.y;caption.h=title.h;
          if(caption.size===65)caption.size=title.size;
          list.splice(list.indexOf(caption)+1,0,fresh.find(l=>l.id==='paragraph'));
        }
      }
    }
    return result;
  }
  return {ids,days,fonts,colors,shapes,designs,examples,styles,styleSet,faces,appearance,restyle,layer,layout,defaults,fresh,baseline,applyExample,arrange,monthLayout,validate,copy,validHex,lastDay,clamp};
})();

