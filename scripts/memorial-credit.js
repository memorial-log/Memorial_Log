// Protected credit layer. Only presentation data belongs to the document.
globalThis.MemorialCredit=(()=>{
  const css=document.createElement('style');css.textContent="\n.ml-credit{display:block!important;padding:12px 0 18px!important;border:0!important;font:13px var(--sans);color:var(--ui-text)}\n.ml-credit[hidden]{display:none!important}\n.ml-credit>div{display:block!important;margin:0!important;padding:0!important;border:none!important}\n.ml-credit .inspector-subheading{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:8px}\n.ml-credit .inspector-subheading span{color:var(--ui-muted);font:700 11px var(--mono);letter-spacing:.14em}\n.ml-credit .inspector-subheading strong{font:700 13px var(--sans)}\n.ml-credit .position-inspector .inspector-subheading strong{color:var(--ui-accent);font:700 10px/1.3 var(--sans)}\n.ml-credit .ml-label{margin:15px 0 6px;font:11px var(--sans)}\n.ml-credit .color-reset-row,.ml-credit .ml-shadow-color{display:grid!important;grid-template-columns:32px minmax(0,1fr) auto!important;gap:7px;align-items:center}\n.ml-credit .ml-shadow-color{grid-template-columns:1fr 34px 88px!important;font:11px var(--sans);margin:12px 0 7px}\n.ml-credit input:not([type=checkbox]):not([type=range]),.ml-credit select{width:100%!important;min-width:0!important;box-sizing:border-box;height:34px!important;background:var(--ui-soft)!important;border:0!important;padding:7px!important;border-radius:3px!important;color:var(--ui-text)!important;font:11px var(--mono)!important}\n.ml-credit .color-reset-row input[type=color],.ml-credit .ml-shadow-color input[type=color]{padding:3px!important;width:34px!important}\n.ml-credit .color-reset-row input#creditHex,.ml-credit .ml-shadow-color input#creditShadeHex{border:1px solid var(--ui-line)!important;background:var(--ui-surface)!important;font:600 10px var(--mono)!important}\n.ml-credit button#creditReset{height:28px!important;min-height:28px!important;padding:0 8px!important;border:1px solid var(--ui-line)!important;background:var(--ui-surface)!important;color:var(--ui-muted)!important;font:650 8px/1 var(--sans)!important;border-radius:0}\n.ml-credit button.text-btn{display:block;width:auto!important;color:var(--ui-muted)!important;padding:5px 0!important;height:23px!important;min-height:0!important;margin:6px 0 15px!important;font:650 11px var(--sans)!important;background:none!important;border:0!important}\n.ml-credit button.text-btn:hover{color:var(--ui-accent)!important}\n.ml-credit #creditStyleReset{margin:13px 0 35px!important}\n.ml-credit .metric-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:7px;margin-top:13px}\n.ml-credit .metric-grid label,.ml-credit .shadow-grid label,.ml-credit .shadow-direction-fields label{display:block;font:11px var(--sans);color:var(--ui-muted)}\n.ml-credit input[type=number]{display:block;margin-top:5px}\n.ml-credit .field-note{font:11px/1.6 var(--sans);color:var(--ui-muted);margin:25px 0 17px}\n.ml-credit>.clipping-inspector{border-top:1px solid var(--ui-line)!important;padding-top:16px!important;margin-bottom:19px!important}\n.ml-credit .switch-row{display:flex;align-items:center;justify-content:space-between;min-height:54px;box-sizing:border-box;font:13px var(--sans)}\n.ml-credit input[type=checkbox]{appearance:auto!important;width:17px!important;height:17px!important;accent-color:var(--ui-accent)}\n.ml-credit .ml-power{display:grid;grid-template-columns:1fr auto;gap:5px;font:11px var(--sans);margin-top:22px}\n.ml-credit .ml-power input{grid-column:1/-1;width:100%;accent-color:var(--ui-accent)}\n.ml-credit .shadow-direction-fields,.ml-credit .shadow-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}\n.ml-credit .shadow-direction{display:grid;grid-template-columns:72px 1fr;gap:10px;align-items:center;margin:13px 0}\n.ml-credit #creditDial{position:relative;width:68px;height:68px;border-radius:50%;background-color:var(--ui-soft);border:1px solid var(--ui-line);touch-action:none;cursor:crosshair}\n.ml-credit #creditDial:before{content:'';position:absolute;left:50%;top:50%;height:1px;width:30px;background:var(--ui-text);transform-origin:0 50%;transform:rotate(var(--shadow-angle))}\n.ml-credit #creditDial span{position:absolute;left:50%;top:50%;width:8px;height:8px;border-radius:50%;border:1px solid var(--ui-text);background:var(--ui-surface);transform-origin:0 0;transform:rotate(var(--shadow-angle)) translateX(30px) translate(-50%,-50%)}\n.ml-credit details{margin-top:18px;font:600 11px var(--sans);cursor:pointer}\n.ml-credit select{margin-top:7px}\n";document.head.append(css);
  const text='Memorial Log · by gim';
  const fonts={
    sans:['고딕','"Gothic A1",Pretendard,sans-serif'],
    serif:['명조','Georgia,"Times New Roman",serif'],
    mono:['타자기','"Courier New",monospace'],
    classic:['클래식','"Palatino Linotype",Palatino,serif'],
    narrow:['콘덴스드','"Arial Narrow",Impact,sans-serif']
  };
  const limit=n=>Math.max(0,Math.min(100,n));
  function clean(v){
    const num=(key,fallback,min,max)=>Number.isFinite(v?.[key])?Math.max(min,Math.min(max,v[key])):fallback;
    return {shadow:v?.shadow===true,shade:/^#[a-f0-9]{6}$/i.test(v?.shade)?v.shade:'#22160f',
      angle:num('angle',90,0,359),distance:num('distance',8,0,120),power:num('power',35,0,100),
      blur:num('blur',18,0,120),spread:num('spread',0,-40,80),x:Number.isFinite(v?.x)?limit(v.x):50,y:Number.isFinite(v?.y)?limit(v.y):100,
      font:Object.hasOwn(fonts,v?.font)?v.font:'sans',
      color:typeof v?.color==='string'&&/^#[a-f0-9]{6}$/i.test(v.color)?v.color:''};
  }
  function fontSize(w,h){return Math.max(7,7*Math.max(w,h)/960)}
  function mount({dimensions,outputSize=fontSize,outputBottom,surface,controls,read,write,select,begin=()=>{},end=()=>{},busy=()=>false}){
    const override=document.createElement('style');
    override.textContent='#calendar #scroll #creditDial{width:68px!important;height:68px!important;min-height:68px!important;border-radius:50%!important;padding:0!important;background-color:var(--ui-soft)!important} #calendar #scroll .ml-credit .field-note{margin:25px 0 17px!important} .ml-credit #creditPower{appearance:none;height:2px;margin:10px 0;background:var(--ui-line)} .ml-credit #creditPower::-webkit-slider-thumb{appearance:none;width:11px;height:11px;background:var(--ui-surface);border:1px solid var(--ui-accent);border-radius:50%}';
    document.head.append(override);
    const hit=document.createElement('button');
    hit.id='creditHandle';hit.type='button';hit.setAttribute('aria-label',text+' 위치 이동');
    hit.style.cssText='position:absolute;z-index:4;transform:translate(-50%,-50%);padding:0;min-height:0;min-width:0;background:transparent;border:0;box-shadow:none;touch-action:none;cursor:move;display:block';
    surface.parentElement.append(hit);
    hit.onmouseenter=()=>hit.style.outline='1px dashed #95867e';
    hit.onmouseleave=()=>hit.style.outline='';
    controls.classList.add('ml-credit');
    controls.innerHTML=`
      <div class="layer-style-inspector active">
        <div class="inspector-subheading"><span>LAYER STYLE</span></div>
        <div class="ml-label">지정 색상</div>
        <div class="color-reset-row">
          <input type="color" id="creditColor" aria-label="지정 색상">
          <input id="creditHex" aria-label="출처 HEX" maxlength="7">
          <button type="button" id="creditReset">원래대로</button>
        </div>
        <button type="button" class="text-btn" id="creditStyleReset">레이어 스타일 모두 원래대로</button>
      </div>
      <div class="position-inspector active">
        <div class="inspector-subheading"><span>FREE POSITION</span><strong>이 작업에서만 적용</strong></div>
        <div class="metric-grid object-metric-grid">
          <label>X PX<input id="creditX" type="number" step="0.1"></label>
          <label>Y PX<input id="creditY" type="number" step="0.1"></label>
        </div>
        <button class="text-btn" type="button" id="creditPositionReset">모양 원래대로</button>
        <p class="field-note">출처를 드래그하거나 PNG 기준 좌표를 입력하세요. 출처는 항상 최상단에 표시되며 숨기거나 삭제할 수 없습니다.</p>
      </div>
      <div class="clipping-inspector active">
        <div class="inspector-subheading"><span>CLIPPING</span><strong>필수 출처</strong></div>
        <label class="switch-row"><strong>아래 레이어에 클리핑</strong><input type="checkbox" disabled title="출처는 잘리지 않도록 보호됩니다"></label>
      </div>
      <div class="shadow-inspector active">
        <div class="inspector-subheading"><span>SHADOW</span><strong>그림자</strong></div>
        <label class="switch-row"><strong>그림자 사용</strong><input id="creditShadow" type="checkbox"></label>
        <div class="ml-shadow-color">색상<input id="creditShade" type="color" aria-label="그림자 색상"><input id="creditShadeHex" maxlength="7" aria-label="그림자 HEX"></div>
        <button class="text-btn" type="button" id="creditShadeReset">그림자 색 원래대로</button>
        <label class="ml-power"><strong>진하기</strong><output id="creditPercent"></output><input type="range" min="0" max="100" id="creditPower"></label>
        <div class="shadow-direction">
          <button class="shadow-angle-dial" id="creditDial" type="button" role="slider" aria-label="그림자 각도" aria-valuemin="0" aria-valuemax="359"><span></span></button>
          <div class="shadow-direction-fields">
            <label>각도<input id="creditAngle" type="number" min="0" max="359"></label>
            <label>거리<input id="creditDistance" type="number" min="0" max="120"></label>
          </div>
        </div>
        <div class="shadow-grid">
          <label>흐림<input type="number" id="creditBlur" min="0" max="120"></label>
          <label>확산<input type="number" id="creditSpread" min="-40" max="80"></label>
        </div>
      </div>
      <details><summary>글꼴</summary><select id="creditFont" aria-label="출처 글꼴"></select></details>`;
    const find=id=>controls.querySelector('#credit'+id);
    for(const [key,[label,face]] of Object.entries(fonts)){
      const opt=new Option(label,key);opt.style.fontFamily=face;find('Font').add(opt);
    }
    const metrics=document.createElement('canvas').getContext('2d');
    const defaultInk='#000000';let drag,area;
    const keys=['font','color','shadow','shade','power','angle','distance','blur','spread','x','y'];
    const inputFor=key=>find(key[0].toUpperCase()+key.slice(1));
    function sync(){
      const v=clean(read());
      for(const key of keys){
        const input=inputFor(key);
        if(key==='shadow'){input.checked=v.shadow;continue}
        if(input===document.activeElement&&input.type==='number')continue;
        let n=v[key];
        if(key==='color')n=n||defaultInk;
        if(key==='x'||key==='y'){
          if(!area)continue;
          const [lo,hi]=area[key];
          n=+(lo+(hi-lo)*n/100).toFixed(1);
          input.title='PNG 기준 '+n+' px';
        }
        input.value=n;
      }
      find('Hex').value=(v.color||defaultInk).toUpperCase();
      find('ShadeHex').value=v.shade.toUpperCase();
      find('Percent').textContent=v.power+'%';
      find('Dial').style.setProperty('--shadow-angle',v.angle+'deg');
      find('Dial').setAttribute('aria-valuenow',v.angle);
    }
    function change(patch){
      if(busy())return;
      write(clean({...clean(read()),...patch}));sync();
    }
    for(const key of keys){
      const input=inputFor(key);
      input.oninput=()=>{
        let n=input.type==='checkbox'?input.checked:input.value;
        if(input.type==='number'||input.type==='range'){
          if(n==='')return;
          n=+n;
          if(key==='x'||key==='y'){
            if(!area)return;
            const [lo,hi]=area[key];n=100*(n-lo)/(hi-lo);
          }
        }
        begin('credit-'+key);change({[key]:n});
      };
      input.onchange=end;input.onblur=()=>{end();sync()};
      input.onkeydown=e=>{if(e.key==='Enter')input.blur()};
    }
    for(const [key,id] of [['color','Hex'],['shade','ShadeHex']]){
      const field=find(id);
      field.onchange=()=>{
        const value='#'+field.value.trim().replace(/^#/,'');
        if(/^#[a-f0-9]{6}$/i.test(value)){begin();change({[key]:value});end()}else sync();
      };
      field.onkeydown=e=>{if(e.key==='Enter')field.blur()};
    }
    const dial=find('Dial');
    dial.onpointerdown=e=>{dial.setPointerCapture(e.pointerId);dial.onpointermove(e)};
    dial.onpointermove=e=>{
      if(!dial.hasPointerCapture(e.pointerId))return;
      const r=dial.getBoundingClientRect();
      begin('credit-angle');change({angle:(360+Math.round(Math.atan2(e.clientY-r.y-r.height/2,e.clientX-r.x-r.width/2)*180/Math.PI))%360});
    };
    dial.onlostpointercapture=end;
    dial.onkeydown=e=>{
      const delta={ArrowLeft:-1,ArrowRight:1,ArrowDown:-1,ArrowUp:1}[e.key];
      if(delta){e.preventDefault();begin();change({angle:(clean(read()).angle+delta+360)%360});end()}
    };
    const {x,y,...style}=clean();
    for(const [id,patch] of Object.entries({Reset:{color:''},StyleReset:style,PositionReset:{x,y},ShadeReset:{shade:style.shade}})){
      find(id).onclick=()=>{begin();change(patch);end()};
    }
    hit.onpointerdown=e=>{
      if(e.button!==0||busy()||!area)return;
      e.preventDefault();e.stopPropagation();select();
      hit.setPointerCapture(e.pointerId);drag={x:e.clientX,y:e.clientY,start:clean(read()),area};
    };
    hit.onpointermove=e=>{
      if(!drag)return;
      const {x,y,start,area:a}=drag;
      begin('credit-drag');
      change({x:start.x+100*(e.clientX-x)/a.w,y:start.y+100*(e.clientY-y)/a.h});
    };
    hit.onlostpointercapture=()=>{drag=null;end()};
    hit.onclick=e=>{e.stopPropagation();if(!e.detail)select()};
    function paint(ctx,w,h,{preview=false,size=fontSize(w,h),top=0,bottom=h}={}){
      const v=clean(read());
      ctx.save();ctx.resetTransform();ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
      ctx.font='600 '+size+'px '+fonts[v.font][1];
      ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineJoin='round';
      metrics.font=ctx.font;
      const tw=Math.min(w-size,metrics.measureText(text).width),dx=tw/2+size*.35;
      const x=dx+(w-2*dx)*v.x/100,y=top+size*.9+(bottom-top-size*1.8)*v.y/100;
      const ink=v.color||defaultInk;
      ctx.fillStyle=ink;
      ctx.shadowColor='transparent';
      ctx.shadowBlur=ctx.shadowOffsetX=ctx.shadowOffsetY=0;
      if(v.shadow){
        const k=size/8,a=v.angle*Math.PI/180;
        ctx.save();
        ctx.shadowColor=v.shade+Math.round(v.power*2.55).toString(16).padStart(2,'0');
        ctx.shadowOffsetX=Math.cos(a)*v.distance*k;
        ctx.shadowOffsetY=Math.sin(a)*v.distance*k;
        ctx.shadowBlur=v.blur*k;
        if(v.spread>0){ctx.lineWidth=v.spread*k*2;ctx.strokeStyle=ink;ctx.translate(-2*w,0);ctx.shadowOffsetX+=2*w;ctx.strokeText(text,x,y,w-size)}
        else{ctx.translate(-2*w,0);ctx.shadowOffsetX+=2*w;ctx.globalAlpha=Math.max(.05,1+v.spread/40);ctx.fillText(text,x,y,w-size)}
        ctx.restore();
      }
      ctx.fillText(text,x,y,w-size);ctx.restore();
      if(preview){
        const sx=surface.clientWidth/w,sy=surface.clientHeight/h;
        const [pw,ph]=dimensions();
        const ps=outputSize(pw,ph);
        metrics.font='600 '+ps+'px '+fonts[v.font][1];
        const inset=Math.min(pw-ps,metrics.measureText(text).width)/2+ps*.35;
        const endY=outputBottom?outputBottom(ph,ps):ph-ps*.9;
        area={x:[inset,pw-inset],y:[ps*.9,endY],w:Math.max(1,(w-2*dx)*sx),h:Math.max(1,(bottom-top-size*1.8)*sy)};
        Object.assign(hit.style,{left:x/w*100+'%',top:y/h*100+'%',width:(tw+4)*sx+'px',height:Math.max(14,size*1.6*sy)+'px'});

        if(!controls.contains(document.activeElement)||document.activeElement.type!=='text')sync()
      }
    }
    sync();return {paint,sync};
  }
  return {mount,clean,fontSize};
})();
