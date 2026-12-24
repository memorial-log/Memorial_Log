// All layout measurements and date hit areas use the same sheet coordinates.
const CalendarPrint = (() => {
  const W = 1000, H = W * 3508 / 2480;
  const months = 'January February March April May June July August September October November December'.split(' ');
  const bold = '900 200px "Arial Black",Arial,sans-serif';
  const serif = 'bold 200px "Times New Roman",serif';
  const sans = 'bold 200px Arial,sans-serif';
  const mono = 'Consolas,"Courier New",monospace';
  const pad = n => String(n).padStart(2,'0');
  function dates(year,month,week,anchor=null) {
    const shift=anchor?anchor.weekday-new Date(Date.UTC(year,anchor.month-1,anchor.day)).getUTCDay():0;
    const offset = (new Date(Date.UTC(year,month-1,1)).getUTCDay()+14+shift-week)%7;
    const days = new Date(Date.UTC(year,month,0)).getUTCDate();
    return Array.from({length:days},(_,i)=>({day:i+1,col:(i+offset)%7,row:Math.floor((i+offset)/7)}));
  }
  function create(w,h) {
    const canvas=document.createElement('canvas');
    canvas.width=w;canvas.height=h;
    return canvas;
  }
  let noise;
  function texture(ctx,alpha) {
    if(!noise){
      noise=create(43,137);
      const c=noise.getContext('2d'), pixels=c.createImageData(noise.width,noise.height);
      let seed=31;
      for(let i=0;i<pixels.data.length;i+=4){
        seed=(seed*16807)%2147483647;
        pixels.data[i]=pixels.data[i+1]=pixels.data[i+2]=seed%256;
        pixels.data[i+3]=255;
      }
      c.putImageData(pixels,0,0);
    }
    ctx.save();ctx.resetTransform();ctx.globalAlpha=alpha;
    ctx.fillStyle=ctx.createPattern(noise,'repeat');ctx.fillRect(0,0,ctx.canvas.width,ctx.canvas.height);ctx.restore();
  }
  const fontList={
    bold,sans,serif,italic:'italic bold 200px "Times New Roman","Malgun Gothic",serif',
    mono:'bold 200px '+mono,gothic:'600 200px Pretendard,"Malgun Gothic",sans-serif',
    batang:'normal 200px Batang,serif'
  };
  // Decorative shapes retained for older projects.
  function signalPrint(c,kind,w,h,ink,paper){
    c.save();c.beginPath();c.rect(0,0,w,h);c.clip();
    c.fillStyle=c.strokeStyle=ink;c.lineJoin='round';
    let seed=915;
    function rnd(){seed=seed*16807%2147483647;return seed/2147483647}
    function bird(x,y,s,angle){
      c.save();c.translate(x,y);c.rotate(angle);c.scale(s,s);
      c.beginPath();c.moveTo(-18,4);c.quadraticCurveTo(-12,-1,-6,0);
      c.bezierCurveTo(-9,-3,-14,-12,-15,-17);
      c.quadraticCurveTo(-7,-16,1,-7);c.lineTo(6,-3);c.lineTo(13,-3);
      c.lineTo(19,1);c.lineTo(12,.5);c.quadraticCurveTo(5,6,-3,4);
      c.lineTo(-17,8);c.lineTo(-12,4);c.fill();c.restore();
    }
    if(kind==='skyPrint'){
      c.scale(w/1000,h/100);
      // A fixed seed keeps the dry-ink texture still while dragging and exporting.
      for(let i=0;i<12800;i++){
        const x=1000*rnd(),y=(14+63*Math.pow(x/1000,5)+22*Math.pow(1-x/1000,8))*Math.pow(rnd(),2.4);
        const d=.22+rnd()*.98;
        c.fillRect(x,y,d,d);
      }
    }else if(kind==='birds'){
      c.scale(w/100,h/38);
      bird(81,19,.78,-.2);bird(42,31,.33,.2);bird(13,16,.47,.38);
    }
    c.restore();
  }
  function render(canvas,state,pageId,images,pageH=CalendarCollection.height(state.pages[pageId].layout),guides=false){
    const c=canvas.getContext('2d'), {year,week,anchor}=state;
    const {ink,accent,paper}=CalendarCollection.palette(state,pageId);
    const ko=state.language==='ko',monthName=m=>ko?m+'월':months[m-1].toUpperCase();
    const shown=state.pageDates?.[pageId],displayMonth=shown?.month||Number(pageId)||1;
    const hits=new Map(),events=new Map();
    for(const event of state.events){
      if(!events.has(event.date))events.set(event.date,[]);
      events.get(event.date).push(event);
    }
    if(shown?.day){
      const key=year+'-'+pad(displayMonth)+'-'+pad(shown.day);
      if(!events.has(key))events.set(key,[{name:'',color:accent}]);
    }
    function text(str,x,y,font,color=ink,align='center',max=W) {
      c.font=font;c.textAlign=align;c.textBaseline='middle';c.fillStyle=color;
      c.fillText(str,x,y,max);
    }
    function paragraph(l,value,color){
      const {w,h}=l;
      c.save();c.beginPath();c.rect(0,0,w,h);c.clip();
      function wrap(size){
        c.font=CalendarType.font(l.font,size,l.weight);
        c.letterSpacing=l.tracking*size/100+'px';
        const lines=[];
        for(const row of value.split('\n')){
          let line='';
          for(const word of row.split(/(\s+)/u)){
            if(line&&c.measureText(line+word).width>w){
              lines.push(line.trimEnd());line='';
            }
            if(!line&&!word.trim())continue;
            for(const ch of word){
              if(line&&c.measureText(line+ch).width>w){lines.push(line);line=''}
              line+=ch;
            }
          }
          lines.push(line.trimEnd());
        }
        return lines;
      }
      let size=Math.min(l.size,h/1.5),lines=wrap(size);
      while(lines.length*size*1.5>h&&size>1){
        size=Math.max(1,size*.94);lines=wrap(size);
      }
      const step=Math.min(size*1.5,h/lines.length);
      lines.forEach((line,i)=>{
        c.save();c.translate(0,h/2+(i-(lines.length-1)/2)*step-step/2);
        CalendarType.lettering(c,{...l,h:step,size},line,color,paper,accent);
        c.restore();
      });
      c.restore();
    }
    function lettering(l,color){
      const month=displayMonth;
      const value=l.text.replaceAll('{year}',year).replaceAll('{dd}',shown?.day?pad(shown.day):'').replaceAll('{day}',shown?.day||'').replaceAll('{mm}',pad(month)).replaceAll('{m}',month)
        .replaceAll('{month}',monthName(month)).replaceAll('{Month}',ko?month+'월':months[month-1])
        .replaceAll('{lowerMonth}',ko?month+'월':months[month-1].toLowerCase());
      const {w,h,align,style}=l,font=fontList[l.font];
      if(l.id==='paragraph'&&style==='plain')return paragraph(l,value,color);
      if(!font||l.weight||l.tracking||l.slant||l.effect!=='none'||style==='chrome'||style==='panels'){
        CalendarType.lettering(c,l,value,color,paper,accent);return;
      }
      if(style==='plain'){
        const lines=value.split('\n'),size=Math.min(l.size,h/(lines.length*1.06));
        const x=align==='left'?0:align==='center'?w/2:w;
        lines.forEach((line,i)=>text(line,x,h/2+(i-(lines.length-1)/2)*size*1.06,
          font.replace('200px',size+'px'),color,align,w));
        return;
      }
      const str=value.replace(/\n/g,' ');
      c.font=font;c.textAlign='left';c.textBaseline='alphabetic';
      c.letterSpacing=l.font==='serif'?'-7px':'-10px';
      const m=c.measureText(str),x=m.actualBoundingBoxLeft,y=m.actualBoundingBoxAscent;
      if(!(x+m.actualBoundingBoxRight>0&&y+m.actualBoundingBoxDescent>0))return;
      c.scale(w/(x+m.actualBoundingBoxRight),h/(y+m.actualBoundingBoxDescent));
      if(style==='echo'){
        c.save();c.translate(0,5);c.strokeStyle=accent;c.lineWidth=1.25;
        c.strokeText(str,x,y);c.fillStyle=paper;c.fillText(str,x,y);c.restore();
      }
      c.fillStyle=color;c.fillText(str,x,y);
    }
    function photo(l,image,c){
      const {w,h}=l;
      if(image){
        const box=CalendarPhoto.geometry(l,image);
        c.save();c.beginPath();c.rect(0,0,w,h);c.clip();c.imageSmoothingQuality='high';
        c.drawImage(image,box.x,box.y,box.w,box.h);
        c.restore();
      }else if(guides){
        const side=Math.min(w,h),r=Math.min(26,side*.13);
        c.save();c.strokeStyle=c.fillStyle=ink;
        c.globalAlpha*=.055;c.fillRect(0,0,w,h);
        c.globalAlpha*=6;c.lineWidth=Math.min(1.8,side*.015);
        c.setLineDash([6,5]);c.strokeRect(2,2,w-4,h-4);c.setLineDash([]);
        c.translate(w/2,h/2);c.lineWidth=Math.max(1,r*.1);
        c.beginPath();c.moveTo(-r,0);c.lineTo(r,0);c.moveTo(0,-r);c.lineTo(0,r);c.stroke();
        c.restore();
      }
      if(l.border){
        c.strokeStyle=l.color||ink;c.lineWidth=l.border;c.strokeRect(0,0,w,h);
      }
    }
    function shape(l,color){
      const {w,h}=l;
      if(l.shape==='halftone'){
        c.beginPath();c.rect(0,0,w,h);c.clip();c.scale(w/270,h/194);
        c.fillStyle=color;
        for(let j=0;j<49;j++)for(let i=0;i<35;i++){
          const x=i*8+(j%2)*4,y=j*4;
          const fade=Math.max(0,1-Math.hypot(x/270,y/194)**1.65);
          if(fade<.06)continue;
          c.beginPath();c.arc(270-x,y,3.85*fade,0,2*Math.PI);c.fill();
        }
        return;
      }
      if(l.shape==='postage'||l.shape==='constellation'){
        c.strokeStyle=color;c.lineJoin='round';c.lineCap='round';
        if(l.shape==='postage'){
          c.scale(w/306,h/112);c.save();c.beginPath();c.moveTo(0,0);
          for(let side=0;side<4;side++){
            const length=side%2?112:306,count=side%2?9:24;
            for(let i=0;i<count;i++){
              const x=(i+.5)*length/count;
              c.lineTo(x-3.7,0);c.arc(x,0,3.7,Math.PI,0,true);
            }
            c.lineTo(length,0);c.translate(length,0);c.rotate(Math.PI/2);
          }
          c.closePath();c.restore();c.lineWidth=1.85;c.stroke();
          c.lineWidth=1.1;c.strokeRect(10,10,286,92);
          for(const x of [34,272])CalendarType.gem(c,x,56,11,color);
        }else{
          c.scale(w/500,h/80);c.translate(250,40);
          for(const side of [-1,1]){
            c.save();c.scale(side,1);c.lineWidth=.95;c.beginPath();
            c.moveTo(145,12);c.lineTo(181,-18);c.lineTo(215,4);c.lineTo(240,-6);c.stroke();
            for(const [x,y,r] of [[145,12,9],[181,-18,19],[240,-6,6]])CalendarType.gem(c,x,y,r,color);
            c.fillStyle=color;
            for(const [x,y,r] of [[215,4,4],[195,22,2],[150,-28,2.6]]){
              c.beginPath();c.arc(x,y,r,0,2*Math.PI);c.fill();
            }
            c.restore();
          }
        }
        return;
      }
      if(l.shape==='skyPrint'||l.shape==='birds')return signalPrint(c,l.shape,w,h,color,paper);
      if(l.shape==='crease'){
        const fold=c.createLinearGradient(0,0,w,0);
        fold.addColorStop(0,color+'00');fold.addColorStop(.32,color+'38');
        fold.addColorStop(.34,paper);fold.addColorStop(.86,paper);fold.addColorStop(1,color+'08');
        c.fillStyle=fold;c.fillRect(0,0,w,h);return;
      }
      if(l.shape==='fade'){
        const fade=c.createLinearGradient(0,0,0,h);
        fade.addColorStop(0,color+'00');fade.addColorStop(.88,color);
        c.fillStyle=fade;c.fillRect(0,0,w,h);return;
      }
      if(l.shape==='stripe'){
        c.beginPath();c.rect(0,0,w,h);c.clip();c.strokeStyle=color;c.lineWidth=5;
        c.beginPath();for(let i=-w;i<h;i+=10){c.moveTo(0,i);c.lineTo(w,i+w)}c.stroke();return;
      }
      c.fillStyle=c.strokeStyle=color;
      c.translate(w/2,h/2);c.beginPath();
      if(l.kind==='orbit'){
        c.ellipse(0,0,w/2,h/2,0,0,Math.PI*2);c.lineWidth=2.4;c.stroke();
        c.beginPath();c.ellipse(0,h*.08,w*.47,h*.34,0,0,Math.PI*2);c.lineWidth=1;c.stroke();return;
      }
      if(l.shape==='stamp'){
        c.translate(-w/2,-h/2);
        for(let side=0;side<4;side++){
          const len=side%2?h:w,n=Math.max(2,Math.round(len/14)),dx=len/n;
          for(let i=0;i<n;i++)c.arc(dx*(i+.5),0,dx/2,Math.PI,0,true);
          c.translate(len,0);c.rotate(Math.PI/2);
        }
      }
      else if(l.shape==='spark'){
        c.scale(w/2,h/2);c.moveTo(0,-1);
        for(let i=0;i<4;i++){c.bezierCurveTo(.11,-.21,.18,-.11,1,0);c.rotate(Math.PI/2)}
        c.closePath();c.scale(2/w,2/h);
      }
      else if(l.shape==='rect')c.rect(-w/2,-h/2,w,h);
      else if(l.shape==='ellipse')c.ellipse(0,0,w/2,h/2,0,0,Math.PI*2);
      else if(l.shape==='triangle'){c.moveTo(0,-h/2);c.lineTo(w/2,h/2);c.lineTo(-w/2,h/2)}
      else if(l.shape==='heart'){
        c.moveTo(0,h*.5);
        c.bezierCurveTo(-w*.28,h*.22,-w*.5,h*.07,-w*.5,-h*.22);
        c.bezierCurveTo(-w*.5,-h*.54,-w*.15,-h*.6,0,-h*.32);
        c.bezierCurveTo(w*.15,-h*.6,w*.5,-h*.54,w*.5,-h*.22);
        c.bezierCurveTo(w*.5,h*.07,w*.28,h*.22,0,h*.5);
      }else{
        const burst=l.kind==='burst',n=burst?32:10;
        for(let i=0;i<n;i++){
          const a=i*2*Math.PI/n-Math.PI/2, len=burst?(i%2?.17:i%8===0?1:i%4===0?.68:.4):(i%2?.45:1);
          c.lineTo(w*.5*len*Math.cos(a),h*.5*len*Math.sin(a));
        }
      }
      c.closePath();
      if(l.outline){c.lineWidth=l.outline;c.lineJoin='round';c.stroke()}else c.fill();
    }
    function tracked(str,x,y,font,color,align,max,spacing=0){
      c.save();c.letterSpacing=spacing+'px';text(str,x,y,font,color,align,max);c.restore();
    }
    function phase(x,y,r,step,color){
      c.save();c.translate(x,y);c.scale(step<0?-r:r,r);
      c.fillStyle=c.strokeStyle=color;c.lineWidth=.09;
      c.beginPath();c.arc(0,0,1,0,Math.PI*2);c.stroke();
      c.beginPath();c.arc(0,0,1,-Math.PI/2,Math.PI/2);
      const bend=[0,-.66,0,.66][Math.abs(step)];
      c.bezierCurveTo(bend*1.33,1,bend*1.33,-1,0,-1);c.fill();
      c.restore();
    }
    function weekday(l,str,cx,cy,width,height,size,inkColor,baseFont,invert=false){
      const filled=invert||l.weekStyle==='dot'||l.weekStyle==='bar';
      let max=width*.93;
      c.fillStyle=c.strokeStyle=inkColor;
      if(l.weekStyle==='orbit'){
        const r=Math.min(width,height);
        const narrow=l.w>width*8;
        size=Math.min(height*.47,width*([...str].length>1?.247:.43));
        max=width*.69;
        if(cx+width*.51<l.w){
          const u=cx+width*.5,step=Math.round(u/width);
          if(narrow){c.beginPath();c.arc(u,cy,r*.028,0,Math.PI*2);c.fill()}
          else phase(u,cy,r*.102,[3,2,1,-1,-2,-3][step-1],inkColor);
        }
      }else if(l.weekStyle==='dot'||l.weekStyle==='ring'){
        const r=Math.min(width*.45,height*.445);
        const length=[...str].length;
        if(length>1)str=str[0];
        c.beginPath();c.arc(cx,cy,r,0,2*Math.PI);
        if(filled)c.fill();else{c.lineWidth=Math.max(1,r*.07);c.stroke()}
        size=r*1.25;max=r*1.55;
      }else if(l.weekStyle==='bar'){
        c.fillRect(cx-width*.5,cy-height*.407,width+.18,height*.814);
        size=Math.min(size,height*.55);
      }else if(l.weekStyle==='dash'){
        c.fillRect(cx-width*.43,cy+height*.43,width*.86,Math.max(.8,height*.043));cy-=height*.07;
      }
      const face=l.weekFont?CalendarType.font(l.weekFont,size,l.weekStyle==='orbit'?500:0):baseFont;
      tracked(str,cx,cy+size*.045,face,filled?paper:inkColor,'center',max,size*l.weekTracking/100);
    }
    // Limit star charts to the unoccupied cells at either end of a month.
    function constellation(x,y,w,h,ink,seed){
      if(w<=0||h<=0)return;
      const {gem,compass,planet}=CalendarType,u=Math.min(h,w);
      c.save();c.translate(x,y);
      if(seed%2){c.translate(w,0);c.scale(-1,1)}
      if(w<1.7*h){
        if(seed%3===0)planet(c,w*.5,h*.5,u*.195,ink,paper);
        else compass(c,w*.5,h*.5,u*.31,ink);
        gem(c,w*.76,h*.26,u*.062,ink);
      }else{
        const points=seed%3===1?[[.09,.43],[.29,.66],[.53,.32],[.77,.58],[.91,.42]]:
          [[.09,.65],[.25,.35],[.51,.62],[.73,.34],[.91,.54]];
        const count=w>h*2.6?5:3;
        const pts=count===5?points:points.filter((_,i)=>i%2===0);
        c.lineWidth=u*.012;
        c.strokeStyle=c.fillStyle=ink;
        c.save();c.globalAlpha*=.67;c.beginPath();
        for(const [a,b] of pts)c.lineTo(w*a,h*b);
        c.stroke();c.restore();
        for(const [i,[a,b]] of pts.entries()){
          if(i===1)compass(c,a*w,b*h,u*.28,ink);
          else if(i===count-1)gem(c,a*w,b*h,u*.14,ink);
          else{c.beginPath();c.arc(a*w,b*h,u*.036,0,Math.PI*2);c.fill()}
        }
        gem(c,w*.625,h*.74,u*.075,ink);
        if(count===5)gem(c,w*.372,h*.28,u*.065,ink);
      }
      c.restore();
    }
    function orbitHeading(l,value,color,top){
      const {w}=l,unit=Math.min(top,w*.23);
      const label=l.design==='label',ground=label?ink:paper;
      const size=Math.min(unit*.72,w*.82/value.length),face=CalendarType.font(l.nameFont||'didone',size,500);
      const cy=top*.49,stroke=unit*.012;
      c.save();c.lineWidth=stroke;c.fillStyle=c.strokeStyle=color;
      for(const sign of [-1,1]){
        const left=sign===-1;
        const pos=x=>left?w*x:w*(1-x);
        c.beginPath();c.moveTo(pos(.136),cy);c.lineTo(pos(.207),cy);c.stroke();
        if(left)CalendarType.planet(c,pos(.078),cy,unit*.153,color,ground);
        else CalendarType.compass(c,pos(.078),cy,unit*.30,color);
        CalendarType.gem(c,pos(.219),cy,unit*.061,color);
      }
      tracked(value,w/2,cy+size*.04,face,color,'center',w*.52,size*.058);
      c.restore();
    }
    // Every visible date has a hit box in the layer's unrotated local coordinates.
    function styledGrid(l,color){
      const {w,h,compact,design,showWeek,showName}=l,month=l.month||displayMonth;
      const split=design==='stripStart'||design==='stripEnd',small=design==='almanac',columns=design==='columns';
      const strip=design==='strip'||split,proof=design==='proof',label=design==='label',serif=design==='serif';
      const full=dates(year,month,week,anchor);
      if(design==='vertical'){
        const cells=[],top=showName?h*.05:0,step=(h-top)/full.length;
        const x=showWeek?w*.69:w/2;
        hits.set(l.id,cells);
        if(showName)text(monthName(month),w/2,top/2,CalendarType.font(l.nameFont||'sans',step*.5),color,'center',w);
        for(const {day,col} of full){
          const y=top+(day-.5)*step,key=year+'-'+pad(month)+'-'+pad(day);
          const tone=state.dayColors[(col+week)%7]||(l.sundayAccent&&(col+week)%7===0?accent:color);
          cells.push({x:0,y:y-step/2,w,h:step,key});
          if(l.lines){c.fillStyle=tone;c.save();c.globalAlpha*=.22;c.fillRect(0,y+step/2,w,1);c.restore()}
          if(showWeek)weekday(l,(ko?'일월화수목금토':'SMTWTFS')[(col+week)%7],w*.18,y,w*.36,step,step*.38,tone,'bold '+step*.38+'px Arial');
          const size=Math.min(step*.78,w*(showWeek?.42:.65),step*.59*l.dayScale/100);
          if(events.has(key)){
            c.strokeStyle=events.get(key)[0].color||accent;c.lineWidth=1.6;
            c.beginPath();c.ellipse(x,y,Math.min(size*.84,w*.31),step*.45,0,0,Math.PI*2);c.stroke();
          }
          tracked(day,x,y,CalendarType.font(l.dayFont||'sans',size,l.dayWeight),tone,'center',w*(showWeek?.58:.94),size*l.dayTracking/100);
        }
        return;
      }
      const data=design==='stripStart'?full.slice(0,12):design==='stripEnd'?full.slice(12):full;
      const rows=strip?1:(compact||l.lines||small||columns?6:data[data.length-1].row+1);
      const cells=[];hits.set(l.id,cells);
      // Keep the first and last days aligned even in months with six weeks.
      const panorama=design==='strip'&&state.pages[pageId].layout==='strip';
      const gap=panorama?.96:0;
      const cell=w/(strip?data.length+gap*(data.at(-1).row-data[0].row):7),top=showName?h*(serif?.21:.16):0;
      const dayX=i=>cell*(i+(panorama?gap*(data[i].row-data[0].row):0));
      const header=showWeek?(h-top)*(strip?.37:columns?1/7:.122):0,start=top+header;
      const row=(h-start)/rows;
      const dayColor=col=>state.dayColors[(col+week)%7]||(l.sundayAccent&&(col+week)%7===0?accent:color);
      const orbit=l.nameStyle==='orbit';
      const scale=orbit&&!strip&&!compact?.80:1;
      const size=Math.min(row*(strip?.61:proof?.6:compact?.78:.63),cell*(strip?.6:proof?.63:.56))*l.dayScale/100*scale;
      const family=serif?'"Times New Roman",serif':design==='type'?mono:'Arial,sans-serif';
      if(showName&&orbit){
        orbitHeading(l,ko?month+'월':months[month-1].toUpperCase(),label?paper:color,top);
      }else if(showName){
        const face=serif?'bold ':label?'900 ':'bold ';
        let name=ko?month+'월':serif?months[month-1].slice(0,3):monthName(month);
        const fontSize=Math.min(w*.23,top*(serif?.98:label?.78:.72));
        const style=l.nameStyle,cy=top*.5,fg=label?paper:color;
        let titleSize=fontSize,spacing=0,limit=w*.98;
        if(style==='editorial'){
          if(!ko)name=months[month-1].slice(0,3)+'.';
          spacing=-fontSize*.05;
        }else if(style==='spark'){
          name=ko?name:months[month-1].slice(0,3).toUpperCase();
          spacing=fontSize*.06;limit=w*.67;
          for(const x of [cell*.54,w-cell*.54])text('✦',x,cy,'bold '+top*.56+'px Arial',fg);
        }else if(style==='number'){
          name=ko?name:pad(month)+'   '+months[month-1].slice(0,3).toUpperCase();
          spacing=fontSize*.06;limit=w*.69;
          for(const x of [cell*.58,w-cell*.58])text('★',x,cy,'bold '+top*.53+'px Arial',fg);
        }else if(style==='dots'){
          name=ko?name:months[month-1];titleSize=top*.96;
          for(const x of [cell*.68,w-cell*.68]){
            c.beginPath();c.arc(x,cy,top*.066,0,2*Math.PI);c.fillStyle=fg;c.fill();
          }
          limit=w*.74;
        }
        const floral=['tulipRed','tulipNight','tulipBlue'].includes(state.pages[pageId].dateStyle)&&style==='plain'&&!label;
        if(floral){
          const key=state.pages[pageId].dateStyle;
          if(!ko)name=key==='tulipRed'?months[month-1]:monthName(month);
          spacing=key==='tulipNight'?titleSize*.2:0;
          if(key==='tulipRed')titleSize=top*.94;
        }
        const left=floral||serif&&(style==='editorial'||style==='plain');
        tracked(name,left?cell*.12:w/2,cy,l.nameFont?CalendarType.font(l.nameFont,titleSize):face+titleSize+'px '+family,
          floral?accent:fg,left?'left':'center',limit,spacing);
      }
      const line=(x,y,b,d,alpha)=>{
        c.save();c.globalAlpha*=alpha;c.fillStyle=color;c.fillRect(x,y,b,d);c.restore();
      };
      if(l.lines){
        for(let i=0;i<=rows;i++)line(0,start+i*row,w,proof?2:1,proof?.42:.45);
        for(let i=0;i<=(strip?data.length:7);i++)line(panorama?(i===data.length?w:dayX(i)-(i&&data[i].col===0?gap*cell/2:0)):i*cell,start,1,row*rows,.28);
      }
      if(orbit&&!strip){
        const last=data[data.length-1];
        constellation(0,start,data[0].col*cell,row,color,month);
        constellation((last.col+1)*cell,start+last.row*row,(6-last.col)*cell,row,color,month+1);
      }
      if(showWeek){
        const labels=ko?[...'일월화수목금토']:small?[...'smtwtfs']:compact||strip||columns?[...'SMTWTFS']:'SUN MON TUE WED THU FRI SAT'.split(' ');
        for(let i=0;i<(strip?data.length:7);i++){
          const col=strip?data[i].col:i,sz=Math.min(header*(design==='planner'?.56:.72),cell*(compact||strip?.48:.37));
          if(columns&&l.weekStyle==='basic'){
            const size=Math.min(header*.88,cell*.78);
            tracked(labels[(col+week)%7],cell*(i+.085),top+header*.52,CalendarType.font(l.weekFont||'sans',size),dayColor(col),'left',cell*.87,size*l.weekTracking/100);
          }else weekday(l,labels[(col+week)%7],dayX(i)+cell*.5,top+header*.50,cell,header,sz,dayColor(col),'bold '+sz+'px Arial,sans-serif');
        }
      }
      for(const {col,row:r,day} of data){
        const x=dayX(strip?day-data[0].day:col),y=start+(strip?0:r)*row;
        const key=year+'-'+pad(month)+'-'+pad(day);
        cells.push({x,y,w:cell,h:row,key});
        const marks=events.get(key),name=!compact&&marks?.map(e=>e.name).filter(Boolean).join(' · ');
        const cx=x+cell*.5,cy=y+row*(name?.37:.5);
        const fontSize=Math.min(size,row*(name?.5:columns?.94:.82),cell*.78);
        if(design==='strip'&&col===0&&day>1){
          if(!panorama)line(x,top,1,h-top,.4);
          else if(!l.lines)line(x-gap*cell/2,top+(h-top)*.15,.8,(h-top)*.66,.26);
        }
        if(marks){
          const tone=marks[0].color||accent;
          const rx=Math.min(cell*.47,fontSize*.88),ry=Math.min(row*(name?.328:.455),fontSize*.72);
          c.strokeStyle=tone;c.lineWidth=orbit?Math.max(.7,fontSize*.034):Math.max(1,fontSize*(proof?.065:.078));c.beginPath();
          c.ellipse(cx,cy,rx,ry,-.19,0,2*Math.PI);
          c.stroke();
          if(orbit)CalendarType.compass(c,cx+rx*.7,cy-ry*.79,Math.min(rx,ry)*.37,tone);
          if(name)text(name,cx,y+row*.84,'bold '+Math.min(row*.25,cell*.21)+'px Pretendard,Arial,sans-serif',tone,'center',cell*.94);
        }
        const weight=l.dayWeight||(proof||strip||design==='type'||design==='planner'?700:400);
        const face=l.dayFont?CalendarType.font(l.dayFont,fontSize,l.dayWeight):weight+' '+fontSize+'px '+family;
        if(columns&&!marks)tracked(day,x+cell*.085,cy+fontSize*.036,face,dayColor(col),'left',cell*.87,fontSize*l.dayTracking/100);
        else tracked(day,cx,cy+fontSize*.036,face,dayColor(col),'center',cell*(proof?.80:.92),fontSize*l.dayTracking/100);
      }
    }
    function grid(l,color){
      if(l.design&&l.design!=='classic'||l.nameStyle!=='plain')return styledGrid(l,color);
      const {w,h,compact,showWeek}=l,month=l.month||displayMonth;
      const cells=[],top=l.showName?h*.173:0,cell=w/7,row=(h-top)/(showWeek?7:6);
      hits.set(l.id,cells);
      const labels=ko?[...'일월화수목금토']:compact?[...'SMTWTFS']:'SUN MON TUE WED THU FRI SAT'.split(' ');
      const daySize=Math.min(cell*.56,row*(compact?.78:.72))*l.dayScale/100;
      const dayColor=col=>state.dayColors[(col+week)%7]||color;
      if(l.showName){
        const name=monthName(month),size=Math.min(top*.68,daySize),cy=top*.44;
        text(name,w/2,cy,l.nameFont?CalendarType.font(l.nameFont,size):'bold '+size+'px Arial,sans-serif',color,'center',w);
        const width=Math.min(w,c.measureText(name).width);
        c.fillRect((w-width)/2,cy+size*.58,width,1.1);
      }
      const start=top+(showWeek?row:0);
      if(l.lines){
        c.save();c.globalAlpha*=.27;c.fillStyle=color;
        for(let i=0;i<=6;i++)c.fillRect(0,start+i*row,w,1);
        for(let i=0;i<=7;i++)c.fillRect(i*cell,start,1,row*6);
        c.restore();
      }
      if(showWeek)for(let col=0;col<7;col++){
        const cx=cell*(col+.5),size=Math.min(daySize,cell*.83,row*.81);
        if(l.weekStyle!=='basic'){
          weekday(l,labels[(col+week)%7],cx,top+row*.5,cell,row,size*.6,dayColor(col),'bold '+size*.55+'px Arial');
          continue;
        }
        if(compact){
          c.fillStyle=dayColor(col);c.beginPath();c.arc(cx,top+row*.46,size*.55,0,2*Math.PI);c.fill();
        }
        const sz=size*(compact?.69:.55);
        tracked(labels[(col+week)%7],cx,top+row*.5,l.weekFont?CalendarType.font(l.weekFont,sz):'bold '+sz+'px Arial,sans-serif',compact?paper:dayColor(col),'center',cell*.94,sz*l.weekTracking/100);
      }
      for(const {col,row:r,day} of dates(year,month,week,anchor)){
        const cx=(col+.5)*cell,cy=start+row*(r+.5),key=year+'-'+pad(month)+'-'+pad(day);
        cells.push({x:cx-cell/2,y:cy-row/2,w:cell,h:row,key});
        const marks=events.get(key),name=!compact&&marks?.map(e=>e.name).filter(Boolean).join(' · ');
        const size=Math.min(daySize,cell*.77,row*(name?.53:.84)),ty=cy-(name?row*.14:0);
        if(marks){
          const tone=marks[0].color||accent;
          c.strokeStyle=tone;c.lineWidth=Math.max(.9,size*.075);
          c.beginPath();c.ellipse(cx,ty,Math.min(cell*.47,size*.83),row*(name?.32:.465),-.19,0,Math.PI*2);c.stroke();
          if(name)text(name,cx,cy+row*.34,'bold '+Math.min(row*.27,cell*.19)+'px Pretendard,Arial,sans-serif',tone,'center',cell*.94);
        }
        const face=l.dayFont?CalendarType.font(l.dayFont,size,l.dayWeight):(l.dayWeight||(compact?500:400))+' '+size+'px '+(compact?mono:'Arial,sans-serif');
        tracked(day,cx,ty+size*.05,face,dayColor(col),'center',cell*.91,size*l.dayTracking/100);
      }
    }
    c.save();c.scale(canvas.width/W,canvas.height/pageH);c.fillStyle=paper;c.fillRect(0,0,W,pageH);
    const page=state.pages[pageId];
    // Paint the year in its own coordinate system. Map the photo alpha into
    // that space, so the knockout follows both layers through crop and rotation.
    function cobaltYear(l){
      const scale=canvas.width/W;
      const surface=create(Math.max(1,Math.ceil(l.w*scale)),Math.max(1,Math.ceil(l.h*scale)));
      const ctx=surface.getContext('2d'),sx=surface.width/l.w,sy=surface.height/l.h;
      ctx.scale(sx,sy);
      const str=l.text.replaceAll('{year}',year);
      const lines=/^\d{4}$/.test(str)?[str.slice(0,2),str.slice(2)]:str.split('\n');
      const h=l.h/lines.length;
      lines.forEach((value,i)=>{
        ctx.save();ctx.translate(0,h*i);
        CalendarType.lettering(ctx,{...l,h:h*.965},value,l.color||accent,paper,accent);
        ctx.restore();
      });
      const main=page.layers.find(v=>v.id==='main'&&v.kind==='image');
      if(main&&!main.hidden&&main.opacity&&images.has(main.id)&&page.layers.indexOf(main)<page.layers.indexOf(l)){
        const mask=create(surface.width,surface.height),m=mask.getContext('2d');
        m.scale(sx,sy);
        m.translate(l.w/2,l.h/2);m.rotate(-l.rotation*Math.PI/180);
        m.translate(main.x+main.w/2-l.x-l.w/2,main.y+main.h/2-l.y-l.h/2);
        m.rotate(main.rotation*Math.PI/180);m.translate(-main.w/2,-main.h/2);
        photo(main,images.get(main.id),m);
        m.resetTransform();m.globalCompositeOperation='source-in';m.fillStyle=paper;
        m.fillRect(0,0,mask.width,mask.height);
        ctx.resetTransform();ctx.globalCompositeOperation='source-atop';ctx.globalAlpha=main.opacity/100;
        ctx.drawImage(mask,0,0);
      }
      c.drawImage(surface,0,0,l.w,l.h);
    }
    for(const l of page.layers){
      if(l.hidden||!l.opacity)continue;
      c.save();c.globalAlpha=l.opacity/100;
      c.translate(l.x+l.w/2,l.y+l.h/2);c.rotate(l.rotation*Math.PI/180);c.translate(-l.w/2,-l.h/2);
      const color=l.color||(l.role==='paper'?paper:['orbit','burst'].includes(l.kind)?accent:ink);
      if(l.kind==='image')photo(l,images.get(l.id),c);
      else if(page.layout==='tulipBlue'&&l.id==='year'&&l.kind==='text')cobaltYear(l);
      else if(l.kind==='text'){
        lettering(l,color);
        if(page.layout==='signal'&&page.nine==='01'&&l.id==='monthName'&&l.font==='prata'&&l.effect==='none'&&!ko){
          c.restore();c.save();c.globalAlpha=l.opacity/100;
          c.translate(l.x+l.w/2,l.y+l.h/2);c.rotate(l.rotation*Math.PI/180);c.scale(l.w/386,l.h/118);
          c.translate(-761,-177);c.lineWidth=.95;c.strokeStyle=color;c.beginPath();
          if(l.text==='{Month}'&&[4,8].includes(displayMonth)){
            c.moveTo(603,186);c.bezierCurveTo(568,198,535,236,564,232);c.bezierCurveTo(594,227,604,175,651,168);
          }
          c.moveTo(705,240);c.bezierCurveTo(774,251,936,177,953,222);c.bezierCurveTo(955,228,949,232,945,233);c.stroke();
        }
      }
      else if(l.kind==='grid')grid(l,color);
      else shape(l,color);
      c.restore();
    }
    if(state.grain)texture(c,.048);
    c.restore();return hits;
  }
  return {W,H,create,render,pad,dates,texture};
})();
