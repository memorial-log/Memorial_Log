// Calendar booklets and poster layouts. All art slots accept user images.
const CalendarCollection=(()=>{
  const entries={
    chrome: ['크롬 스타','year','#17171b','#484555','#fffeff'],
    collage:['투어 콜라주','year','#171719','#e7709b','#fffaf6'],
    circle: ['센터 포스터','year','#17191c','#c22e33','#faf9f6'],
    blue:   ['블루 스티커','year','#173493','#3b70d3','#fbfcff'],
    tulipRed:['플라워 · 루주','year','#151310','#c71a25','#fcf8ef'],
    tulipNight:['플라워 · 녹턴','year','#fff9eb','#acdaff','#101014'],
    tulipBlue:['플라워 · 코발트','year','#12121a','#1422ed','#ffffff'],
    album:  ['트윈 앨범','month','#41304b','#963f6e','#fac5d2','wide'],
    duo:    ['스프링 다이어리','month','#192238','#2e499f','#fffefb','wide'],
    strip:  ['파노라마','month','#212027','#ba3155','#fffdfa','wide'],
    signal: ['시그널','month','#171bea','#484eff','#ffffff','wide'],
    cafe:   ['나이트 카페','month','#f7f8fa','#82e6ee','#192433'],
    berry:  ['딸기 수채화','month','#542d40','#cf5278','#fffaf2','wide'],
    mini:   ['미니 프린트','month','#144293','#e32a29','#fff8ed'],
    corner: ['코너 포스터','month','#311e17','#b64c23','#f2dfbf'],
    brew:   ['커피 브레이크','month','#311e17','#b64c23','#f2dfbf']
  };
  // These presets have no sheet dimensions or layer positions.
  const styleOnly={orbit:['실버 오빗',null,'#eceaf1','#bcb9cf','#09090c']};
  // Old saves can keep their inks and typography without listing retired presets.
  const archived={
    panels:['이전 저장본','month','#101010','#c43820','#fcfcfa'],
    proof:['이전 저장본','month','#104d8b','#eb3823','#f8f3ea']
  };
  const retired=type=>Object.hasOwn(archived,type);
  const definition=type=>retired(type)?archived[type]:entries[type];
  const styleDefinition=key=>styleOnly[key]||definition(key);
  // Only the lead design of each family is a layout in the gallery.
  const families={circle:['circle','chrome','collage'],album:['album','berry']};
  const parentOf=new Map(Object.entries(families).flatMap(([base,keys])=>keys.map(k=>[k,base])));
  const base=type=>parentOf.get(type)||type;
  const design=page=>page.variant||page.layout;
  const labels=mode=>Object.fromEntries(Object.entries(entries).filter(([k,v])=>v[1]===mode&&base(k)===k).map(([k,v])=>[k,v[0]]));
  function settings(type,options={}){
    const layout=base(type);
    if(layout==='signal')return {layout,nine:options.nine??'03'};
    if(layout==='blue')return {layout,emblem:options.emblem??'postage'};
    if(layout==='circle')return {layout,variant:type,order:options.order??(type==='circle'?'around':'rows'),
      insets:options.insets??(type==='collage')};
    if(layout==='album')return {layout,variant:type,side:options.side??(type==='berry'?'left':'right')};
    return {layout};
  }
  const museumArt={"band":0,"guitar":4,"vocal":3,"berry":5,"barista":22,"listener":6,"bean":7,"pourOver":2,"port":23,"ensemble":1,"shore":9,"lesson":20,"garden":12,"icon1":17,"icon2":13,"icon3":14,"icon4":16,"icon5":12,"icon6":11,"icon7":10,"icon8":9,"icon9":8,"icon10":18,"icon11":21,"icon12":19};
  const flowers=['tulipRed','tulipNight','tulipBlue'];
  const birthFlowers=Array.from({length:12},(_,i)=>'birth'+(i+1));
  const samples=[...birthFlowers,...flowers,...Object.keys(museumArt)];
  const H=3508/2480*1000;
  const signalSlots=['main',...Array.from({length:8},(_,i)=>'photo-'+(i+2))];
  const wide=type=>definition(type)?.[5]==='wide';
  const height=type=>wide(type)?1000*2480/3508:H;
  function palette(s,id=s.id){
    const page=s.pages[id],preset=styleDefinition(page.paletteStyle??design(page));
    if(!s.autoPalette||!preset)return {ink:s.ink,accent:s.accent,paper:s.paper};
    return {ink:preset[2],accent:preset[3],paper:preset[4]};
  }
  function layout(id,type,layer,styled=true,options={}){
    const page=settings(type,options);
    const annual=id==='year',layers=[],m=+id;
    const add=(kind,key,label,x,y,w,h,props={})=>{
      const l=layer(kind,key,label,x,y,w,h,props);layers.push(l);return l
    };
    const text=(key,label,value,x,y,w,h,size,font='bold',align='center',color='')=>
      add('text',key,label,x,y,w,h,{text:value,font,align,size,color});
    const head=(key,label,value,x,y,w,h,font='bold',style='headline',color='')=>
      add('text',key,label,x,y,w,h,{text:value,font,style,color,size:h});
    const photo=(key,name,stock,x,y,w,h,filter='original',fit='contain')=>
      add('image',key,name,x,y,w,h,{stock,filter,fit});
    const shape=(key,name,x,y,w,h,kind='rect',color='',outline=0)=>
      add('shape',key,name,x,y,w,h,{shape:kind,color,outline});
    const line=(key,x,y,w,h=1,color='')=>shape(key,'구분선',x,y,w,h,'rect',color);
    const star=(i,x,y,r,angle=0,color='')=>{
      const a=shape('star-'+i,'별 '+i,x-r,y-r,2*r,2*r,'spark',color);a.rotation=angle;return a;
    };
    const cal=(num,x,y,w,h,design='clean',props={})=>
      add('grid','grid-'+num,annual?num+'월 날짜표':'날짜표',x,y,w,h,
        {month:num,design,compact:annual,showName:annual,...props});
    const stamp=(key,name,label,x,y,w,h,color='')=>text(key,name,label,x,y,w,h,h*.78,'mono','center',color);
    const year=(x,y,w,h,font,style)=>head('year','연도','{year}',x,y,w,h,font,style);
    const label=(x,y,w,h)=>text('monthName','월 이름','{month}',x,y,w,h,h*.8);
    const badge=(key,x,y,w,h,color='')=>shape(key,'테두리',x,y,w,h,'rect',color,2);
    const notation=(x,y,w,h)=>text('folio','연월','{year}   /   {mm}',x,y,w,h,h*.75,'mono','right');
    // Keep date, title strip and artwork keyed to their month, regardless of reading order.
    function posterMonths(){
      const circle=type==='circle',tour=type==='collage';
      const spots=circle
        ?[[0,0],[0,1],[0,2],[0,3],[0,4],[1,4],[2,4],[3,4],[3,3],[3,2],[3,1],[3,0]]
        :[[0,0],[0,1],[0,2],[0,3],[1,3],[2,3],[3,3],[3,2],[3,1],[3,0],[2,0],[1,0]];
      if(page.order==='rows')spots.sort(([a,b],[c,d])=>b-d||a-c);
      const list=['icon10','icon8','vocal','icon1','guitar','icon2','icon7','barista','icon12','icon9','icon11','icon3'];
      const [left,top,dx,dy,w,h]=circle?[39,43,240,271,202,233]:tour?[43,263,234,273,211,252]:[44,287,235,247,207,213];
      spots.forEach(([col,row],i)=>{
        const x=left+dx*col,y=top+dy*row;
        if(!page.insets){
          cal(i+1,x,y,w,h,circle?'serif':'clean',{showWeek:!circle});
          return;
        }
        const offset=Math.round(h*90/252),gridH=h-offset;
        const im=photo('photo-'+(i+1),(i+1)+'월 사진',list[i],x+Math.round((w-124)/2),y,124,offset+4,'mono');
        im.rotation=i%2?-7:7;
        shape('tag-'+i,(i+1)+'월 제목 띠',x,y+offset-1,w,Math.ceil(gridH*.16)+1);
        cal(i+1,x,y+offset,w,gridH,'label',{showWeek:false});
      });
    }
    if(flowers.includes(type)){
      const red=type==='tulipRed',night=type==='tulipNight';
      const quote='The days unfold,\none petal at a time.';
      if(red){
        photo('main','레드 튤립',type,2,-25,480,1440);
        year(194,18,783,312,'didone');
        text('paragraph','문단',quote,150,1120,295,193,28,'italic','left');
      }else if(night){
        Object.assign(photo('main','아이보리 튤립',type,-81,37,1058,529),{rotation:-7,opacity:82});
        year(83,461,810,209,'didone');
        text('paragraph','문단',quote,38,1,270,104,24,'italic','left');
        star(1,899,77,35,0,'#acdaff');star(2,231,139,16,0,'#acdaff');star(3,892,598,24,0,'#acdaff');
      }else{
        photo('main','코발트 튤립',type,504,348,565,1130,'red');
        year(551,16,434,479,'bold');
        text('paragraph','문단',quote,36,14,440,106,22,'mono','left','#1422ed');
      }
      for(let i=0;i<12;i++){
        const col=i%2,row=Math.floor(i/2);
        if(night)cal(i+1,45+i%3*315,700+Math.floor(i/3)*168,273,161);
        else if(red)cal(i+1,484+col*253,359+row*172,226,161);
        else cal(i+1,29+col*242,147+row*201,216,179);
      }
      text('credit','크레딧','MEMORIAL LOG',red?150:37,1369,240,27,14,'mono','left');
    }else if(type==='chrome'){
      year(230,61,540,151,'bold','chrome');
      star(1,122,123,61,-14);star(2,179,72,23,-10);star(3,884,130,72,11);star(4,815,70,22,11);
      text('caption','제목','S O U N D   C H E C K',310,228,380,26,21,'mono');
      photo('main','메인 이미지','garden',254,528,492,467,'mono');
      line('stage',252,994,496,3);
      posterMonths();
      line('foot',45,1289,910,2);
      photo('leftSeal','왼쪽 도판','icon1',48,1307,88,78,'mono');
      photo('rightSeal','오른쪽 도판','icon10',861,1313,90,68,'mono');
      stamp('credit','하단 문구','MEMORIAL LOG   ☆   LIVE ARCHIVE   /   {year}',174,1330,652,27);
    }else if(type==='collage'){
      const pink='#f9bbd0';
      shape('pink','분홍 별',725,-114,403,413,'star',pink).rotation=20;
      shape('pink2','분홍 별',-146,927,375,427,'star',pink).rotation=-21;
      head('caption','제목','STEREO',242,42,516,81,'bold','headline');
      year(314,145,372,105);
      photo('main','메인 이미지','band',259,514,482,486,'mono','cover');
      stamp('credit','밴드 문구','✦  ON TOUR  ✦',320,1004,360,34);
      posterMonths();
      line('foot',42,1361,916,2);
      stamp('folio','하단 문구','MEMORIAL LOG     ★     JANUARY — DECEMBER     ★     {year}',45,1371,910,22);
    }else if(type==='circle'){
      year(296,60,408,124,'batang');
      photo('main','중앙 이미지','ensemble',253,238,494,663,'original','cover');
      text('caption','대표 문구','Side by side',266,917,468,60,52,'italic');
      const body=text('paragraph','본문','그해 여름, 우리는 이어폰을 한쪽씩 나눠 끼고\n막차가 올 때까지 같은 곡을 돌려 들었다.\n지금도 첫 소절이 흐르면 그 정류장에 서 있다.',263,990,474,108,19,'gothic');
      body.weight=400;
      posterMonths();
    }else if(type==='blue'){
      if(page.emblem==='orbit'){
        year(370,42,260,76,'serif');
        add('orbit','orbit','연도 궤도',312,20,376,120,{rotation:-5});
        star(1,705,57,25,-8);star(2,300,106,15);
      }else if(page.emblem==='stars'){
        shape('emblem','별자리',250,40,500,80,'constellation');
        year(381,40.5,238,79,'didone');
      }else{
        shape('emblem','우표 테두리',347,25,306,112,'postage');
        year(406,48,188,66,'prata');
      }
      for(let i=0;i<12;i++){
        const x=50+i%3*317,y=159+Math.floor(i/3)*304;
        photo('photo-'+(i+1),(i+1)+'월 스티커','icon'+(i+1),x+45,y,175,124);
        cal(i+1,x,y+132,263,151,'clean',{showWeek:false});
      }
      stamp('credit','하단 문구','COLLECTION OF LITTLE THINGS     •     MEMORIAL LOG',75,1372,850,19);
    }else if(type==='album'&&!options.legacyAlbum){
      photo('main','메인 이미지','lesson',500,0,500,height(type),'original','cover');
      text('monthName','월 이름','{Month}',52,47,308,97,75,'didone','left');
      text('year','연도','{year}',365,86,80,32,20,'sans','right');
      cal(0,35,197,430,295,'clean',{dayScale:86});
      text('paragraph','본문','I kept the sound of that summer\non the last track of the tape.',55,546,390,98,19,'italic','left');
    }else if(type==='album'){
      shape('binding','제본 테이프',0,0,19,707,'stripe','#167780');
      line('fold',490,0,1.5,707,'#ea9fb7');
      text('monthName','월 이름','{Month}',56,63,349,74,64,'italic','left','#226c80').rotation=-6;
      head('month','월 숫자','{m}',329,168,103,149,'serif','headline','#227884');
      shape('stamp','소인 테두리',73,164,180,146,'stamp','#bb5a81',2).rotation=-7;
      photo('seal','우표 그림','icon2',92,183,144,105,'ink').rotation=-7;
      stamp('year','연도','{year}',325,325,110,22);
      cal(0,55,374,387,277,'type',{dayScale:91});
      head('caption','포스터 제목','SOUND',520,40,448,114,'serif');
      star(1,554,166,70,18,'#8db5dc');
      star(2,879,187,46,12,'#f9ed96');
      photo('main','메인 이미지','band',504,125,484,508,'original','cover');
      head('sub','하단 제목','WAVE',706,579,266,90,'serif','headline','#18677c');
      stamp('credit','하단 문구','MEMORIAL LOG   /   {mm}',506,652,178,18);
    }else if(type==='duo'){
      photo('main','왼쪽 일러스트','guitar',15,25,232,323);
      head('month','월 숫자','{mm}',259,42,127,83);
      text('monthName','월 이름','{Month}',410,66,300,56,46,'italic','left');
      notation(725,83,220,32);
      line('line',258,151,695,4);
      cal(0,257,165,699,493,'planner',{lines:true,dayScale:81});
      photo('second','오른쪽 일러스트','vocal',17,353,228,295);
      stamp('credit','하단 문구','SOUND CLUB  /  {year}',25,657,207,17);
    }else if(type==='strip'){
      shape('film','배경색',0,0,1000,526,'rect','#ccd8fc');
      photo('main','와이드 이미지','shore',0,0,1000,526,'original','cover');
      text('monthName','월과 연도','{Month}  {year}',48,549,440,43,32,'bold','left');
      text('caption','사진 설명','A moment I want to remember.',520,562,432,22,16,'mono','right');
      cal(0,39,614,922,53,'strip');
    }else if(type==='signal'){
      const top=(height(type)-472)/2;
      // The frame and its print travel together when the photo is moved or resized.
      signalSlots.forEach((key,i)=>{
        const x=46+i%3*168,y=top+Math.floor(i/3)*168;
        const l=photo(key,'사진 '+(i+1),'',x,y,136,136,'original','cover');
        l.motif=i+1;l.border=1.15;
      });
      shape('sun','코너 망점',730,0,270,194,'halftone');
      text('credit','상단 문구','MEMORIAL LOG',577,top-56,198,21,13,'mono','left');
      text('year','연도','{year}',577,top-12,142,27,21,'mono','left');
      text('monthName','월 이름','{Month}',571,top+17,345,104,82,'bodoni','left');
      cal(0,563,top+139,400,270,'clean',{dayScale:100});
      text('paragraph','본문','The last light of summer\nstays with me.',577,top+417,377,68,21,'prata','left');
    }else if(type==='cafe'){
      shape('window','창문 배경',0,0,1000,808,'rect','#416b89');
      shape('shine','빛',203,99,713,703,'ellipse','#97cfe6');
      star(1,145,310,65,7,'#f9ecc3');star(2,856,136,35,3,'#f9ecc3');
      photo('main','메인 이미지','barista',0,0,1000,854,'original','cover');
      shape('shade','그림자',0,576,1000,334,'fade').role='paper';
      text('caption','상단 문구','Bot / Persona',58,46,598,64,48,'italic','left');
      head('month','월 숫자','{mm}',64,726,152,94);
      text('monthName','월 이름','{month}',239,768,450,55,39,'bold','left');
      text('year','연도','{year}',707,757,225,69,55,'mono','right');
      cal(0,48,866,904,448,'clean');
      line('base',58,1338,882,1.5);
      stamp('credit','하단 문구','We stayed until the ice melted.',60,1350,880,34);
    }else if(type==='berry'){
      shape('tint','수채 바탕',0,0,487,707,'rect','#fbe0df');
      photo('main','수채화 이미지','berry',20,89,449,480);
      text('caption','대표 문구','Strawberry Days',42,585,403,68,43,'italic');
      head('month','월 숫자','{mm}',667,89,131,86,'serif','headline','#ca5373');
      text('monthName','월 이름','{Month}',536,206,400,49,40,'italic');
      cal(0,530,290,426,285,'serif');
      line('rule',545,602,396,1,'#db8996');
      stamp('year','연도','{year}     ✿     MEMORIAL LOG',541,621,409,24);
    }else if(type==='corner'&&options.legacyCorner){
      photo('main','포스터 그림','listener',68,298,772,H-298,'original','cover');
      text('monthName','월 이름','{Month}',104,179,525,84,63,'bodoni','left');
      cal(0,85,55,826,82,'stripStart',{showWeek:false,dayScale:75,sundayAccent:true}).name='상단 날짜';
      add('grid','grid-end','오른쪽 날짜',349,737,1140,82,
        {design:'stripEnd',showWeek:false,dayScale:75,rotation:90,sundayAccent:true});
    }else if(type==='corner'){
      photo('main','배경 이미지','listener',0,0,1000,H,'original','cover');
      Object.assign(shape('topFade','상단 여백',0,0,1000,260,'fade'),{role:'paper',rotation:180,opacity:89});
      Object.assign(shape('edgeFade','날짜 배경',900-H/2,H/2-100,H,200,'fade'),{role:'paper',rotation:-90,opacity:88});
      text('monthName','월 이름','{Month}',59,51,363,97,78,'bodoni','left');
      text('paragraph','본문','A slow afternoon,\na song on repeat.',411,57,382,85,23,'italic','left');
      cal(0,901,49,72,H-98,'vertical',{showWeek:false,sundayAccent:true}).name='오른쪽 날짜';
    }else if(type==='brew'){
      shape('sealGround','소품 바탕',407,74,186,186,'ellipse','#8b562c').opacity=14;
      shape('sealRing','소품 테두리',407,74,186,186,'ellipse','',3.4);
      photo('bean','상단 소품','bean',429,100,142,136).rotation=0;
      text('monthName','월 이름','{Month}',152,315,696,86,63,'bodoni');
      cal(0,224,439,552,307,'almanac',{dayScale:96,sundayAccent:true});
      photo('main','하단 그림','pourOver',100,786,800,558);
    }else if(type==='panels'){
      const h=height(type);
      photo('main','배경 이미지','',0,0,1000,h,'original','cover').hidden=true;
      const inset=(h-1000*3508/3200)/2;
      head('monthName','월 이름','{lowerMonth}',0,42+inset,1000,493,'sans','panels');
      cal(0,0,645+inset,1000,357,'columns',{dayScale:133});
      for(let i=1;i<7;i++){
        shape('crease-'+i,'접는 선 '+i,1000*i/7-3.5,0,7,h,'crease');
      }
    }else if(type==='proof'){
      head('year','연도','{year}',40,41,216,69);
      text('caption','대표 문구','BLUEPRINT    /    MONTHLY EDITION',328,65,619,54,26,'mono','right');
      line('top',40,140,920,4);
      photo('main','블루 사진','stairs',0,690,572,532,'ink','cover').opacity=38;
      cal(0,40,177,815,1049,'proof',{lines:true});
      const v=head('monthName','월 이름','{month}',680,924,474,89);v.rotation=90;
      line('baseline',40,1255,920,4);
      head('month','월 숫자','{mm}',42,1291,108,77);
      text('credit','하단 문구','MEMORIAL LOG\nPHOTOGRAPHIC ARCHIVE',183,1283,562,94,30,'bold','left');
      star(1,918,1321,41,15);
    }else if(type==='mini'){
      line('top',56,49,888,5);
      head('monthName','월 이름','{month}',57,81,715,96,'bold','headline','#e32a29');
      text('year','연도','{year}',800,91,144,76,54,'mono','right');
      photo('main','이달의 소품','icon'+m,65,210,870,519,'red');
      line('divide',58,764,884,5);
      cal(0,53,800,894,429,'type');
      line('base',56,1266,888,4);
      head('month','월 숫자','{mm}',56,1300,98,67);
      stamp('credit','하단 문구','MEMORIAL  LOG  /  {year}',397,1310,551,47);
    }
    if((type==='album'&&page.side==='left')||(type==='berry'&&page.side==='right')){
      // Swap the two panels as units. Never reflect lettering or a user's photo.
      const split=type==='album'?(options.legacyAlbum?490:500):487;
      for(const l of layers){
        if(l.id==='fold'||l.id==='binding')l.x=1000-l.x-l.w;
        else l.x+=l.x+l.w/2<split?1000-split:-split;
      }
    }
    if(styled)for(const l of layers)CalendarType.styleLayer(type,l);
    if(type==='signal'&&page.nine==='01'){
      const top=layers[0].y;
      layers.splice(layers.findIndex(l=>l.id==='sun'),1);
      const update=(id,attrs)=>Object.assign(layers.find(l=>l.id===id),attrs);
      update('monthName',{x:568,y:top+1,w:386,h:118,font:'prata',slant:-24,tracking:-6,style:'headline'});
      update('year',{x:682,y:top-4,font:'italic',size:19,tracking:2});
      update('credit',{x:787,y:top-5,w:166,align:'right',size:11,tracking:12});
      update('grid-0',{x:551,y:top+166,w:419,h:228,weekStyle:'basic',weekFont:'italic',weekTracking:9,dayFont:'italic',dayWeight:400});
      update('paragraph',{x:563,y:top+422,font:'italic',h:60,size:20});
    }
    if(type==='blue'&&page.emblem!=='orbit'){
      const stamp=page.emblem==='postage';
      Object.assign(layers.find(l=>l.id==='year'),{font:stamp?'prata':'didone',weight:stamp?400:500,tracking:stamp?-4:-6,slant:0});
    }
    return {...page,layers};
  }
  return {entries,definition,styleOnly,styleDefinition,retired,families,base,design,settings,labels,wide,height,palette,layout,samples,signalSlots};
})();
