// Per-image controls shared by the calendar inspector, preview and export.
globalThis.CalendarPhoto=(()=>{
  function create(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c}
  const controls=[
    ['blur','블러',0,12,'px',.5],['brightness','밝기',-100,100,'%'],
    ['saturation','채도',-100,100,'%'],['contrast','대비',-100,100,'%'],
    ['hue','색조',-180,180,'°'],['sepia','세피아',0,100,'%'],
    ['grayscale','흑백',0,100,'%'],['vignette','비네트',-100,100,'%'],
    ['overlay','컬러 오버레이',0,100,'%']
  ];
  const blends={multiply:'Multiply','soft-light':'Soft light',screen:'Screen',overlay:'Overlay',normal:'Normal'};
  const defaults={effectsOn:true,overlayColor:'#6f3f43',overlayBlend:'multiply',...Object.fromEntries(controls.map(([key])=>[key,0]))};
  const fields={...defaults,fileName:'',relativeX:false,relativeY:false};
  function valid(l){
    return controls.every(([key,,min,max])=>l[key]>=min&&l[key]<=max)&&
      /^#[0-9a-f]{6}$/i.test(l.overlayColor)&&Object.hasOwn(blends,l.overlayBlend)&&l.fileName.length<=255;
  }
  const cache=new WeakMap();
  function apply(img,l){
    if(!l.effectsOn||!controls.some(([key])=>l[key]))return img;
    const key=Object.keys(defaults).map(k=>l[k]).join('|');
    const prev=cache.get(img);
    if(prev?.key===key)return prev.out;
    const {width:w,height:h}=img,out=create(w,h),c=out.getContext('2d');
    const blur=l.blur*Math.max(w,h)/1000;
    c.filter='brightness('+(100+l.brightness)+'%) saturate('+(100+l.saturation)+'%) contrast('+(100+l.contrast)+'%) hue-rotate('+l.hue+'deg) sepia('+l.sepia+'%) grayscale('+l.grayscale+'%) blur('+blur+'px)';
    c.drawImage(img,0,0);c.filter='none';
    if(l.overlay||l.vignette){
      // Blend on an opaque surface and restore the filtered alpha channel once.
      const color=create(w,h),x=color.getContext('2d');
      x.fillStyle='#fff';x.fillRect(0,0,w,h);x.drawImage(out,0,0);
      if(l.overlay){
        x.globalCompositeOperation=l.overlayBlend==='normal'?'source-over':l.overlayBlend;
        x.globalAlpha=l.overlay/100;x.fillStyle=l.overlayColor;x.fillRect(0,0,w,h);
      }
      if(l.vignette){
        x.globalCompositeOperation='source-over';x.globalAlpha=Math.abs(l.vignette)/100;
        x.translate(w/2,h/2);x.scale(w*.7,h*.7);
        const g=x.createRadialGradient(0,0,0,0,0,1);
        g.addColorStop(.58,'transparent');g.addColorStop(1,l.vignette>0?'white':'black');
        x.fillStyle=g;x.fillRect(-1,-1,2,2);
      }
      c.globalCompositeOperation='source-atop';c.drawImage(color,0,0);
    }
    cache.set(img,{key,out});return out;
  }
  // A full slider sweep aligns opposite image edges with the frame.
  function geometry(l,image){
    const scale=(l.fit==='cover'?Math.max:Math.min)(l.w/image.width,l.h/image.height)*l.zoom/100;
    const w=image.width*scale,h=image.height*scale;
    const dx=Math.abs(l.w-w)/2,dy=Math.abs(l.h-h)/2;
    return {w,h,dx,dy,x:(l.w-w)/2+l.cropX*(l.relativeX?dx:l.w)/100,
      y:(l.h-h)/2+l.cropY*(l.relativeY?dy:l.h)/100};
  }
  function numberField(input,label,unit){
    const field=document.createElement('span');field.className='ml-number';
    const n=document.createElement('input');n.type='number';n.setAttribute('aria-label',label+' 값');
    for(const k of ['min','max','step','value'])n[k]=input[k];
    n.oninput=()=>{if(n.value!==''&&n.validity.valid){input.value=n.value;input.dispatchEvent(new Event('input'))}};
    n.onchange=()=>{if(n.value!==''){input.value=n.value;input.dispatchEvent(new Event('input'))}n.value=input.value;input.dispatchEvent(new Event('change'))};
    n.onkeydown=e=>{if(e.key==='Enter')n.blur()};
    input.addEventListener('input',()=>{if(n!==document.activeElement)n.value=input.value});
    field.append(n,unit);return field;
  }
  const ui=document.createElement('style');
  ui.textContent=`
  .ml-image .ml-number,#calendar #inspector .ml-number{display:flex;align-items:center;justify-content:center;border:1px solid var(--ui-line);background:var(--ui-surface);height:26px;width:64px;box-sizing:border-box;font:9px var(--mono);color:var(--ui-muted);border-radius:2px}
  .ml-image .ml-number input[type=number],#calendar #inspector .ml-number input[type=number]{width:38px!important;min-width:0!important;background:transparent!important;padding:0!important;text-align:center;border:0!important;height:22px!important;min-height:0!important;color:var(--ui-text)!important;font:600 10px var(--mono)!important;appearance:textfield}
  .ml-number input::-webkit-inner-spin-button{appearance:none}
  #calendar #inspector .photo-switch,.ml-image div.ml-fit{display:flex!important;gap:14px;border:0;padding:0}
  #calendar #inspector .photo-switch button,.ml-image .ml-fit button[data-fit]{width:auto!important;min-height:18px!important;height:18px!important;padding:0!important;border:0!important;color:var(--ui-muted);font:650 11px var(--sans);background:none!important}
  #calendar #inspector .photo-switch button.active,.ml-image .ml-fit button.active[data-fit]{color:var(--ui-accent)!important}
  #calendar #inspector .photo-inspector button.upload-zone,#photoSettings button#photo,.sg-page .sg-slot-row button[data-upload-slot]{display:flex!important;align-items:center;justify-content:flex-start;gap:10px;border:1px dashed var(--ui-focus,var(--ui-accent))!important;min-height:42px!important;border-radius:9px!important;padding:8px 11px!important;background:transparent!important;color:var(--ui-text)!important;text-align:left;font:650 11px var(--sans);width:100%}
  #calendar #inspector .photo-inspector button.upload-zone strong{white-space:nowrap}
  #calendar #inspector .photo-inspector button.upload-zone small{font:10px var(--sans);color:var(--ui-muted)}
  #calendar #inspector .photo-inspector h3,.ml-image .ml-top{font:700 11px var(--mono);color:var(--ui-muted);letter-spacing:.14em}
  #calendar #inspector .photo-inspector h3 small,.ml-image .ml-top small{font:700 12px var(--sans);letter-spacing:0;color:var(--ui-text)}
  #calendar #inspector .photo-inspector .text-btn,#crop .ml-reset{justify-self:start;justify-content:flex-start;text-align:left;font:650 11px var(--sans);color:var(--ui-muted)}
  #calendar #inspector .photo-inspector output{color:var(--ui-muted)}
  #calendar #inspector .range-field input[type=range]{height:2px!important;margin:7px 0!important}
  #calendar #inspector .photo-effects,.ml-image .ml-stack{gap:16px}
  #calendar #inspector .photo-inspector .field-note{font:11px/1.6 var(--sans)}
  .ml-image .ml-value input[type=range]{background:color-mix(in srgb,var(--ui-accent) 35%,transparent)!important}
  .sg-page .sg-slot-row{grid-template-columns:1fr auto}
  .sg-page .sg-slot-row .field-label{grid-column:1/-1}
  `;
  document.head.append(ui);
  return {numberField,geometry,controls,defaults,fields,valid,apply,blends};
})();