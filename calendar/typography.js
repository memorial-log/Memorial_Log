// Type treatments for calendar layers. All display fonts are embedded in editor.css.
const CalendarType=(()=>{
  const families={
    bold:['Black','"Arial Black",Arial,"Malgun Gothic",sans-serif',900],
    sans:['Sans','Arial,"Malgun Gothic",sans-serif',700],
    serif:['Serif','"Times New Roman",Batang,serif',700],
    italic:['Italic','"Times New Roman",Batang,serif',700,true],
    mono:['Mono','Consolas,"Courier New","Malgun Gothic",monospace',700],
    gothic:['고딕','Pretendard,"Malgun Gothic",sans-serif',600],
    batang:['바탕','Batang,serif',400],
    bodoni:['Bodoni Archive','"Bodoni Archive",Batang,serif',700],
    didone:['Memorial Didone','"Memorial Didone",Batang,serif',700],
    winter:['Memorial Winter','"Memorial Winter",Batang,serif',600],
    prata:['Prata','Prata,Batang,serif',400]
  };
  const fonts=Object.fromEntries(Object.entries(families).map(([id,[name]])=>[id,name]));
  const effects={none:'없음',foil:'메탈 입체',offset:'두 겹 인쇄',club:'패치 테두리',spark:'작은 별',script:'필기체 밑줄',petal:'꽃 장식',ice:'아이스 라인',print:'활판 그림자',circle:'손그림 타원',outline:'윤곽선',orbit:'별과 궤도'};
  const weights={0:'글꼴 기본',400:'보통',500:'중간',600:'약간 굵게',700:'굵게',800:'더 굵게',900:'가장 굵게'};
  const headers={basic:'기본',dot:'동그라미',bar:'색 띠',dash:'밑줄',ring:'원 테두리',orbit:'별자리'};
  const typeDefaults={tracking:0,weight:0,slant:0,effect:'none',effectColor:''};
  const gridDefaults={nameFont:'',weekFont:'',dayFont:'',dayWeight:0,weekStyle:'basic',nameStyle:'plain',weekTracking:0,dayTracking:0};
  const nameStyles={plain:'기본',spark:'별 장식',number:'번호와 별',editorial:'약어와 마침표',dots:'양쪽 점',orbit:'별과 궤도'};
  const gridKeys=Object.keys(gridDefaults),typeKeys=Object.keys(typeDefaults);
  const fields=kind=>kind==='grid'?gridDefaults:kind==='text'?typeDefaults:{};
  function font(key,size,weight=0){
    const [,family,def,italic]=families[key];return (italic?'italic ':'')+(weight||def)+' '+size+'px '+family;
  }
  const ready=()=>Promise.all(Array.from(document.fonts).filter(f=>['Bodoni Archive','Memorial Didone','Memorial Winter','Prata'].includes(f.family.replace(/["']/g,''))).map(f=>f.load().catch(()=>null)));
  // Each row specifies face, tracking (1/100 em), shear in degrees, effect,
  // second ink, and weight. Coordinates remain owned by the editable layer.
  const scripts={
    tulipRed:{year:['didone',-8,-14,'none','',400]},
    tulipNight:{year:['didone',-7,-10,'none','',400]},
    tulipBlue:{year:['bold',-7,0,'none','',900]},
    signal:{
      monthName:['bodoni',-4,0,'none','',500],month:['bodoni',-4,-9,'none','',500],
      year:['mono',28,0,'none','',400],credit:['mono',18,0,'none','',400],
      caption:['bodoni',-3,-7,'none','',500],folio:['mono',9,0,'none','',400]
    },
    orbit:{
      year:['didone',-5,0,'orbit','',400],monthName:['didone',-4,-23,'orbit','',400],
      month:['prata',-4,0,'none','',400],caption:['didone',-3,-18,'none','',400],
      sub:['prata',6,0,'none','',400],credit:['sans',25,0,'none','',600],folio:['mono',15,0,'none','',400]
    },
    chrome:{
      year:['bold',-4,0,'foil','#b0bed3'],caption:['mono',13,-9,'none','',700],credit:['mono',8,0]
    },
    collage:{
      caption:['bold',-6,-11,'offset','#f2a8c7'],year:['bold',-6,-11,'club','#ee97bd'],
      credit:['bold',7,-10],folio:['mono',3,0]
    },
    circle:{
      year:['didone',-6,0,'none','',500],caption:['bodoni',-5,-16,'spark','#b3343d',500]
    },
    blue:{
      year:['winter',-5,-12,'none','',800],credit:['mono',12,0]
    },
    album:{
      monthName:['bodoni',-5,-17,'script','#a2426a',700],month:['prata',-5,-8,'offset','#fff2bf',400],
      caption:['bodoni',-4,-5,'offset','#fff0a8',900],sub:['bodoni',-5,-13,'club','#fff2ce',900],
      year:['mono',8,0],credit:['mono',0,0]
    },
    duo:{
      month:['bold',-3,-8,'club','#748dc9'],monthName:['bodoni',-4,-14,'none','',800],
      folio:['mono',3,0],credit:['mono',1,0]
    },
    strip:{monthName:['bodoni',-4,-10,'none','',900],caption:['mono',9,0]},
    cafe:{
      caption:['winter',-5,-16,'script','#a8f6ef',700],month:['bold',-5,-9,'ice','#80efe2'],
      monthName:['sans',9,0,'none','',900],year:['mono',6,0,'none','',400],credit:['mono',0,0]
    },
    berry:{
      month:['winter',-4,-7,'petal','#d76887',700],monthName:['bodoni',-3,-14,'none','',600],
      caption:['bodoni',-5,-15,'script','#d05e82',600],year:['mono',6,0]
    },
    corner:{monthName:['bodoni',-3,0,'none','',700]},
    brew:{monthName:['bodoni',-3,0,'none','',700]},
    panels:{monthName:['sans',0,0,'none','',700]},
    proof:{year:['bold',-6,-10],caption:['mono',6,0],monthName:['bold',-4,0],month:['bold',-6,-8,'circle','#e63521'],credit:['sans',1,0,'none','',900]},
    mini:{monthName:['bold',-4,-9,'print','#12458e'],year:['mono',-3,0],month:['bold',-5,-11,'print','#e32727'],credit:['mono',3,0]}
  };
  const gridStyles={
    tulipRed:['italic','sans','sans',700,'dot','plain',0,0],
    tulipNight:['sans','sans','sans',500,'basic','plain',0,0],
    tulipBlue:['bold','sans','sans',700,'basic','plain',0,0],
    signal:['bodoni','sans','prata',400,'dot','plain',0,-2],
    orbit:['didone','sans','prata',400,'orbit','orbit',15,5],
    chrome:['bold','mono','mono',700,'dot','spark',0,-4],
    collage:['bold','sans','mono',700,'basic','number',0,-5],
    circle:['bodoni','mono','serif',400,'dash','editorial',3,1],
    blue:['bodoni','mono','mono',700,'basic','dots',4,-2],
    album:['bodoni','mono','prata',400,'dash','plain',4,-4],
    duo:['bold','mono','sans',700,'bar','plain',6,-3],
    strip:['sans','mono','mono',700,'basic','plain',0,-4],
    cafe:['bold','mono','sans',700,'ring','plain',4,0],
    berry:['bodoni','bodoni','bodoni',600,'dot','plain',0,-3],
    corner:['bodoni','bodoni','bodoni',700,'basic','plain',0,1],
    brew:['bodoni','bodoni','bodoni',700,'basic','plain',2,1],
    panels:['sans','sans','sans',700,'basic','plain',0,-4],
    proof:['bold','bold','bold',900,'dash','plain',-4,-5],
    mini:['bold','mono','mono',700,'bar','plain',6,-4]
  };
  function styleLayer(layout,l){
    if(!Object.hasOwn(scripts,layout))return;
    if(l.kind==='grid'){
      const values=gridStyles[layout];
      gridKeys.forEach((key,i)=>l[key]=values[i]);
    }
    if(l.kind!=='text'||!Object.hasOwn(scripts[layout],l.id))return;
    const [key,tracking,slant,effect='none',effectColor='',weight=0]=scripts[layout][l.id];
    Object.assign(l,{font:key,tracking,slant,effect,effectColor,weight});
    if(l.style==='chrome')l.style='headline';
  }
  function valid(l){
    const bounded=(n,min,max)=>Number.isFinite(n)&&n>=min&&n<=max;
    const weight=v=>Number.isInteger(v)&&Object.hasOwn(weights,v);
    if(l.kind==='grid')return [l.nameFont,l.weekFont,l.dayFont].every(v=>typeof v==='string'&&(!v||Object.hasOwn(fonts,v)))&&
      weight(l.dayWeight)&&Object.hasOwn(headers,l.weekStyle)&&Object.hasOwn(nameStyles,l.nameStyle)&&
      bounded(l.weekTracking,-15,50)&&bounded(l.dayTracking,-15,50);
    return l.kind!=='text'||(weight(l.weight)&&bounded(l.tracking,-15,50)&&bounded(l.slant,-30,30)&&
      Object.hasOwn(effects,l.effect)&&(!l.effectColor||/^#[0-9a-f]{6}$/i.test(l.effectColor)));
  }

  function gem(c,x,y,r,ink){
    c.save();c.translate(x,y);c.fillStyle=ink;c.beginPath();c.moveTo(0,-r);
    for(let i=0;i<4;i++){c.bezierCurveTo(.11*r,-.16*r,.12*r,-.1*r,r,0);c.rotate(Math.PI/2)}
    c.fill();c.restore();
  }
  // Small engraved marks, drawn in sheet coordinates at the final print size.
  function compass(c,x,y,r,ink){
    c.save();c.translate(x,y);c.fillStyle=ink;c.beginPath();
    for(let i=0;i<8;i++){
      const reach=i%2?.54:i%4?.78:1;
      c.lineTo(0,-r*reach);
      c.rotate(Math.PI/8);c.lineTo(0,-r*.155);c.rotate(Math.PI/8);
    }
    c.closePath();c.fill();c.restore();
  }
  function planet(c,x,y,r,ink,paper){
    c.save();c.translate(x,y);c.rotate(-.46);c.scale(r,r);
    c.strokeStyle=c.fillStyle=ink;c.lineWidth=.062;
    c.beginPath();c.ellipse(0,0,1.77,.40,0,Math.PI,Math.PI*2);c.stroke();
    c.beginPath();c.arc(0,0,1,0,2*Math.PI);c.fill();
    c.save();c.clip();c.strokeStyle=paper;
    c.beginPath();c.ellipse(0,0,1.77,.40,0,0,Math.PI);c.lineWidth=.2;c.stroke();
    c.lineWidth=.062;c.beginPath();c.arc(-.22,-.11,1.02,.59,1.5);c.stroke();
    c.restore();c.beginPath();c.ellipse(0,0,1.77,.40,0,0,Math.PI);c.stroke();
    c.restore();
  }
  function orbitTitle(c,l,value,color,paper,accent){
    const {w,h}=l,tone=l.effectColor||accent,ratio=w/h;
    const spread=ratio>=3.8;
    const unit=Math.min(h,w*.24),gutter=spread?w*.16:w*.115;
    const height=spread?h*.7:h*.82;
    const title={...l,effect:'none',style:l.style==='plain'?'plain':'headline',
      align:'center',w:w-2*gutter,h:height,size:Math.min(l.size,height*1.1)};
    c.save();c.lineWidth=Math.max(.5,unit*.008);c.lineCap='round';c.strokeStyle=tone;
    // Break the long strokes at the letterforms so the hairlines stay crisp.
    for(let i=0;i<2;i++){
      c.save();if(i){c.translate(w,h);c.rotate(Math.PI)}
      c.beginPath();
      c.moveTo(w*.38,h*.11);
      c.bezierCurveTo(w*.29,-h*.045,w*.085,h*.12,w*.118,h*.43);
      c.bezierCurveTo(w*.14,h*.65,w*.245,h*.59,w*.31,h*.47);
      c.stroke();c.restore();
    }
    if(spread){
      planet(c,.063*w,.62*h,unit*.112,color,paper);
      compass(c,w*.938,h*.33,unit*.22,color);
      gem(c,w*.895,.735*h,unit*.062,color);gem(c,w*.098,.224*h,unit*.061,color);
      for(const [u,v,d] of [[.02,.32,.014],[.139,.78,.016],[.847,.26,.013],[.977,.66,.016]]){
        c.fillStyle=tone;c.beginPath();c.arc(u*w,v*h,d*unit,0,Math.PI*2);c.fill();
      }
    }else{
      compass(c,w*.065,.61*h,unit*.17,color);gem(c,w*.935,.39*h,unit*.16,color);
    }
    c.translate(gutter,(h-height)/2);
    lettering(c,title,value,color,paper,accent);
    c.restore();
  }

  function ornament(c,fx,tw,th,tone,paper){
    if(fx==='spark')return gem(c,tw+12,th*.18,19,tone);
    if(fx==='script'){
      c.beginPath();c.moveTo(.04*tw,th+15);
      c.bezierCurveTo(tw*.31,th-16,tw*.82,th-19,tw*.96,th-1);
      c.bezierCurveTo(tw*.8,th-9,tw*.3,th-11,tw*.04,th+15);
      c.fillStyle=tone;c.fill();gem(c,tw+12,th*.18,19,tone);
    }else if(fx==='petal'){
      for(const side of [-1,1]){
        const x=side<0?-th*.45:tw+th*.45;
        c.save();c.translate(x,th*.5);c.scale(side,1);
        c.strokeStyle=tone;c.lineWidth=1.7;c.beginPath();
        c.moveTo(th*.17,37);c.quadraticCurveTo(-th*.36,24,-th*.29,-29);c.stroke();
        for(let i=0;i<5;i++){
          c.fillStyle=tone;c.beginPath();c.ellipse(0,-13,6.5,11,0,0,2*Math.PI);c.fill();c.rotate(2*Math.PI/5);
        }
        c.fillStyle=paper;c.beginPath();c.arc(0,0,4,0,Math.PI*2);c.fill();
        gem(c,-th*.42,-4,8,tone);gem(c,th*.21,22,6,tone);c.restore();
      }
    }else if(fx==='circle'){
      c.strokeStyle=tone;c.lineWidth=5;
      c.beginPath();c.ellipse(tw*.5,th*.52,tw*.68,th*.68,-.18,.25,Math.PI*2.18);c.stroke();
      c.beginPath();c.lineWidth=2;c.ellipse(tw*.5,th*.49,tw*.66,th*.72,-.25,3.3,5.8);c.stroke();
    }
  }

  // The cut edge is part of the letterform. Align each glyph by its actual ink
  // bounds, keeping ascenders and descenders on a shared baseline.
  function panelTitle(c,l,value,color,paper,accent){
    const word=value.trim().replace(/\s+/g,' ');
    if(!word)return;
    const parts=Array.from(word);
    const cell=l.w/7;
    c.font=font(l.font,200,l.weight);
    const split=l.font==='sans'&&l.weight>=700;
    const reference=c.measureText(split?'tg':word+'tg');
    const scale=l.h/(reference.actualBoundingBoxAscent+reference.actualBoundingBoxDescent);
    const baseline=scale*reference.actualBoundingBoxAscent;
    // Long months use one continuous, closely set word across the folds.
    // Korean month labels span six panels, leaving the seventh open.
    const numeric=/^\d{1,2}월$/.test(word);
    if(parts.length>7||numeric){
      const w=numeric?cell*6:l.w,h=l.h*(numeric?.86:.77);
      c.save();c.translate(0,(l.h-h)*.48);
      lettering(c,{...l,w,h,style:'headline',tracking:Math.max(-14,l.tracking-(numeric?5:4))},word,color,paper,accent,
        !numeric&&l.font==='sans'&&l.weight>=700?5:0);
      c.restore();return;
    }
    const decorate=['script','circle','petal'].includes(l.effect);
    for(const [i,ch] of parts.entries()){
      const met=c.measureText(ch);
      const a=met.actualBoundingBoxAscent,d=met.actualBoundingBoxDescent;
      const width=met.actualBoundingBoxRight+met.actualBoundingBoxLeft;
      if(!(width>0&&a+d>0))continue;
      const latin=/^[a-z]$/i.test(ch);
      const ratio=latin?scale:Math.min(scale,l.h/(a+d));
      const h=(a+d)*ratio;
      const cut=/[ugd]/i.test(ch)?1:/[asctrefbpnh]/i.test(ch)?0:.5;
      const w=Math.min(width*ratio,cell*(latin?(split?(/[mwyxvozhkbpn]/i.test(ch)?1.21:1.8):1.14):.96));
      const x=i*cell+(cell-w)*cut+l.tracking*cell/100;
      c.save();c.beginPath();c.rect(i*cell,0,cell,l.h);c.clip();
      c.translate(x,latin?baseline-a*ratio:(l.h-h)/2);
      lettering(c,{...l,w,h,style:'headline',tracking:0,effect:decorate?'none':l.effect},ch,color,paper,accent);
      c.restore();
    }
    // Flourishes belong to the word. Draw them once, outside the cut cells.
    if(decorate){
      const width=parts.length*cell,scale=Math.min(l.h/390,width/500);
      const w=width/scale,h=l.h/scale,side=l.effect==='petal'?84:36;
      c.save();c.scale(scale,scale);
      if(l.effect==='circle'){
        c.translate(w*.16,h*.17);
        ornament(c,l.effect,w*.68,h*.66,l.effectColor||accent,paper);
      }else{
        c.translate(side,h*(l.effect==='script'?.66:.34));
        ornament(c,l.effect,w-2*side,118,l.effectColor||accent,paper);
      }
      c.restore();
    }
  }

  // Work in font units. Scale the actual ink bounds, including oblique overhangs,
  // into the user's text box so exported titles and previews stay aligned.
  function lettering(c,l,value,color,paper,accent,spread=0){
    if(l.style==='panels')return panelTitle(c,l,value,color,paper,accent);
    if(l.effect==='orbit'&&value.trim()&&!value.includes('\n'))return orbitTitle(c,l,value,color,paper,accent);
    const {w,h,align,style}=l,fit=style!=='plain';
    const lines=fit?[value.replace(/\n/g,' ')]:value.split('\n');
    const size=Math.min(l.size,h/(lines.length*1.06)),skew=Math.tan(l.slant*Math.PI/180);
    const tone=l.effectColor||accent;
    const fx=style==='chrome'?'foil':l.effect;
    c.lineJoin='round';c.lineCap='round';c.textBaseline='alphabetic';c.textAlign='left';
    c.font=font(l.font,200,l.weight);
    c.letterSpacing=l.tracking*2+'px';
    lines.forEach((str,index)=>{
      if(!str.trim())return;
      const met=c.measureText(str),a=met.actualBoundingBoxAscent,b=met.actualBoundingBoxDescent;
      const left=met.actualBoundingBoxLeft,tw=met.actualBoundingBoxRight+left,th=a+b;
      if(!(tw>0&&th>0))return;
      const span=tw+Math.abs(skew)*th,fxMargin=fx==='club'||fx==='foil'?16:fx==='print'?12:spread;
      const sy=fit?h/(th+fxMargin):Math.min(size/200,h/lines.length/(th+fxMargin));
      const sx=Math.min(w/(span+fxMargin),fit?Infinity:sy);
      const cx=fit||align==='center'?w/2:align==='left'?sx*(span+fxMargin)/2:w-sx*(span+fxMargin)/2;
      const cy=h/2+(index-(lines.length-1)/2)*size*1.06;
      c.save();c.translate(cx,cy);c.scale(sx,sy);c.transform(1,0,skew,1,0,0);c.translate(-tw/2,-th/2);
      function stroke(ink,width,dx=0,dy=0){
        c.strokeStyle=ink;c.lineWidth=width;c.strokeText(str,left+dx,a+dy);
      }
      function fill(ink,dx=0,dy=0){c.fillStyle=ink;c.fillText(str,left+dx,a+dy)}
      if(fx==='foil'){
        const metal=c.createLinearGradient(0,0,th*.1,th);
        [color,tone,'#ffffff','#d7d9e2','#52505d',color,'#fcfdff',tone,'#fcfdff',color].forEach((v,i)=>metal.addColorStop([0,.11,.25,.39,.5,.52,.57,.69,.81,1][i],v));
        stroke(color,15,0,3);stroke('#ffffff',11);stroke(metal,8);stroke(color,3.4);stroke('#ffffff',1.1,0,-1);
        fill(metal);
        gem(c,tw*.17,th*.25,th*.118,'#fff');gem(c,tw*.76,th*.78,th*.095,'#fff');
      }else{
        if(fx==='offset'){
          fill(tone,7,8);stroke(tone,2,7,8);stroke(paper,3);
        }else if(fx==='club'){
          stroke(tone,16,3,4);stroke(color,13);stroke(paper,9);stroke(color,2);
        }else if(fx==='ice'){
          stroke(tone,6,0,8);fill(tone,0,8);stroke('#132430',4,0,3);
        }else if(fx==='print'){
          stroke(tone,3,5,6);fill(tone,5,6);stroke(paper,3);
        }else if(fx==='outline'){stroke(tone,10);stroke(paper,6)}
        if(style==='echo'){stroke(accent,1.25,0,5);fill(paper,0,5)}
        if(spread)stroke(color,spread);
        if(['prata','bodoni','winter','didone'].includes(l.font)&&fx!=='club')stroke(color,1.2);
        fill(color);
        ornament(c,fx,tw,th,tone,paper);
      }
      c.restore();
    });
  }
  return {fonts,effects,weights,headers,nameStyles,fields,typeKeys,gridKeys,font,ready,styleLayer,valid,lettering,compass,gem,planet};
})();
