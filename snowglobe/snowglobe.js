(()=>{var Ax=Object.create;var Vu=Object.defineProperty;var Cx=Object.getOwnPropertyDescriptor;var Rx=Object.getOwnPropertyNames;var Px=Object.getPrototypeOf,Ix=Object.prototype.hasOwnProperty;var Lx=(s,t)=>()=>(t||s((t={exports:{}}).exports,t),t.exports),Dx=(s,t)=>{for(var e in t)Vu(s,e,{get:t[e],enumerable:!0})},Ux=(s,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of Rx(t))!Ix.call(s,i)&&i!==e&&Vu(s,i,{get:()=>t[i],enumerable:!(n=Cx(t,i))||n.enumerable});return s};var Nx=(s,t,e)=>(e=s!=null?Ax(Px(s)):{},Ux(t||!s||!s.__esModule?Vu(e,"default",{value:s,enumerable:!0}):e,s));var gv=Lx(bp=>{var av=Object.defineProperty,Ww=s=>av(s,"__esModule",{value:!0}),Xw=(s,t)=>{for(var e in t)av(s,e,{get:t[e],enumerable:!0})};Ww(bp);Xw(bp,{GIFEncoder:()=>pv,applyPalette:()=>tE,default:()=>hE,nearestColor:()=>sE,nearestColorIndex:()=>dv,nearestColorIndexWithDistance:()=>fv,prequantize:()=>Qw,quantize:()=>Kw,snapColorsToPalette:()=>iE});var qw={signature:"GIF",version:"89a",trailer:59,extensionIntroducer:33,applicationExtensionLabel:255,graphicControlExtensionLabel:249,imageSeparator:44,signatureSize:3,versionSize:3,globalColorTableFlagMask:128,colorResolutionMask:112,sortFlagMask:8,globalColorTableSizeMask:7,applicationIdentifierSize:8,applicationAuthCodeSize:3,disposalMethodMask:28,userInputFlagMask:2,transparentColorFlagMask:1,localColorTableFlagMask:128,interlaceFlagMask:64,idSortFlagMask:32,localColorTableSizeMask:7};function lv(s=256){let t=0,e=new Uint8Array(s);return{get buffer(){return e.buffer},reset(){t=0},bytesView(){return e.subarray(0,t)},bytes(){return e.slice(0,t)},writeByte(i){n(t+1),e[t]=i,t++},writeBytes(i,r=0,o=i.length){n(t+o);for(let a=0;a<o;a++)e[t++]=i[a+r]},writeBytesView(i,r=0,o=i.byteLength){n(t+o),e.set(i.subarray(r,r+o),t),t+=o}};function n(i){var r=e.length;if(r>=i)return;var o=1024*1024;i=Math.max(i,r*(r<o?2:1.125)>>>0),r!=0&&(i=Math.max(i,256));let a=e;e=new Uint8Array(i),t>0&&e.set(a.subarray(0,t),0)}}var _p=12,sv=5003,Yw=[0,1,3,7,15,31,63,127,255,511,1023,2047,4095,8191,16383,32767,65535];function Zw(s,t,e,n,i=lv(512),r=new Uint8Array(256),o=new Int32Array(sv),a=new Int32Array(sv)){let l=o.length,c=Math.max(2,n);r.fill(0),a.fill(0),o.fill(-1);let u=0,h=0,d=c+1,f=d,p=!1,v=f,g=(1<<v)-1,m=1<<d-1,x=m+1,y=m+2,_=0,E=e[0],w=0;for(let M=l;M<65536;M*=2)++w;w=8-w,i.writeByte(c),T(m);let S=e.length;for(let M=1;M<S;M++)t:{let b=e[M],R=(b<<_p)+E,F=b<<w^E;if(o[F]===R){E=a[F];break t}let N=F===0?1:l-F;for(;o[F]>=0;)if(F-=N,F<0&&(F+=l),o[F]===R){E=a[F];break t}T(E),E=b,y<1<<_p?(a[F]=y++,o[F]=R):(o.fill(-1),y=m+2,p=!0,T(m))}return T(E),T(x),i.writeByte(0),i.bytesView();function T(M){for(u&=Yw[h],h>0?u|=M<<h:u=M,h+=v;h>=8;)r[_++]=u&255,_>=254&&(i.writeByte(_),i.writeBytesView(r,0,_),_=0),u>>=8,h-=8;if((y>g||p)&&(p?(v=f,g=(1<<v)-1,p=!1):(++v,g=v===_p?1<<v:(1<<v)-1)),M==x){for(;h>0;)r[_++]=u&255,_>=254&&(i.writeByte(_),i.writeBytesView(r,0,_),_=0),u>>=8,h-=8;_>0&&(i.writeByte(_),i.writeBytesView(r,0,_),_=0)}}}var $w=Zw;function cv(s,t,e){return s<<8&63488|t<<2&992|e>>3}function hv(s,t,e,n){return s>>4|t&240|(e&240)<<4|(n&240)<<8}function uv(s,t,e){return s>>4<<8|t&240|e>>4}function ru(s,t,e){return s<t?t:s>e?e:s}function Ya(s){return s*s}function rv(s,t,e){var n=0,i=1e100;let r=s[t],o=r.cnt,a=r.ac,l=r.rc,c=r.gc,u=r.bc;for(var h=r.fw;h!=0;h=s[h].fw){let f=s[h],p=f.cnt,v=o*p/(o+p);if(!(v>=i)){var d=0;e&&(d+=v*Ya(f.ac-a),d>=i)||(d+=v*Ya(f.rc-l),!(d>=i)&&(d+=v*Ya(f.gc-c),!(d>=i)&&(d+=v*Ya(f.bc-u),!(d>=i)&&(i=d,n=h))))}}r.err=i,r.nn=n}function yp(){return{ac:0,rc:0,gc:0,bc:0,cnt:0,nn:0,fw:0,bk:0,tm:0,mtm:0,err:0}}function Jw(s,t){let e=t==="rgb444"?4096:65536,n=new Array(e),i=s.length;if(t==="rgba4444")for(let r=0;r<i;++r){let o=s[r],a=o>>24&255,l=o>>16&255,c=o>>8&255,u=o&255,h=hv(u,c,l,a),d=h in n?n[h]:n[h]=yp();d.rc+=u,d.gc+=c,d.bc+=l,d.ac+=a,d.cnt++}else if(t==="rgb444")for(let r=0;r<i;++r){let o=s[r],a=o>>16&255,l=o>>8&255,c=o&255,u=uv(c,l,a),h=u in n?n[u]:n[u]=yp();h.rc+=c,h.gc+=l,h.bc+=a,h.cnt++}else for(let r=0;r<i;++r){let o=s[r],a=o>>16&255,l=o>>8&255,c=o&255,u=cv(c,l,a),h=u in n?n[u]:n[u]=yp();h.rc+=c,h.gc+=l,h.bc+=a,h.cnt++}return n}function Kw(s,t,e={}){let{format:n="rgb565",clearAlpha:i=!0,clearAlphaColor:r=0,clearAlphaThreshold:o=0,oneBitAlpha:a=!1}=e;if(!s||!s.buffer)throw new Error("quantize() expected RGBA Uint8Array data");if(!(s instanceof Uint8Array)&&!(s instanceof Uint8ClampedArray))throw new Error("quantize() expected RGBA Uint8Array data");let l=new Uint32Array(s.buffer),c=e.useSqrt!==!1,u=n==="rgba4444",h=Jw(l,n),d=h.length,f=d-1,p=new Uint32Array(d+1);for(var v=0,m=0;m<d;++m){let q=h[m];if(q!=null){var g=1/q.cnt;u&&(q.ac*=g),q.rc*=g,q.gc*=g,q.bc*=g,h[v++]=q}}Ya(t)/v<.022&&(c=!1);for(var m=0;m<v-1;++m)h[m].fw=m+1,h[m+1].bk=m,c&&(h[m].cnt=Math.sqrt(h[m].cnt));c&&(h[m].cnt=Math.sqrt(h[m].cnt));var x,y,_;for(m=0;m<v;++m){rv(h,m,!1);var E=h[m].err;for(y=++p[0];y>1&&(_=y>>1,!(h[x=p[_]].err<=E));y=_)p[y]=x;p[y]=m}var w=v-t;for(m=0;m<w;){for(var S;;){var T=p[1];if(S=h[T],S.tm>=S.mtm&&h[S.nn].mtm<=S.tm)break;S.mtm==f?T=p[1]=p[p[0]--]:(rv(h,T,!1),S.tm=m);var E=h[T].err;for(y=1;(_=y+y)<=p[0]&&(_<p[0]&&h[p[_]].err>h[p[_+1]].err&&_++,!(E<=h[x=p[_]].err));y=_)p[y]=x;p[y]=T}var M=h[S.nn],b=S.cnt,R=M.cnt,g=1/(b+R);u&&(S.ac=g*(b*S.ac+R*M.ac)),S.rc=g*(b*S.rc+R*M.rc),S.gc=g*(b*S.gc+R*M.gc),S.bc=g*(b*S.bc+R*M.bc),S.cnt+=M.cnt,S.mtm=++m,h[M.bk].fw=M.fw,h[M.fw].bk=M.bk,M.mtm=f}let F=[];var N=0;for(m=0;;++N){let H=ru(Math.round(h[m].rc),0,255),q=ru(Math.round(h[m].gc),0,255),V=ru(Math.round(h[m].bc),0,255),et=255;u&&(et=ru(Math.round(h[m].ac),0,255),a&&(et=et<=(typeof a=="number"?a:127)?0:255),i&&et<=o&&(H=q=V=r,et=0));let L=u?[H,q,V,et]:[H,q,V];if(jw(F,L)||F.push(L),(m=h[m].fw)==0)break}return F}function jw(s,t){for(let e=0;e<s.length;e++){let n=s[e],i=n[0]===t[0]&&n[1]===t[1]&&n[2]===t[2],r=n.length>=4&&t.length>=4?n[3]===t[3]:!0;if(i&&r)return!0}return!1}function au(s,t){var e=0,n;for(n=0;n<s.length;n++){let i=s[n]-t[n];e+=i*i}return e}function ou(s,t){return t>1?Math.round(s/t)*t:s}function Qw(s,{roundRGB:t=5,roundAlpha:e=10,oneBitAlpha:n=null}={}){let i=new Uint32Array(s.buffer);for(let r=0;r<i.length;r++){let o=i[r],a=o>>24&255,l=o>>16&255,c=o>>8&255,u=o&255;a=ou(a,e),n&&(a=a<=(typeof n=="number"?n:127)?0:255),u=ou(u,t),c=ou(c,t),l=ou(l,t),i[r]=a<<24|l<<16|c<<8|u<<0}}function tE(s,t,e="rgb565"){if(!s||!s.buffer)throw new Error("quantize() expected RGBA Uint8Array data");if(!(s instanceof Uint8Array)&&!(s instanceof Uint8ClampedArray))throw new Error("quantize() expected RGBA Uint8Array data");if(t.length>256)throw new Error("applyPalette() only works with 256 colors or less");let n=new Uint32Array(s.buffer),i=n.length,r=e==="rgb444"?4096:65536,o=new Uint8Array(i),a=new Array(r),l=e==="rgba4444";if(e==="rgba4444")for(let c=0;c<i;c++){let u=n[c],h=u>>24&255,d=u>>16&255,f=u>>8&255,p=u&255,v=hv(p,f,d,h),g=v in a?a[v]:a[v]=eE(p,f,d,h,t);o[c]=g}else{let c=e==="rgb444"?uv:cv;for(let u=0;u<i;u++){let h=n[u],d=h>>16&255,f=h>>8&255,p=h&255,v=c(p,f,d),g=v in a?a[v]:a[v]=nE(p,f,d,t);o[u]=g}}return o}function eE(s,t,e,n,i){let r=0,o=1e100;for(let a=0;a<i.length;a++){let l=i[a],c=l[3],u=_r(c-n);if(u>o)continue;let h=l[0];if(u+=_r(h-s),u>o)continue;let d=l[1];if(u+=_r(d-t),u>o)continue;let f=l[2];u+=_r(f-e),!(u>o)&&(o=u,r=a)}return r}function nE(s,t,e,n){let i=0,r=1e100;for(let o=0;o<n.length;o++){let a=n[o],l=a[0],c=_r(l-s);if(c>r)continue;let u=a[1];if(c+=_r(u-t),c>r)continue;let h=a[2];c+=_r(h-e),!(c>r)&&(r=c,i=o)}return i}function iE(s,t,e=5){if(!s.length||!t.length)return;let n=s.map(o=>o.slice(0,3)),i=e*e,r=s[0].length;for(let o=0;o<t.length;o++){let a=t[o];a.length<r?a=[a[0],a[1],a[2],255]:a.length>r?a=a.slice(0,3):a=a.slice();let l=fv(n,a.slice(0,3),au),c=l[0],u=l[1];u>0&&u<=i&&(s[c]=a)}}function _r(s){return s*s}function dv(s,t,e=au){let n=1/0,i=-1;for(let r=0;r<s.length;r++){let o=s[r],a=e(t,o);a<n&&(n=a,i=r)}return i}function fv(s,t,e=au){let n=1/0,i=-1;for(let r=0;r<s.length;r++){let o=s[r],a=e(t,o);a<n&&(n=a,i=r)}return[i,n]}function sE(s,t,e=au){return s[dv(s,t,e)]}function pv(s={}){let{initialCapacity:t=4096,auto:e=!0}=s,n=lv(t),i=5003,r=new Uint8Array(256),o=new Int32Array(i),a=new Int32Array(i),l=!1;return{reset(){n.reset(),l=!1},finish(){n.writeByte(qw.trailer)},bytes(){return n.bytes()},bytesView(){return n.bytesView()},get buffer(){return n.buffer},get stream(){return n},writeHeader:c,writeFrame(u,h,d,f={}){let{transparent:p=!1,transparentIndex:v=0,delay:g=0,palette:m=null,repeat:x=0,colorDepth:y=8,dispose:_=-1}=f,E=!1;if(e?l||(E=!0,c(),l=!0):E=!!f.first,h=Math.max(0,Math.floor(h)),d=Math.max(0,Math.floor(d)),E){if(!m)throw new Error("First frame must include a { palette } option");oE(n,h,d,m,y),ov(n,m),x>=0&&aE(n,x)}let w=Math.round(g/10);rE(n,_,w,p,v);let S=!!m&&!E;lE(n,h,d,S?m:null),S&&ov(n,m),cE(n,u,h,d,y,r,o,a)}};function c(){mv(n,"GIF89a")}}function rE(s,t,e,n,i){s.writeByte(33),s.writeByte(249),s.writeByte(4),i<0&&(i=0,n=!1);var r,o;n?(r=1,o=2):(r=0,o=0),t>=0&&(o=t&7),o<<=2,s.writeByte(0|o|0|r),_s(s,e),s.writeByte(i||0),s.writeByte(0)}function oE(s,t,e,n,i=8){let a=Mp(n.length)-1,l=128|i-1<<4|0|a,c=0,u=0;_s(s,t),_s(s,e),s.writeBytes([l,c,u])}function aE(s,t){s.writeByte(33),s.writeByte(255),s.writeByte(11),mv(s,"NETSCAPE2.0"),s.writeByte(3),s.writeByte(1),_s(s,t),s.writeByte(0)}function ov(s,t){let e=1<<Mp(t.length);for(let n=0;n<e;n++){let i=[0,0,0];n<t.length&&(i=t[n]),s.writeByte(i[0]),s.writeByte(i[1]),s.writeByte(i[2])}}function lE(s,t,e,n){if(s.writeByte(44),_s(s,0),_s(s,0),_s(s,t),_s(s,e),n){let o=Mp(n.length)-1;s.writeByte(128|o)}else s.writeByte(0)}function cE(s,t,e,n,i=8,r,o,a){$w(e,n,t,i,s,r,o,a)}function _s(s,t){s.writeByte(t&255),s.writeByte(t>>8&255)}function mv(s,t){for(var e=0;e<t.length;e++)s.writeByte(t.charCodeAt(e))}function Mp(s){return Math.max(Math.ceil(Math.log2(s)),1)}var hE=pv});globalThis.CalendarPhoto=(()=>{function s(h,d){let f=document.createElement("canvas");return f.width=h,f.height=d,f}let t=[["blur","\uBE14\uB7EC",0,12,"px",.5],["brightness","\uBC1D\uAE30",-100,100,"%"],["saturation","\uCC44\uB3C4",-100,100,"%"],["contrast","\uB300\uBE44",-100,100,"%"],["hue","\uC0C9\uC870",-180,180,"\xB0"],["sepia","\uC138\uD53C\uC544",0,100,"%"],["grayscale","\uD751\uBC31",0,100,"%"],["vignette","\uBE44\uB124\uD2B8",-100,100,"%"],["overlay","\uCEEC\uB7EC \uC624\uBC84\uB808\uC774",0,100,"%"]],e={multiply:"Multiply","soft-light":"Soft light",screen:"Screen",overlay:"Overlay",normal:"Normal"},n={effectsOn:!0,overlayColor:"#6f3f43",overlayBlend:"multiply",...Object.fromEntries(t.map(([h])=>[h,0]))},i={...n,fileName:"",relativeX:!1,relativeY:!1};function r(h){return t.every(([d,,f,p])=>h[d]>=f&&h[d]<=p)&&/^#[0-9a-f]{6}$/i.test(h.overlayColor)&&Object.hasOwn(e,h.overlayBlend)&&h.fileName.length<=255}let o=new WeakMap;function a(h,d){if(!d.effectsOn||!t.some(([_])=>d[_]))return h;let f=Object.keys(n).map(_=>d[_]).join("|"),p=o.get(h);if(p?.key===f)return p.out;let{width:v,height:g}=h,m=s(v,g),x=m.getContext("2d"),y=d.blur*Math.max(v,g)/1e3;if(x.filter="brightness("+(100+d.brightness)+"%) saturate("+(100+d.saturation)+"%) contrast("+(100+d.contrast)+"%) hue-rotate("+d.hue+"deg) sepia("+d.sepia+"%) grayscale("+d.grayscale+"%) blur("+y+"px)",x.drawImage(h,0,0),x.filter="none",d.overlay||d.vignette){let _=s(v,g),E=_.getContext("2d");if(E.fillStyle="#fff",E.fillRect(0,0,v,g),E.drawImage(m,0,0),d.overlay&&(E.globalCompositeOperation=d.overlayBlend==="normal"?"source-over":d.overlayBlend,E.globalAlpha=d.overlay/100,E.fillStyle=d.overlayColor,E.fillRect(0,0,v,g)),d.vignette){E.globalCompositeOperation="source-over",E.globalAlpha=Math.abs(d.vignette)/100,E.translate(v/2,g/2),E.scale(v*.7,g*.7);let w=E.createRadialGradient(0,0,0,0,0,1);w.addColorStop(.58,"transparent"),w.addColorStop(1,d.vignette>0?"white":"black"),E.fillStyle=w,E.fillRect(-1,-1,2,2)}x.globalCompositeOperation="source-atop",x.drawImage(_,0,0)}return o.set(h,{key:f,out:m}),m}function l(h,d){let f=(h.fit==="cover"?Math.max:Math.min)(h.w/d.width,h.h/d.height)*h.zoom/100,p=d.width*f,v=d.height*f,g=Math.abs(h.w-p)/2,m=Math.abs(h.h-v)/2;return{w:p,h:v,dx:g,dy:m,x:(h.w-p)/2+h.cropX*(h.relativeX?g:h.w)/100,y:(h.h-v)/2+h.cropY*(h.relativeY?m:h.h)/100}}function c(h,d,f){let p=document.createElement("span");p.className="ml-number";let v=document.createElement("input");v.type="number",v.setAttribute("aria-label",d+" \uAC12");for(let g of["min","max","step","value"])v[g]=h[g];return v.oninput=()=>{v.value!==""&&v.validity.valid&&(h.value=v.value,h.dispatchEvent(new Event("input")))},v.onchange=()=>{v.value!==""&&(h.value=v.value,h.dispatchEvent(new Event("input"))),v.value=h.value,h.dispatchEvent(new Event("change"))},v.onkeydown=g=>{g.key==="Enter"&&v.blur()},h.addEventListener("input",()=>{v!==document.activeElement&&(v.value=h.value)}),p.append(v,f),p}let u=document.createElement("style");return u.textContent=`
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
  `,document.head.append(u),{numberField:c,geometry:l,controls:t,defaults:n,fields:i,valid:r,apply:a,blends:e}})();var ts=globalThis.CalendarPhoto;function oi(s={}){let t={...ts.defaults,fit:"cover",scale:1,cx:0,cy:0};for(let[e,n,i]of[...ts.controls.map(([r,,o,a])=>[r,o,a]),["scale",1,3.2],["cx",-1,1],["cy",-1,1]])Number.isFinite(s?.[e])&&(t[e]=Math.min(i,Math.max(n,s[e])));return s?.fit==="contain"&&(t.fit="contain"),s?.effectsOn===!1&&(t.effectsOn=!1),typeof s?.overlayColor=="string"&&/^#[a-f0-9]{6}$/i.test(s.overlayColor)&&(t.overlayColor=s.overlayColor),Object.hasOwn(ts.blends,s?.overlayBlend)&&(t.overlayBlend=s.overlayBlend),t}function gm(s,t,e=!1){let n=oi(t),i=ts.apply(s,n);if(!e||i===s&&n.scale===1)return i;let r=document.createElement("canvas"),o=r.width=s.width,a=r.height=s.height,l=r.getContext("2d"),c=o*(1-n.scale),u=a*(1-n.scale);return l.drawImage(i,c*(1-n.cx)/2,u*(1-n.cy)/2,o*n.scale,a*n.scale),l.globalCompositeOperation="destination-in",l.drawImage(s,0,0),r}var vm=document.createElement("style");vm.textContent=`
.ml-image{display:grid;gap:12px;margin:14px 0;min-width:0;grid-template-columns:minmax(0,1fr);font:11px var(--sans);color:var(--ui-text)}
.ml-image .ml-top{display:flex;justify-content:space-between;align-items:baseline;font:700 11px var(--mono);letter-spacing:.14em;color:var(--ui-muted)}
.ml-image .ml-top small{font:700 10px var(--sans);letter-spacing:0;color:var(--ui-accent)}
.ml-image .ml-fit{display:grid;grid-template-columns:1fr 1fr;border:1px solid var(--ui-line);padding:2px}
.ml-image .ml-fit button{height:27px;border:0;font:600 11px var(--sans);color:var(--ui-muted);background:none}
.ml-image .ml-fit button.active{color:var(--ui-surface);background:var(--ui-text)}
.ml-image .ml-stack{display:grid;grid-template-columns:minmax(0,1fr);gap:14px}
.ml-image .ml-stack[hidden]{display:none!important}
.ml-image label.ml-value{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;color:inherit;font-size:11px;gap:6px}
.ml-image output{font:11px var(--mono);color:var(--ui-muted)}
.ml-image .ml-value input[type=range]{width:100%;margin:5px 0;appearance:none;height:2px;background:var(--ui-line);padding:0}
.ml-image input[type=range]::-webkit-slider-thumb{appearance:none;width:11px;height:11px;border-radius:50%;background:var(--ui-surface);border:1px solid var(--ui-accent)}
.ml-image .ml-toggle{display:flex;align-items:center;justify-content:space-between;font:700 13px var(--sans)}
.ml-image input[type=checkbox]{width:17px;height:17px;appearance:auto;accent-color:var(--ui-accent)}
.ml-image .ml-reset{background:none;color:var(--ui-muted);font:650 11px var(--sans);text-align:left;justify-content:flex-start;border:0;padding:0;min-height:22px}
.ml-image .ml-tone{display:grid;grid-template-columns:1fr 32px 82px;align-items:center;gap:6px}
.ml-image .ml-tone input{width:100%;min-width:0;box-sizing:border-box;font:11px var(--mono);height:32px}
.ml-image .ml-value select{width:65%;height:32px;font:11px var(--sans)}
.ml-image .ml-hint{font:11px/1.55 var(--sans);color:var(--ui-muted);margin:0}
`;document.head.append(vm);function xm(s,t,e,n=!1,i=()=>{}){let r=oi(t),o=document.createElement("div");o.className="ml-image",o.innerHTML=`<div class="ml-top">CURRENT IMAGE SLOT</div>
    ${n?'<p class="ml-hint">\uC544\uD06C\uB9B4 \uC724\uACFD\uC740 \uADF8\uB300\uB85C \uB450\uACE0 \uC548\uCABD \uC774\uBBF8\uC9C0\uB9CC \uC870\uC808\uD574\uC694.</p>':'<span>\uB9DE\uCDA4</span><div class="ml-fit"><button type="button" data-fit="contain">\uC804\uCCB4 \uD45C\uC2DC</button><button type="button" data-fit="cover">\uC601\uC5ED \uCC44\uC6B0\uAE30</button></div>'}
    <div class="ml-stack" data-move></div><button type="button" class="ml-reset" data-home>\uC774\uBBF8\uC9C0 \uC704\uCE58 \uCD08\uAE30\uD654</button>
    <div class="ml-top">IMAGE EFFECTS<small>\uC120\uD0DD\uD55C \uC774\uBBF8\uC9C0\uC5D0\uB9CC \uC801\uC6A9</small></div>
    <label class="ml-toggle">\uC804\uCCB4 \uC774\uBBF8\uC9C0 \uD6A8\uACFC<input type="checkbox" data-photo="effectsOn"></label>
    <div class="ml-stack" data-fx></div>`,s.replaceChildren(o);let a=x=>o.querySelector(x),l=a("[data-move]"),c=a("[data-fx]");function u(x,y){Object.assign(r,y),e({...r},x)}function h(x,y,_,E,w,S="",T=1,M=1){let b=document.createElement("label");b.className="ml-value",b.innerHTML="<strong>"+_+'</strong><output></output><input type="range">';let R=b.lastChild;R.dataset.photo=y,R.setAttribute("aria-label",_),Object.assign(R,{min:E,max:w,step:T});let F=b.children[1];R.value=r[y]*M,x===c&&F.replaceWith(ts.numberField(R,_,S)),R.oninput=()=>{u(y,{[y]:+R.value/M}),F.textContent=R.value+S},R.onchange=i,R.dataset.factor=M,R.dataset.unit=S,x.append(b)}h(l,"scale","\uC774\uBBF8\uC9C0 \uD655\uB300",100,Math.max(300,Math.ceil(r.scale*100)),"%",1,100),h(l,"cx","\uAC00\uB85C \uC704\uCE58",-100,100,"",1,100),h(l,"cy","\uC138\uB85C \uC704\uCE58",-100,100,"",1,100);for(let x of ts.controls)h(c,...x);c.insertAdjacentHTML("beforeend",'<div class="ml-tone">\uC624\uBC84\uB808\uC774 \uC0C9<input type="color" aria-label="\uC624\uBC84\uB808\uC774 \uC0C9"><input type="text" maxlength="7" aria-label="\uC624\uBC84\uB808\uC774 HEX"></div><label class="ml-value">\uD63C\uD569<select aria-label="\uD63C\uD569"></select></label><button type="button" class="ml-reset" data-reset>\uD6A8\uACFC \uCD08\uAE30\uD654</button>');let d=a("[data-photo=effectsOn]"),f=a("[type=color]"),p=a("[type=text]"),v=a("select");for(let[x,y]of Object.entries(ts.blends))v.add(new Option(y,x));function g(){for(let x of o.querySelectorAll("[type=range]")){x.value=r[x.dataset.photo]*x.dataset.factor;let y=x.previousElementSibling.querySelector("input");y?y.value=x.value:x.previousElementSibling.textContent=x.value+x.dataset.unit}d.checked=r.effectsOn,c.hidden=!r.effectsOn,f.value=r.overlayColor,p.value=r.overlayColor.toUpperCase(),v.value=r.overlayBlend;for(let x of o.querySelectorAll("[data-fit]"))x.classList.toggle("active",x.dataset.fit===r.fit)}function m(x){u(null,x),i(),g()}for(let x of o.querySelectorAll("[data-fit]"))x.onclick=()=>m({fit:x.dataset.fit,cx:0,cy:0});a("[data-home]").onclick=()=>m({scale:1,cx:0,cy:0}),d.onchange=()=>m({effectsOn:d.checked}),f.oninput=()=>{u("overlayColor",{overlayColor:f.value}),p.value=f.value.toUpperCase()},f.onchange=i,p.onchange=()=>{let x="#"+p.value.trim().replace(/^#/,"");/^#[a-f0-9]{6}$/i.test(x)?m({overlayColor:x}):g()},p.onkeydown=x=>{x.key==="Enter"&&p.blur()},v.onchange=()=>m({overlayBlend:v.value}),a("[data-reset]").onclick=()=>m(ts.defaults),g()}globalThis.MemorialCredit=(()=>{let s=document.createElement("style");s.textContent=`
.ml-credit{display:block!important;padding:12px 0 18px!important;border:0!important;font:13px var(--sans);color:var(--ui-text)}
.ml-credit[hidden]{display:none!important}
.ml-credit>div{display:block!important;margin:0!important;padding:0!important;border:none!important}
.ml-credit .inspector-subheading{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:8px}
.ml-credit .inspector-subheading span{color:var(--ui-muted);font:700 11px var(--mono);letter-spacing:.14em}
.ml-credit .inspector-subheading strong{font:700 13px var(--sans)}
.ml-credit .position-inspector .inspector-subheading strong{color:var(--ui-accent);font:700 10px/1.3 var(--sans)}
.ml-credit .ml-label{margin:15px 0 6px;font:11px var(--sans)}
.ml-credit .color-reset-row,.ml-credit .ml-shadow-color{display:grid!important;grid-template-columns:32px minmax(0,1fr) auto!important;gap:7px;align-items:center}
.ml-credit .ml-shadow-color{grid-template-columns:1fr 34px 88px!important;font:11px var(--sans);margin:12px 0 7px}
.ml-credit input:not([type=checkbox]):not([type=range]),.ml-credit select{width:100%!important;min-width:0!important;box-sizing:border-box;height:34px!important;background:var(--ui-soft)!important;border:0!important;padding:7px!important;border-radius:3px!important;color:var(--ui-text)!important;font:11px var(--mono)!important}
.ml-credit .color-reset-row input[type=color],.ml-credit .ml-shadow-color input[type=color]{padding:3px!important;width:34px!important}
.ml-credit .color-reset-row input#creditHex,.ml-credit .ml-shadow-color input#creditShadeHex{border:1px solid var(--ui-line)!important;background:var(--ui-surface)!important;font:600 10px var(--mono)!important}
.ml-credit button#creditReset{height:28px!important;min-height:28px!important;padding:0 8px!important;border:1px solid var(--ui-line)!important;background:var(--ui-surface)!important;color:var(--ui-muted)!important;font:650 8px/1 var(--sans)!important;border-radius:0}
.ml-credit button.text-btn{display:block;width:auto!important;color:var(--ui-muted)!important;padding:5px 0!important;height:23px!important;min-height:0!important;margin:6px 0 15px!important;font:650 11px var(--sans)!important;background:none!important;border:0!important}
.ml-credit button.text-btn:hover{color:var(--ui-accent)!important}
.ml-credit #creditStyleReset{margin:13px 0 35px!important}
.ml-credit .metric-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:7px;margin-top:13px}
.ml-credit .metric-grid label,.ml-credit .shadow-grid label,.ml-credit .shadow-direction-fields label{display:block;font:11px var(--sans);color:var(--ui-muted)}
.ml-credit input[type=number]{display:block;margin-top:5px}
.ml-credit .field-note{font:11px/1.6 var(--sans);color:var(--ui-muted);margin:25px 0 17px}
.ml-credit>.clipping-inspector{border-top:1px solid var(--ui-line)!important;padding-top:16px!important;margin-bottom:19px!important}
.ml-credit .switch-row{display:flex;align-items:center;justify-content:space-between;min-height:54px;box-sizing:border-box;font:13px var(--sans)}
.ml-credit input[type=checkbox]{appearance:auto!important;width:17px!important;height:17px!important;accent-color:var(--ui-accent)}
.ml-credit .ml-power{display:grid;grid-template-columns:1fr auto;gap:5px;font:11px var(--sans);margin-top:22px}
.ml-credit .ml-power input{grid-column:1/-1;width:100%;accent-color:var(--ui-accent)}
.ml-credit .shadow-direction-fields,.ml-credit .shadow-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}
.ml-credit .shadow-direction{display:grid;grid-template-columns:72px 1fr;gap:10px;align-items:center;margin:13px 0}
.ml-credit #creditDial{position:relative;width:68px;height:68px;border-radius:50%;background-color:var(--ui-soft);border:1px solid var(--ui-line);touch-action:none;cursor:crosshair}
.ml-credit #creditDial:before{content:'';position:absolute;left:50%;top:50%;height:1px;width:30px;background:var(--ui-text);transform-origin:0 50%;transform:rotate(var(--shadow-angle))}
.ml-credit #creditDial span{position:absolute;left:50%;top:50%;width:8px;height:8px;border-radius:50%;border:1px solid var(--ui-text);background:var(--ui-surface);transform-origin:0 0;transform:rotate(var(--shadow-angle)) translateX(30px) translate(-50%,-50%)}
.ml-credit details{margin-top:18px;font:600 11px var(--sans);cursor:pointer}
.ml-credit select{margin-top:7px}
`,document.head.append(s);let t="Memorial Log \xB7 by gim",e={sans:["\uACE0\uB515",'"Gothic A1",Pretendard,sans-serif'],serif:["\uBA85\uC870",'Georgia,"Times New Roman",serif'],mono:["\uD0C0\uC790\uAE30",'"Courier New",monospace'],classic:["\uD074\uB798\uC2DD",'"Palatino Linotype",Palatino,serif'],narrow:["\uCF58\uB374\uC2A4\uB4DC",'"Arial Narrow",Impact,sans-serif']},n=a=>Math.max(0,Math.min(100,a));function i(a){let l=(c,u,h,d)=>Number.isFinite(a?.[c])?Math.max(h,Math.min(d,a[c])):u;return{shadow:a?.shadow===!0,shade:/^#[a-f0-9]{6}$/i.test(a?.shade)?a.shade:"#22160f",angle:l("angle",90,0,359),distance:l("distance",8,0,120),power:l("power",35,0,100),blur:l("blur",18,0,120),spread:l("spread",0,-40,80),x:Number.isFinite(a?.x)?n(a.x):50,y:Number.isFinite(a?.y)?n(a.y):100,font:Object.hasOwn(e,a?.font)?a.font:"sans",color:typeof a?.color=="string"&&/^#[a-f0-9]{6}$/i.test(a.color)?a.color:""}}function r(a,l){return Math.max(7,7*Math.max(a,l)/960)}function o({dimensions:a,outputSize:l=r,outputBottom:c,surface:u,controls:h,read:d,write:f,select:p,begin:v=()=>{},end:g=()=>{},busy:m=()=>!1}){let x=document.createElement("style");x.textContent="#calendar #scroll #creditDial{width:68px!important;height:68px!important;min-height:68px!important;border-radius:50%!important;padding:0!important;background-color:var(--ui-soft)!important} #calendar #scroll .ml-credit .field-note{margin:25px 0 17px!important} .ml-credit #creditPower{appearance:none;height:2px;margin:10px 0;background:var(--ui-line)} .ml-credit #creditPower::-webkit-slider-thumb{appearance:none;width:11px;height:11px;background:var(--ui-surface);border:1px solid var(--ui-accent);border-radius:50%}",document.head.append(x);let y=document.createElement("button");y.id="creditHandle",y.type="button",y.setAttribute("aria-label",t+" \uC704\uCE58 \uC774\uB3D9"),y.style.cssText="position:absolute;z-index:4;transform:translate(-50%,-50%);padding:0;min-height:0;min-width:0;background:transparent;border:0;box-shadow:none;touch-action:none;cursor:move;display:block",u.parentElement.append(y),y.onmouseenter=()=>y.style.outline="1px dashed #95867e",y.onmouseleave=()=>y.style.outline="",h.classList.add("ml-credit"),h.innerHTML=`
      <div class="layer-style-inspector active">
        <div class="inspector-subheading"><span>LAYER STYLE</span></div>
        <div class="ml-label">\uC9C0\uC815 \uC0C9\uC0C1</div>
        <div class="color-reset-row">
          <input type="color" id="creditColor" aria-label="\uC9C0\uC815 \uC0C9\uC0C1">
          <input id="creditHex" aria-label="\uCD9C\uCC98 HEX" maxlength="7">
          <button type="button" id="creditReset">\uC6D0\uB798\uB300\uB85C</button>
        </div>
        <button type="button" class="text-btn" id="creditStyleReset">\uB808\uC774\uC5B4 \uC2A4\uD0C0\uC77C \uBAA8\uB450 \uC6D0\uB798\uB300\uB85C</button>
      </div>
      <div class="position-inspector active">
        <div class="inspector-subheading"><span>FREE POSITION</span><strong>\uC774 \uC791\uC5C5\uC5D0\uC11C\uB9CC \uC801\uC6A9</strong></div>
        <div class="metric-grid object-metric-grid">
          <label>X PX<input id="creditX" type="number" step="0.1"></label>
          <label>Y PX<input id="creditY" type="number" step="0.1"></label>
        </div>
        <button class="text-btn" type="button" id="creditPositionReset">\uBAA8\uC591 \uC6D0\uB798\uB300\uB85C</button>
        <p class="field-note">\uCD9C\uCC98\uB97C \uB4DC\uB798\uADF8\uD558\uAC70\uB098 PNG \uAE30\uC900 \uC88C\uD45C\uB97C \uC785\uB825\uD558\uC138\uC694. \uCD9C\uCC98\uB294 \uD56D\uC0C1 \uCD5C\uC0C1\uB2E8\uC5D0 \uD45C\uC2DC\uB418\uBA70 \uC228\uAE30\uAC70\uB098 \uC0AD\uC81C\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.</p>
      </div>
      <div class="clipping-inspector active">
        <div class="inspector-subheading"><span>CLIPPING</span><strong>\uD544\uC218 \uCD9C\uCC98</strong></div>
        <label class="switch-row"><strong>\uC544\uB798 \uB808\uC774\uC5B4\uC5D0 \uD074\uB9AC\uD551</strong><input type="checkbox" disabled title="\uCD9C\uCC98\uB294 \uC798\uB9AC\uC9C0 \uC54A\uB3C4\uB85D \uBCF4\uD638\uB429\uB2C8\uB2E4"></label>
      </div>
      <div class="shadow-inspector active">
        <div class="inspector-subheading"><span>SHADOW</span><strong>\uADF8\uB9BC\uC790</strong></div>
        <label class="switch-row"><strong>\uADF8\uB9BC\uC790 \uC0AC\uC6A9</strong><input id="creditShadow" type="checkbox"></label>
        <div class="ml-shadow-color">\uC0C9\uC0C1<input id="creditShade" type="color" aria-label="\uADF8\uB9BC\uC790 \uC0C9\uC0C1"><input id="creditShadeHex" maxlength="7" aria-label="\uADF8\uB9BC\uC790 HEX"></div>
        <button class="text-btn" type="button" id="creditShadeReset">\uADF8\uB9BC\uC790 \uC0C9 \uC6D0\uB798\uB300\uB85C</button>
        <label class="ml-power"><strong>\uC9C4\uD558\uAE30</strong><output id="creditPercent"></output><input type="range" min="0" max="100" id="creditPower"></label>
        <div class="shadow-direction">
          <button class="shadow-angle-dial" id="creditDial" type="button" role="slider" aria-label="\uADF8\uB9BC\uC790 \uAC01\uB3C4" aria-valuemin="0" aria-valuemax="359"><span></span></button>
          <div class="shadow-direction-fields">
            <label>\uAC01\uB3C4<input id="creditAngle" type="number" min="0" max="359"></label>
            <label>\uAC70\uB9AC<input id="creditDistance" type="number" min="0" max="120"></label>
          </div>
        </div>
        <div class="shadow-grid">
          <label>\uD750\uB9BC<input type="number" id="creditBlur" min="0" max="120"></label>
          <label>\uD655\uC0B0<input type="number" id="creditSpread" min="-40" max="80"></label>
        </div>
      </div>
      <details><summary>\uAE00\uAF34</summary><select id="creditFont" aria-label="\uCD9C\uCC98 \uAE00\uAF34"></select></details>`;let _=L=>h.querySelector("#credit"+L);for(let[L,[k,X]]of Object.entries(e)){let J=new Option(k,L);J.style.fontFamily=X,_("Font").add(J)}let E=document.createElement("canvas").getContext("2d"),w="#000000",S,T,M=["font","color","shadow","shade","power","angle","distance","blur","spread","x","y"],b=L=>_(L[0].toUpperCase()+L.slice(1));function R(){let L=i(d());for(let k of M){let X=b(k);if(k==="shadow"){X.checked=L.shadow;continue}if(X===document.activeElement&&X.type==="number")continue;let J=L[k];if(k==="color"&&(J=J||w),k==="x"||k==="y"){if(!T)continue;let[ut,Nt]=T[k];J=+(ut+(Nt-ut)*J/100).toFixed(1),X.title="PNG \uAE30\uC900 "+J+" px"}X.value=J}_("Hex").value=(L.color||w).toUpperCase(),_("ShadeHex").value=L.shade.toUpperCase(),_("Percent").textContent=L.power+"%",_("Dial").style.setProperty("--shadow-angle",L.angle+"deg"),_("Dial").setAttribute("aria-valuenow",L.angle)}function F(L){m()||(f(i({...i(d()),...L})),R())}for(let L of M){let k=b(L);k.oninput=()=>{let X=k.type==="checkbox"?k.checked:k.value;if(k.type==="number"||k.type==="range"){if(X==="")return;if(X=+X,L==="x"||L==="y"){if(!T)return;let[J,ut]=T[L];X=100*(X-J)/(ut-J)}}v("credit-"+L),F({[L]:X})},k.onchange=g,k.onblur=()=>{g(),R()},k.onkeydown=X=>{X.key==="Enter"&&k.blur()}}for(let[L,k]of[["color","Hex"],["shade","ShadeHex"]]){let X=_(k);X.onchange=()=>{let J="#"+X.value.trim().replace(/^#/,"");/^#[a-f0-9]{6}$/i.test(J)?(v(),F({[L]:J}),g()):R()},X.onkeydown=J=>{J.key==="Enter"&&X.blur()}}let N=_("Dial");N.onpointerdown=L=>{N.setPointerCapture(L.pointerId),N.onpointermove(L)},N.onpointermove=L=>{if(!N.hasPointerCapture(L.pointerId))return;let k=N.getBoundingClientRect();v("credit-angle"),F({angle:(360+Math.round(Math.atan2(L.clientY-k.y-k.height/2,L.clientX-k.x-k.width/2)*180/Math.PI))%360})},N.onlostpointercapture=g,N.onkeydown=L=>{let k={ArrowLeft:-1,ArrowRight:1,ArrowDown:-1,ArrowUp:1}[L.key];k&&(L.preventDefault(),v(),F({angle:(i(d()).angle+k+360)%360}),g())};let{x:H,y:q,...V}=i();for(let[L,k]of Object.entries({Reset:{color:""},StyleReset:V,PositionReset:{x:H,y:q},ShadeReset:{shade:V.shade}}))_(L).onclick=()=>{v(),F(k),g()};y.onpointerdown=L=>{L.button!==0||m()||!T||(L.preventDefault(),L.stopPropagation(),p(),y.setPointerCapture(L.pointerId),S={x:L.clientX,y:L.clientY,start:i(d()),area:T})},y.onpointermove=L=>{if(!S)return;let{x:k,y:X,start:J,area:ut}=S;v("credit-drag"),F({x:J.x+100*(L.clientX-k)/ut.w,y:J.y+100*(L.clientY-X)/ut.h})},y.onlostpointercapture=()=>{S=null,g()},y.onclick=L=>{L.stopPropagation(),L.detail||p()};function et(L,k,X,{preview:J=!1,size:ut=r(k,X),top:Nt=0,bottom:W=X}={}){let j=i(d());L.save(),L.resetTransform(),L.globalAlpha=1,L.globalCompositeOperation="source-over",L.font="600 "+ut+"px "+e[j.font][1],L.textAlign="center",L.textBaseline="middle",L.lineJoin="round",E.font=L.font;let xt=Math.min(k-ut,E.measureText(t).width),lt=xt/2+ut*.35,Ct=lt+(k-2*lt)*j.x/100,Ot=Nt+ut*.9+(W-Nt-ut*1.8)*j.y/100,Ut=j.color||w;if(L.fillStyle=Ut,L.shadowColor="transparent",L.shadowBlur=L.shadowOffsetX=L.shadowOffsetY=0,j.shadow){let Wt=ut/8,nt=j.angle*Math.PI/180;L.save(),L.shadowColor=j.shade+Math.round(j.power*2.55).toString(16).padStart(2,"0"),L.shadowOffsetX=Math.cos(nt)*j.distance*Wt,L.shadowOffsetY=Math.sin(nt)*j.distance*Wt,L.shadowBlur=j.blur*Wt,j.spread>0?(L.lineWidth=j.spread*Wt*2,L.strokeStyle=Ut,L.translate(-2*k,0),L.shadowOffsetX+=2*k,L.strokeText(t,Ct,Ot,k-ut)):(L.translate(-2*k,0),L.shadowOffsetX+=2*k,L.globalAlpha=Math.max(.05,1+j.spread/40),L.fillText(t,Ct,Ot,k-ut)),L.restore()}if(L.fillText(t,Ct,Ot,k-ut),L.restore(),J){let Wt=u.clientWidth/k,nt=u.clientHeight/X,[at,D]=a(),wt=l(at,D);E.font="600 "+wt+"px "+e[j.font][1];let ct=Math.min(at-wt,E.measureText(t).width)/2+wt*.35,Mt=c?c(D,wt):D-wt*.9;T={x:[ct,at-ct],y:[wt*.9,Mt],w:Math.max(1,(k-2*lt)*Wt),h:Math.max(1,(W-Nt-ut*1.8)*nt)},Object.assign(y.style,{left:Ct/k*100+"%",top:Ot/X*100+"%",width:(xt+4)*Wt+"px",height:Math.max(14,ut*1.6*nt)+"px"}),(!h.contains(document.activeElement)||document.activeElement.type!=="text")&&R()}}return R(),{paint:et,sync:R}}return{mount:o,clean:i,fontSize:r}})();var xr={};Dx(xr,{ACESFilmicToneMapping:()=>Wh,AddEquation:()=>li,AddOperation:()=>x0,AdditiveAnimationBlendMode:()=>cp,AdditiveBlending:()=>Js,AgXToneMapping:()=>Xh,AlphaFormat:()=>ip,AlwaysCompare:()=>F0,AlwaysDepth:()=>lc,AlwaysStencilFunc:()=>Ud,AmbientLight:()=>Ih,AnimationAction:()=>kh,AnimationClip:()=>pr,AnimationLoader:()=>hf,AnimationMixer:()=>Af,AnimationObjectGroup:()=>Tf,AnimationUtils:()=>pw,ArcCurve:()=>ih,ArrayCamera:()=>Xc,ArrowHelper:()=>Zf,AttachedBindMode:()=>Dd,Audio:()=>Bh,AudioAnalyser:()=>wf,AudioContext:()=>Ha,AudioListener:()=>bf,AudioLoader:()=>yf,AxesHelper:()=>$f,BackSide:()=>Ce,BasicDepthPacking:()=>A0,BasicShadowMap:()=>Bx,BatchedMesh:()=>jc,Bone:()=>Ea,BooleanKeyframeTrack:()=>Vi,Box2:()=>Nf,Box3:()=>qe,Box3Helper:()=>qf,BoxGeometry:()=>tr,BoxHelper:()=>Xf,BufferAttribute:()=>re,BufferGeometry:()=>Bt,BufferGeometryLoader:()=>Oh,ByteType:()=>tp,Cache:()=>Ni,Camera:()=>ao,CameraHelper:()=>Wf,CanvasTexture:()=>mi,CapsuleGeometry:()=>lh,CatmullRomCurve3:()=>ho,CineonToneMapping:()=>Gh,CircleGeometry:()=>ch,ClampToEdgeWrapping:()=>Vn,Clock:()=>mo,Color:()=>ot,ColorKeyframeTrack:()=>Oa,ColorManagement:()=>te,CompressedArrayTexture:()=>sf,CompressedCubeTexture:()=>rf,CompressedTexture:()=>lo,CompressedTextureLoader:()=>uf,ConeGeometry:()=>hh,ConstantAlphaFactor:()=>m0,ConstantColorFactor:()=>f0,Controls:()=>Ga,CubeCamera:()=>Gc,CubeReflectionMapping:()=>Bi,CubeRefractionMapping:()=>cs,CubeTexture:()=>er,CubeTextureLoader:()=>df,CubeUVReflectionMapping:()=>_o,CubicBezierCurve:()=>Aa,CubicBezierCurve3:()=>sh,CubicInterpolant:()=>Ah,CullFaceBack:()=>Pd,CullFaceFront:()=>t0,CullFaceFrontBack:()=>Ox,CullFaceNone:()=>Qg,Curve:()=>en,CurvePath:()=>ah,CustomBlending:()=>go,CustomToneMapping:()=>_0,CylinderGeometry:()=>fn,Cylindrical:()=>Df,Data3DTexture:()=>va,DataArrayTexture:()=>so,DataTexture:()=>tn,DataTextureLoader:()=>ff,DataUtils:()=>X_,DecrementStencilOp:()=>$x,DecrementWrapStencilOp:()=>Kx,DefaultLoadingManager:()=>Q0,DepthFormat:()=>Zs,DepthStencilFormat:()=>Qs,DepthTexture:()=>ya,DetachedBindMode:()=>y0,DirectionalLight:()=>gr,DirectionalLightHelper:()=>Gf,DiscreteInterpolant:()=>Ch,DodecahedronGeometry:()=>uh,DoubleSide:()=>De,DstAlphaFactor:()=>l0,DstColorFactor:()=>h0,DynamicCopyUsage:()=>u_,DynamicDrawUsage:()=>tu,DynamicReadUsage:()=>l_,EdgesGeometry:()=>dh,EllipseCurve:()=>co,EqualCompare:()=>L0,EqualDepth:()=>hc,EqualStencilFunc:()=>e_,EquirectangularReflectionMapping:()=>ca,EquirectangularRefractionMapping:()=>ha,Euler:()=>dn,EventDispatcher:()=>Gn,ExtrudeGeometry:()=>gi,FileLoader:()=>ei,Float16BufferAttribute:()=>Gd,Float32BufferAttribute:()=>ft,FloatType:()=>bn,Fog:()=>Yc,FogExp2:()=>qc,FramebufferTexture:()=>nf,FrontSide:()=>Dn,Frustum:()=>nr,GLBufferAttribute:()=>If,GLSL1:()=>f_,GLSL3:()=>Nd,GreaterCompare:()=>D0,GreaterDepth:()=>dc,GreaterEqualCompare:()=>N0,GreaterEqualDepth:()=>uc,GreaterEqualStencilFunc:()=>r_,GreaterStencilFunc:()=>i_,GridHelper:()=>Hf,Group:()=>ve,HalfFloatType:()=>wn,HemisphereLight:()=>fo,HemisphereLightHelper:()=>kf,IcosahedronGeometry:()=>fh,ImageBitmapLoader:()=>_f,ImageLoader:()=>mr,ImageUtils:()=>Hc,IncrementStencilOp:()=>Zx,IncrementWrapStencilOp:()=>Jx,InstancedBufferAttribute:()=>ti,InstancedBufferGeometry:()=>Fh,InstancedInterleavedBuffer:()=>Pf,InstancedMesh:()=>ds,Int16BufferAttribute:()=>Hd,Int32BufferAttribute:()=>Vd,Int8BufferAttribute:()=>Bd,IntType:()=>Yh,InterleavedBuffer:()=>rr,InterleavedBufferAttribute:()=>us,Interpolant:()=>hr,InterpolateDiscrete:()=>da,InterpolateLinear:()=>kc,InterpolateSmooth:()=>rc,InvertStencilOp:()=>jx,KeepStencilOp:()=>Hs,KeyframeTrack:()=>Un,LOD:()=>$c,LatheGeometry:()=>ar,Layers:()=>ro,LessCompare:()=>I0,LessDepth:()=>cc,LessEqualCompare:()=>hp,LessEqualDepth:()=>Ks,LessEqualStencilFunc:()=>n_,LessStencilFunc:()=>t_,Light:()=>xi,LightProbe:()=>Uh,Line:()=>pi,Line3:()=>Ff,LineBasicMaterial:()=>Ye,LineCurve:()=>Ca,LineCurve3:()=>rh,LineDashedMaterial:()=>Th,LineLoop:()=>eh,LineSegments:()=>Wn,LinearFilter:()=>ye,LinearInterpolant:()=>Fa,LinearMipMapLinearFilter:()=>Vx,LinearMipMapNearestFilter:()=>Hx,LinearMipmapLinearFilter:()=>Mn,LinearMipmapNearestFilter:()=>Qo,LinearSRGBColorSpace:()=>vr,LinearToneMapping:()=>Hh,LinearTransfer:()=>qa,Loader:()=>sn,LoaderUtils:()=>ka,LoadingManager:()=>Ba,LoopOnce:()=>M0,LoopPingPong:()=>S0,LoopRepeat:()=>b0,LuminanceAlphaFormat:()=>op,LuminanceFormat:()=>rp,MOUSE:()=>ms,Material:()=>Ve,MaterialLoader:()=>Nh,MathUtils:()=>Ze,Matrix2:()=>Uf,Matrix3:()=>Yt,Matrix4:()=>Pt,MaxEquation:()=>r0,Mesh:()=>zt,MeshBasicMaterial:()=>Ge,MeshDepthMaterial:()=>Ma,MeshDistanceMaterial:()=>ba,MeshLambertMaterial:()=>wh,MeshMatcapMaterial:()=>Eh,MeshNormalMaterial:()=>Sh,MeshPhongMaterial:()=>Mh,MeshPhysicalMaterial:()=>Hi,MeshStandardMaterial:()=>vi,MeshToonMaterial:()=>bh,MinEquation:()=>s0,MirroredRepeatWrapping:()=>ua,MixOperation:()=>v0,MultiplyBlending:()=>Ld,MultiplyOperation:()=>Wa,NearestFilter:()=>Xe,NearestMipMapLinearFilter:()=>kx,NearestMipMapNearestFilter:()=>zx,NearestMipmapLinearFilter:()=>Jr,NearestMipmapNearestFilter:()=>Qf,NeutralToneMapping:()=>xo,NeverCompare:()=>P0,NeverDepth:()=>ac,NeverStencilFunc:()=>Qx,NoBlending:()=>Qn,NoColorSpace:()=>Li,NoToneMapping:()=>Fi,NormalAnimationBlendMode:()=>Qh,NormalBlending:()=>Ys,NotEqualCompare:()=>U0,NotEqualDepth:()=>fc,NotEqualStencilFunc:()=>s_,NumberKeyframeTrack:()=>ur,Object3D:()=>ae,ObjectLoader:()=>xf,ObjectSpaceNormalMap:()=>R0,OctahedronGeometry:()=>Na,OneFactor:()=>vs,OneMinusConstantAlphaFactor:()=>g0,OneMinusConstantColorFactor:()=>p0,OneMinusDstAlphaFactor:()=>c0,OneMinusDstColorFactor:()=>u0,OneMinusSrcAlphaFactor:()=>oc,OneMinusSrcColorFactor:()=>a0,OrthographicCamera:()=>hs,PCFShadowMap:()=>jf,PCFSoftShadowMap:()=>e0,PMREMGenerator:()=>ir,Path:()=>or,PerspectiveCamera:()=>Ae,Plane:()=>Hn,PlaneGeometry:()=>Sn,PlaneHelper:()=>Yf,PointLight:()=>Ph,PointLightHelper:()=>zf,Points:()=>nh,PointsMaterial:()=>Ta,PolarGridHelper:()=>Vf,PolyhedronGeometry:()=>fs,PositionalAudio:()=>Sf,PropertyBinding:()=>ue,PropertyMixer:()=>zh,QuadraticBezierCurve:()=>Ra,QuadraticBezierCurve3:()=>Pa,Quaternion:()=>ie,QuaternionKeyframeTrack:()=>dr,QuaternionLinearInterpolant:()=>Rh,RED_GREEN_RGTC2_Format:()=>Bc,RED_RGTC1_Format:()=>lp,REVISION:()=>Fx,RGBADepthPacking:()=>C0,RGBAFormat:()=>hn,RGBAIntegerFormat:()=>jh,RGBA_ASTC_10x10_Format:()=>Lc,RGBA_ASTC_10x5_Format:()=>Rc,RGBA_ASTC_10x6_Format:()=>Pc,RGBA_ASTC_10x8_Format:()=>Ic,RGBA_ASTC_12x10_Format:()=>Dc,RGBA_ASTC_12x12_Format:()=>Uc,RGBA_ASTC_4x4_Format:()=>Mc,RGBA_ASTC_5x4_Format:()=>bc,RGBA_ASTC_5x5_Format:()=>Sc,RGBA_ASTC_6x5_Format:()=>wc,RGBA_ASTC_6x6_Format:()=>Ec,RGBA_ASTC_8x5_Format:()=>Tc,RGBA_ASTC_8x6_Format:()=>Ac,RGBA_ASTC_8x8_Format:()=>Cc,RGBA_BPTC_Format:()=>sa,RGBA_ETC2_EAC_Format:()=>yc,RGBA_PVRTC_2BPPV1_Format:()=>vc,RGBA_PVRTC_4BPPV1_Format:()=>gc,RGBA_S3TC_DXT1_Format:()=>ea,RGBA_S3TC_DXT3_Format:()=>na,RGBA_S3TC_DXT5_Format:()=>ia,RGBDepthPacking:()=>Wx,RGBFormat:()=>sp,RGBIntegerFormat:()=>Gx,RGB_BPTC_SIGNED_Format:()=>Nc,RGB_BPTC_UNSIGNED_Format:()=>Fc,RGB_ETC1_Format:()=>xc,RGB_ETC2_Format:()=>_c,RGB_PVRTC_2BPPV1_Format:()=>mc,RGB_PVRTC_4BPPV1_Format:()=>pc,RGB_S3TC_DXT1_Format:()=>ta,RGDepthPacking:()=>Xx,RGFormat:()=>ap,RGIntegerFormat:()=>Kh,RawShaderMaterial:()=>uo,Ray:()=>fi,Raycaster:()=>Va,RectAreaLight:()=>Lh,RedFormat:()=>Jh,RedIntegerFormat:()=>Xa,ReinhardToneMapping:()=>Vh,RenderTarget:()=>Vc,RepeatWrapping:()=>zi,ReplaceStencilOp:()=>Yx,ReverseSubtractEquation:()=>i0,RingGeometry:()=>ph,SIGNED_RED_GREEN_RGTC2_Format:()=>zc,SIGNED_RED_RGTC1_Format:()=>Oc,SRGBColorSpace:()=>ke,SRGBTransfer:()=>oe,Scene:()=>sr,ShaderChunk:()=>Kt,ShaderLib:()=>jn,ShaderMaterial:()=>ee,ShadowMaterial:()=>yh,Shape:()=>un,ShapeGeometry:()=>mh,ShapePath:()=>Jf,ShapeUtils:()=>ui,ShortType:()=>ep,Skeleton:()=>Kc,SkeletonHelper:()=>Bf,SkinnedMesh:()=>Jc,Source:()=>Ui,Sphere:()=>He,SphereGeometry:()=>nn,Spherical:()=>ps,SphericalHarmonics3:()=>Dh,SplineCurve:()=>Ia,SpotLight:()=>po,SpotLightHelper:()=>Of,Sprite:()=>Zc,SpriteMaterial:()=>wa,SrcAlphaFactor:()=>ls,SrcAlphaSaturateFactor:()=>d0,SrcColorFactor:()=>o0,StaticCopyUsage:()=>h_,StaticDrawUsage:()=>pa,StaticReadUsage:()=>a_,StereoCamera:()=>Mf,StreamCopyUsage:()=>d_,StreamDrawUsage:()=>o_,StreamReadUsage:()=>c_,StringKeyframeTrack:()=>Gi,SubtractEquation:()=>n0,SubtractiveBlending:()=>Id,TOUCH:()=>gs,TangentSpaceNormalMap:()=>xs,TetrahedronGeometry:()=>gh,Texture:()=>Ue,TextureLoader:()=>pf,TextureUtils:()=>SS,TorusGeometry:()=>vh,TorusKnotGeometry:()=>xh,Triangle:()=>ci,TriangleFanDrawMode:()=>T0,TriangleStripDrawMode:()=>E0,TrianglesDrawMode:()=>w0,TubeGeometry:()=>cr,UVMapping:()=>qh,Uint16BufferAttribute:()=>xa,Uint32BufferAttribute:()=>_a,Uint8BufferAttribute:()=>zd,Uint8ClampedBufferAttribute:()=>kd,Uniform:()=>Cf,UniformsGroup:()=>Rf,UniformsLib:()=>vt,UniformsUtils:()=>Wi,UnsignedByteType:()=>di,UnsignedInt248Type:()=>js,UnsignedInt5999Type:()=>np,UnsignedIntType:()=>ki,UnsignedShort4444Type:()=>Zh,UnsignedShort5551Type:()=>$h,UnsignedShortType:()=>no,VSMShadowMap:()=>ai,Vector2:()=>$,Vector3:()=>P,Vector4:()=>jt,VectorKeyframeTrack:()=>fr,VideoTexture:()=>ef,WebGL3DRenderTarget:()=>Od,WebGLArrayRenderTarget:()=>Fd,WebGLCoordinateSystem:()=>hi,WebGLCubeRenderTarget:()=>Wc,WebGLMultipleRenderTargets:()=>Kf,WebGLRenderTarget:()=>Re,WebGLRenderer:()=>Sa,WebGLUtils:()=>q0,WebGPUCoordinateSystem:()=>ma,WireframeGeometry:()=>_h,WrapAroundEnding:()=>fa,ZeroCurvatureEnding:()=>Ws,ZeroFactor:()=>vo,ZeroSlopeEnding:()=>Xs,ZeroStencilOp:()=>qx,createCanvasElement:()=>B0});var Fx="170",ms={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},gs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Qg=0,Pd=1,t0=2,Ox=3,Bx=0,jf=1,e0=2,ai=3,Dn=0,Ce=1,De=2,Qn=0,Ys=1,Js=2,Id=3,Ld=4,go=5,li=100,n0=101,i0=102,s0=103,r0=104,vo=200,vs=201,o0=202,a0=203,ls=204,oc=205,l0=206,c0=207,h0=208,u0=209,d0=210,f0=211,p0=212,m0=213,g0=214,ac=0,lc=1,cc=2,Ks=3,hc=4,uc=5,dc=6,fc=7,Wa=0,v0=1,x0=2,Fi=0,Hh=1,Vh=2,Gh=3,Wh=4,_0=5,Xh=6,xo=7,Dd="attached",y0="detached",qh=300,Bi=301,cs=302,ca=303,ha=304,_o=306,zi=1e3,Vn=1001,ua=1002,Xe=1003,Qf=1004,zx=1004,Jr=1005,kx=1005,ye=1006,Qo=1007,Hx=1007,Mn=1008,Vx=1008,di=1009,tp=1010,ep=1011,no=1012,Yh=1013,ki=1014,bn=1015,wn=1016,Zh=1017,$h=1018,js=1020,np=35902,ip=1021,sp=1022,hn=1023,rp=1024,op=1025,Zs=1026,Qs=1027,Jh=1028,Xa=1029,ap=1030,Kh=1031,Gx=1032,jh=1033,ta=33776,ea=33777,na=33778,ia=33779,pc=35840,mc=35841,gc=35842,vc=35843,xc=36196,_c=37492,yc=37496,Mc=37808,bc=37809,Sc=37810,wc=37811,Ec=37812,Tc=37813,Ac=37814,Cc=37815,Rc=37816,Pc=37817,Ic=37818,Lc=37819,Dc=37820,Uc=37821,sa=36492,Nc=36494,Fc=36495,lp=36283,Oc=36284,Bc=36285,zc=36286,M0=2200,b0=2201,S0=2202,da=2300,kc=2301,rc=2302,Ws=2400,Xs=2401,fa=2402,Qh=2500,cp=2501,w0=0,E0=1,T0=2,A0=3200,C0=3201,Wx=3202,Xx=3203,xs=0,R0=1,Li="",ke="srgb",vr="srgb-linear",qa="linear",oe="srgb",qx=0,Hs=7680,Yx=7681,Zx=7682,$x=7683,Jx=34055,Kx=34056,jx=5386,Qx=512,t_=513,e_=514,n_=515,i_=516,s_=517,r_=518,Ud=519,P0=512,I0=513,L0=514,hp=515,D0=516,U0=517,N0=518,F0=519,pa=35044,tu=35048,o_=35040,a_=35045,l_=35049,c_=35041,h_=35046,u_=35050,d_=35042,f_="100",Nd="300 es",hi=2e3,ma=2001,Gn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},Ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],_m=1234567,$s=Math.PI/180,io=180/Math.PI;function Ln(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ke[s&255]+Ke[s>>8&255]+Ke[s>>16&255]+Ke[s>>24&255]+"-"+Ke[t&255]+Ke[t>>8&255]+"-"+Ke[t>>16&15|64]+Ke[t>>24&255]+"-"+Ke[e&63|128]+Ke[e>>8&255]+"-"+Ke[e>>16&255]+Ke[e>>24&255]+Ke[n&255]+Ke[n>>8&255]+Ke[n>>16&255]+Ke[n>>24&255]).toLowerCase()}function Ee(s,t,e){return Math.max(t,Math.min(e,s))}function up(s,t){return(s%t+t)%t}function p_(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function m_(s,t,e){return s!==t?(e-s)/(t-s):0}function ra(s,t,e){return(1-e)*s+e*t}function g_(s,t,e,n){return ra(s,t,1-Math.exp(-e*n))}function v_(s,t=1){return t-Math.abs(up(s,t*2)-t)}function x_(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function __(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function y_(s,t){return s+Math.floor(Math.random()*(t-s+1))}function M_(s,t){return s+Math.random()*(t-s)}function b_(s){return s*(.5-Math.random())}function S_(s){s!==void 0&&(_m=s);let t=_m+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function w_(s){return s*$s}function E_(s){return s*io}function T_(s){return(s&s-1)===0&&s!==0}function A_(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function C_(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function R_(s,t,e,n,i){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),u=o((t+n)/2),h=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),p=o((n-t)/2);switch(i){case"XYX":s.set(a*u,l*h,l*d,a*c);break;case"YZY":s.set(l*d,a*u,l*h,a*c);break;case"ZXZ":s.set(l*h,l*d,a*u,a*c);break;case"XZX":s.set(a*u,l*p,l*f,a*c);break;case"YXY":s.set(l*f,a*u,l*p,a*c);break;case"ZYZ":s.set(l*p,l*f,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function cn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Zt(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Ze={DEG2RAD:$s,RAD2DEG:io,generateUUID:Ln,clamp:Ee,euclideanModulo:up,mapLinear:p_,inverseLerp:m_,lerp:ra,damp:g_,pingpong:v_,smoothstep:x_,smootherstep:__,randInt:y_,randFloat:M_,randFloatSpread:b_,seededRandom:S_,degToRad:w_,radToDeg:E_,isPowerOfTwo:T_,ceilPowerOfTwo:A_,floorPowerOfTwo:C_,setQuaternionFromProperEuler:R_,normalize:Zt,denormalize:cn},$=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Yt=class s{constructor(t,e,n,i,r,o,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=i,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],p=n[8],v=i[0],g=i[3],m=i[6],x=i[1],y=i[4],_=i[7],E=i[2],w=i[5],S=i[8];return r[0]=o*v+a*x+l*E,r[3]=o*g+a*y+l*w,r[6]=o*m+a*_+l*S,r[1]=c*v+u*x+h*E,r[4]=c*g+u*y+h*w,r[7]=c*m+u*_+h*S,r[2]=d*v+f*x+p*E,r[5]=d*g+f*y+p*w,r[8]=d*m+f*_+p*S,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*r*u+n*a*l+i*r*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=u*o-a*c,d=a*l-u*r,f=c*r-o*l,p=e*h+n*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=h*v,t[1]=(i*c-u*n)*v,t[2]=(a*n-i*o)*v,t[3]=d*v,t[4]=(u*e-i*l)*v,t[5]=(i*r-a*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Gu.makeScale(t,e)),this}rotate(t){return this.premultiply(Gu.makeRotation(-t)),this}translate(t,e){return this.premultiply(Gu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Gu=new Yt;function O0(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var P_={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};function Kr(s,t){return new P_[s](t)}function ga(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function B0(){let s=ga("canvas");return s.style.display="block",s}var ym={};function Jo(s){s in ym||(ym[s]=!0,console.warn(s))}function I_(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function L_(s){let t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function D_(s){let t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var te={enabled:!0,workingColorSpace:vr,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===oe&&(s.r=Oi(s.r),s.g=Oi(s.g),s.b=Oi(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===oe&&(s.r=to(s.r),s.g=to(s.g),s.b=to(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Li?qa:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Oi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function to(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Mm=[.64,.33,.3,.6,.15,.06],bm=[.2126,.7152,.0722],Sm=[.3127,.329],wm=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Em=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);te.define({[vr]:{primaries:Mm,whitePoint:Sm,transfer:qa,toXYZ:wm,fromXYZ:Em,luminanceCoefficients:bm,workingColorSpaceConfig:{unpackColorSpace:ke},outputColorSpaceConfig:{drawingBufferColorSpace:ke}},[ke]:{primaries:Mm,whitePoint:Sm,transfer:oe,toXYZ:wm,fromXYZ:Em,luminanceCoefficients:bm,outputColorSpaceConfig:{drawingBufferColorSpace:ke}}});var Lr,Hc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Lr===void 0&&(Lr=ga("canvas")),Lr.width=t.width,Lr.height=t.height;let n=Lr.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Lr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ga("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Oi(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Oi(e[n]/255)*255):e[n]=Oi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},U_=0,Ui=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:U_++}),this.uuid=Ln(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Wu(i[o].image)):r.push(Wu(i[o]))}else r=Wu(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Wu(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Hc.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var N_=0,Ue=class s extends Gn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Vn,i=Vn,r=ye,o=Mn,a=hn,l=di,c=s.DEFAULT_ANISOTROPY,u=Li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:N_++}),this.uuid=Ln(),this.name="",this.source=new Ui(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new $(0,0),this.repeat=new $(1,1),this.center=new $(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==qh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case zi:t.x=t.x-Math.floor(t.x);break;case Vn:t.x=t.x<0?0:1;break;case ua:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case zi:t.y=t.y-Math.floor(t.y);break;case Vn:t.y=t.y<0?0:1;break;case ua:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ue.DEFAULT_IMAGE=null;Ue.DEFAULT_MAPPING=qh;Ue.DEFAULT_ANISOTROPY=1;var jt=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],p=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+v)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,_=(f+1)/2,E=(m+1)/2,w=(u+d)/4,S=(h+v)/4,T=(p+g)/4;return y>_&&y>E?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=w/n,r=S/n):_>E?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=w/i,r=T/i):E<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(E),n=S/r,i=T/r),this.set(n,i,r,e),this}let x=Math.sqrt((g-p)*(g-p)+(h-v)*(h-v)+(d-u)*(d-u));return Math.abs(x)<.001&&(x=1),this.x=(g-p)/x,this.y=(h-v)/x,this.z=(d-u)/x,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Vc=class extends Gn{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new jt(0,0,t,e),this.scissorTest=!1,this.viewport=new jt(0,0,t,e);let i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ye,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Ue(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Ui(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Re=class extends Vc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},so=class extends Ue{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Fd=class extends Re{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new so(null,t,e,n),this.texture.isRenderTargetTexture=!0}},va=class extends Ue{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Od=class extends Re{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new va(null,t,e,n),this.texture.isRenderTargetTexture=!0}},ie=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],h=n[i+3],d=r[o+0],f=r[o+1],p=r[o+2],v=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=p,t[e+3]=v;return}if(h!==v||l!==d||c!==f||u!==p){let g=1-a,m=l*d+c*f+u*p+h*v,x=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){let E=Math.sqrt(y),w=Math.atan2(E,m*x);g=Math.sin(g*w)/E,a=Math.sin(a*w)/E}let _=a*x;if(l=l*g+d*_,c=c*g+f*_,u=u*g+p*_,h=h*g+v*_,g===1-a){let E=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=E,c*=E,u*=E,h*=E}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],h=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+u*h+l*f-c*d,t[e+1]=l*p+u*d+c*h-a*f,t[e+2]=c*p+u*f+a*d-l*h,t[e+3]=u*p-a*h-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),h=a(r/2),d=l(n/2),f=l(i/2),p=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"YXZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"ZXY":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"ZYX":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"YZX":this._x=d*u*h+c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h-d*f*p;break;case"XZY":this._x=d*u*h-c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],h=e[10],d=n+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-i)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+c)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(r-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-i)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ee(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+i*c-r*l,this._y=i*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-e)*u)/c,d=Math.sin(e*u)/c;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=i*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Tm.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Tm.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),u=2*(a*e-r*i),h=2*(r*n-o*e);return this.x=e+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=i+l*h+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Xu.copy(this).projectOnVector(t),this.sub(Xu)}reflect(t){return this.sub(Xu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Xu=new P,Tm=new ie,qe=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint($n.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint($n.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=$n.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,$n):$n.fromBufferAttribute(r,o),$n.applyMatrix4(t.matrixWorld),this.expandByPoint($n);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),pl.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),pl.copy(n.boundingBox)),pl.applyMatrix4(t.matrixWorld),this.union(pl)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,$n),$n.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Bo),ml.subVectors(this.max,Bo),Dr.subVectors(t.a,Bo),Ur.subVectors(t.b,Bo),Nr.subVectors(t.c,Bo),es.subVectors(Ur,Dr),ns.subVectors(Nr,Ur),Cs.subVectors(Dr,Nr);let e=[0,-es.z,es.y,0,-ns.z,ns.y,0,-Cs.z,Cs.y,es.z,0,-es.x,ns.z,0,-ns.x,Cs.z,0,-Cs.x,-es.y,es.x,0,-ns.y,ns.x,0,-Cs.y,Cs.x,0];return!qu(e,Dr,Ur,Nr,ml)||(e=[1,0,0,0,1,0,0,0,1],!qu(e,Dr,Ur,Nr,ml))?!1:(gl.crossVectors(es,ns),e=[gl.x,gl.y,gl.z],qu(e,Dr,Ur,Nr,ml))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,$n).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize($n).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ti),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Ti=[new P,new P,new P,new P,new P,new P,new P,new P],$n=new P,pl=new qe,Dr=new P,Ur=new P,Nr=new P,es=new P,ns=new P,Cs=new P,Bo=new P,ml=new P,gl=new P,Rs=new P;function qu(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Rs.fromArray(s,r);let a=i.x*Math.abs(Rs.x)+i.y*Math.abs(Rs.y)+i.z*Math.abs(Rs.z),l=t.dot(Rs),c=e.dot(Rs),u=n.dot(Rs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var F_=new qe,zo=new P,Yu=new P,He=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):F_.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;zo.subVectors(t,this.center);let e=zo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(zo,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Yu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(zo.copy(t.center).add(Yu)),this.expandByPoint(zo.copy(t.center).sub(Yu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ai=new P,Zu=new P,vl=new P,is=new P,$u=new P,xl=new P,Ju=new P,fi=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ai)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ai.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ai.copy(this.origin).addScaledVector(this.direction,e),Ai.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Zu.copy(t).add(e).multiplyScalar(.5),vl.copy(e).sub(t).normalize(),is.copy(this.origin).sub(Zu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(vl),a=is.dot(this.direction),l=-is.dot(vl),c=is.lengthSq(),u=Math.abs(1-o*o),h,d,f,p;if(u>0)if(h=o*l-a,d=o*a-l,p=r*u,h>=0)if(d>=-p)if(d<=p){let v=1/u;h*=v,d*=v,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-p?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=p?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Zu).addScaledVector(vl,d),f}intersectSphere(t,e){Ai.subVectors(t.center,this.origin);let n=Ai.dot(this.direction),i=Ai.dot(Ai)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),u>=0?(r=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),h>=0?(a=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(a=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Ai)!==null}intersectTriangle(t,e,n,i,r){$u.subVectors(e,t),xl.subVectors(n,t),Ju.crossVectors($u,xl);let o=this.direction.dot(Ju),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;is.subVectors(this.origin,t);let l=a*this.direction.dot(xl.crossVectors(is,xl));if(l<0)return null;let c=a*this.direction.dot($u.cross(is));if(c<0||l+c>o)return null;let u=-a*is.dot(Ju);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pt=class s{constructor(t,e,n,i,r,o,a,l,c,u,h,d,f,p,v,g){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,u,h,d,f,p,v,g)}set(t,e,n,i,r,o,a,l,c,u,h,d,f,p,v,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=d,m[3]=f,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/Fr.setFromMatrixColumn(t,0).length(),r=1/Fr.setFromMatrixColumn(t,1).length(),o=1/Fr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let d=o*u,f=o*h,p=a*u,v=a*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=f+p*c,e[5]=d-v*c,e[9]=-a*l,e[2]=v-d*c,e[6]=p+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*u,f=l*h,p=c*u,v=c*h;e[0]=d+v*a,e[4]=p*a-f,e[8]=o*c,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=f*a-p,e[6]=v+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*u,f=l*h,p=c*u,v=c*h;e[0]=d-v*a,e[4]=-o*h,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*u,e[9]=v-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*u,f=o*h,p=a*u,v=a*h;e[0]=l*u,e[4]=p*c-f,e[8]=d*c+v,e[1]=l*h,e[5]=v*c+d,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,p=a*l,v=a*c;e[0]=l*u,e[4]=v-d*h,e[8]=p*h+f,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=f*h+p,e[10]=d-v*h}else if(t.order==="XZY"){let d=o*l,f=o*c,p=a*l,v=a*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=d*h+v,e[5]=o*u,e[9]=f*h-p,e[2]=p*h-f,e[6]=a*u,e[10]=v*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(O_,t,B_)}lookAt(t,e,n){let i=this.elements;return Pn.subVectors(t,e),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),ss.crossVectors(n,Pn),ss.lengthSq()===0&&(Math.abs(n.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),ss.crossVectors(n,Pn)),ss.normalize(),_l.crossVectors(Pn,ss),i[0]=ss.x,i[4]=_l.x,i[8]=Pn.x,i[1]=ss.y,i[5]=_l.y,i[9]=Pn.y,i[2]=ss.z,i[6]=_l.z,i[10]=Pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],p=n[2],v=n[6],g=n[10],m=n[14],x=n[3],y=n[7],_=n[11],E=n[15],w=i[0],S=i[4],T=i[8],M=i[12],b=i[1],R=i[5],F=i[9],N=i[13],H=i[2],q=i[6],V=i[10],et=i[14],L=i[3],k=i[7],X=i[11],J=i[15];return r[0]=o*w+a*b+l*H+c*L,r[4]=o*S+a*R+l*q+c*k,r[8]=o*T+a*F+l*V+c*X,r[12]=o*M+a*N+l*et+c*J,r[1]=u*w+h*b+d*H+f*L,r[5]=u*S+h*R+d*q+f*k,r[9]=u*T+h*F+d*V+f*X,r[13]=u*M+h*N+d*et+f*J,r[2]=p*w+v*b+g*H+m*L,r[6]=p*S+v*R+g*q+m*k,r[10]=p*T+v*F+g*V+m*X,r[14]=p*M+v*N+g*et+m*J,r[3]=x*w+y*b+_*H+E*L,r[7]=x*S+y*R+_*q+E*k,r[11]=x*T+y*F+_*V+E*X,r[15]=x*M+y*N+_*et+E*J,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],h=t[6],d=t[10],f=t[14],p=t[3],v=t[7],g=t[11],m=t[15];return p*(+r*l*h-i*c*h-r*a*d+n*c*d+i*a*f-n*l*f)+v*(+e*l*f-e*c*d+r*o*d-i*o*f+i*c*u-r*l*u)+g*(+e*c*h-e*a*f-r*o*h+n*o*f+r*a*u-n*c*u)+m*(-i*a*u-e*l*h+e*a*d+i*o*h-n*o*d+n*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=t[9],d=t[10],f=t[11],p=t[12],v=t[13],g=t[14],m=t[15],x=h*g*c-v*d*c+v*l*f-a*g*f-h*l*m+a*d*m,y=p*d*c-u*g*c-p*l*f+o*g*f+u*l*m-o*d*m,_=u*v*c-p*h*c+p*a*f-o*v*f-u*a*m+o*h*m,E=p*h*l-u*v*l-p*a*d+o*v*d+u*a*g-o*h*g,w=e*x+n*y+i*_+r*E;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/w;return t[0]=x*S,t[1]=(v*d*r-h*g*r-v*i*f+n*g*f+h*i*m-n*d*m)*S,t[2]=(a*g*r-v*l*r+v*i*c-n*g*c-a*i*m+n*l*m)*S,t[3]=(h*l*r-a*d*r-h*i*c+n*d*c+a*i*f-n*l*f)*S,t[4]=y*S,t[5]=(u*g*r-p*d*r+p*i*f-e*g*f-u*i*m+e*d*m)*S,t[6]=(p*l*r-o*g*r-p*i*c+e*g*c+o*i*m-e*l*m)*S,t[7]=(o*d*r-u*l*r+u*i*c-e*d*c-o*i*f+e*l*f)*S,t[8]=_*S,t[9]=(p*h*r-u*v*r-p*n*f+e*v*f+u*n*m-e*h*m)*S,t[10]=(o*v*r-p*a*r+p*n*c-e*v*c-o*n*m+e*a*m)*S,t[11]=(u*a*r-o*h*r-u*n*c+e*h*c+o*n*f-e*a*f)*S,t[12]=E*S,t[13]=(u*v*i-p*h*i+p*n*d-e*v*d-u*n*g+e*h*g)*S,t[14]=(p*a*i-o*v*i-p*n*l+e*v*l+o*n*g-e*a*g)*S,t[15]=(o*h*i-u*a*i+u*n*l-e*h*l-o*n*d+e*a*d)*S,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,h=a+a,d=r*c,f=r*u,p=r*h,v=o*u,g=o*h,m=a*h,x=l*c,y=l*u,_=l*h,E=n.x,w=n.y,S=n.z;return i[0]=(1-(v+m))*E,i[1]=(f+_)*E,i[2]=(p-y)*E,i[3]=0,i[4]=(f-_)*w,i[5]=(1-(d+m))*w,i[6]=(g+x)*w,i[7]=0,i[8]=(p+y)*S,i[9]=(g-x)*S,i[10]=(1-(d+v))*S,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=Fr.set(i[0],i[1],i[2]).length(),o=Fr.set(i[4],i[5],i[6]).length(),a=Fr.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],Jn.copy(this);let c=1/r,u=1/o,h=1/a;return Jn.elements[0]*=c,Jn.elements[1]*=c,Jn.elements[2]*=c,Jn.elements[4]*=u,Jn.elements[5]*=u,Jn.elements[6]*=u,Jn.elements[8]*=h,Jn.elements[9]*=h,Jn.elements[10]*=h,e.setFromRotationMatrix(Jn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=hi){let l=this.elements,c=2*r/(e-t),u=2*r/(n-i),h=(e+t)/(e-t),d=(n+i)/(n-i),f,p;if(a===hi)f=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===ma)f=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=hi){let l=this.elements,c=1/(e-t),u=1/(n-i),h=1/(o-r),d=(e+t)*c,f=(n+i)*u,p,v;if(a===hi)p=(o+r)*h,v=-2*h;else if(a===ma)p=r*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Fr=new P,Jn=new Pt,O_=new P(0,0,0),B_=new P(1,1,1),ss=new P,_l=new P,Pn=new P,Am=new Pt,Cm=new ie,dn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],h=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ee(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ee(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ee(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ee(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Am.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Am,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Cm.setFromEuler(this),this.setFromQuaternion(Cm,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};dn.DEFAULT_ORDER="XYZ";var ro=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},z_=0,Rm=new P,Or=new ie,Ci=new Pt,yl=new P,ko=new P,k_=new P,H_=new ie,Pm=new P(1,0,0),Im=new P(0,1,0),Lm=new P(0,0,1),Dm={type:"added"},V_={type:"removed"},Br={type:"childadded",child:null},Ku={type:"childremoved",child:null},ae=class s extends Gn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:z_++}),this.uuid=Ln(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new P,e=new dn,n=new ie,i=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Pt},normalMatrix:{value:new Yt}}),this.matrix=new Pt,this.matrixWorld=new Pt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ro,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Or.setFromAxisAngle(t,e),this.quaternion.multiply(Or),this}rotateOnWorldAxis(t,e){return Or.setFromAxisAngle(t,e),this.quaternion.premultiply(Or),this}rotateX(t){return this.rotateOnAxis(Pm,t)}rotateY(t){return this.rotateOnAxis(Im,t)}rotateZ(t){return this.rotateOnAxis(Lm,t)}translateOnAxis(t,e){return Rm.copy(t).applyQuaternion(this.quaternion),this.position.add(Rm.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Pm,t)}translateY(t){return this.translateOnAxis(Im,t)}translateZ(t){return this.translateOnAxis(Lm,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ci.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?yl.copy(t):yl.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),ko.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ci.lookAt(ko,yl,this.up):Ci.lookAt(yl,ko,this.up),this.quaternion.setFromRotationMatrix(Ci),i&&(Ci.extractRotation(i.matrixWorld),Or.setFromRotationMatrix(Ci),this.quaternion.premultiply(Or.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Dm),Br.child=t,this.dispatchEvent(Br),Br.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(V_),Ku.child=t,this.dispatchEvent(Ku),Ku.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ci.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ci.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ci),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Dm),Br.child=t,this.dispatchEvent(Br),Br.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ko,t,k_),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ko,H_,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),d=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};ae.DEFAULT_UP=new P(0,1,0);ae.DEFAULT_MATRIX_AUTO_UPDATE=!0;ae.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Kn=new P,Ri=new P,ju=new P,Pi=new P,zr=new P,kr=new P,Um=new P,Qu=new P,td=new P,ed=new P,nd=new jt,id=new jt,sd=new jt,ci=class s{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Kn.subVectors(t,e),i.cross(Kn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Kn.subVectors(i,e),Ri.subVectors(n,e),ju.subVectors(t,e);let o=Kn.dot(Kn),a=Kn.dot(Ri),l=Kn.dot(ju),c=Ri.dot(Ri),u=Ri.dot(ju),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*l-a*u)*d,p=(o*u-a*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Pi)===null?!1:Pi.x>=0&&Pi.y>=0&&Pi.x+Pi.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,Pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Pi.x),l.addScaledVector(o,Pi.y),l.addScaledVector(a,Pi.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return nd.setScalar(0),id.setScalar(0),sd.setScalar(0),nd.fromBufferAttribute(t,e),id.fromBufferAttribute(t,n),sd.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(nd,r.x),o.addScaledVector(id,r.y),o.addScaledVector(sd,r.z),o}static isFrontFacing(t,e,n,i){return Kn.subVectors(n,e),Ri.subVectors(t,e),Kn.cross(Ri).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Kn.subVectors(this.c,this.b),Ri.subVectors(this.a,this.b),Kn.cross(Ri).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;zr.subVectors(i,n),kr.subVectors(r,n),Qu.subVectors(t,n);let l=zr.dot(Qu),c=kr.dot(Qu);if(l<=0&&c<=0)return e.copy(n);td.subVectors(t,i);let u=zr.dot(td),h=kr.dot(td);if(u>=0&&h<=u)return e.copy(i);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(n).addScaledVector(zr,o);ed.subVectors(t,r);let f=zr.dot(ed),p=kr.dot(ed);if(p>=0&&f<=p)return e.copy(r);let v=f*c-l*p;if(v<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(kr,a);let g=u*p-f*h;if(g<=0&&h-u>=0&&f-p>=0)return Um.subVectors(r,i),a=(h-u)/(h-u+(f-p)),e.copy(i).addScaledVector(Um,a);let m=1/(g+v+d);return o=v*m,a=d*m,e.copy(n).addScaledVector(zr,o).addScaledVector(kr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},z0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},rs={h:0,s:0,l:0},Ml={h:0,s:0,l:0};function rd(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var ot=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,te.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=te.workingColorSpace){return this.r=t,this.g=e,this.b=n,te.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=te.workingColorSpace){if(t=up(t,1),e=Ee(e,0,1),n=Ee(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=rd(o,r,t+1/3),this.g=rd(o,r,t),this.b=rd(o,r,t-1/3)}return te.toWorkingColorSpace(this,i),this}setStyle(t,e=ke){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ke){let n=z0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Oi(t.r),this.g=Oi(t.g),this.b=Oi(t.b),this}copyLinearToSRGB(t){return this.r=to(t.r),this.g=to(t.g),this.b=to(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ke){return te.fromWorkingColorSpace(je.copy(this),t),Math.round(Ee(je.r*255,0,255))*65536+Math.round(Ee(je.g*255,0,255))*256+Math.round(Ee(je.b*255,0,255))}getHexString(t=ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=te.workingColorSpace){te.fromWorkingColorSpace(je.copy(this),e);let n=je.r,i=je.g,r=je.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(i-r)/h+(i<r?6:0);break;case i:l=(r-n)/h+2;break;case r:l=(n-i)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=te.workingColorSpace){return te.fromWorkingColorSpace(je.copy(this),e),t.r=je.r,t.g=je.g,t.b=je.b,t}getStyle(t=ke){te.fromWorkingColorSpace(je.copy(this),t);let e=je.r,n=je.g,i=je.b;return t!==ke?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(rs),this.setHSL(rs.h+t,rs.s+e,rs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(rs),t.getHSL(Ml);let n=ra(rs.h,Ml.h,e),i=ra(rs.s,Ml.s,e),r=ra(rs.l,Ml.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},je=new ot;ot.NAMES=z0;var G_=0,Ve=class extends Gn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:G_++}),this.uuid=Ln(),this.name="",this.blending=Ys,this.side=Dn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ls,this.blendDst=oc,this.blendEquation=li,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ot(0,0,0),this.blendAlpha=0,this.depthFunc=Ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ud,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hs,this.stencilZFail=Hs,this.stencilZPass=Hs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ys&&(n.blending=this.blending),this.side!==Dn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ls&&(n.blendSrc=this.blendSrc),this.blendDst!==oc&&(n.blendDst=this.blendDst),this.blendEquation!==li&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ks&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ud&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Hs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Hs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Hs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ge=class extends Ve{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=Wa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Di=W_();function W_(){let s=new ArrayBuffer(4),t=new Float32Array(s),e=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,r[l]=c|u}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:o,offsetTable:a}}function yn(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=Ee(s,-65504,65504),Di.floatView[0]=s;let t=Di.uint32View[0],e=t>>23&511;return Di.baseTable[e]+((t&8388607)>>Di.shiftTable[e])}function Ko(s){let t=s>>10;return Di.uint32View[0]=Di.mantissaTable[Di.offsetTable[t]+(s&1023)]+Di.exponentTable[t],Di.floatView[0]}var X_={toHalfFloat:yn,fromHalfFloat:Ko},Le=new P,bl=new $,re=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=pa,this.updateRanges=[],this.gpuType=bn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)bl.fromBufferAttribute(this,e),bl.applyMatrix3(t),this.setXY(e,bl.x,bl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix3(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix4(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyNormalMatrix(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.transformDirection(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=cn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Zt(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=cn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Zt(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=cn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Zt(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=cn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Zt(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=cn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Zt(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Zt(e,this.array),n=Zt(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Zt(e,this.array),n=Zt(n,this.array),i=Zt(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=Zt(e,this.array),n=Zt(n,this.array),i=Zt(i,this.array),r=Zt(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==pa&&(t.usage=this.usage),t}},Bd=class extends re{constructor(t,e,n){super(new Int8Array(t),e,n)}},zd=class extends re{constructor(t,e,n){super(new Uint8Array(t),e,n)}},kd=class extends re{constructor(t,e,n){super(new Uint8ClampedArray(t),e,n)}},Hd=class extends re{constructor(t,e,n){super(new Int16Array(t),e,n)}},xa=class extends re{constructor(t,e,n){super(new Uint16Array(t),e,n)}},Vd=class extends re{constructor(t,e,n){super(new Int32Array(t),e,n)}},_a=class extends re{constructor(t,e,n){super(new Uint32Array(t),e,n)}},Gd=class extends re{constructor(t,e,n){super(new Uint16Array(t),e,n),this.isFloat16BufferAttribute=!0}getX(t){let e=Ko(this.array[t*this.itemSize]);return this.normalized&&(e=cn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Zt(e,this.array)),this.array[t*this.itemSize]=yn(e),this}getY(t){let e=Ko(this.array[t*this.itemSize+1]);return this.normalized&&(e=cn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Zt(e,this.array)),this.array[t*this.itemSize+1]=yn(e),this}getZ(t){let e=Ko(this.array[t*this.itemSize+2]);return this.normalized&&(e=cn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Zt(e,this.array)),this.array[t*this.itemSize+2]=yn(e),this}getW(t){let e=Ko(this.array[t*this.itemSize+3]);return this.normalized&&(e=cn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Zt(e,this.array)),this.array[t*this.itemSize+3]=yn(e),this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Zt(e,this.array),n=Zt(n,this.array)),this.array[t+0]=yn(e),this.array[t+1]=yn(n),this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Zt(e,this.array),n=Zt(n,this.array),i=Zt(i,this.array)),this.array[t+0]=yn(e),this.array[t+1]=yn(n),this.array[t+2]=yn(i),this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=Zt(e,this.array),n=Zt(n,this.array),i=Zt(i,this.array),r=Zt(r,this.array)),this.array[t+0]=yn(e),this.array[t+1]=yn(n),this.array[t+2]=yn(i),this.array[t+3]=yn(r),this}},ft=class extends re{constructor(t,e,n){super(new Float32Array(t),e,n)}},q_=0,kn=new Pt,od=new ae,Hr=new P,In=new qe,Ho=new qe,ze=new P,Bt=class s extends Gn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:q_++}),this.uuid=Ln(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(O0(t)?_a:xa)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Yt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return kn.makeRotationFromQuaternion(t),this.applyMatrix4(kn),this}rotateX(t){return kn.makeRotationX(t),this.applyMatrix4(kn),this}rotateY(t){return kn.makeRotationY(t),this.applyMatrix4(kn),this}rotateZ(t){return kn.makeRotationZ(t),this.applyMatrix4(kn),this}translate(t,e,n){return kn.makeTranslation(t,e,n),this.applyMatrix4(kn),this}scale(t,e,n){return kn.makeScale(t,e,n),this.applyMatrix4(kn),this}lookAt(t){return od.lookAt(t),od.updateMatrix(),this.applyMatrix4(od.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hr).negate(),this.translate(Hr.x,Hr.y,Hr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ft(n,3))}else{for(let n=0,i=e.count;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qe);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];In.setFromBufferAttribute(r),this.morphTargetsRelative?(ze.addVectors(this.boundingBox.min,In.min),this.boundingBox.expandByPoint(ze),ze.addVectors(this.boundingBox.max,In.max),this.boundingBox.expandByPoint(ze)):(this.boundingBox.expandByPoint(In.min),this.boundingBox.expandByPoint(In.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new He);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let n=this.boundingSphere.center;if(In.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ho.setFromBufferAttribute(a),this.morphTargetsRelative?(ze.addVectors(In.min,Ho.min),In.expandByPoint(ze),ze.addVectors(In.max,Ho.max),In.expandByPoint(ze)):(In.expandByPoint(Ho.min),In.expandByPoint(Ho.max))}In.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)ze.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(ze));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)ze.fromBufferAttribute(a,c),l&&(Hr.fromBufferAttribute(t,c),ze.add(Hr)),i=Math.max(i,n.distanceToSquared(ze))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new re(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let T=0;T<n.count;T++)a[T]=new P,l[T]=new P;let c=new P,u=new P,h=new P,d=new $,f=new $,p=new $,v=new P,g=new P;function m(T,M,b){c.fromBufferAttribute(n,T),u.fromBufferAttribute(n,M),h.fromBufferAttribute(n,b),d.fromBufferAttribute(r,T),f.fromBufferAttribute(r,M),p.fromBufferAttribute(r,b),u.sub(c),h.sub(c),f.sub(d),p.sub(d);let R=1/(f.x*p.y-p.x*f.y);isFinite(R)&&(v.copy(u).multiplyScalar(p.y).addScaledVector(h,-f.y).multiplyScalar(R),g.copy(h).multiplyScalar(f.x).addScaledVector(u,-p.x).multiplyScalar(R),a[T].add(v),a[M].add(v),a[b].add(v),l[T].add(g),l[M].add(g),l[b].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let T=0,M=x.length;T<M;++T){let b=x[T],R=b.start,F=b.count;for(let N=R,H=R+F;N<H;N+=3)m(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let y=new P,_=new P,E=new P,w=new P;function S(T){E.fromBufferAttribute(i,T),w.copy(E);let M=a[T];y.copy(M),y.sub(E.multiplyScalar(E.dot(M))).normalize(),_.crossVectors(w,M);let R=_.dot(l[T])<0?-1:1;o.setXYZW(T,y.x,y.y,y.z,R)}for(let T=0,M=x.length;T<M;++T){let b=x[T],R=b.start,F=b.count;for(let N=R,H=R+F;N<H;N+=3)S(t.getX(N+0)),S(t.getX(N+1)),S(t.getX(N+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new re(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new P,r=new P,o=new P,a=new P,l=new P,c=new P,u=new P,h=new P;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),v=t.getX(d+1),g=t.getX(d+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,g),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ze.fromBufferAttribute(t,e),ze.normalize(),t.setXYZ(e,ze.x,ze.y,ze.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),f=0,p=0;for(let v=0,g=l.length;v<g;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*u;for(let m=0;m<u;m++)d[p++]=c[f++]}return new re(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(t.data))}u.length>0&&(i[l]=u,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nm=new Pt,Ps=new fi,Sl=new He,Fm=new P,wl=new P,El=new P,Tl=new P,ad=new P,Al=new P,Om=new P,Cl=new P,zt=class extends ae{constructor(t=new Bt,e=new Ge){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){Al.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(ad.fromBufferAttribute(h,t),o?Al.addScaledVector(ad,u):Al.addScaledVector(ad.sub(e),u))}e.add(Al)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Sl.copy(n.boundingSphere),Sl.applyMatrix4(r),Ps.copy(t.ray).recast(t.near),!(Sl.containsPoint(Ps.origin)===!1&&(Ps.intersectSphere(Sl,Fm)===null||Ps.origin.distanceToSquared(Fm)>(t.far-t.near)**2))&&(Nm.copy(r).invert(),Ps.copy(t.ray).applyMatrix4(Nm),!(n.boundingBox!==null&&Ps.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ps)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=d.length;p<v;p++){let g=d[p],m=o[g.materialIndex],x=Math.max(g.start,f.start),y=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let _=x,E=y;_<E;_+=3){let w=a.getX(_),S=a.getX(_+1),T=a.getX(_+2);i=Rl(this,m,t,n,c,u,h,w,S,T),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let g=p,m=v;g<m;g+=3){let x=a.getX(g),y=a.getX(g+1),_=a.getX(g+2);i=Rl(this,o,t,n,c,u,h,x,y,_),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,v=d.length;p<v;p++){let g=d[p],m=o[g.materialIndex],x=Math.max(g.start,f.start),y=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let _=x,E=y;_<E;_+=3){let w=_,S=_+1,T=_+2;i=Rl(this,m,t,n,c,u,h,w,S,T),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let g=p,m=v;g<m;g+=3){let x=g,y=g+1,_=g+2;i=Rl(this,o,t,n,c,u,h,x,y,_),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};function Y_(s,t,e,n,i,r,o,a){let l;if(t.side===Ce?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===Dn,a),l===null)return null;Cl.copy(a),Cl.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Cl);return c<e.near||c>e.far?null:{distance:c,point:Cl.clone(),object:s}}function Rl(s,t,e,n,i,r,o,a,l,c){s.getVertexPosition(a,wl),s.getVertexPosition(l,El),s.getVertexPosition(c,Tl);let u=Y_(s,t,e,n,wl,El,Tl,Om);if(u){let h=new P;ci.getBarycoord(Om,wl,El,Tl,h),i&&(u.uv=ci.getInterpolatedAttribute(i,a,l,c,h,new $)),r&&(u.uv1=ci.getInterpolatedAttribute(r,a,l,c,h,new $)),o&&(u.normal=ci.getInterpolatedAttribute(o,a,l,c,h,new P),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new P,materialIndex:0};ci.getNormal(wl,El,Tl,d.normal),u.face=d,u.barycoord=h}return u}var tr=class s extends Bt{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,f=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,i,o,2),p("x","z","y",1,-1,t,n,-e,i,o,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new ft(c,3)),this.setAttribute("normal",new ft(u,3)),this.setAttribute("uv",new ft(h,2));function p(v,g,m,x,y,_,E,w,S,T,M){let b=_/S,R=E/T,F=_/2,N=E/2,H=w/2,q=S+1,V=T+1,et=0,L=0,k=new P;for(let X=0;X<V;X++){let J=X*R-N;for(let ut=0;ut<q;ut++){let Nt=ut*b-F;k[v]=Nt*x,k[g]=J*y,k[m]=H,c.push(k.x,k.y,k.z),k[v]=0,k[g]=0,k[m]=w>0?1:-1,u.push(k.x,k.y,k.z),h.push(ut/S),h.push(1-X/T),et+=1}}for(let X=0;X<T;X++)for(let J=0;J<S;J++){let ut=d+J+q*X,Nt=d+J+q*(X+1),W=d+(J+1)+q*(X+1),j=d+(J+1)+q*X;l.push(ut,Nt,j),l.push(Nt,W,j),L+=6}a.addGroup(f,L,M),f+=L,d+=et}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function oo(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function ln(s){let t={};for(let e=0;e<s.length;e++){let n=oo(s[e]);for(let i in n)t[i]=n[i]}return t}function Z_(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function k0(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:te.workingColorSpace}var Wi={clone:oo,merge:ln},$_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,J_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ee=class extends Ve{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$_,this.fragmentShader=J_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=oo(t.uniforms),this.uniformsGroups=Z_(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},ao=class extends ae{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pt,this.projectionMatrix=new Pt,this.projectionMatrixInverse=new Pt,this.coordinateSystem=hi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},os=new P,Bm=new $,zm=new $,Ae=class extends ao{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=io*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan($s*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return io*2*Math.atan(Math.tan($s*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){os.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(os.x,os.y).multiplyScalar(-t/os.z),os.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(os.x,os.y).multiplyScalar(-t/os.z)}getViewSize(t,e){return this.getViewBounds(t,Bm,zm),e.subVectors(zm,Bm)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan($s*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Vr=-90,Gr=1,Gc=class extends ae{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ae(Vr,Gr,t,e);i.layers=this.layers,this.add(i);let r=new Ae(Vr,Gr,t,e);r.layers=this.layers,this.add(r);let o=new Ae(Vr,Gr,t,e);o.layers=this.layers,this.add(o);let a=new Ae(Vr,Gr,t,e);a.layers=this.layers,this.add(a);let l=new Ae(Vr,Gr,t,e);l.layers=this.layers,this.add(l);let c=new Ae(Vr,Gr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===hi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ma)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,u),t.setRenderTarget(h,d,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},er=class extends Ue{constructor(t,e,n,i,r,o,a,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:Bi,super(t,e,n,i,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Wc=class extends Re{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new er(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ye}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new tr(5,5,5),r=new ee({name:"CubemapFromEquirect",uniforms:oo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ce,blending:Qn});r.uniforms.tEquirect.value=e;let o=new zt(i,r),a=e.minFilter;return e.minFilter===Mn&&(e.minFilter=ye),new Gc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},ld=new P,K_=new P,j_=new Yt,Hn=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=ld.subVectors(n,e).cross(K_.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(ld),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||j_.getNormalMatrix(t),i=this.coplanarPoint(ld).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Is=new He,Pl=new P,nr=class{constructor(t=new Hn,e=new Hn,n=new Hn,i=new Hn,r=new Hn,o=new Hn){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=hi){let n=this.planes,i=t.elements,r=i[0],o=i[1],a=i[2],l=i[3],c=i[4],u=i[5],h=i[6],d=i[7],f=i[8],p=i[9],v=i[10],g=i[11],m=i[12],x=i[13],y=i[14],_=i[15];if(n[0].setComponents(l-r,d-c,g-f,_-m).normalize(),n[1].setComponents(l+r,d+c,g+f,_+m).normalize(),n[2].setComponents(l+o,d+u,g+p,_+x).normalize(),n[3].setComponents(l-o,d-u,g-p,_-x).normalize(),n[4].setComponents(l-a,d-h,g-v,_-y).normalize(),e===hi)n[5].setComponents(l+a,d+h,g+v,_+y).normalize();else if(e===ma)n[5].setComponents(a,h,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Is.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Is.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Is)}intersectsSprite(t){return Is.center.set(0,0,0),Is.radius=.7071067811865476,Is.applyMatrix4(t.matrixWorld),this.intersectsSphere(Is)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Pl.x=i.normal.x>0?t.max.x:t.min.x,Pl.y=i.normal.y>0?t.max.y:t.min.y,Pl.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Pl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function H0(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Q_(s){let t=new WeakMap;function e(a,l){let c=a.array,u=a.usage,h=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(s.bindBuffer(c,a),h.length===0)s.bufferSubData(c,0,u);else{h.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<h.length;f++){let p=h[d],v=h[f];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++d,h[d]=v)}h.length=d+1;for(let f=0,p=h.length;f<p;f++){let v=h[f];s.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var Sn=class s extends Bt{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,h=t/a,d=e/l,f=[],p=[],v=[],g=[];for(let m=0;m<u;m++){let x=m*d-o;for(let y=0;y<c;y++){let _=y*h-r;p.push(_,-x,0),v.push(0,0,1),g.push(y/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let x=0;x<a;x++){let y=x+c*m,_=x+c*(m+1),E=x+1+c*(m+1),w=x+1+c*m;f.push(y,_,w),f.push(_,E,w)}this.setIndex(f),this.setAttribute("position",new ft(p,3)),this.setAttribute("normal",new ft(v,3)),this.setAttribute("uv",new ft(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},ty=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ey=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,ny=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,iy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ry=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,oy=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,ay=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ly=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,cy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,uy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dy=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,fy=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,py=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,my=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,gy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_y=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,yy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,My=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,by=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Sy=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,wy=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Ey=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Ty=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ay=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ry=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Py="gl_FragColor = linearToOutputTexel( gl_FragColor );",Iy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ly=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Dy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Uy=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Ny=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Fy=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Oy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,By=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ky=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hy=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Vy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wy=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xy=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,qy=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Yy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zy=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$y=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jy=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ky=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,jy=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Qy=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,tM=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,eM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,nM=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,iM=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sM=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rM=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,oM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,aM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,cM=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,uM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fM=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,pM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mM=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,gM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,xM=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,_M=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,MM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,bM=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,SM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,EM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,TM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,AM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,CM=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,RM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,PM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,IM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,LM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,DM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,UM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,NM=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,FM=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,OM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,BM=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,zM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,kM=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,HM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,VM=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,GM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,WM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,XM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qM=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,YM=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,ZM=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,$M=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,JM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,KM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,jM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,QM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tb=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nb=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ib=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rb=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,ob=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,ab=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,lb=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,cb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ub=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,db=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,fb=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,pb=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mb=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,gb=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vb=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,xb=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_b=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,yb=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Mb=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,bb=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Sb=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,wb=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Eb=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Tb=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ab=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Cb=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Rb=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Pb=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ib=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Lb=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Kt={alphahash_fragment:ty,alphahash_pars_fragment:ey,alphamap_fragment:ny,alphamap_pars_fragment:iy,alphatest_fragment:sy,alphatest_pars_fragment:ry,aomap_fragment:oy,aomap_pars_fragment:ay,batching_pars_vertex:ly,batching_vertex:cy,begin_vertex:hy,beginnormal_vertex:uy,bsdfs:dy,iridescence_fragment:fy,bumpmap_pars_fragment:py,clipping_planes_fragment:my,clipping_planes_pars_fragment:gy,clipping_planes_pars_vertex:vy,clipping_planes_vertex:xy,color_fragment:_y,color_pars_fragment:yy,color_pars_vertex:My,color_vertex:by,common:Sy,cube_uv_reflection_fragment:wy,defaultnormal_vertex:Ey,displacementmap_pars_vertex:Ty,displacementmap_vertex:Ay,emissivemap_fragment:Cy,emissivemap_pars_fragment:Ry,colorspace_fragment:Py,colorspace_pars_fragment:Iy,envmap_fragment:Ly,envmap_common_pars_fragment:Dy,envmap_pars_fragment:Uy,envmap_pars_vertex:Ny,envmap_physical_pars_fragment:qy,envmap_vertex:Fy,fog_vertex:Oy,fog_pars_vertex:By,fog_fragment:zy,fog_pars_fragment:ky,gradientmap_pars_fragment:Hy,lightmap_pars_fragment:Vy,lights_lambert_fragment:Gy,lights_lambert_pars_fragment:Wy,lights_pars_begin:Xy,lights_toon_fragment:Yy,lights_toon_pars_fragment:Zy,lights_phong_fragment:$y,lights_phong_pars_fragment:Jy,lights_physical_fragment:Ky,lights_physical_pars_fragment:jy,lights_fragment_begin:Qy,lights_fragment_maps:tM,lights_fragment_end:eM,logdepthbuf_fragment:nM,logdepthbuf_pars_fragment:iM,logdepthbuf_pars_vertex:sM,logdepthbuf_vertex:rM,map_fragment:oM,map_pars_fragment:aM,map_particle_fragment:lM,map_particle_pars_fragment:cM,metalnessmap_fragment:hM,metalnessmap_pars_fragment:uM,morphinstance_vertex:dM,morphcolor_vertex:fM,morphnormal_vertex:pM,morphtarget_pars_vertex:mM,morphtarget_vertex:gM,normal_fragment_begin:vM,normal_fragment_maps:xM,normal_pars_fragment:_M,normal_pars_vertex:yM,normal_vertex:MM,normalmap_pars_fragment:bM,clearcoat_normal_fragment_begin:SM,clearcoat_normal_fragment_maps:wM,clearcoat_pars_fragment:EM,iridescence_pars_fragment:TM,opaque_fragment:AM,packing:CM,premultiplied_alpha_fragment:RM,project_vertex:PM,dithering_fragment:IM,dithering_pars_fragment:LM,roughnessmap_fragment:DM,roughnessmap_pars_fragment:UM,shadowmap_pars_fragment:NM,shadowmap_pars_vertex:FM,shadowmap_vertex:OM,shadowmask_pars_fragment:BM,skinbase_vertex:zM,skinning_pars_vertex:kM,skinning_vertex:HM,skinnormal_vertex:VM,specularmap_fragment:GM,specularmap_pars_fragment:WM,tonemapping_fragment:XM,tonemapping_pars_fragment:qM,transmission_fragment:YM,transmission_pars_fragment:ZM,uv_pars_fragment:$M,uv_pars_vertex:JM,uv_vertex:KM,worldpos_vertex:jM,background_vert:QM,background_frag:tb,backgroundCube_vert:eb,backgroundCube_frag:nb,cube_vert:ib,cube_frag:sb,depth_vert:rb,depth_frag:ob,distanceRGBA_vert:ab,distanceRGBA_frag:lb,equirect_vert:cb,equirect_frag:hb,linedashed_vert:ub,linedashed_frag:db,meshbasic_vert:fb,meshbasic_frag:pb,meshlambert_vert:mb,meshlambert_frag:gb,meshmatcap_vert:vb,meshmatcap_frag:xb,meshnormal_vert:_b,meshnormal_frag:yb,meshphong_vert:Mb,meshphong_frag:bb,meshphysical_vert:Sb,meshphysical_frag:wb,meshtoon_vert:Eb,meshtoon_frag:Tb,points_vert:Ab,points_frag:Cb,shadow_vert:Rb,shadow_frag:Pb,sprite_vert:Ib,sprite_frag:Lb},vt={common:{diffuse:{value:new ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new $(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new ot(16777215)},opacity:{value:1},center:{value:new $(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},jn={basic:{uniforms:ln([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:ln([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new ot(0)}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:ln([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new ot(0)},specular:{value:new ot(1118481)},shininess:{value:30}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:ln([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:ln([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new ot(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:ln([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:ln([vt.points,vt.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:ln([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:ln([vt.common,vt.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:ln([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:ln([vt.sprite,vt.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distanceRGBA:{uniforms:ln([vt.common,vt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distanceRGBA_vert,fragmentShader:Kt.distanceRGBA_frag},shadow:{uniforms:ln([vt.lights,vt.fog,{color:{value:new ot(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};jn.physical={uniforms:ln([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new $(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new $},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new ot(0)},specularColor:{value:new ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new $},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};var Il={r:0,b:0,g:0},Ls=new dn,Db=new Pt;function Ub(s,t,e,n,i,r,o){let a=new ot(0),l=r===!0?0:1,c,u,h=null,d=0,f=null;function p(x){let y=x.isScene===!0?x.background:null;return y&&y.isTexture&&(y=(x.backgroundBlurriness>0?e:t).get(y)),y}function v(x){let y=!1,_=p(x);_===null?m(a,l):_&&_.isColor&&(m(_,1),y=!0);let E=s.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(x,y){let _=p(y);_&&(_.isCubeTexture||_.mapping===_o)?(u===void 0&&(u=new zt(new tr(1,1,1),new ee({name:"BackgroundCubeMaterial",uniforms:oo(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:Ce,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,w,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),Ls.copy(y.backgroundRotation),Ls.x*=-1,Ls.y*=-1,Ls.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ls.y*=-1,Ls.z*=-1),u.material.uniforms.envMap.value=_,u.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Db.makeRotationFromEuler(Ls)),u.material.toneMapped=te.getTransfer(_.colorSpace)!==oe,(h!==_||d!==_.version||f!==s.toneMapping)&&(u.material.needsUpdate=!0,h=_,d=_.version,f=s.toneMapping),u.layers.enableAll(),x.unshift(u,u.geometry,u.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new zt(new Sn(2,2),new ee({name:"BackgroundMaterial",uniforms:oo(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=te.getTransfer(_.colorSpace)!==oe,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||d!==_.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,h=_,d=_.version,f=s.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function m(x,y){x.getRGB(Il,k0(s)),n.buffers.color.setClear(Il.r,Il.g,Il.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(x,y=1){a.set(x),l=y,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,m(a,l)},render:v,addToRenderList:g}}function Nb(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,o=!1;function a(b,R,F,N,H){let q=!1,V=h(N,F,R);r!==V&&(r=V,c(r.object)),q=f(b,N,F,H),q&&p(b,N,F,H),H!==null&&t.update(H,s.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,_(b,R,F,N),H!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return s.createVertexArray()}function c(b){return s.bindVertexArray(b)}function u(b){return s.deleteVertexArray(b)}function h(b,R,F){let N=F.wireframe===!0,H=n[b.id];H===void 0&&(H={},n[b.id]=H);let q=H[R.id];q===void 0&&(q={},H[R.id]=q);let V=q[N];return V===void 0&&(V=d(l()),q[N]=V),V}function d(b){let R=[],F=[],N=[];for(let H=0;H<e;H++)R[H]=0,F[H]=0,N[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:F,attributeDivisors:N,object:b,attributes:{},index:null}}function f(b,R,F,N){let H=r.attributes,q=R.attributes,V=0,et=F.getAttributes();for(let L in et)if(et[L].location>=0){let X=H[L],J=q[L];if(J===void 0&&(L==="instanceMatrix"&&b.instanceMatrix&&(J=b.instanceMatrix),L==="instanceColor"&&b.instanceColor&&(J=b.instanceColor)),X===void 0||X.attribute!==J||J&&X.data!==J.data)return!0;V++}return r.attributesNum!==V||r.index!==N}function p(b,R,F,N){let H={},q=R.attributes,V=0,et=F.getAttributes();for(let L in et)if(et[L].location>=0){let X=q[L];X===void 0&&(L==="instanceMatrix"&&b.instanceMatrix&&(X=b.instanceMatrix),L==="instanceColor"&&b.instanceColor&&(X=b.instanceColor));let J={};J.attribute=X,X&&X.data&&(J.data=X.data),H[L]=J,V++}r.attributes=H,r.attributesNum=V,r.index=N}function v(){let b=r.newAttributes;for(let R=0,F=b.length;R<F;R++)b[R]=0}function g(b){m(b,0)}function m(b,R){let F=r.newAttributes,N=r.enabledAttributes,H=r.attributeDivisors;F[b]=1,N[b]===0&&(s.enableVertexAttribArray(b),N[b]=1),H[b]!==R&&(s.vertexAttribDivisor(b,R),H[b]=R)}function x(){let b=r.newAttributes,R=r.enabledAttributes;for(let F=0,N=R.length;F<N;F++)R[F]!==b[F]&&(s.disableVertexAttribArray(F),R[F]=0)}function y(b,R,F,N,H,q,V){V===!0?s.vertexAttribIPointer(b,R,F,H,q):s.vertexAttribPointer(b,R,F,N,H,q)}function _(b,R,F,N){v();let H=N.attributes,q=F.getAttributes(),V=R.defaultAttributeValues;for(let et in q){let L=q[et];if(L.location>=0){let k=H[et];if(k===void 0&&(et==="instanceMatrix"&&b.instanceMatrix&&(k=b.instanceMatrix),et==="instanceColor"&&b.instanceColor&&(k=b.instanceColor)),k!==void 0){let X=k.normalized,J=k.itemSize,ut=t.get(k);if(ut===void 0)continue;let Nt=ut.buffer,W=ut.type,j=ut.bytesPerElement,xt=W===s.INT||W===s.UNSIGNED_INT||k.gpuType===Yh;if(k.isInterleavedBufferAttribute){let lt=k.data,Ct=lt.stride,Ot=k.offset;if(lt.isInstancedInterleavedBuffer){for(let Ut=0;Ut<L.locationSize;Ut++)m(L.location+Ut,lt.meshPerAttribute);b.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Ut=0;Ut<L.locationSize;Ut++)g(L.location+Ut);s.bindBuffer(s.ARRAY_BUFFER,Nt);for(let Ut=0;Ut<L.locationSize;Ut++)y(L.location+Ut,J/L.locationSize,W,X,Ct*j,(Ot+J/L.locationSize*Ut)*j,xt)}else{if(k.isInstancedBufferAttribute){for(let lt=0;lt<L.locationSize;lt++)m(L.location+lt,k.meshPerAttribute);b.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let lt=0;lt<L.locationSize;lt++)g(L.location+lt);s.bindBuffer(s.ARRAY_BUFFER,Nt);for(let lt=0;lt<L.locationSize;lt++)y(L.location+lt,J/L.locationSize,W,X,J*j,J/L.locationSize*lt*j,xt)}}else if(V!==void 0){let X=V[et];if(X!==void 0)switch(X.length){case 2:s.vertexAttrib2fv(L.location,X);break;case 3:s.vertexAttrib3fv(L.location,X);break;case 4:s.vertexAttrib4fv(L.location,X);break;default:s.vertexAttrib1fv(L.location,X)}}}}x()}function E(){T();for(let b in n){let R=n[b];for(let F in R){let N=R[F];for(let H in N)u(N[H].object),delete N[H];delete R[F]}delete n[b]}}function w(b){if(n[b.id]===void 0)return;let R=n[b.id];for(let F in R){let N=R[F];for(let H in N)u(N[H].object),delete N[H];delete R[F]}delete n[b.id]}function S(b){for(let R in n){let F=n[R];if(F[b.id]===void 0)continue;let N=F[b.id];for(let H in N)u(N[H].object),delete N[H];delete F[b.id]}}function T(){M(),o=!0,r!==i&&(r=i,c(r.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:T,resetDefaultState:M,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfProgram:S,initAttributes:v,enableAttribute:g,disableUnusedAttributes:x}}function Fb(s,t,e){let n;function i(c){n=c}function r(c,u){s.drawArrays(n,c,u),e.update(u,n,1)}function o(c,u,h){h!==0&&(s.drawArraysInstanced(n,c,u,h),e.update(u,n,h))}function a(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let f=0;for(let p=0;p<h;p++)f+=u[p];e.update(f,n,1)}function l(c,u,h,d){if(h===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<c.length;p++)o(c[p],u[p],d[p]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,h);let p=0;for(let v=0;v<h;v++)p+=u[v]*d[v];e.update(p,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Ob(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let S=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(S){return!(S!==hn&&n.convert(S)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let T=S===wn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==di&&n.convert(S)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==bn&&!T)}function l(S){if(S==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=p>0,w=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:E,maxSamples:w}}function Bb(s){let t=this,e=null,n=0,i=!1,r=!1,o=new Hn,a=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||i;return i=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,f){let p=h.clippingPlanes,v=h.clipIntersection,g=h.clipShadows,m=s.get(h);if(!i||p===null||p.length===0||r&&!g)r?u(null):c();else{let x=r?0:n,y=x*4,_=m.clippingState||null;l.value=_,_=u(p,d,y,f);for(let E=0;E!==y;++E)_[E]=e[E];m.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,d,f,p){let v=h!==null?h.length:0,g=null;if(v!==0){if(g=l.value,p!==!0||g===null){let m=f+v*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(g===null||g.length<m)&&(g=new Float32Array(m));for(let y=0,_=f;y!==v;++y,_+=4)o.copy(h[y]).applyMatrix4(x,a),o.normal.toArray(g,_),g[_+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function zb(s){let t=new WeakMap;function e(o,a){return a===ca?o.mapping=Bi:a===ha&&(o.mapping=cs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ca||a===ha)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Wc(l.height);return c.fromEquirectangularTexture(s,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var hs=class extends ao{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},jr=4,km=[.125,.215,.35,.446,.526,.582],Gs=20,cd=new hs,Hm=new ot,hd=null,ud=0,dd=0,fd=!1,Vs=(1+Math.sqrt(5))/2,Wr=1/Vs,Vm=[new P(-Vs,Wr,0),new P(Vs,Wr,0),new P(-Wr,0,Vs),new P(Wr,0,Vs),new P(0,Vs,-Wr),new P(0,Vs,Wr),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],ir=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){hd=this._renderer.getRenderTarget(),ud=this._renderer.getActiveCubeFace(),dd=this._renderer.getActiveMipmapLevel(),fd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(hd,ud,dd),this._renderer.xr.enabled=fd,t.scissorTest=!1,Ll(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Bi||t.mapping===cs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),hd=this._renderer.getRenderTarget(),ud=this._renderer.getActiveCubeFace(),dd=this._renderer.getActiveMipmapLevel(),fd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ye,minFilter:ye,generateMipmaps:!1,type:wn,format:hn,colorSpace:vr,depthBuffer:!1},i=Gm(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Gm(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=kb(r)),this._blurMaterial=Hb(r,t,e)}return i}_compileMaterial(t){let e=new zt(this._lodPlanes[0],t);this._renderer.compile(e,cd)}_sceneToCubeUV(t,e,n,i){let a=new Ae(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(Hm),u.toneMapping=Fi,u.autoClear=!1;let f=new Ge({name:"PMREM.Background",side:Ce,depthWrite:!1,depthTest:!1}),p=new zt(new tr,f),v=!1,g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,v=!0):(f.color.copy(Hm),v=!0);for(let m=0;m<6;m++){let x=m%3;x===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):x===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));let y=this._cubeSize;Ll(i,x*y,m>2?y:0,y,y),u.setRenderTarget(i),v&&u.render(p,a),u.render(t,a)}p.geometry.dispose(),p.material.dispose(),u.toneMapping=d,u.autoClear=h,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===Bi||t.mapping===cs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xm()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Wm());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new zt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Ll(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,cd)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Vm[(i-r-1)%Vm.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new zt(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Gs-1),v=r/p,g=isFinite(r)?1+Math.floor(u*v):Gs;g>Gs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Gs}`);let m=[],x=0;for(let S=0;S<Gs;++S){let T=S/v,M=Math.exp(-T*T/2);m.push(M),S===0?x+=M:S<g&&(x+=2*M)}for(let S=0;S<m.length;S++)m[S]=m[S]/x;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:y}=this;d.dTheta.value=p,d.mipInt.value=y-n;let _=this._sizeLods[i],E=3*_*(i>y-jr?i-y+jr:0),w=4*(this._cubeSize-_);Ll(e,E,w,3*_,2*_),l.setRenderTarget(e),l.render(h,cd)}};function kb(s){let t=[],e=[],n=[],i=s,r=s-jr+1+km.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);e.push(a);let l=1/a;o>s-jr?l=km[o-s+jr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,p=6,v=3,g=2,m=1,x=new Float32Array(v*p*f),y=new Float32Array(g*p*f),_=new Float32Array(m*p*f);for(let w=0;w<f;w++){let S=w%3*2/3-1,T=w>2?0:-1,M=[S,T,0,S+2/3,T,0,S+2/3,T+1,0,S,T,0,S+2/3,T+1,0,S,T+1,0];x.set(M,v*p*w),y.set(d,g*p*w);let b=[w,w,w,w,w,w];_.set(b,m*p*w)}let E=new Bt;E.setAttribute("position",new re(x,v)),E.setAttribute("uv",new re(y,g)),E.setAttribute("faceIndex",new re(_,m)),t.push(E),i>jr&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Gm(s,t,e){let n=new Re(s,t,e);return n.texture.mapping=_o,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ll(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function Hb(s,t,e){let n=new Float32Array(Gs),i=new P(0,1,0);return new ee({name:"SphericalGaussianBlur",defines:{n:Gs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:dp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function Wm(){return new ee({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:dp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function Xm(){return new ee({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:dp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function dp(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Vb(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===ca||l===ha,u=l===Bi||l===cs;if(c||u){let h=t.get(a),d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new ir(s)),h=c?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{let f=a.image;return c&&f&&f.height>0||u&&f&&i(f)?(e===null&&(e=new ir(s)),h=c?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function i(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Gb(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Jo("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Wb(s,t,e,n){let i={},r=new WeakMap;function o(h){let d=h.target;d.index!==null&&t.remove(d.index);for(let p in d.attributes)t.remove(d.attributes[p]);for(let p in d.morphAttributes){let v=d.morphAttributes[p];for(let g=0,m=v.length;g<m;g++)t.remove(v[g])}d.removeEventListener("dispose",o),delete i[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(h,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,e.memory.geometries++),d}function l(h){let d=h.attributes;for(let p in d)t.update(d[p],s.ARRAY_BUFFER);let f=h.morphAttributes;for(let p in f){let v=f[p];for(let g=0,m=v.length;g<m;g++)t.update(v[g],s.ARRAY_BUFFER)}}function c(h){let d=[],f=h.index,p=h.attributes.position,v=0;if(f!==null){let x=f.array;v=f.version;for(let y=0,_=x.length;y<_;y+=3){let E=x[y+0],w=x[y+1],S=x[y+2];d.push(E,w,w,S,S,E)}}else if(p!==void 0){let x=p.array;v=p.version;for(let y=0,_=x.length/3-1;y<_;y+=3){let E=y+0,w=y+1,S=y+2;d.push(E,w,w,S,S,E)}}else return;let g=new(O0(d)?_a:xa)(d,1);g.version=v;let m=r.get(h);m&&t.remove(m),r.set(h,g)}function u(h){let d=r.get(h);if(d){let f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function Xb(s,t,e){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){s.drawElements(n,f,r,d*o),e.update(f,n,1)}function c(d,f,p){p!==0&&(s.drawElementsInstanced(n,f,r,d*o,p),e.update(f,n,p))}function u(d,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,p);let g=0;for(let m=0;m<p;m++)g+=f[m];e.update(g,n,1)}function h(d,f,p,v){if(p===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<d.length;m++)c(d[m]/o,f[m],v[m]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,v,0,p);let m=0;for(let x=0;x<p;x++)m+=f[x]*v[x];e.update(m,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function qb(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Yb(s,t,e){let n=new WeakMap,i=new jt;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==h){let M=function(){S.dispose(),n.delete(a),a.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],y=0;f===!0&&(y=1),p===!0&&(y=2),v===!0&&(y=3);let _=a.attributes.position.count*y,E=1;_>t.maxTextureSize&&(E=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let w=new Float32Array(_*E*4*h),S=new so(w,_,E,h);S.type=bn,S.needsUpdate=!0;let T=y*4;for(let b=0;b<h;b++){let R=g[b],F=m[b],N=x[b],H=_*E*4*b;for(let q=0;q<R.count;q++){let V=q*T;f===!0&&(i.fromBufferAttribute(R,q),w[H+V+0]=i.x,w[H+V+1]=i.y,w[H+V+2]=i.z,w[H+V+3]=0),p===!0&&(i.fromBufferAttribute(F,q),w[H+V+4]=i.x,w[H+V+5]=i.y,w[H+V+6]=i.z,w[H+V+7]=0),v===!0&&(i.fromBufferAttribute(N,q),w[H+V+8]=i.x,w[H+V+9]=i.y,w[H+V+10]=i.z,w[H+V+11]=N.itemSize===4?i.w:1)}}d={count:h,texture:S,size:new $(_,E)},n.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Zb(s,t,e,n){let i=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,h=t.get(l,u);if(i.get(h)!==c&&(t.update(h),i.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return h}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var ya=class extends Ue{constructor(t,e,n,i,r,o,a,l,c,u=Zs){if(u!==Zs&&u!==Qs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Zs&&(n=ki),n===void 0&&u===Qs&&(n=js),super(null,i,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Xe,this.minFilter=l!==void 0?l:Xe,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},V0=new Ue,qm=new ya(1,1),G0=new so,W0=new va,X0=new er,Ym=[],Zm=[],$m=new Float32Array(16),Jm=new Float32Array(9),Km=new Float32Array(4);function yo(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Ym[i];if(r===void 0&&(r=new Float32Array(i),Ym[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Ne(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Fe(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function eu(s,t){let e=Zm[t];e===void 0&&(e=new Int32Array(t),Zm[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function $b(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Jb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;s.uniform2fv(this.addr,t),Fe(e,t)}}function Kb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ne(e,t))return;s.uniform3fv(this.addr,t),Fe(e,t)}}function jb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;s.uniform4fv(this.addr,t),Fe(e,t)}}function Qb(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,n))return;Km.set(n),s.uniformMatrix2fv(this.addr,!1,Km),Fe(e,n)}}function t1(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,n))return;Jm.set(n),s.uniformMatrix3fv(this.addr,!1,Jm),Fe(e,n)}}function e1(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,n))return;$m.set(n),s.uniformMatrix4fv(this.addr,!1,$m),Fe(e,n)}}function n1(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function i1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;s.uniform2iv(this.addr,t),Fe(e,t)}}function s1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;s.uniform3iv(this.addr,t),Fe(e,t)}}function r1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;s.uniform4iv(this.addr,t),Fe(e,t)}}function o1(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function a1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;s.uniform2uiv(this.addr,t),Fe(e,t)}}function l1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;s.uniform3uiv(this.addr,t),Fe(e,t)}}function c1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;s.uniform4uiv(this.addr,t),Fe(e,t)}}function h1(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(qm.compareFunction=hp,r=qm):r=V0,e.setTexture2D(t||r,i)}function u1(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||W0,i)}function d1(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||X0,i)}function f1(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||G0,i)}function p1(s){switch(s){case 5126:return $b;case 35664:return Jb;case 35665:return Kb;case 35666:return jb;case 35674:return Qb;case 35675:return t1;case 35676:return e1;case 5124:case 35670:return n1;case 35667:case 35671:return i1;case 35668:case 35672:return s1;case 35669:case 35673:return r1;case 5125:return o1;case 36294:return a1;case 36295:return l1;case 36296:return c1;case 35678:case 36198:case 36298:case 36306:case 35682:return h1;case 35679:case 36299:case 36307:return u1;case 35680:case 36300:case 36308:case 36293:return d1;case 36289:case 36303:case 36311:case 36292:return f1}}function m1(s,t){s.uniform1fv(this.addr,t)}function g1(s,t){let e=yo(t,this.size,2);s.uniform2fv(this.addr,e)}function v1(s,t){let e=yo(t,this.size,3);s.uniform3fv(this.addr,e)}function x1(s,t){let e=yo(t,this.size,4);s.uniform4fv(this.addr,e)}function _1(s,t){let e=yo(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function y1(s,t){let e=yo(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function M1(s,t){let e=yo(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function b1(s,t){s.uniform1iv(this.addr,t)}function S1(s,t){s.uniform2iv(this.addr,t)}function w1(s,t){s.uniform3iv(this.addr,t)}function E1(s,t){s.uniform4iv(this.addr,t)}function T1(s,t){s.uniform1uiv(this.addr,t)}function A1(s,t){s.uniform2uiv(this.addr,t)}function C1(s,t){s.uniform3uiv(this.addr,t)}function R1(s,t){s.uniform4uiv(this.addr,t)}function P1(s,t,e){let n=this.cache,i=t.length,r=eu(e,i);Ne(n,r)||(s.uniform1iv(this.addr,r),Fe(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||V0,r[o])}function I1(s,t,e){let n=this.cache,i=t.length,r=eu(e,i);Ne(n,r)||(s.uniform1iv(this.addr,r),Fe(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||W0,r[o])}function L1(s,t,e){let n=this.cache,i=t.length,r=eu(e,i);Ne(n,r)||(s.uniform1iv(this.addr,r),Fe(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||X0,r[o])}function D1(s,t,e){let n=this.cache,i=t.length,r=eu(e,i);Ne(n,r)||(s.uniform1iv(this.addr,r),Fe(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||G0,r[o])}function U1(s){switch(s){case 5126:return m1;case 35664:return g1;case 35665:return v1;case 35666:return x1;case 35674:return _1;case 35675:return y1;case 35676:return M1;case 5124:case 35670:return b1;case 35667:case 35671:return S1;case 35668:case 35672:return w1;case 35669:case 35673:return E1;case 5125:return T1;case 36294:return A1;case 36295:return C1;case 36296:return R1;case 35678:case 36198:case 36298:case 36306:case 35682:return P1;case 35679:case 36299:case 36307:return I1;case 35680:case 36300:case 36308:case 36293:return L1;case 36289:case 36303:case 36311:case 36292:return D1}}var Wd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=p1(e.type)}},Xd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=U1(e.type)}},qd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},pd=/(\w+)(\])?(\[|\.)?/g;function jm(s,t){s.seq.push(t),s.map[t.id]=t}function N1(s,t,e){let n=s.name,i=n.length;for(pd.lastIndex=0;;){let r=pd.exec(n),o=pd.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){jm(e,c===void 0?new Wd(a,s,t):new Xd(a,s,t));break}else{let h=e.map[a];h===void 0&&(h=new qd(a),jm(e,h)),e=h}}}var eo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);N1(r,o,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function Qm(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var F1=37297,O1=0;function B1(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var tg=new Yt;function z1(s){te._getMatrix(tg,te.workingColorSpace,s);let t=`mat3( ${tg.elements.map(e=>e.toFixed(4))} )`;switch(te.getTransfer(s)){case qa:return[t,"LinearTransferOETF"];case oe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function eg(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+B1(s.getShaderSource(t),o)}else return i}function k1(s,t){let e=z1(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function H1(s,t){let e;switch(t){case Hh:e="Linear";break;case Vh:e="Reinhard";break;case Gh:e="Cineon";break;case Wh:e="ACESFilmic";break;case Xh:e="AgX";break;case xo:e="Neutral";break;case _0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Dl=new P;function V1(){te.getLuminanceCoefficients(Dl);let s=Dl.x.toFixed(4),t=Dl.y.toFixed(4),e=Dl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function G1(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(jo).join(`
`)}function W1(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function X1(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function jo(s){return s!==""}function ng(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ig(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var q1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yd(s){return s.replace(q1,Z1)}var Y1=new Map;function Z1(s,t){let e=Kt[t];if(e===void 0){let n=Y1.get(t);if(n!==void 0)e=Kt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Yd(e)}var $1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sg(s){return s.replace($1,J1)}function J1(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function rg(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function K1(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===jf?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===e0?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===ai&&(t="SHADOWMAP_TYPE_VSM"),t}function j1(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Bi:case cs:t="ENVMAP_TYPE_CUBE";break;case _o:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Q1(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case cs:t="ENVMAP_MODE_REFRACTION";break}return t}function tS(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Wa:t="ENVMAP_BLENDING_MULTIPLY";break;case v0:t="ENVMAP_BLENDING_MIX";break;case x0:t="ENVMAP_BLENDING_ADD";break}return t}function eS(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function nS(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=K1(e),c=j1(e),u=Q1(e),h=tS(e),d=eS(e),f=G1(e),p=W1(r),v=i.createProgram(),g,m,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(jo).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(jo).join(`
`),m.length>0&&(m+=`
`)):(g=[rg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(jo).join(`
`),m=[rg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Fi?"#define TONE_MAPPING":"",e.toneMapping!==Fi?Kt.tonemapping_pars_fragment:"",e.toneMapping!==Fi?H1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,k1("linearToOutputTexel",e.outputColorSpace),V1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(jo).join(`
`)),o=Yd(o),o=ng(o,e),o=ig(o,e),a=Yd(a),a=ng(a,e),a=ig(a,e),o=sg(o),a=sg(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===Nd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Nd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=x+g+o,_=x+m+a,E=Qm(i,i.VERTEX_SHADER,y),w=Qm(i,i.FRAGMENT_SHADER,_);i.attachShader(v,E),i.attachShader(v,w),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function S(R){if(s.debug.checkShaderErrors){let F=i.getProgramInfoLog(v).trim(),N=i.getShaderInfoLog(E).trim(),H=i.getShaderInfoLog(w).trim(),q=!0,V=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(q=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,E,w);else{let et=eg(i,E,"vertex"),L=eg(i,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+F+`
`+et+`
`+L)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(N===""||H==="")&&(V=!1);V&&(R.diagnostics={runnable:q,programLog:F,vertexShader:{log:N,prefix:g},fragmentShader:{log:H,prefix:m}})}i.deleteShader(E),i.deleteShader(w),T=new eo(i,v),M=X1(i,v)}let T;this.getUniforms=function(){return T===void 0&&S(this),T};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=i.getProgramParameter(v,F1)),b},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=O1++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=E,this.fragmentShader=w,this}var iS=0,Zd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new $d(t),e.set(t,n)),n}},$d=class{constructor(t){this.id=iS++,this.code=t,this.usedTimes=0}};function sS(s,t,e,n,i,r,o){let a=new ro,l=new Zd,c=new Set,u=[],h=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return c.add(M),M===0?"uv":`uv${M}`}function g(M,b,R,F,N){let H=F.fog,q=N.geometry,V=M.isMeshStandardMaterial?F.environment:null,et=(M.isMeshStandardMaterial?e:t).get(M.envMap||V),L=et&&et.mapping===_o?et.image.height:null,k=p[M.type];M.precision!==null&&(f=i.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let X=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,J=X!==void 0?X.length:0,ut=0;q.morphAttributes.position!==void 0&&(ut=1),q.morphAttributes.normal!==void 0&&(ut=2),q.morphAttributes.color!==void 0&&(ut=3);let Nt,W,j,xt;if(k){let he=jn[k];Nt=he.vertexShader,W=he.fragmentShader}else Nt=M.vertexShader,W=M.fragmentShader,l.update(M),j=l.getVertexShaderID(M),xt=l.getFragmentShaderID(M);let lt=s.getRenderTarget(),Ct=s.state.buffers.depth.getReversed(),Ot=N.isInstancedMesh===!0,Ut=N.isBatchedMesh===!0,Wt=!!M.map,nt=!!M.matcap,at=!!et,D=!!M.aoMap,wt=!!M.lightMap,ct=!!M.bumpMap,Mt=!!M.normalMap,pt=!!M.displacementMap,kt=!!M.emissiveMap,Et=!!M.metalnessMap,I=!!M.roughnessMap,A=M.anisotropy>0,G=M.clearcoat>0,Q=M.dispersion>0,rt=M.iridescence>0,tt=M.sheen>0,Rt=M.transmission>0,gt=A&&!!M.anisotropyMap,bt=G&&!!M.clearcoatMap,Qt=G&&!!M.clearcoatNormalMap,ht=G&&!!M.clearcoatRoughnessMap,Tt=rt&&!!M.iridescenceMap,Ht=rt&&!!M.iridescenceThicknessMap,Gt=tt&&!!M.sheenColorMap,At=tt&&!!M.sheenRoughnessMap,ne=!!M.specularMap,qt=!!M.specularColorMap,de=!!M.specularIntensityMap,O=Rt&&!!M.transmissionMap,mt=Rt&&!!M.thicknessMap,K=!!M.gradientMap,it=!!M.alphaMap,St=M.alphaTest>0,_t=!!M.alphaHash,$t=!!M.extensions,Se=Fi;M.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(Se=s.toneMapping);let Je={shaderID:k,shaderType:M.type,shaderName:M.name,vertexShader:Nt,fragmentShader:W,defines:M.defines,customVertexShaderID:j,customFragmentShaderID:xt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:Ut,batchingColor:Ut&&N._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&N.instanceColor!==null,instancingMorph:Ot&&N.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:lt===null?s.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:vr,alphaToCoverage:!!M.alphaToCoverage,map:Wt,matcap:nt,envMap:at,envMapMode:at&&et.mapping,envMapCubeUVHeight:L,aoMap:D,lightMap:wt,bumpMap:ct,normalMap:Mt,displacementMap:d&&pt,emissiveMap:kt,normalMapObjectSpace:Mt&&M.normalMapType===R0,normalMapTangentSpace:Mt&&M.normalMapType===xs,metalnessMap:Et,roughnessMap:I,anisotropy:A,anisotropyMap:gt,clearcoat:G,clearcoatMap:bt,clearcoatNormalMap:Qt,clearcoatRoughnessMap:ht,dispersion:Q,iridescence:rt,iridescenceMap:Tt,iridescenceThicknessMap:Ht,sheen:tt,sheenColorMap:Gt,sheenRoughnessMap:At,specularMap:ne,specularColorMap:qt,specularIntensityMap:de,transmission:Rt,transmissionMap:O,thicknessMap:mt,gradientMap:K,opaque:M.transparent===!1&&M.blending===Ys&&M.alphaToCoverage===!1,alphaMap:it,alphaTest:St,alphaHash:_t,combine:M.combine,mapUv:Wt&&v(M.map.channel),aoMapUv:D&&v(M.aoMap.channel),lightMapUv:wt&&v(M.lightMap.channel),bumpMapUv:ct&&v(M.bumpMap.channel),normalMapUv:Mt&&v(M.normalMap.channel),displacementMapUv:pt&&v(M.displacementMap.channel),emissiveMapUv:kt&&v(M.emissiveMap.channel),metalnessMapUv:Et&&v(M.metalnessMap.channel),roughnessMapUv:I&&v(M.roughnessMap.channel),anisotropyMapUv:gt&&v(M.anisotropyMap.channel),clearcoatMapUv:bt&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:Qt&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ht&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Tt&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:Ht&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:Gt&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:At&&v(M.sheenRoughnessMap.channel),specularMapUv:ne&&v(M.specularMap.channel),specularColorMapUv:qt&&v(M.specularColorMap.channel),specularIntensityMapUv:de&&v(M.specularIntensityMap.channel),transmissionMapUv:O&&v(M.transmissionMap.channel),thicknessMapUv:mt&&v(M.thicknessMap.channel),alphaMapUv:it&&v(M.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Mt||A),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!q.attributes.uv&&(Wt||it),fog:!!H,useFog:M.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Ct,skinning:N.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:ut,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:Se,decodeVideoTexture:Wt&&M.map.isVideoTexture===!0&&te.getTransfer(M.map.colorSpace)===oe,decodeVideoTextureEmissive:kt&&M.emissiveMap.isVideoTexture===!0&&te.getTransfer(M.emissiveMap.colorSpace)===oe,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===De,flipSided:M.side===Ce,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:$t&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&M.extensions.multiDraw===!0||Ut)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Je.vertexUv1s=c.has(1),Je.vertexUv2s=c.has(2),Je.vertexUv3s=c.has(3),c.clear(),Je}function m(M){let b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(let R in M.defines)b.push(R),b.push(M.defines[R]);return M.isRawShaderMaterial===!1&&(x(b,M),y(b,M),b.push(s.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function x(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function y(M,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),M.push(a.mask)}function _(M){let b=p[M.type],R;if(b){let F=jn[b];R=Wi.clone(F.uniforms)}else R=M.uniforms;return R}function E(M,b){let R;for(let F=0,N=u.length;F<N;F++){let H=u[F];if(H.cacheKey===b){R=H,++R.usedTimes;break}}return R===void 0&&(R=new nS(s,b,M,r),u.push(R)),R}function w(M){if(--M.usedTimes===0){let b=u.indexOf(M);u[b]=u[u.length-1],u.pop(),M.destroy()}}function S(M){l.remove(M)}function T(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:_,acquireProgram:E,releaseProgram:w,releaseShaderCache:S,programs:u,dispose:T}}function rS(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function oS(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function og(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function ag(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(h,d,f,p,v,g){let m=s[t];return m===void 0?(m={id:h.id,object:h,geometry:d,material:f,groupOrder:p,renderOrder:h.renderOrder,z:v,group:g},s[t]=m):(m.id=h.id,m.object=h,m.geometry=d,m.material=f,m.groupOrder=p,m.renderOrder=h.renderOrder,m.z=v,m.group=g),t++,m}function a(h,d,f,p,v,g){let m=o(h,d,f,p,v,g);f.transmission>0?n.push(m):f.transparent===!0?i.push(m):e.push(m)}function l(h,d,f,p,v,g){let m=o(h,d,f,p,v,g);f.transmission>0?n.unshift(m):f.transparent===!0?i.unshift(m):e.unshift(m)}function c(h,d){e.length>1&&e.sort(h||oS),n.length>1&&n.sort(d||og),i.length>1&&i.sort(d||og)}function u(){for(let h=t,d=s.length;h<d;h++){let f=s[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:u,sort:c}}function aS(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new ag,s.set(n,[o])):i>=r.length?(o=new ag,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function lS(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new ot};break;case"SpotLight":e={position:new P,direction:new P,color:new ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new ot,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new ot,groundColor:new ot};break;case"RectAreaLight":e={color:new ot,position:new P,halfWidth:new P,halfHeight:new P};break}return s[t.id]=e,e}}}function cS(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var hS=0;function uS(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function dS(s){let t=new lS,e=cS(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);let i=new P,r=new Pt,o=new Pt;function a(c){let u=0,h=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,p=0,v=0,g=0,m=0,x=0,y=0,_=0,E=0,w=0,S=0;c.sort(uS);for(let M=0,b=c.length;M<b;M++){let R=c[M],F=R.color,N=R.intensity,H=R.distance,q=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=F.r*N,h+=F.g*N,d+=F.b*N;else if(R.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(R.sh.coefficients[V],N);S++}else if(R.isDirectionalLight){let V=t.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let et=R.shadow,L=e.get(R);L.shadowIntensity=et.intensity,L.shadowBias=et.bias,L.shadowNormalBias=et.normalBias,L.shadowRadius=et.radius,L.shadowMapSize=et.mapSize,n.directionalShadow[f]=L,n.directionalShadowMap[f]=q,n.directionalShadowMatrix[f]=R.shadow.matrix,x++}n.directional[f]=V,f++}else if(R.isSpotLight){let V=t.get(R);V.position.setFromMatrixPosition(R.matrixWorld),V.color.copy(F).multiplyScalar(N),V.distance=H,V.coneCos=Math.cos(R.angle),V.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),V.decay=R.decay,n.spot[v]=V;let et=R.shadow;if(R.map&&(n.spotLightMap[E]=R.map,E++,et.updateMatrices(R),R.castShadow&&w++),n.spotLightMatrix[v]=et.matrix,R.castShadow){let L=e.get(R);L.shadowIntensity=et.intensity,L.shadowBias=et.bias,L.shadowNormalBias=et.normalBias,L.shadowRadius=et.radius,L.shadowMapSize=et.mapSize,n.spotShadow[v]=L,n.spotShadowMap[v]=q,_++}v++}else if(R.isRectAreaLight){let V=t.get(R);V.color.copy(F).multiplyScalar(N),V.halfWidth.set(R.width*.5,0,0),V.halfHeight.set(0,R.height*.5,0),n.rectArea[g]=V,g++}else if(R.isPointLight){let V=t.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),V.distance=R.distance,V.decay=R.decay,R.castShadow){let et=R.shadow,L=e.get(R);L.shadowIntensity=et.intensity,L.shadowBias=et.bias,L.shadowNormalBias=et.normalBias,L.shadowRadius=et.radius,L.shadowMapSize=et.mapSize,L.shadowCameraNear=et.camera.near,L.shadowCameraFar=et.camera.far,n.pointShadow[p]=L,n.pointShadowMap[p]=q,n.pointShadowMatrix[p]=R.shadow.matrix,y++}n.point[p]=V,p++}else if(R.isHemisphereLight){let V=t.get(R);V.skyColor.copy(R.color).multiplyScalar(N),V.groundColor.copy(R.groundColor).multiplyScalar(N),n.hemi[m]=V,m++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=vt.LTC_FLOAT_1,n.rectAreaLTC2=vt.LTC_FLOAT_2):(n.rectAreaLTC1=vt.LTC_HALF_1,n.rectAreaLTC2=vt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let T=n.hash;(T.directionalLength!==f||T.pointLength!==p||T.spotLength!==v||T.rectAreaLength!==g||T.hemiLength!==m||T.numDirectionalShadows!==x||T.numPointShadows!==y||T.numSpotShadows!==_||T.numSpotMaps!==E||T.numLightProbes!==S)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+E-w,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=S,T.directionalLength=f,T.pointLength=p,T.spotLength=v,T.rectAreaLength=g,T.hemiLength=m,T.numDirectionalShadows=x,T.numPointShadows=y,T.numSpotShadows=_,T.numSpotMaps=E,T.numLightProbes=S,n.version=hS++)}function l(c,u){let h=0,d=0,f=0,p=0,v=0,g=u.matrixWorldInverse;for(let m=0,x=c.length;m<x;m++){let y=c[m];if(y.isDirectionalLight){let _=n.directional[h];_.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(g),h++}else if(y.isSpotLight){let _=n.spot[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(g),f++}else if(y.isRectAreaLight){let _=n.rectArea[p];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),p++}else if(y.isPointLight){let _=n.point[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){let _=n.hemi[v];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(g),v++}}}return{setup:a,setupView:l,state:n}}function lg(s){let t=new dS(s),e=[],n=[];function i(u){c.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function fS(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),a;return o===void 0?(a=new lg(s),t.set(i,[a])):r>=o.length?(a=new lg(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Ma=class extends Ve{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=A0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ba=class extends Ve{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},pS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mS=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function gS(s,t,e){let n=new nr,i=new $,r=new $,o=new jt,a=new Ma({depthPacking:C0}),l=new ba,c={},u=e.maxTextureSize,h={[Dn]:Ce,[Ce]:Dn,[De]:De},d=new ee({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $},radius:{value:4}},vertexShader:pS,fragmentShader:mS}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Bt;p.setAttribute("position",new re(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new zt(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=jf;let m=this.type;this.render=function(w,S,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;let M=s.getRenderTarget(),b=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),F=s.state;F.setBlending(Qn),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let N=m!==ai&&this.type===ai,H=m===ai&&this.type!==ai;for(let q=0,V=w.length;q<V;q++){let et=w[q],L=et.shadow;if(L===void 0){console.warn("THREE.WebGLShadowMap:",et,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;i.copy(L.mapSize);let k=L.getFrameExtents();if(i.multiply(k),r.copy(L.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/k.x),i.x=r.x*k.x,L.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/k.y),i.y=r.y*k.y,L.mapSize.y=r.y)),L.map===null||N===!0||H===!0){let J=this.type!==ai?{minFilter:Xe,magFilter:Xe}:{};L.map!==null&&L.map.dispose(),L.map=new Re(i.x,i.y,J),L.map.texture.name=et.name+".shadowMap",L.camera.updateProjectionMatrix()}s.setRenderTarget(L.map),s.clear();let X=L.getViewportCount();for(let J=0;J<X;J++){let ut=L.getViewport(J);o.set(r.x*ut.x,r.y*ut.y,r.x*ut.z,r.y*ut.w),F.viewport(o),L.updateMatrices(et,J),n=L.getFrustum(),_(S,T,L.camera,et,this.type)}L.isPointLightShadow!==!0&&this.type===ai&&x(L,T),L.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(M,b,R)};function x(w,S){let T=t.update(v);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Re(i.x,i.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(S,null,T,d,v,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(S,null,T,f,v,null)}function y(w,S,T,M){let b=null,R=T.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(R!==void 0)b=R;else if(b=T.isPointLight===!0?l:a,s.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){let F=b.uuid,N=S.uuid,H=c[F];H===void 0&&(H={},c[F]=H);let q=H[N];q===void 0&&(q=b.clone(),H[N]=q,S.addEventListener("dispose",E)),b=q}if(b.visible=S.visible,b.wireframe=S.wireframe,M===ai?b.side=S.shadowSide!==null?S.shadowSide:S.side:b.side=S.shadowSide!==null?S.shadowSide:h[S.side],b.alphaMap=S.alphaMap,b.alphaTest=S.alphaTest,b.map=S.map,b.clipShadows=S.clipShadows,b.clippingPlanes=S.clippingPlanes,b.clipIntersection=S.clipIntersection,b.displacementMap=S.displacementMap,b.displacementScale=S.displacementScale,b.displacementBias=S.displacementBias,b.wireframeLinewidth=S.wireframeLinewidth,b.linewidth=S.linewidth,T.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let F=s.properties.get(b);F.light=T}return b}function _(w,S,T,M,b){if(w.visible===!1)return;if(w.layers.test(S.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&b===ai)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,w.matrixWorld);let N=t.update(w),H=w.material;if(Array.isArray(H)){let q=N.groups;for(let V=0,et=q.length;V<et;V++){let L=q[V],k=H[L.materialIndex];if(k&&k.visible){let X=y(w,k,M,b);w.onBeforeShadow(s,w,S,T,N,X,L),s.renderBufferDirect(T,null,N,X,w,L),w.onAfterShadow(s,w,S,T,N,X,L)}}}else if(H.visible){let q=y(w,H,M,b);w.onBeforeShadow(s,w,S,T,N,q,null),s.renderBufferDirect(T,null,N,q,w,null),w.onAfterShadow(s,w,S,T,N,q,null)}}let F=w.children;for(let N=0,H=F.length;N<H;N++)_(F[N],S,T,M,b)}function E(w){w.target.removeEventListener("dispose",E);for(let T in c){let M=c[T],b=w.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}var vS={[ac]:lc,[cc]:dc,[hc]:fc,[Ks]:uc,[lc]:ac,[dc]:cc,[fc]:hc,[uc]:Ks};function xS(s,t){function e(){let O=!1,mt=new jt,K=null,it=new jt(0,0,0,0);return{setMask:function(St){K!==St&&!O&&(s.colorMask(St,St,St,St),K=St)},setLocked:function(St){O=St},setClear:function(St,_t,$t,Se,Je){Je===!0&&(St*=Se,_t*=Se,$t*=Se),mt.set(St,_t,$t,Se),it.equals(mt)===!1&&(s.clearColor(St,_t,$t,Se),it.copy(mt))},reset:function(){O=!1,K=null,it.set(-1,0,0,0)}}}function n(){let O=!1,mt=!1,K=null,it=null,St=null;return{setReversed:function(_t){if(mt!==_t){let $t=t.get("EXT_clip_control");mt?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT);let Se=St;St=null,this.setClear(Se)}mt=_t},getReversed:function(){return mt},setTest:function(_t){_t?lt(s.DEPTH_TEST):Ct(s.DEPTH_TEST)},setMask:function(_t){K!==_t&&!O&&(s.depthMask(_t),K=_t)},setFunc:function(_t){if(mt&&(_t=vS[_t]),it!==_t){switch(_t){case ac:s.depthFunc(s.NEVER);break;case lc:s.depthFunc(s.ALWAYS);break;case cc:s.depthFunc(s.LESS);break;case Ks:s.depthFunc(s.LEQUAL);break;case hc:s.depthFunc(s.EQUAL);break;case uc:s.depthFunc(s.GEQUAL);break;case dc:s.depthFunc(s.GREATER);break;case fc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}it=_t}},setLocked:function(_t){O=_t},setClear:function(_t){St!==_t&&(mt&&(_t=1-_t),s.clearDepth(_t),St=_t)},reset:function(){O=!1,K=null,it=null,St=null,mt=!1}}}function i(){let O=!1,mt=null,K=null,it=null,St=null,_t=null,$t=null,Se=null,Je=null;return{setTest:function(he){O||(he?lt(s.STENCIL_TEST):Ct(s.STENCIL_TEST))},setMask:function(he){mt!==he&&!O&&(s.stencilMask(he),mt=he)},setFunc:function(he,Yn,wi){(K!==he||it!==Yn||St!==wi)&&(s.stencilFunc(he,Yn,wi),K=he,it=Yn,St=wi)},setOp:function(he,Yn,wi){(_t!==he||$t!==Yn||Se!==wi)&&(s.stencilOp(he,Yn,wi),_t=he,$t=Yn,Se=wi)},setLocked:function(he){O=he},setClear:function(he){Je!==he&&(s.clearStencil(he),Je=he)},reset:function(){O=!1,mt=null,K=null,it=null,St=null,_t=null,$t=null,Se=null,Je=null}}}let r=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap,u={},h={},d=new WeakMap,f=[],p=null,v=!1,g=null,m=null,x=null,y=null,_=null,E=null,w=null,S=new ot(0,0,0),T=0,M=!1,b=null,R=null,F=null,N=null,H=null,q=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,et=0,L=s.getParameter(s.VERSION);L.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(L)[1]),V=et>=1):L.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),V=et>=2);let k=null,X={},J=s.getParameter(s.SCISSOR_BOX),ut=s.getParameter(s.VIEWPORT),Nt=new jt().fromArray(J),W=new jt().fromArray(ut);function j(O,mt,K,it){let St=new Uint8Array(4),_t=s.createTexture();s.bindTexture(O,_t),s.texParameteri(O,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(O,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let $t=0;$t<K;$t++)O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY?s.texImage3D(mt,0,s.RGBA,1,1,it,0,s.RGBA,s.UNSIGNED_BYTE,St):s.texImage2D(mt+$t,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,St);return _t}let xt={};xt[s.TEXTURE_2D]=j(s.TEXTURE_2D,s.TEXTURE_2D,1),xt[s.TEXTURE_CUBE_MAP]=j(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),xt[s.TEXTURE_2D_ARRAY]=j(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),xt[s.TEXTURE_3D]=j(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),lt(s.DEPTH_TEST),o.setFunc(Ks),ct(!1),Mt(Pd),lt(s.CULL_FACE),D(Qn);function lt(O){u[O]!==!0&&(s.enable(O),u[O]=!0)}function Ct(O){u[O]!==!1&&(s.disable(O),u[O]=!1)}function Ot(O,mt){return h[O]!==mt?(s.bindFramebuffer(O,mt),h[O]=mt,O===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=mt),O===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=mt),!0):!1}function Ut(O,mt){let K=f,it=!1;if(O){K=d.get(mt),K===void 0&&(K=[],d.set(mt,K));let St=O.textures;if(K.length!==St.length||K[0]!==s.COLOR_ATTACHMENT0){for(let _t=0,$t=St.length;_t<$t;_t++)K[_t]=s.COLOR_ATTACHMENT0+_t;K.length=St.length,it=!0}}else K[0]!==s.BACK&&(K[0]=s.BACK,it=!0);it&&s.drawBuffers(K)}function Wt(O){return p!==O?(s.useProgram(O),p=O,!0):!1}let nt={[li]:s.FUNC_ADD,[n0]:s.FUNC_SUBTRACT,[i0]:s.FUNC_REVERSE_SUBTRACT};nt[s0]=s.MIN,nt[r0]=s.MAX;let at={[vo]:s.ZERO,[vs]:s.ONE,[o0]:s.SRC_COLOR,[ls]:s.SRC_ALPHA,[d0]:s.SRC_ALPHA_SATURATE,[h0]:s.DST_COLOR,[l0]:s.DST_ALPHA,[a0]:s.ONE_MINUS_SRC_COLOR,[oc]:s.ONE_MINUS_SRC_ALPHA,[u0]:s.ONE_MINUS_DST_COLOR,[c0]:s.ONE_MINUS_DST_ALPHA,[f0]:s.CONSTANT_COLOR,[p0]:s.ONE_MINUS_CONSTANT_COLOR,[m0]:s.CONSTANT_ALPHA,[g0]:s.ONE_MINUS_CONSTANT_ALPHA};function D(O,mt,K,it,St,_t,$t,Se,Je,he){if(O===Qn){v===!0&&(Ct(s.BLEND),v=!1);return}if(v===!1&&(lt(s.BLEND),v=!0),O!==go){if(O!==g||he!==M){if((m!==li||_!==li)&&(s.blendEquation(s.FUNC_ADD),m=li,_=li),he)switch(O){case Ys:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Js:s.blendFunc(s.ONE,s.ONE);break;case Id:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ld:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Ys:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Js:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Id:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ld:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}x=null,y=null,E=null,w=null,S.set(0,0,0),T=0,g=O,M=he}return}St=St||mt,_t=_t||K,$t=$t||it,(mt!==m||St!==_)&&(s.blendEquationSeparate(nt[mt],nt[St]),m=mt,_=St),(K!==x||it!==y||_t!==E||$t!==w)&&(s.blendFuncSeparate(at[K],at[it],at[_t],at[$t]),x=K,y=it,E=_t,w=$t),(Se.equals(S)===!1||Je!==T)&&(s.blendColor(Se.r,Se.g,Se.b,Je),S.copy(Se),T=Je),g=O,M=!1}function wt(O,mt){O.side===De?Ct(s.CULL_FACE):lt(s.CULL_FACE);let K=O.side===Ce;mt&&(K=!K),ct(K),O.blending===Ys&&O.transparent===!1?D(Qn):D(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let it=O.stencilWrite;a.setTest(it),it&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),kt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?lt(s.SAMPLE_ALPHA_TO_COVERAGE):Ct(s.SAMPLE_ALPHA_TO_COVERAGE)}function ct(O){b!==O&&(O?s.frontFace(s.CW):s.frontFace(s.CCW),b=O)}function Mt(O){O!==Qg?(lt(s.CULL_FACE),O!==R&&(O===Pd?s.cullFace(s.BACK):O===t0?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ct(s.CULL_FACE),R=O}function pt(O){O!==F&&(V&&s.lineWidth(O),F=O)}function kt(O,mt,K){O?(lt(s.POLYGON_OFFSET_FILL),(N!==mt||H!==K)&&(s.polygonOffset(mt,K),N=mt,H=K)):Ct(s.POLYGON_OFFSET_FILL)}function Et(O){O?lt(s.SCISSOR_TEST):Ct(s.SCISSOR_TEST)}function I(O){O===void 0&&(O=s.TEXTURE0+q-1),k!==O&&(s.activeTexture(O),k=O)}function A(O,mt,K){K===void 0&&(k===null?K=s.TEXTURE0+q-1:K=k);let it=X[K];it===void 0&&(it={type:void 0,texture:void 0},X[K]=it),(it.type!==O||it.texture!==mt)&&(k!==K&&(s.activeTexture(K),k=K),s.bindTexture(O,mt||xt[O]),it.type=O,it.texture=mt)}function G(){let O=X[k];O!==void 0&&O.type!==void 0&&(s.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Q(){try{s.compressedTexImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function rt(){try{s.compressedTexImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function tt(){try{s.texSubImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Rt(){try{s.texSubImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function gt(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function bt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Qt(){try{s.texStorage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ht(){try{s.texStorage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Tt(){try{s.texImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ht(){try{s.texImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Gt(O){Nt.equals(O)===!1&&(s.scissor(O.x,O.y,O.z,O.w),Nt.copy(O))}function At(O){W.equals(O)===!1&&(s.viewport(O.x,O.y,O.z,O.w),W.copy(O))}function ne(O,mt){let K=c.get(mt);K===void 0&&(K=new WeakMap,c.set(mt,K));let it=K.get(O);it===void 0&&(it=s.getUniformBlockIndex(mt,O.name),K.set(O,it))}function qt(O,mt){let it=c.get(mt).get(O);l.get(mt)!==it&&(s.uniformBlockBinding(mt,it,O.__bindingPointIndex),l.set(mt,it))}function de(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},k=null,X={},h={},d=new WeakMap,f=[],p=null,v=!1,g=null,m=null,x=null,y=null,_=null,E=null,w=null,S=new ot(0,0,0),T=0,M=!1,b=null,R=null,F=null,N=null,H=null,Nt.set(0,0,s.canvas.width,s.canvas.height),W.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:lt,disable:Ct,bindFramebuffer:Ot,drawBuffers:Ut,useProgram:Wt,setBlending:D,setMaterial:wt,setFlipSided:ct,setCullFace:Mt,setLineWidth:pt,setPolygonOffset:kt,setScissorTest:Et,activeTexture:I,bindTexture:A,unbindTexture:G,compressedTexImage2D:Q,compressedTexImage3D:rt,texImage2D:Tt,texImage3D:Ht,updateUBOMapping:ne,uniformBlockBinding:qt,texStorage2D:Qt,texStorage3D:ht,texSubImage2D:tt,texSubImage3D:Rt,compressedTexSubImage2D:gt,compressedTexSubImage3D:bt,scissor:Gt,viewport:At,reset:de}}function _S(s,t){let e=s.image&&s.image.width?s.image.width/s.image.height:1;return e>t?(s.repeat.x=1,s.repeat.y=e/t,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2):(s.repeat.x=t/e,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0),s}function yS(s,t){let e=s.image&&s.image.width?s.image.width/s.image.height:1;return e>t?(s.repeat.x=t/e,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0):(s.repeat.x=1,s.repeat.y=e/t,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2),s}function MS(s){return s.repeat.x=1,s.repeat.y=1,s.offset.x=0,s.offset.y=0,s}function Jd(s,t,e,n){let i=bS(n);switch(e){case ip:return s*t;case rp:return s*t;case op:return s*t*2;case Jh:return s*t/i.components*i.byteLength;case Xa:return s*t/i.components*i.byteLength;case ap:return s*t*2/i.components*i.byteLength;case Kh:return s*t*2/i.components*i.byteLength;case sp:return s*t*3/i.components*i.byteLength;case hn:return s*t*4/i.components*i.byteLength;case jh:return s*t*4/i.components*i.byteLength;case ta:case ea:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case na:case ia:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case mc:case vc:return Math.max(s,16)*Math.max(t,8)/4;case pc:case gc:return Math.max(s,8)*Math.max(t,8)/2;case xc:case _c:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case yc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Mc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case bc:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Sc:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case wc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Ec:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Tc:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Ac:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Cc:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Rc:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Pc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Ic:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Lc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Dc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Uc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case sa:case Nc:case Fc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case lp:case Oc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Bc:case zc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function bS(s){switch(s){case di:case tp:return{byteLength:1,components:1};case no:case ep:case wn:return{byteLength:2,components:1};case Zh:case $h:return{byteLength:2,components:4};case ki:case Yh:case bn:return{byteLength:4,components:1};case np:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}var SS={contain:_S,cover:yS,fill:MS,getByteLength:Jd};function wS(s,t,e,n,i,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new $,u=new WeakMap,h,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(I,A){return f?new OffscreenCanvas(I,A):ga("canvas")}function v(I,A,G){let Q=1,rt=Et(I);if((rt.width>G||rt.height>G)&&(Q=G/Math.max(rt.width,rt.height)),Q<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let tt=Math.floor(Q*rt.width),Rt=Math.floor(Q*rt.height);h===void 0&&(h=p(tt,Rt));let gt=A?p(tt,Rt):h;return gt.width=tt,gt.height=Rt,gt.getContext("2d").drawImage(I,0,0,tt,Rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+tt+"x"+Rt+")."),gt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),I;return I}function g(I){return I.generateMipmaps}function m(I){s.generateMipmap(I)}function x(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(I,A,G,Q,rt=!1){if(I!==null){if(s[I]!==void 0)return s[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let tt=A;if(A===s.RED&&(G===s.FLOAT&&(tt=s.R32F),G===s.HALF_FLOAT&&(tt=s.R16F),G===s.UNSIGNED_BYTE&&(tt=s.R8)),A===s.RED_INTEGER&&(G===s.UNSIGNED_BYTE&&(tt=s.R8UI),G===s.UNSIGNED_SHORT&&(tt=s.R16UI),G===s.UNSIGNED_INT&&(tt=s.R32UI),G===s.BYTE&&(tt=s.R8I),G===s.SHORT&&(tt=s.R16I),G===s.INT&&(tt=s.R32I)),A===s.RG&&(G===s.FLOAT&&(tt=s.RG32F),G===s.HALF_FLOAT&&(tt=s.RG16F),G===s.UNSIGNED_BYTE&&(tt=s.RG8)),A===s.RG_INTEGER&&(G===s.UNSIGNED_BYTE&&(tt=s.RG8UI),G===s.UNSIGNED_SHORT&&(tt=s.RG16UI),G===s.UNSIGNED_INT&&(tt=s.RG32UI),G===s.BYTE&&(tt=s.RG8I),G===s.SHORT&&(tt=s.RG16I),G===s.INT&&(tt=s.RG32I)),A===s.RGB_INTEGER&&(G===s.UNSIGNED_BYTE&&(tt=s.RGB8UI),G===s.UNSIGNED_SHORT&&(tt=s.RGB16UI),G===s.UNSIGNED_INT&&(tt=s.RGB32UI),G===s.BYTE&&(tt=s.RGB8I),G===s.SHORT&&(tt=s.RGB16I),G===s.INT&&(tt=s.RGB32I)),A===s.RGBA_INTEGER&&(G===s.UNSIGNED_BYTE&&(tt=s.RGBA8UI),G===s.UNSIGNED_SHORT&&(tt=s.RGBA16UI),G===s.UNSIGNED_INT&&(tt=s.RGBA32UI),G===s.BYTE&&(tt=s.RGBA8I),G===s.SHORT&&(tt=s.RGBA16I),G===s.INT&&(tt=s.RGBA32I)),A===s.RGB&&G===s.UNSIGNED_INT_5_9_9_9_REV&&(tt=s.RGB9_E5),A===s.RGBA){let Rt=rt?qa:te.getTransfer(Q);G===s.FLOAT&&(tt=s.RGBA32F),G===s.HALF_FLOAT&&(tt=s.RGBA16F),G===s.UNSIGNED_BYTE&&(tt=Rt===oe?s.SRGB8_ALPHA8:s.RGBA8),G===s.UNSIGNED_SHORT_4_4_4_4&&(tt=s.RGBA4),G===s.UNSIGNED_SHORT_5_5_5_1&&(tt=s.RGB5_A1)}return(tt===s.R16F||tt===s.R32F||tt===s.RG16F||tt===s.RG32F||tt===s.RGBA16F||tt===s.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function _(I,A){let G;return I?A===null||A===ki||A===js?G=s.DEPTH24_STENCIL8:A===bn?G=s.DEPTH32F_STENCIL8:A===no&&(G=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===ki||A===js?G=s.DEPTH_COMPONENT24:A===bn?G=s.DEPTH_COMPONENT32F:A===no&&(G=s.DEPTH_COMPONENT16),G}function E(I,A){return g(I)===!0||I.isFramebufferTexture&&I.minFilter!==Xe&&I.minFilter!==ye?Math.log2(Math.max(A.width,A.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?A.mipmaps.length:1}function w(I){let A=I.target;A.removeEventListener("dispose",w),T(A),A.isVideoTexture&&u.delete(A)}function S(I){let A=I.target;A.removeEventListener("dispose",S),b(A)}function T(I){let A=n.get(I);if(A.__webglInit===void 0)return;let G=I.source,Q=d.get(G);if(Q){let rt=Q[A.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&M(I),Object.keys(Q).length===0&&d.delete(G)}n.remove(I)}function M(I){let A=n.get(I);s.deleteTexture(A.__webglTexture);let G=I.source,Q=d.get(G);delete Q[A.__cacheKey],o.memory.textures--}function b(I){let A=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(A.__webglFramebuffer[Q]))for(let rt=0;rt<A.__webglFramebuffer[Q].length;rt++)s.deleteFramebuffer(A.__webglFramebuffer[Q][rt]);else s.deleteFramebuffer(A.__webglFramebuffer[Q]);A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer[Q])}else{if(Array.isArray(A.__webglFramebuffer))for(let Q=0;Q<A.__webglFramebuffer.length;Q++)s.deleteFramebuffer(A.__webglFramebuffer[Q]);else s.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&s.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let Q=0;Q<A.__webglColorRenderbuffer.length;Q++)A.__webglColorRenderbuffer[Q]&&s.deleteRenderbuffer(A.__webglColorRenderbuffer[Q]);A.__webglDepthRenderbuffer&&s.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let G=I.textures;for(let Q=0,rt=G.length;Q<rt;Q++){let tt=n.get(G[Q]);tt.__webglTexture&&(s.deleteTexture(tt.__webglTexture),o.memory.textures--),n.remove(G[Q])}n.remove(I)}let R=0;function F(){R=0}function N(){let I=R;return I>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+i.maxTextures),R+=1,I}function H(I){let A=[];return A.push(I.wrapS),A.push(I.wrapT),A.push(I.wrapR||0),A.push(I.magFilter),A.push(I.minFilter),A.push(I.anisotropy),A.push(I.internalFormat),A.push(I.format),A.push(I.type),A.push(I.generateMipmaps),A.push(I.premultiplyAlpha),A.push(I.flipY),A.push(I.unpackAlignment),A.push(I.colorSpace),A.join()}function q(I,A){let G=n.get(I);if(I.isVideoTexture&&pt(I),I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){let Q=I.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(G,I,A);return}}e.bindTexture(s.TEXTURE_2D,G.__webglTexture,s.TEXTURE0+A)}function V(I,A){let G=n.get(I);if(I.version>0&&G.__version!==I.version){W(G,I,A);return}e.bindTexture(s.TEXTURE_2D_ARRAY,G.__webglTexture,s.TEXTURE0+A)}function et(I,A){let G=n.get(I);if(I.version>0&&G.__version!==I.version){W(G,I,A);return}e.bindTexture(s.TEXTURE_3D,G.__webglTexture,s.TEXTURE0+A)}function L(I,A){let G=n.get(I);if(I.version>0&&G.__version!==I.version){j(G,I,A);return}e.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture,s.TEXTURE0+A)}let k={[zi]:s.REPEAT,[Vn]:s.CLAMP_TO_EDGE,[ua]:s.MIRRORED_REPEAT},X={[Xe]:s.NEAREST,[Qf]:s.NEAREST_MIPMAP_NEAREST,[Jr]:s.NEAREST_MIPMAP_LINEAR,[ye]:s.LINEAR,[Qo]:s.LINEAR_MIPMAP_NEAREST,[Mn]:s.LINEAR_MIPMAP_LINEAR},J={[P0]:s.NEVER,[F0]:s.ALWAYS,[I0]:s.LESS,[hp]:s.LEQUAL,[L0]:s.EQUAL,[N0]:s.GEQUAL,[D0]:s.GREATER,[U0]:s.NOTEQUAL};function ut(I,A){if(A.type===bn&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===ye||A.magFilter===Qo||A.magFilter===Jr||A.magFilter===Mn||A.minFilter===ye||A.minFilter===Qo||A.minFilter===Jr||A.minFilter===Mn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(I,s.TEXTURE_WRAP_S,k[A.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,k[A.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,k[A.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,X[A.magFilter]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,X[A.minFilter]),A.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,J[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Xe||A.minFilter!==Jr&&A.minFilter!==Mn||A.type===bn&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");s.texParameterf(I,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,i.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Nt(I,A){let G=!1;I.__webglInit===void 0&&(I.__webglInit=!0,A.addEventListener("dispose",w));let Q=A.source,rt=d.get(Q);rt===void 0&&(rt={},d.set(Q,rt));let tt=H(A);if(tt!==I.__cacheKey){rt[tt]===void 0&&(rt[tt]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,G=!0),rt[tt].usedTimes++;let Rt=rt[I.__cacheKey];Rt!==void 0&&(rt[I.__cacheKey].usedTimes--,Rt.usedTimes===0&&M(A)),I.__cacheKey=tt,I.__webglTexture=rt[tt].texture}return G}function W(I,A,G){let Q=s.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(Q=s.TEXTURE_2D_ARRAY),A.isData3DTexture&&(Q=s.TEXTURE_3D);let rt=Nt(I,A),tt=A.source;e.bindTexture(Q,I.__webglTexture,s.TEXTURE0+G);let Rt=n.get(tt);if(tt.version!==Rt.__version||rt===!0){e.activeTexture(s.TEXTURE0+G);let gt=te.getPrimaries(te.workingColorSpace),bt=A.colorSpace===Li?null:te.getPrimaries(A.colorSpace),Qt=A.colorSpace===Li||gt===bt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt);let ht=v(A.image,!1,i.maxTextureSize);ht=kt(A,ht);let Tt=r.convert(A.format,A.colorSpace),Ht=r.convert(A.type),Gt=y(A.internalFormat,Tt,Ht,A.colorSpace,A.isVideoTexture);ut(Q,A);let At,ne=A.mipmaps,qt=A.isVideoTexture!==!0,de=Rt.__version===void 0||rt===!0,O=tt.dataReady,mt=E(A,ht);if(A.isDepthTexture)Gt=_(A.format===Qs,A.type),de&&(qt?e.texStorage2D(s.TEXTURE_2D,1,Gt,ht.width,ht.height):e.texImage2D(s.TEXTURE_2D,0,Gt,ht.width,ht.height,0,Tt,Ht,null));else if(A.isDataTexture)if(ne.length>0){qt&&de&&e.texStorage2D(s.TEXTURE_2D,mt,Gt,ne[0].width,ne[0].height);for(let K=0,it=ne.length;K<it;K++)At=ne[K],qt?O&&e.texSubImage2D(s.TEXTURE_2D,K,0,0,At.width,At.height,Tt,Ht,At.data):e.texImage2D(s.TEXTURE_2D,K,Gt,At.width,At.height,0,Tt,Ht,At.data);A.generateMipmaps=!1}else qt?(de&&e.texStorage2D(s.TEXTURE_2D,mt,Gt,ht.width,ht.height),O&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ht.width,ht.height,Tt,Ht,ht.data)):e.texImage2D(s.TEXTURE_2D,0,Gt,ht.width,ht.height,0,Tt,Ht,ht.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){qt&&de&&e.texStorage3D(s.TEXTURE_2D_ARRAY,mt,Gt,ne[0].width,ne[0].height,ht.depth);for(let K=0,it=ne.length;K<it;K++)if(At=ne[K],A.format!==hn)if(Tt!==null)if(qt){if(O)if(A.layerUpdates.size>0){let St=Jd(At.width,At.height,A.format,A.type);for(let _t of A.layerUpdates){let $t=At.data.subarray(_t*St/At.data.BYTES_PER_ELEMENT,(_t+1)*St/At.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,K,0,0,_t,At.width,At.height,1,Tt,$t)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,K,0,0,0,At.width,At.height,ht.depth,Tt,At.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,K,Gt,At.width,At.height,ht.depth,0,At.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else qt?O&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,K,0,0,0,At.width,At.height,ht.depth,Tt,Ht,At.data):e.texImage3D(s.TEXTURE_2D_ARRAY,K,Gt,At.width,At.height,ht.depth,0,Tt,Ht,At.data)}else{qt&&de&&e.texStorage2D(s.TEXTURE_2D,mt,Gt,ne[0].width,ne[0].height);for(let K=0,it=ne.length;K<it;K++)At=ne[K],A.format!==hn?Tt!==null?qt?O&&e.compressedTexSubImage2D(s.TEXTURE_2D,K,0,0,At.width,At.height,Tt,At.data):e.compressedTexImage2D(s.TEXTURE_2D,K,Gt,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):qt?O&&e.texSubImage2D(s.TEXTURE_2D,K,0,0,At.width,At.height,Tt,Ht,At.data):e.texImage2D(s.TEXTURE_2D,K,Gt,At.width,At.height,0,Tt,Ht,At.data)}else if(A.isDataArrayTexture)if(qt){if(de&&e.texStorage3D(s.TEXTURE_2D_ARRAY,mt,Gt,ht.width,ht.height,ht.depth),O)if(A.layerUpdates.size>0){let K=Jd(ht.width,ht.height,A.format,A.type);for(let it of A.layerUpdates){let St=ht.data.subarray(it*K/ht.data.BYTES_PER_ELEMENT,(it+1)*K/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,it,ht.width,ht.height,1,Tt,Ht,St)}A.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,Tt,Ht,ht.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Gt,ht.width,ht.height,ht.depth,0,Tt,Ht,ht.data);else if(A.isData3DTexture)qt?(de&&e.texStorage3D(s.TEXTURE_3D,mt,Gt,ht.width,ht.height,ht.depth),O&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,Tt,Ht,ht.data)):e.texImage3D(s.TEXTURE_3D,0,Gt,ht.width,ht.height,ht.depth,0,Tt,Ht,ht.data);else if(A.isFramebufferTexture){if(de)if(qt)e.texStorage2D(s.TEXTURE_2D,mt,Gt,ht.width,ht.height);else{let K=ht.width,it=ht.height;for(let St=0;St<mt;St++)e.texImage2D(s.TEXTURE_2D,St,Gt,K,it,0,Tt,Ht,null),K>>=1,it>>=1}}else if(ne.length>0){if(qt&&de){let K=Et(ne[0]);e.texStorage2D(s.TEXTURE_2D,mt,Gt,K.width,K.height)}for(let K=0,it=ne.length;K<it;K++)At=ne[K],qt?O&&e.texSubImage2D(s.TEXTURE_2D,K,0,0,Tt,Ht,At):e.texImage2D(s.TEXTURE_2D,K,Gt,Tt,Ht,At);A.generateMipmaps=!1}else if(qt){if(de){let K=Et(ht);e.texStorage2D(s.TEXTURE_2D,mt,Gt,K.width,K.height)}O&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Tt,Ht,ht)}else e.texImage2D(s.TEXTURE_2D,0,Gt,Tt,Ht,ht);g(A)&&m(Q),Rt.__version=tt.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function j(I,A,G){if(A.image.length!==6)return;let Q=Nt(I,A),rt=A.source;e.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+G);let tt=n.get(rt);if(rt.version!==tt.__version||Q===!0){e.activeTexture(s.TEXTURE0+G);let Rt=te.getPrimaries(te.workingColorSpace),gt=A.colorSpace===Li?null:te.getPrimaries(A.colorSpace),bt=A.colorSpace===Li||Rt===gt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);let Qt=A.isCompressedTexture||A.image[0].isCompressedTexture,ht=A.image[0]&&A.image[0].isDataTexture,Tt=[];for(let it=0;it<6;it++)!Qt&&!ht?Tt[it]=v(A.image[it],!0,i.maxCubemapSize):Tt[it]=ht?A.image[it].image:A.image[it],Tt[it]=kt(A,Tt[it]);let Ht=Tt[0],Gt=r.convert(A.format,A.colorSpace),At=r.convert(A.type),ne=y(A.internalFormat,Gt,At,A.colorSpace),qt=A.isVideoTexture!==!0,de=tt.__version===void 0||Q===!0,O=rt.dataReady,mt=E(A,Ht);ut(s.TEXTURE_CUBE_MAP,A);let K;if(Qt){qt&&de&&e.texStorage2D(s.TEXTURE_CUBE_MAP,mt,ne,Ht.width,Ht.height);for(let it=0;it<6;it++){K=Tt[it].mipmaps;for(let St=0;St<K.length;St++){let _t=K[St];A.format!==hn?Gt!==null?qt?O&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,St,0,0,_t.width,_t.height,Gt,_t.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,St,ne,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qt?O&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,St,0,0,_t.width,_t.height,Gt,At,_t.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,St,ne,_t.width,_t.height,0,Gt,At,_t.data)}}}else{if(K=A.mipmaps,qt&&de){K.length>0&&mt++;let it=Et(Tt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,mt,ne,it.width,it.height)}for(let it=0;it<6;it++)if(ht){qt?O&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Tt[it].width,Tt[it].height,Gt,At,Tt[it].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,ne,Tt[it].width,Tt[it].height,0,Gt,At,Tt[it].data);for(let St=0;St<K.length;St++){let $t=K[St].image[it].image;qt?O&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,St+1,0,0,$t.width,$t.height,Gt,At,$t.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,St+1,ne,$t.width,$t.height,0,Gt,At,$t.data)}}else{qt?O&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Gt,At,Tt[it]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,ne,Gt,At,Tt[it]);for(let St=0;St<K.length;St++){let _t=K[St];qt?O&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,St+1,0,0,Gt,At,_t.image[it]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,St+1,ne,Gt,At,_t.image[it])}}}g(A)&&m(s.TEXTURE_CUBE_MAP),tt.__version=rt.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function xt(I,A,G,Q,rt,tt){let Rt=r.convert(G.format,G.colorSpace),gt=r.convert(G.type),bt=y(G.internalFormat,Rt,gt,G.colorSpace),Qt=n.get(A),ht=n.get(G);if(ht.__renderTarget=A,!Qt.__hasExternalTextures){let Tt=Math.max(1,A.width>>tt),Ht=Math.max(1,A.height>>tt);rt===s.TEXTURE_3D||rt===s.TEXTURE_2D_ARRAY?e.texImage3D(rt,tt,bt,Tt,Ht,A.depth,0,Rt,gt,null):e.texImage2D(rt,tt,bt,Tt,Ht,0,Rt,gt,null)}e.bindFramebuffer(s.FRAMEBUFFER,I),Mt(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Q,rt,ht.__webglTexture,0,ct(A)):(rt===s.TEXTURE_2D||rt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Q,rt,ht.__webglTexture,tt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function lt(I,A,G){if(s.bindRenderbuffer(s.RENDERBUFFER,I),A.depthBuffer){let Q=A.depthTexture,rt=Q&&Q.isDepthTexture?Q.type:null,tt=_(A.stencilBuffer,rt),Rt=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,gt=ct(A);Mt(A)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,gt,tt,A.width,A.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,gt,tt,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,tt,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Rt,s.RENDERBUFFER,I)}else{let Q=A.textures;for(let rt=0;rt<Q.length;rt++){let tt=Q[rt],Rt=r.convert(tt.format,tt.colorSpace),gt=r.convert(tt.type),bt=y(tt.internalFormat,Rt,gt,tt.colorSpace),Qt=ct(A);G&&Mt(A)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Qt,bt,A.width,A.height):Mt(A)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Qt,bt,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,bt,A.width,A.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ct(I,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,I),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=n.get(A.depthTexture);Q.__renderTarget=A,(!Q.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),q(A.depthTexture,0);let rt=Q.__webglTexture,tt=ct(A);if(A.depthTexture.format===Zs)Mt(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,rt,0,tt):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,rt,0);else if(A.depthTexture.format===Qs)Mt(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,rt,0,tt):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function Ot(I){let A=n.get(I),G=I.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==I.depthTexture){let Q=I.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),Q){let rt=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,Q.removeEventListener("dispose",rt)};Q.addEventListener("dispose",rt),A.__depthDisposeCallback=rt}A.__boundDepthTexture=Q}if(I.depthTexture&&!A.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");Ct(A.__webglFramebuffer,I)}else if(G){A.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[Q]),A.__webglDepthbuffer[Q]===void 0)A.__webglDepthbuffer[Q]=s.createRenderbuffer(),lt(A.__webglDepthbuffer[Q],I,!1);else{let rt=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,tt=A.__webglDepthbuffer[Q];s.bindRenderbuffer(s.RENDERBUFFER,tt),s.framebufferRenderbuffer(s.FRAMEBUFFER,rt,s.RENDERBUFFER,tt)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=s.createRenderbuffer(),lt(A.__webglDepthbuffer,I,!1);else{let Q=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,rt=A.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,rt),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,rt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ut(I,A,G){let Q=n.get(I);A!==void 0&&xt(Q.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),G!==void 0&&Ot(I)}function Wt(I){let A=I.texture,G=n.get(I),Q=n.get(A);I.addEventListener("dispose",S);let rt=I.textures,tt=I.isWebGLCubeRenderTarget===!0,Rt=rt.length>1;if(Rt||(Q.__webglTexture===void 0&&(Q.__webglTexture=s.createTexture()),Q.__version=A.version,o.memory.textures++),tt){G.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(A.mipmaps&&A.mipmaps.length>0){G.__webglFramebuffer[gt]=[];for(let bt=0;bt<A.mipmaps.length;bt++)G.__webglFramebuffer[gt][bt]=s.createFramebuffer()}else G.__webglFramebuffer[gt]=s.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){G.__webglFramebuffer=[];for(let gt=0;gt<A.mipmaps.length;gt++)G.__webglFramebuffer[gt]=s.createFramebuffer()}else G.__webglFramebuffer=s.createFramebuffer();if(Rt)for(let gt=0,bt=rt.length;gt<bt;gt++){let Qt=n.get(rt[gt]);Qt.__webglTexture===void 0&&(Qt.__webglTexture=s.createTexture(),o.memory.textures++)}if(I.samples>0&&Mt(I)===!1){G.__webglMultisampledFramebuffer=s.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let gt=0;gt<rt.length;gt++){let bt=rt[gt];G.__webglColorRenderbuffer[gt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,G.__webglColorRenderbuffer[gt]);let Qt=r.convert(bt.format,bt.colorSpace),ht=r.convert(bt.type),Tt=y(bt.internalFormat,Qt,ht,bt.colorSpace,I.isXRRenderTarget===!0),Ht=ct(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ht,Tt,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.RENDERBUFFER,G.__webglColorRenderbuffer[gt])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(G.__webglDepthRenderbuffer=s.createRenderbuffer(),lt(G.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(tt){e.bindTexture(s.TEXTURE_CUBE_MAP,Q.__webglTexture),ut(s.TEXTURE_CUBE_MAP,A);for(let gt=0;gt<6;gt++)if(A.mipmaps&&A.mipmaps.length>0)for(let bt=0;bt<A.mipmaps.length;bt++)xt(G.__webglFramebuffer[gt][bt],I,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,bt);else xt(G.__webglFramebuffer[gt],I,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);g(A)&&m(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Rt){for(let gt=0,bt=rt.length;gt<bt;gt++){let Qt=rt[gt],ht=n.get(Qt);e.bindTexture(s.TEXTURE_2D,ht.__webglTexture),ut(s.TEXTURE_2D,Qt),xt(G.__webglFramebuffer,I,Qt,s.COLOR_ATTACHMENT0+gt,s.TEXTURE_2D,0),g(Qt)&&m(s.TEXTURE_2D)}e.unbindTexture()}else{let gt=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(gt=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(gt,Q.__webglTexture),ut(gt,A),A.mipmaps&&A.mipmaps.length>0)for(let bt=0;bt<A.mipmaps.length;bt++)xt(G.__webglFramebuffer[bt],I,A,s.COLOR_ATTACHMENT0,gt,bt);else xt(G.__webglFramebuffer,I,A,s.COLOR_ATTACHMENT0,gt,0);g(A)&&m(gt),e.unbindTexture()}I.depthBuffer&&Ot(I)}function nt(I){let A=I.textures;for(let G=0,Q=A.length;G<Q;G++){let rt=A[G];if(g(rt)){let tt=x(I),Rt=n.get(rt).__webglTexture;e.bindTexture(tt,Rt),m(tt),e.unbindTexture()}}}let at=[],D=[];function wt(I){if(I.samples>0){if(Mt(I)===!1){let A=I.textures,G=I.width,Q=I.height,rt=s.COLOR_BUFFER_BIT,tt=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Rt=n.get(I),gt=A.length>1;if(gt)for(let bt=0;bt<A.length;bt++)e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+bt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+bt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let bt=0;bt<A.length;bt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(rt|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(rt|=s.STENCIL_BUFFER_BIT)),gt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Rt.__webglColorRenderbuffer[bt]);let Qt=n.get(A[bt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Qt,0)}s.blitFramebuffer(0,0,G,Q,0,0,G,Q,rt,s.NEAREST),l===!0&&(at.length=0,D.length=0,at.push(s.COLOR_ATTACHMENT0+bt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(at.push(tt),D.push(tt),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,D)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,at))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),gt)for(let bt=0;bt<A.length;bt++){e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+bt,s.RENDERBUFFER,Rt.__webglColorRenderbuffer[bt]);let Qt=n.get(A[bt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+bt,s.TEXTURE_2D,Qt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let A=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[A])}}}function ct(I){return Math.min(i.maxSamples,I.samples)}function Mt(I){let A=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function pt(I){let A=o.render.frame;u.get(I)!==A&&(u.set(I,A),I.update())}function kt(I,A){let G=I.colorSpace,Q=I.format,rt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||G!==vr&&G!==Li&&(te.getTransfer(G)===oe?(Q!==hn||rt!==di)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),A}function Et(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=F,this.setTexture2D=q,this.setTexture2DArray=V,this.setTexture3D=et,this.setTextureCube=L,this.rebindTextures=Ut,this.setupRenderTarget=Wt,this.updateRenderTargetMipmap=nt,this.updateMultisampleRenderTarget=wt,this.setupDepthRenderbuffer=Ot,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=Mt}function q0(s,t){function e(n,i=Li){let r,o=te.getTransfer(i);if(n===di)return s.UNSIGNED_BYTE;if(n===Zh)return s.UNSIGNED_SHORT_4_4_4_4;if(n===$h)return s.UNSIGNED_SHORT_5_5_5_1;if(n===np)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===tp)return s.BYTE;if(n===ep)return s.SHORT;if(n===no)return s.UNSIGNED_SHORT;if(n===Yh)return s.INT;if(n===ki)return s.UNSIGNED_INT;if(n===bn)return s.FLOAT;if(n===wn)return s.HALF_FLOAT;if(n===ip)return s.ALPHA;if(n===sp)return s.RGB;if(n===hn)return s.RGBA;if(n===rp)return s.LUMINANCE;if(n===op)return s.LUMINANCE_ALPHA;if(n===Zs)return s.DEPTH_COMPONENT;if(n===Qs)return s.DEPTH_STENCIL;if(n===Jh)return s.RED;if(n===Xa)return s.RED_INTEGER;if(n===ap)return s.RG;if(n===Kh)return s.RG_INTEGER;if(n===jh)return s.RGBA_INTEGER;if(n===ta||n===ea||n===na||n===ia)if(o===oe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ta)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ta)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ia)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===pc||n===mc||n===gc||n===vc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===pc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===mc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===gc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===vc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===xc||n===_c||n===yc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===xc||n===_c)return o===oe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===yc)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Mc||n===bc||n===Sc||n===wc||n===Ec||n===Tc||n===Ac||n===Cc||n===Rc||n===Pc||n===Ic||n===Lc||n===Dc||n===Uc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Mc)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===bc)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Sc)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===wc)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ec)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Tc)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ac)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Cc)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Rc)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Pc)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ic)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Lc)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Dc)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Uc)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===sa||n===Nc||n===Fc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===sa)return o===oe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Nc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Fc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===lp||n===Oc||n===Bc||n===zc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===sa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Oc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Bc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===zc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===js?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var Xc=class extends Ae{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},ve=class extends ae{constructor(){super(),this.isGroup=!0,this.type="Group"}},ES={type:"move"},oa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ve,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ve,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ve,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,n),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ES)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ve;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},TS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,AS=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Kd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let i=new Ue,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ee({vertexShader:TS,fragmentShader:AS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new zt(new Sn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},jd=class extends Gn{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,p=null,v=new Kd,g=e.getContextAttributes(),m=null,x=null,y=[],_=[],E=new $,w=null,S=new Ae;S.viewport=new jt;let T=new Ae;T.viewport=new jt;let M=[S,T],b=new Xc,R=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let j=y[W];return j===void 0&&(j=new oa,y[W]=j),j.getTargetRaySpace()},this.getControllerGrip=function(W){let j=y[W];return j===void 0&&(j=new oa,y[W]=j),j.getGripSpace()},this.getHand=function(W){let j=y[W];return j===void 0&&(j=new oa,y[W]=j),j.getHandSpace()};function N(W){let j=_.indexOf(W.inputSource);if(j===-1)return;let xt=y[j];xt!==void 0&&(xt.update(W.inputSource,W.frame,c||o),xt.dispatchEvent({type:W.type,data:W.inputSource}))}function H(){i.removeEventListener("select",N),i.removeEventListener("selectstart",N),i.removeEventListener("selectend",N),i.removeEventListener("squeeze",N),i.removeEventListener("squeezestart",N),i.removeEventListener("squeezeend",N),i.removeEventListener("end",H),i.removeEventListener("inputsourceschange",q);for(let W=0;W<y.length;W++){let j=_[W];j!==null&&(_[W]=null,y[W].disconnect(j))}R=null,F=null,v.reset(),t.setRenderTarget(m),f=null,d=null,h=null,i=null,x=null,Nt.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(W){if(i=W,i!==null){if(m=t.getRenderTarget(),i.addEventListener("select",N),i.addEventListener("selectstart",N),i.addEventListener("selectend",N),i.addEventListener("squeeze",N),i.addEventListener("squeezestart",N),i.addEventListener("squeezeend",N),i.addEventListener("end",H),i.addEventListener("inputsourceschange",q),g.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(E),i.renderState.layers===void 0){let j={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,j),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Re(f.framebufferWidth,f.framebufferHeight,{format:hn,type:di,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let j=null,xt=null,lt=null;g.depth&&(lt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,j=g.stencil?Qs:Zs,xt=g.stencil?js:ki);let Ct={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:r};h=new XRWebGLBinding(i,e),d=h.createProjectionLayer(Ct),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),x=new Re(d.textureWidth,d.textureHeight,{format:hn,type:di,depthTexture:new ya(d.textureWidth,d.textureHeight,xt,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Nt.setContext(i),Nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function q(W){for(let j=0;j<W.removed.length;j++){let xt=W.removed[j],lt=_.indexOf(xt);lt>=0&&(_[lt]=null,y[lt].disconnect(xt))}for(let j=0;j<W.added.length;j++){let xt=W.added[j],lt=_.indexOf(xt);if(lt===-1){for(let Ot=0;Ot<y.length;Ot++)if(Ot>=_.length){_.push(xt),lt=Ot;break}else if(_[Ot]===null){_[Ot]=xt,lt=Ot;break}if(lt===-1)break}let Ct=y[lt];Ct&&Ct.connect(xt)}}let V=new P,et=new P;function L(W,j,xt){V.setFromMatrixPosition(j.matrixWorld),et.setFromMatrixPosition(xt.matrixWorld);let lt=V.distanceTo(et),Ct=j.projectionMatrix.elements,Ot=xt.projectionMatrix.elements,Ut=Ct[14]/(Ct[10]-1),Wt=Ct[14]/(Ct[10]+1),nt=(Ct[9]+1)/Ct[5],at=(Ct[9]-1)/Ct[5],D=(Ct[8]-1)/Ct[0],wt=(Ot[8]+1)/Ot[0],ct=Ut*D,Mt=Ut*wt,pt=lt/(-D+wt),kt=pt*-D;if(j.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(kt),W.translateZ(pt),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),Ct[10]===-1)W.projectionMatrix.copy(j.projectionMatrix),W.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let Et=Ut+pt,I=Wt+pt,A=ct-kt,G=Mt+(lt-kt),Q=nt*Wt/I*Et,rt=at*Wt/I*Et;W.projectionMatrix.makePerspective(A,G,Q,rt,Et,I),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function k(W,j){j===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(j.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(i===null)return;let j=W.near,xt=W.far;v.texture!==null&&(v.depthNear>0&&(j=v.depthNear),v.depthFar>0&&(xt=v.depthFar)),b.near=T.near=S.near=j,b.far=T.far=S.far=xt,(R!==b.near||F!==b.far)&&(i.updateRenderState({depthNear:b.near,depthFar:b.far}),R=b.near,F=b.far),S.layers.mask=W.layers.mask|2,T.layers.mask=W.layers.mask|4,b.layers.mask=S.layers.mask|T.layers.mask;let lt=W.parent,Ct=b.cameras;k(b,lt);for(let Ot=0;Ot<Ct.length;Ot++)k(Ct[Ot],lt);Ct.length===2?L(b,S,T):b.projectionMatrix.copy(S.projectionMatrix),X(W,b,lt)};function X(W,j,xt){xt===null?W.matrix.copy(j.matrixWorld):(W.matrix.copy(xt.matrixWorld),W.matrix.invert(),W.matrix.multiply(j.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(j.projectionMatrix),W.projectionMatrixInverse.copy(j.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=io*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(W){l=W,d!==null&&(d.fixedFoveation=W),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=W)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(b)};let J=null;function ut(W,j){if(u=j.getViewerPose(c||o),p=j,u!==null){let xt=u.views;f!==null&&(t.setRenderTargetFramebuffer(x,f.framebuffer),t.setRenderTarget(x));let lt=!1;xt.length!==b.cameras.length&&(b.cameras.length=0,lt=!0);for(let Ot=0;Ot<xt.length;Ot++){let Ut=xt[Ot],Wt=null;if(f!==null)Wt=f.getViewport(Ut);else{let at=h.getViewSubImage(d,Ut);Wt=at.viewport,Ot===0&&(t.setRenderTargetTextures(x,at.colorTexture,d.ignoreDepthValues?void 0:at.depthStencilTexture),t.setRenderTarget(x))}let nt=M[Ot];nt===void 0&&(nt=new Ae,nt.layers.enable(Ot),nt.viewport=new jt,M[Ot]=nt),nt.matrix.fromArray(Ut.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(Ut.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(Wt.x,Wt.y,Wt.width,Wt.height),Ot===0&&(b.matrix.copy(nt.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),lt===!0&&b.cameras.push(nt)}let Ct=i.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")){let Ot=h.getDepthInformation(xt[0]);Ot&&Ot.isValid&&Ot.texture&&v.init(t,Ot,i.renderState)}}for(let xt=0;xt<y.length;xt++){let lt=_[xt],Ct=y[xt];lt!==null&&Ct!==void 0&&Ct.update(lt,j,c||o)}J&&J(W,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),p=null}let Nt=new H0;Nt.setAnimationLoop(ut),this.setAnimationLoop=function(W){J=W},this.dispose=function(){}}},Ds=new dn,CS=new Pt;function RS(s,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,k0(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,x,y,_){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),h(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,_)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,x,y):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Ce&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Ce&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let x=t.get(m),y=x.envMap,_=x.envMapRotation;y&&(g.envMap.value=y,Ds.copy(_),Ds.x*=-1,Ds.y*=-1,Ds.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ds.y*=-1,Ds.z*=-1),g.envMapRotation.value.setFromMatrix4(CS.makeRotationFromEuler(Ds)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,x,y){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*x,g.scale.value=y*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,x){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ce&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){let x=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function PS(s,t,e,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,y){let _=y.program;n.uniformBlockBinding(x,_)}function c(x,y){let _=i[x.id];_===void 0&&(p(x),_=u(x),i[x.id]=_,x.addEventListener("dispose",g));let E=y.program;n.updateUBOMapping(x,E);let w=t.render.frame;r[x.id]!==w&&(d(x),r[x.id]=w)}function u(x){let y=h();x.__bindingPointIndex=y;let _=s.createBuffer(),E=x.__size,w=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,E,w),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,y,_),_}function h(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){let y=i[x.id],_=x.uniforms,E=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let w=0,S=_.length;w<S;w++){let T=Array.isArray(_[w])?_[w]:[_[w]];for(let M=0,b=T.length;M<b;M++){let R=T[M];if(f(R,w,M,E)===!0){let F=R.__offset,N=Array.isArray(R.value)?R.value:[R.value],H=0;for(let q=0;q<N.length;q++){let V=N[q],et=v(V);typeof V=="number"||typeof V=="boolean"?(R.__data[0]=V,s.bufferSubData(s.UNIFORM_BUFFER,F+H,R.__data)):V.isMatrix3?(R.__data[0]=V.elements[0],R.__data[1]=V.elements[1],R.__data[2]=V.elements[2],R.__data[3]=0,R.__data[4]=V.elements[3],R.__data[5]=V.elements[4],R.__data[6]=V.elements[5],R.__data[7]=0,R.__data[8]=V.elements[6],R.__data[9]=V.elements[7],R.__data[10]=V.elements[8],R.__data[11]=0):(V.toArray(R.__data,H),H+=et.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,F,R.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(x,y,_,E){let w=x.value,S=y+"_"+_;if(E[S]===void 0)return typeof w=="number"||typeof w=="boolean"?E[S]=w:E[S]=w.clone(),!0;{let T=E[S];if(typeof w=="number"||typeof w=="boolean"){if(T!==w)return E[S]=w,!0}else if(T.equals(w)===!1)return T.copy(w),!0}return!1}function p(x){let y=x.uniforms,_=0,E=16;for(let S=0,T=y.length;S<T;S++){let M=Array.isArray(y[S])?y[S]:[y[S]];for(let b=0,R=M.length;b<R;b++){let F=M[b],N=Array.isArray(F.value)?F.value:[F.value];for(let H=0,q=N.length;H<q;H++){let V=N[H],et=v(V),L=_%E,k=L%et.boundary,X=L+k;_+=k,X!==0&&E-X<et.storage&&(_+=E-X),F.__data=new Float32Array(et.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=_,_+=et.storage}}}let w=_%E;return w>0&&(_+=E-w),x.__size=_,x.__cache={},this}function v(x){let y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=48,y.storage=48):x.isMatrix4?(y.boundary=64,y.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),y}function g(x){let y=x.target;y.removeEventListener("dispose",g);let _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function m(){for(let x in i)s.deleteBuffer(i[x]);o=[],i={},r={}}return{bind:l,update:c,dispose:m}}var Sa=class{constructor(t={}){let{canvas:e=B0(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let p=new Uint32Array(4),v=new Int32Array(4),g=null,m=null,x=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ke,this.toneMapping=Fi,this.toneMappingExposure=1;let _=this,E=!1,w=0,S=0,T=null,M=-1,b=null,R=new jt,F=new jt,N=null,H=new ot(0),q=0,V=e.width,et=e.height,L=1,k=null,X=null,J=new jt(0,0,V,et),ut=new jt(0,0,V,et),Nt=!1,W=new nr,j=!1,xt=!1,lt=new Pt,Ct=new Pt,Ot=new P,Ut=new jt,Wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},nt=!1;function at(){return T===null?L:1}let D=n;function wt(C,B){return e.getContext(C,B)}try{let C={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",it,!1),e.addEventListener("webglcontextrestored",St,!1),e.addEventListener("webglcontextcreationerror",_t,!1),D===null){let B="webgl2";if(D=wt(B,C),D===null)throw wt(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let ct,Mt,pt,kt,Et,I,A,G,Q,rt,tt,Rt,gt,bt,Qt,ht,Tt,Ht,Gt,At,ne,qt,de,O;function mt(){ct=new Gb(D),ct.init(),qt=new q0(D,ct),Mt=new Ob(D,ct,t,qt),pt=new xS(D,ct),Mt.reverseDepthBuffer&&d&&pt.buffers.depth.setReversed(!0),kt=new qb(D),Et=new rS,I=new wS(D,ct,pt,Et,Mt,qt,kt),A=new zb(_),G=new Vb(_),Q=new Q_(D),de=new Nb(D,Q),rt=new Wb(D,Q,kt,de),tt=new Zb(D,rt,Q,kt),Gt=new Yb(D,Mt,I),ht=new Bb(Et),Rt=new sS(_,A,G,ct,Mt,de,ht),gt=new RS(_,Et),bt=new aS,Qt=new fS(ct),Ht=new Ub(_,A,G,pt,tt,f,l),Tt=new gS(_,tt,Mt),O=new PS(D,kt,Mt,pt),At=new Fb(D,ct,kt),ne=new Xb(D,ct,kt),kt.programs=Rt.programs,_.capabilities=Mt,_.extensions=ct,_.properties=Et,_.renderLists=bt,_.shadowMap=Tt,_.state=pt,_.info=kt}mt();let K=new jd(_,D);this.xr=K,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let C=ct.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=ct.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return L},this.setPixelRatio=function(C){C!==void 0&&(L=C,this.setSize(V,et,!1))},this.getSize=function(C){return C.set(V,et)},this.setSize=function(C,B,Y=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=C,et=B,e.width=Math.floor(C*L),e.height=Math.floor(B*L),Y===!0&&(e.style.width=C+"px",e.style.height=B+"px"),this.setViewport(0,0,C,B)},this.getDrawingBufferSize=function(C){return C.set(V*L,et*L).floor()},this.setDrawingBufferSize=function(C,B,Y){V=C,et=B,L=Y,e.width=Math.floor(C*Y),e.height=Math.floor(B*Y),this.setViewport(0,0,C,B)},this.getCurrentViewport=function(C){return C.copy(R)},this.getViewport=function(C){return C.copy(J)},this.setViewport=function(C,B,Y,Z){C.isVector4?J.set(C.x,C.y,C.z,C.w):J.set(C,B,Y,Z),pt.viewport(R.copy(J).multiplyScalar(L).round())},this.getScissor=function(C){return C.copy(ut)},this.setScissor=function(C,B,Y,Z){C.isVector4?ut.set(C.x,C.y,C.z,C.w):ut.set(C,B,Y,Z),pt.scissor(F.copy(ut).multiplyScalar(L).round())},this.getScissorTest=function(){return Nt},this.setScissorTest=function(C){pt.setScissorTest(Nt=C)},this.setOpaqueSort=function(C){k=C},this.setTransparentSort=function(C){X=C},this.getClearColor=function(C){return C.copy(Ht.getClearColor())},this.setClearColor=function(){Ht.setClearColor.apply(Ht,arguments)},this.getClearAlpha=function(){return Ht.getClearAlpha()},this.setClearAlpha=function(){Ht.setClearAlpha.apply(Ht,arguments)},this.clear=function(C=!0,B=!0,Y=!0){let Z=0;if(C){let z=!1;if(T!==null){let dt=T.texture.format;z=dt===jh||dt===Kh||dt===Xa}if(z){let dt=T.texture.type,yt=dt===di||dt===ki||dt===no||dt===js||dt===Zh||dt===$h,It=Ht.getClearColor(),Lt=Ht.getClearAlpha(),Xt=It.r,Jt=It.g,Dt=It.b;yt?(p[0]=Xt,p[1]=Jt,p[2]=Dt,p[3]=Lt,D.clearBufferuiv(D.COLOR,0,p)):(v[0]=Xt,v[1]=Jt,v[2]=Dt,v[3]=Lt,D.clearBufferiv(D.COLOR,0,v))}else Z|=D.COLOR_BUFFER_BIT}B&&(Z|=D.DEPTH_BUFFER_BIT),Y&&(Z|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",it,!1),e.removeEventListener("webglcontextrestored",St,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),bt.dispose(),Qt.dispose(),Et.dispose(),A.dispose(),G.dispose(),tt.dispose(),de.dispose(),O.dispose(),Rt.dispose(),K.dispose(),K.removeEventListener("sessionstart",lm),K.removeEventListener("sessionend",cm),As.stop()};function it(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function St(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let C=kt.autoReset,B=Tt.enabled,Y=Tt.autoUpdate,Z=Tt.needsUpdate,z=Tt.type;mt(),kt.autoReset=C,Tt.enabled=B,Tt.autoUpdate=Y,Tt.needsUpdate=Z,Tt.type=z}function _t(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function $t(C){let B=C.target;B.removeEventListener("dispose",$t),Se(B)}function Se(C){Je(C),Et.remove(C)}function Je(C){let B=Et.get(C).programs;B!==void 0&&(B.forEach(function(Y){Rt.releaseProgram(Y)}),C.isShaderMaterial&&Rt.releaseShaderCache(C))}this.renderBufferDirect=function(C,B,Y,Z,z,dt){B===null&&(B=Wt);let yt=z.isMesh&&z.matrixWorld.determinant()<0,It=wx(C,B,Y,Z,z);pt.setMaterial(Z,yt);let Lt=Y.index,Xt=1;if(Z.wireframe===!0){if(Lt=rt.getWireframeAttribute(Y),Lt===void 0)return;Xt=2}let Jt=Y.drawRange,Dt=Y.attributes.position,se=Jt.start*Xt,ge=(Jt.start+Jt.count)*Xt;dt!==null&&(se=Math.max(se,dt.start*Xt),ge=Math.min(ge,(dt.start+dt.count)*Xt)),Lt!==null?(se=Math.max(se,0),ge=Math.min(ge,Lt.count)):Dt!=null&&(se=Math.max(se,0),ge=Math.min(ge,Dt.count));let xe=ge-se;if(xe<0||xe===1/0)return;de.setup(z,Z,It,Y,Lt);let xn,le=At;if(Lt!==null&&(xn=Q.get(Lt),le=ne,le.setIndex(xn)),z.isMesh)Z.wireframe===!0?(pt.setLineWidth(Z.wireframeLinewidth*at()),le.setMode(D.LINES)):le.setMode(D.TRIANGLES);else if(z.isLine){let Ft=Z.linewidth;Ft===void 0&&(Ft=1),pt.setLineWidth(Ft*at()),z.isLineSegments?le.setMode(D.LINES):z.isLineLoop?le.setMode(D.LINE_LOOP):le.setMode(D.LINE_STRIP)}else z.isPoints?le.setMode(D.POINTS):z.isSprite&&le.setMode(D.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)le.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(ct.get("WEBGL_multi_draw"))le.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Ft=z._multiDrawStarts,Ei=z._multiDrawCounts,ce=z._multiDrawCount,Zn=Lt?Q.get(Lt).bytesPerElement:1,Ir=Et.get(Z).currentProgram.getUniforms();for(let Rn=0;Rn<ce;Rn++)Ir.setValue(D,"_gl_DrawID",Rn),le.render(Ft[Rn]/Zn,Ei[Rn])}else if(z.isInstancedMesh)le.renderInstances(se,xe,z.count);else if(Y.isInstancedBufferGeometry){let Ft=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ei=Math.min(Y.instanceCount,Ft);le.renderInstances(se,xe,Ei)}else le.render(se,xe)};function he(C,B,Y){C.transparent===!0&&C.side===De&&C.forceSinglePass===!1?(C.side=Ce,C.needsUpdate=!0,fl(C,B,Y),C.side=Dn,C.needsUpdate=!0,fl(C,B,Y),C.side=De):fl(C,B,Y)}this.compile=function(C,B,Y=null){Y===null&&(Y=C),m=Qt.get(Y),m.init(B),y.push(m),Y.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(m.pushLight(z),z.castShadow&&m.pushShadow(z))}),C!==Y&&C.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(m.pushLight(z),z.castShadow&&m.pushShadow(z))}),m.setupLights();let Z=new Set;return C.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let dt=z.material;if(dt)if(Array.isArray(dt))for(let yt=0;yt<dt.length;yt++){let It=dt[yt];he(It,Y,z),Z.add(It)}else he(dt,Y,z),Z.add(dt)}),y.pop(),m=null,Z},this.compileAsync=function(C,B,Y=null){let Z=this.compile(C,B,Y);return new Promise(z=>{function dt(){if(Z.forEach(function(yt){Et.get(yt).currentProgram.isReady()&&Z.delete(yt)}),Z.size===0){z(C);return}setTimeout(dt,10)}ct.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let Yn=null;function wi(C){Yn&&Yn(C)}function lm(){As.stop()}function cm(){As.start()}let As=new H0;As.setAnimationLoop(wi),typeof self<"u"&&As.setContext(self),this.setAnimationLoop=function(C){Yn=C,K.setAnimationLoop(C),C===null?As.stop():As.start()},K.addEventListener("sessionstart",lm),K.addEventListener("sessionend",cm),this.render=function(C,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(B),B=K.getCamera()),C.isScene===!0&&C.onBeforeRender(_,C,B,T),m=Qt.get(C,y.length),m.init(B),y.push(m),Ct.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),W.setFromProjectionMatrix(Ct),xt=this.localClippingEnabled,j=ht.init(this.clippingPlanes,xt),g=bt.get(C,x.length),g.init(),x.push(g),K.enabled===!0&&K.isPresenting===!0){let dt=_.xr.getDepthSensingMesh();dt!==null&&Hu(dt,B,-1/0,_.sortObjects)}Hu(C,B,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(k,X),nt=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,nt&&Ht.addToRenderList(g,C),this.info.render.frame++,j===!0&&ht.beginShadows();let Y=m.state.shadowsArray;Tt.render(Y,C,B),j===!0&&ht.endShadows(),this.info.autoReset===!0&&this.info.reset();let Z=g.opaque,z=g.transmissive;if(m.setupLights(),B.isArrayCamera){let dt=B.cameras;if(z.length>0)for(let yt=0,It=dt.length;yt<It;yt++){let Lt=dt[yt];um(Z,z,C,Lt)}nt&&Ht.render(C);for(let yt=0,It=dt.length;yt<It;yt++){let Lt=dt[yt];hm(g,C,Lt,Lt.viewport)}}else z.length>0&&um(Z,z,C,B),nt&&Ht.render(C),hm(g,C,B);T!==null&&(I.updateMultisampleRenderTarget(T),I.updateRenderTargetMipmap(T)),C.isScene===!0&&C.onAfterRender(_,C,B),de.resetDefaultState(),M=-1,b=null,y.pop(),y.length>0?(m=y[y.length-1],j===!0&&ht.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,x.pop(),x.length>0?g=x[x.length-1]:g=null};function Hu(C,B,Y,Z){if(C.visible===!1)return;if(C.layers.test(B.layers)){if(C.isGroup)Y=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(B);else if(C.isLight)m.pushLight(C),C.castShadow&&m.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||W.intersectsSprite(C)){Z&&Ut.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Ct);let yt=tt.update(C),It=C.material;It.visible&&g.push(C,yt,It,Y,Ut.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||W.intersectsObject(C))){let yt=tt.update(C),It=C.material;if(Z&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Ut.copy(C.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),Ut.copy(yt.boundingSphere.center)),Ut.applyMatrix4(C.matrixWorld).applyMatrix4(Ct)),Array.isArray(It)){let Lt=yt.groups;for(let Xt=0,Jt=Lt.length;Xt<Jt;Xt++){let Dt=Lt[Xt],se=It[Dt.materialIndex];se&&se.visible&&g.push(C,yt,se,Y,Ut.z,Dt)}}else It.visible&&g.push(C,yt,It,Y,Ut.z,null)}}let dt=C.children;for(let yt=0,It=dt.length;yt<It;yt++)Hu(dt[yt],B,Y,Z)}function hm(C,B,Y,Z){let z=C.opaque,dt=C.transmissive,yt=C.transparent;m.setupLightsView(Y),j===!0&&ht.setGlobalState(_.clippingPlanes,Y),Z&&pt.viewport(R.copy(Z)),z.length>0&&dl(z,B,Y),dt.length>0&&dl(dt,B,Y),yt.length>0&&dl(yt,B,Y),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function um(C,B,Y,Z){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[Z.id]===void 0&&(m.state.transmissionRenderTarget[Z.id]=new Re(1,1,{generateMipmaps:!0,type:ct.has("EXT_color_buffer_half_float")||ct.has("EXT_color_buffer_float")?wn:di,minFilter:Mn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:te.workingColorSpace}));let dt=m.state.transmissionRenderTarget[Z.id],yt=Z.viewport||R;dt.setSize(yt.z,yt.w);let It=_.getRenderTarget();_.setRenderTarget(dt),_.getClearColor(H),q=_.getClearAlpha(),q<1&&_.setClearColor(16777215,.5),_.clear(),nt&&Ht.render(Y);let Lt=_.toneMapping;_.toneMapping=Fi;let Xt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),m.setupLightsView(Z),j===!0&&ht.setGlobalState(_.clippingPlanes,Z),dl(C,Y,Z),I.updateMultisampleRenderTarget(dt),I.updateRenderTargetMipmap(dt),ct.has("WEBGL_multisampled_render_to_texture")===!1){let Jt=!1;for(let Dt=0,se=B.length;Dt<se;Dt++){let ge=B[Dt],xe=ge.object,xn=ge.geometry,le=ge.material,Ft=ge.group;if(le.side===De&&xe.layers.test(Z.layers)){let Ei=le.side;le.side=Ce,le.needsUpdate=!0,dm(xe,Y,Z,xn,le,Ft),le.side=Ei,le.needsUpdate=!0,Jt=!0}}Jt===!0&&(I.updateMultisampleRenderTarget(dt),I.updateRenderTargetMipmap(dt))}_.setRenderTarget(It),_.setClearColor(H,q),Xt!==void 0&&(Z.viewport=Xt),_.toneMapping=Lt}function dl(C,B,Y){let Z=B.isScene===!0?B.overrideMaterial:null;for(let z=0,dt=C.length;z<dt;z++){let yt=C[z],It=yt.object,Lt=yt.geometry,Xt=Z===null?yt.material:Z,Jt=yt.group;It.layers.test(Y.layers)&&dm(It,B,Y,Lt,Xt,Jt)}}function dm(C,B,Y,Z,z,dt){C.onBeforeRender(_,B,Y,Z,z,dt),C.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),z.onBeforeRender(_,B,Y,Z,C,dt),z.transparent===!0&&z.side===De&&z.forceSinglePass===!1?(z.side=Ce,z.needsUpdate=!0,_.renderBufferDirect(Y,B,Z,z,C,dt),z.side=Dn,z.needsUpdate=!0,_.renderBufferDirect(Y,B,Z,z,C,dt),z.side=De):_.renderBufferDirect(Y,B,Z,z,C,dt),C.onAfterRender(_,B,Y,Z,z,dt)}function fl(C,B,Y){B.isScene!==!0&&(B=Wt);let Z=Et.get(C),z=m.state.lights,dt=m.state.shadowsArray,yt=z.state.version,It=Rt.getParameters(C,z.state,dt,B,Y),Lt=Rt.getProgramCacheKey(It),Xt=Z.programs;Z.environment=C.isMeshStandardMaterial?B.environment:null,Z.fog=B.fog,Z.envMap=(C.isMeshStandardMaterial?G:A).get(C.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&C.envMap===null?B.environmentRotation:C.envMapRotation,Xt===void 0&&(C.addEventListener("dispose",$t),Xt=new Map,Z.programs=Xt);let Jt=Xt.get(Lt);if(Jt!==void 0){if(Z.currentProgram===Jt&&Z.lightsStateVersion===yt)return pm(C,It),Jt}else It.uniforms=Rt.getUniforms(C),C.onBeforeCompile(It,_),Jt=Rt.acquireProgram(It,Lt),Xt.set(Lt,Jt),Z.uniforms=It.uniforms;let Dt=Z.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Dt.clippingPlanes=ht.uniform),pm(C,It),Z.needsLights=Tx(C),Z.lightsStateVersion=yt,Z.needsLights&&(Dt.ambientLightColor.value=z.state.ambient,Dt.lightProbe.value=z.state.probe,Dt.directionalLights.value=z.state.directional,Dt.directionalLightShadows.value=z.state.directionalShadow,Dt.spotLights.value=z.state.spot,Dt.spotLightShadows.value=z.state.spotShadow,Dt.rectAreaLights.value=z.state.rectArea,Dt.ltc_1.value=z.state.rectAreaLTC1,Dt.ltc_2.value=z.state.rectAreaLTC2,Dt.pointLights.value=z.state.point,Dt.pointLightShadows.value=z.state.pointShadow,Dt.hemisphereLights.value=z.state.hemi,Dt.directionalShadowMap.value=z.state.directionalShadowMap,Dt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Dt.spotShadowMap.value=z.state.spotShadowMap,Dt.spotLightMatrix.value=z.state.spotLightMatrix,Dt.spotLightMap.value=z.state.spotLightMap,Dt.pointShadowMap.value=z.state.pointShadowMap,Dt.pointShadowMatrix.value=z.state.pointShadowMatrix),Z.currentProgram=Jt,Z.uniformsList=null,Jt}function fm(C){if(C.uniformsList===null){let B=C.currentProgram.getUniforms();C.uniformsList=eo.seqWithValue(B.seq,C.uniforms)}return C.uniformsList}function pm(C,B){let Y=Et.get(C);Y.outputColorSpace=B.outputColorSpace,Y.batching=B.batching,Y.batchingColor=B.batchingColor,Y.instancing=B.instancing,Y.instancingColor=B.instancingColor,Y.instancingMorph=B.instancingMorph,Y.skinning=B.skinning,Y.morphTargets=B.morphTargets,Y.morphNormals=B.morphNormals,Y.morphColors=B.morphColors,Y.morphTargetsCount=B.morphTargetsCount,Y.numClippingPlanes=B.numClippingPlanes,Y.numIntersection=B.numClipIntersection,Y.vertexAlphas=B.vertexAlphas,Y.vertexTangents=B.vertexTangents,Y.toneMapping=B.toneMapping}function wx(C,B,Y,Z,z){B.isScene!==!0&&(B=Wt),I.resetTextureUnits();let dt=B.fog,yt=Z.isMeshStandardMaterial?B.environment:null,It=T===null?_.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:vr,Lt=(Z.isMeshStandardMaterial?G:A).get(Z.envMap||yt),Xt=Z.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Jt=!!Y.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Dt=!!Y.morphAttributes.position,se=!!Y.morphAttributes.normal,ge=!!Y.morphAttributes.color,xe=Fi;Z.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(xe=_.toneMapping);let xn=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,le=xn!==void 0?xn.length:0,Ft=Et.get(Z),Ei=m.state.lights;if(j===!0&&(xt===!0||C!==b)){let zn=C===b&&Z.id===M;ht.setState(Z,C,zn)}let ce=!1;Z.version===Ft.__version?(Ft.needsLights&&Ft.lightsStateVersion!==Ei.state.version||Ft.outputColorSpace!==It||z.isBatchedMesh&&Ft.batching===!1||!z.isBatchedMesh&&Ft.batching===!0||z.isBatchedMesh&&Ft.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Ft.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Ft.instancing===!1||!z.isInstancedMesh&&Ft.instancing===!0||z.isSkinnedMesh&&Ft.skinning===!1||!z.isSkinnedMesh&&Ft.skinning===!0||z.isInstancedMesh&&Ft.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Ft.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Ft.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Ft.instancingMorph===!1&&z.morphTexture!==null||Ft.envMap!==Lt||Z.fog===!0&&Ft.fog!==dt||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==ht.numPlanes||Ft.numIntersection!==ht.numIntersection)||Ft.vertexAlphas!==Xt||Ft.vertexTangents!==Jt||Ft.morphTargets!==Dt||Ft.morphNormals!==se||Ft.morphColors!==ge||Ft.toneMapping!==xe||Ft.morphTargetsCount!==le)&&(ce=!0):(ce=!0,Ft.__version=Z.version);let Zn=Ft.currentProgram;ce===!0&&(Zn=fl(Z,B,z));let Ir=!1,Rn=!1,Fo=!1,_e=Zn.getUniforms(),ri=Ft.uniforms;if(pt.useProgram(Zn.program)&&(Ir=!0,Rn=!0,Fo=!0),Z.id!==M&&(M=Z.id,Rn=!0),Ir||b!==C){pt.buffers.depth.getReversed()?(lt.copy(C.projectionMatrix),L_(lt),D_(lt),_e.setValue(D,"projectionMatrix",lt)):_e.setValue(D,"projectionMatrix",C.projectionMatrix),_e.setValue(D,"viewMatrix",C.matrixWorldInverse);let ji=_e.map.cameraPosition;ji!==void 0&&ji.setValue(D,Ot.setFromMatrixPosition(C.matrixWorld)),Mt.logarithmicDepthBuffer&&_e.setValue(D,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&_e.setValue(D,"isOrthographic",C.isOrthographicCamera===!0),b!==C&&(b=C,Rn=!0,Fo=!0)}if(z.isSkinnedMesh){_e.setOptional(D,z,"bindMatrix"),_e.setOptional(D,z,"bindMatrixInverse");let zn=z.skeleton;zn&&(zn.boneTexture===null&&zn.computeBoneTexture(),_e.setValue(D,"boneTexture",zn.boneTexture,I))}z.isBatchedMesh&&(_e.setOptional(D,z,"batchingTexture"),_e.setValue(D,"batchingTexture",z._matricesTexture,I),_e.setOptional(D,z,"batchingIdTexture"),_e.setValue(D,"batchingIdTexture",z._indirectTexture,I),_e.setOptional(D,z,"batchingColorTexture"),z._colorsTexture!==null&&_e.setValue(D,"batchingColorTexture",z._colorsTexture,I));let Oo=Y.morphAttributes;if((Oo.position!==void 0||Oo.normal!==void 0||Oo.color!==void 0)&&Gt.update(z,Y,Zn),(Rn||Ft.receiveShadow!==z.receiveShadow)&&(Ft.receiveShadow=z.receiveShadow,_e.setValue(D,"receiveShadow",z.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(ri.envMap.value=Lt,ri.flipEnvMap.value=Lt.isCubeTexture&&Lt.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&B.environment!==null&&(ri.envMapIntensity.value=B.environmentIntensity),Rn&&(_e.setValue(D,"toneMappingExposure",_.toneMappingExposure),Ft.needsLights&&Ex(ri,Fo),dt&&Z.fog===!0&&gt.refreshFogUniforms(ri,dt),gt.refreshMaterialUniforms(ri,Z,L,et,m.state.transmissionRenderTarget[C.id]),eo.upload(D,fm(Ft),ri,I)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(eo.upload(D,fm(Ft),ri,I),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&_e.setValue(D,"center",z.center),_e.setValue(D,"modelViewMatrix",z.modelViewMatrix),_e.setValue(D,"normalMatrix",z.normalMatrix),_e.setValue(D,"modelMatrix",z.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let zn=Z.uniformsGroups;for(let ji=0,Qi=zn.length;ji<Qi;ji++){let mm=zn[ji];O.update(mm,Zn),O.bind(mm,Zn)}}return Zn}function Ex(C,B){C.ambientLightColor.needsUpdate=B,C.lightProbe.needsUpdate=B,C.directionalLights.needsUpdate=B,C.directionalLightShadows.needsUpdate=B,C.pointLights.needsUpdate=B,C.pointLightShadows.needsUpdate=B,C.spotLights.needsUpdate=B,C.spotLightShadows.needsUpdate=B,C.rectAreaLights.needsUpdate=B,C.hemisphereLights.needsUpdate=B}function Tx(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(C,B,Y){Et.get(C.texture).__webglTexture=B,Et.get(C.depthTexture).__webglTexture=Y;let Z=Et.get(C);Z.__hasExternalTextures=!0,Z.__autoAllocateDepthBuffer=Y===void 0,Z.__autoAllocateDepthBuffer||ct.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,B){let Y=Et.get(C);Y.__webglFramebuffer=B,Y.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(C,B=0,Y=0){T=C,w=B,S=Y;let Z=!0,z=null,dt=!1,yt=!1;if(C){let Lt=Et.get(C);if(Lt.__useDefaultFramebuffer!==void 0)pt.bindFramebuffer(D.FRAMEBUFFER,null),Z=!1;else if(Lt.__webglFramebuffer===void 0)I.setupRenderTarget(C);else if(Lt.__hasExternalTextures)I.rebindTextures(C,Et.get(C.texture).__webglTexture,Et.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Dt=C.depthTexture;if(Lt.__boundDepthTexture!==Dt){if(Dt!==null&&Et.has(Dt)&&(C.width!==Dt.image.width||C.height!==Dt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(C)}}let Xt=C.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(yt=!0);let Jt=Et.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Jt[B])?z=Jt[B][Y]:z=Jt[B],dt=!0):C.samples>0&&I.useMultisampledRTT(C)===!1?z=Et.get(C).__webglMultisampledFramebuffer:Array.isArray(Jt)?z=Jt[Y]:z=Jt,R.copy(C.viewport),F.copy(C.scissor),N=C.scissorTest}else R.copy(J).multiplyScalar(L).floor(),F.copy(ut).multiplyScalar(L).floor(),N=Nt;if(pt.bindFramebuffer(D.FRAMEBUFFER,z)&&Z&&pt.drawBuffers(C,z),pt.viewport(R),pt.scissor(F),pt.setScissorTest(N),dt){let Lt=Et.get(C.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+B,Lt.__webglTexture,Y)}else if(yt){let Lt=Et.get(C.texture),Xt=B||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Lt.__webglTexture,Y||0,Xt)}M=-1},this.readRenderTargetPixels=function(C,B,Y,Z,z,dt,yt){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=Et.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&yt!==void 0&&(It=It[yt]),It){pt.bindFramebuffer(D.FRAMEBUFFER,It);try{let Lt=C.texture,Xt=Lt.format,Jt=Lt.type;if(!Mt.textureFormatReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Mt.textureTypeReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=C.width-Z&&Y>=0&&Y<=C.height-z&&D.readPixels(B,Y,Z,z,qt.convert(Xt),qt.convert(Jt),dt)}finally{let Lt=T!==null?Et.get(T).__webglFramebuffer:null;pt.bindFramebuffer(D.FRAMEBUFFER,Lt)}}},this.readRenderTargetPixelsAsync=async function(C,B,Y,Z,z,dt,yt){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=Et.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&yt!==void 0&&(It=It[yt]),It){let Lt=C.texture,Xt=Lt.format,Jt=Lt.type;if(!Mt.textureFormatReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Mt.textureTypeReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=C.width-Z&&Y>=0&&Y<=C.height-z){pt.bindFramebuffer(D.FRAMEBUFFER,It);let Dt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Dt),D.bufferData(D.PIXEL_PACK_BUFFER,dt.byteLength,D.STREAM_READ),D.readPixels(B,Y,Z,z,qt.convert(Xt),qt.convert(Jt),0);let se=T!==null?Et.get(T).__webglFramebuffer:null;pt.bindFramebuffer(D.FRAMEBUFFER,se);let ge=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await I_(D,ge,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Dt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,dt),D.deleteBuffer(Dt),D.deleteSync(ge),dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,B=null,Y=0){C.isTexture!==!0&&(Jo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,C=arguments[1]);let Z=Math.pow(2,-Y),z=Math.floor(C.image.width*Z),dt=Math.floor(C.image.height*Z),yt=B!==null?B.x:0,It=B!==null?B.y:0;I.setTexture2D(C,0),D.copyTexSubImage2D(D.TEXTURE_2D,Y,0,0,yt,It,z,dt),pt.unbindTexture()},this.copyTextureToTexture=function(C,B,Y=null,Z=null,z=0){C.isTexture!==!0&&(Jo("WebGLRenderer: copyTextureToTexture function signature has changed."),Z=arguments[0]||null,C=arguments[1],B=arguments[2],z=arguments[3]||0,Y=null);let dt,yt,It,Lt,Xt,Jt,Dt,se,ge,xe=C.isCompressedTexture?C.mipmaps[z]:C.image;Y!==null?(dt=Y.max.x-Y.min.x,yt=Y.max.y-Y.min.y,It=Y.isBox3?Y.max.z-Y.min.z:1,Lt=Y.min.x,Xt=Y.min.y,Jt=Y.isBox3?Y.min.z:0):(dt=xe.width,yt=xe.height,It=xe.depth||1,Lt=0,Xt=0,Jt=0),Z!==null?(Dt=Z.x,se=Z.y,ge=Z.z):(Dt=0,se=0,ge=0);let xn=qt.convert(B.format),le=qt.convert(B.type),Ft;B.isData3DTexture?(I.setTexture3D(B,0),Ft=D.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(I.setTexture2DArray(B,0),Ft=D.TEXTURE_2D_ARRAY):(I.setTexture2D(B,0),Ft=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,B.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,B.unpackAlignment);let Ei=D.getParameter(D.UNPACK_ROW_LENGTH),ce=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Zn=D.getParameter(D.UNPACK_SKIP_PIXELS),Ir=D.getParameter(D.UNPACK_SKIP_ROWS),Rn=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,xe.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,xe.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Lt),D.pixelStorei(D.UNPACK_SKIP_ROWS,Xt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Jt);let Fo=C.isDataArrayTexture||C.isData3DTexture,_e=B.isDataArrayTexture||B.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){let ri=Et.get(C),Oo=Et.get(B),zn=Et.get(ri.__renderTarget),ji=Et.get(Oo.__renderTarget);pt.bindFramebuffer(D.READ_FRAMEBUFFER,zn.__webglFramebuffer),pt.bindFramebuffer(D.DRAW_FRAMEBUFFER,ji.__webglFramebuffer);for(let Qi=0;Qi<It;Qi++)Fo&&D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Et.get(C).__webglTexture,z,Jt+Qi),C.isDepthTexture?(_e&&D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Et.get(B).__webglTexture,z,ge+Qi),D.blitFramebuffer(Lt,Xt,dt,yt,Dt,se,dt,yt,D.DEPTH_BUFFER_BIT,D.NEAREST)):_e?D.copyTexSubImage3D(Ft,z,Dt,se,ge+Qi,Lt,Xt,dt,yt):D.copyTexSubImage2D(Ft,z,Dt,se,ge+Qi,Lt,Xt,dt,yt);pt.bindFramebuffer(D.READ_FRAMEBUFFER,null),pt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else _e?C.isDataTexture||C.isData3DTexture?D.texSubImage3D(Ft,z,Dt,se,ge,dt,yt,It,xn,le,xe.data):B.isCompressedArrayTexture?D.compressedTexSubImage3D(Ft,z,Dt,se,ge,dt,yt,It,xn,xe.data):D.texSubImage3D(Ft,z,Dt,se,ge,dt,yt,It,xn,le,xe):C.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,z,Dt,se,dt,yt,xn,le,xe.data):C.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,z,Dt,se,xe.width,xe.height,xn,xe.data):D.texSubImage2D(D.TEXTURE_2D,z,Dt,se,dt,yt,xn,le,xe);D.pixelStorei(D.UNPACK_ROW_LENGTH,Ei),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ce),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Zn),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ir),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Rn),z===0&&B.generateMipmaps&&D.generateMipmap(Ft),pt.unbindTexture()},this.copyTextureToTexture3D=function(C,B,Y=null,Z=null,z=0){return C.isTexture!==!0&&(Jo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Y=arguments[0]||null,Z=arguments[1]||null,C=arguments[2],B=arguments[3],z=arguments[4]||0),Jo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,B,Y,Z,z)},this.initRenderTarget=function(C){Et.get(C).__webglFramebuffer===void 0&&I.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?I.setTextureCube(C,0):C.isData3DTexture?I.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?I.setTexture2DArray(C,0):I.setTexture2D(C,0),pt.unbindTexture()},this.resetState=function(){w=0,S=0,T=null,pt.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=te._getDrawingBufferColorSpace(t),e.unpackColorSpace=te._getUnpackColorSpace()}},qc=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new ot(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Yc=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new ot(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},sr=class extends ae{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new dn,this.environmentIntensity=1,this.environmentRotation=new dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},rr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=pa,this.updateRanges=[],this.version=0,this.uuid=Ln()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ln()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ln()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},an=new P,us=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyMatrix4(t),this.setXYZ(e,an.x,an.y,an.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyNormalMatrix(t),this.setXYZ(e,an.x,an.y,an.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.transformDirection(t),this.setXYZ(e,an.x,an.y,an.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=cn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Zt(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Zt(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Zt(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Zt(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Zt(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=cn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=cn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=cn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=cn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Zt(e,this.array),n=Zt(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Zt(e,this.array),n=Zt(n,this.array),i=Zt(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Zt(e,this.array),n=Zt(n,this.array),i=Zt(i,this.array),r=Zt(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new re(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},wa=class extends Ve{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new ot(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Xr,Vo=new P,qr=new P,Yr=new P,Zr=new $,Go=new $,Y0=new Pt,Ul=new P,Wo=new P,Nl=new P,cg=new $,md=new $,hg=new $,Zc=class extends ae{constructor(t=new wa){if(super(),this.isSprite=!0,this.type="Sprite",Xr===void 0){Xr=new Bt;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new rr(e,5);Xr.setIndex([0,1,2,0,2,3]),Xr.setAttribute("position",new us(n,3,0,!1)),Xr.setAttribute("uv",new us(n,2,3,!1))}this.geometry=Xr,this.material=t,this.center=new $(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),qr.setFromMatrixScale(this.matrixWorld),Y0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Yr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&qr.multiplyScalar(-Yr.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;Fl(Ul.set(-.5,-.5,0),Yr,o,qr,i,r),Fl(Wo.set(.5,-.5,0),Yr,o,qr,i,r),Fl(Nl.set(.5,.5,0),Yr,o,qr,i,r),cg.set(0,0),md.set(1,0),hg.set(1,1);let a=t.ray.intersectTriangle(Ul,Wo,Nl,!1,Vo);if(a===null&&(Fl(Wo.set(-.5,.5,0),Yr,o,qr,i,r),md.set(0,1),a=t.ray.intersectTriangle(Ul,Nl,Wo,!1,Vo),a===null))return;let l=t.ray.origin.distanceTo(Vo);l<t.near||l>t.far||e.push({distance:l,point:Vo.clone(),uv:ci.getInterpolation(Vo,Ul,Wo,Nl,cg,md,hg,new $),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Fl(s,t,e,n,i,r){Zr.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(Go.x=r*Zr.x-i*Zr.y,Go.y=i*Zr.x+r*Zr.y):Go.copy(Zr),s.copy(t),s.x+=Go.x,s.y+=Go.y,s.applyMatrix4(Y0)}var Ol=new P,ug=new P,$c=class extends ae{constructor(){super(),this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]},isLOD:{value:!0}}),this.autoUpdate=!0}copy(t){super.copy(t,!1);let e=t.levels;for(let n=0,i=e.length;n<i;n++){let r=e[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=t.autoUpdate,this}addLevel(t,e=0,n=0){e=Math.abs(e);let i=this.levels,r;for(r=0;r<i.length&&!(e<i[r].distance);r++);return i.splice(r,0,{distance:e,hysteresis:n,object:t}),this.add(t),this}removeLevel(t){let e=this.levels;for(let n=0;n<e.length;n++)if(e[n].distance===t){let i=e.splice(n,1);return this.remove(i[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(t){let e=this.levels;if(e.length>0){let n,i;for(n=1,i=e.length;n<i;n++){let r=e[n].distance;if(e[n].object.visible&&(r-=r*e[n].hysteresis),t<r)break}return e[n-1].object}return null}raycast(t,e){if(this.levels.length>0){Ol.setFromMatrixPosition(this.matrixWorld);let i=t.ray.origin.distanceTo(Ol);this.getObjectForDistance(i).raycast(t,e)}}update(t){let e=this.levels;if(e.length>1){Ol.setFromMatrixPosition(t.matrixWorld),ug.setFromMatrixPosition(this.matrixWorld);let n=Ol.distanceTo(ug)/t.zoom;e[0].object.visible=!0;let i,r;for(i=1,r=e.length;i<r;i++){let o=e[i].distance;if(e[i].object.visible&&(o-=o*e[i].hysteresis),n>=o)e[i-1].object.visible=!1,e[i].object.visible=!0;else break}for(this._currentLevel=i-1;i<r;i++)e[i].object.visible=!1}}toJSON(t){let e=super.toJSON(t);this.autoUpdate===!1&&(e.object.autoUpdate=!1),e.object.levels=[];let n=this.levels;for(let i=0,r=n.length;i<r;i++){let o=n[i];e.object.levels.push({object:o.object.uuid,distance:o.distance,hysteresis:o.hysteresis})}return e}},dg=new P,fg=new jt,pg=new jt,IS=new P,mg=new Pt,Bl=new P,gd=new He,gg=new Pt,vd=new fi,Jc=class extends zt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Dd,this.bindMatrix=new Pt,this.bindMatrixInverse=new Pt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new qe),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Bl),this.boundingBox.expandByPoint(Bl)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new He),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Bl),this.boundingSphere.expandByPoint(Bl)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gd.copy(this.boundingSphere),gd.applyMatrix4(i),t.ray.intersectsSphere(gd)!==!1&&(gg.copy(i).invert(),vd.copy(t.ray).applyMatrix4(gg),!(this.boundingBox!==null&&vd.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,vd)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new jt,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Dd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===y0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;fg.fromBufferAttribute(i.attributes.skinIndex,t),pg.fromBufferAttribute(i.attributes.skinWeight,t),dg.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=pg.getComponent(r);if(o!==0){let a=fg.getComponent(r);mg.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(IS.copy(dg).applyMatrix4(mg),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},Ea=class extends ae{constructor(){super(),this.isBone=!0,this.type="Bone"}},tn=class extends Ue{constructor(t=null,e=1,n=1,i,r,o,a,l,c=Xe,u=Xe,h,d){super(null,o,a,l,c,u,i,r,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},vg=new Pt,LS=new Pt,Kc=class s{constructor(t=[],e=[]){this.uuid=Ln(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Pt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Pt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:LS;vg.multiplyMatrices(a,e[r]),vg.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new tn(e,t,t,hn,bn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Ea),this.bones.push(o),this.boneInverses.push(new Pt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){let o=e[i];t.bones.push(o.uuid);let a=n[i];t.boneInverses.push(a.toArray())}return t}},ti=class extends re{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},$r=new Pt,xg=new Pt,zl=[],_g=new qe,DS=new Pt,Xo=new zt,qo=new He,ds=class extends zt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ti(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,DS)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new qe),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,$r),_g.copy(t.boundingBox).applyMatrix4($r),this.boundingBox.union(_g)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new He),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,$r),qo.copy(t.boundingSphere).applyMatrix4($r),this.boundingSphere.union(qo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Xo.geometry=this.geometry,Xo.material=this.material,Xo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qo.copy(this.boundingSphere),qo.applyMatrix4(n),t.ray.intersectsSphere(qo)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,$r),xg.multiplyMatrices(n,$r),Xo.matrixWorld=xg,Xo.raycast(t,zl);for(let o=0,a=zl.length;o<a;o++){let l=zl[o];l.instanceId=r,l.object=this,e.push(l)}zl.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ti(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new tn(new Float32Array(i*this.count),i,this.count,Jh,bn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};function xd(s,t){return s-t}function US(s,t){return s.z-t.z}function NS(s,t){return t.z-s.z}var Qd=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,n,i){let r=this.pool,o=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let a=r[this.index];o.push(a),this.index++,a.start=t,a.count=e,a.z=n,a.index=i}reset(){this.list.length=0,this.index=0}},_n=new Pt,FS=new ot(1,1,1),_d=new nr,kl=new qe,Us=new He,Yo=new P,yg=new P,OS=new P,yd=new Qd,Qe=new zt,Hl=[];function BS(s,t,e=0){let n=t.itemSize;if(s.isInterleavedBufferAttribute||s.array.constructor!==t.array.constructor){let i=s.count;for(let r=0;r<i;r++)for(let o=0;o<n;o++)t.setComponent(r+e,o,s.getComponent(r,o))}else t.array.set(s.array,e*n);t.needsUpdate=!0}function Ns(s,t){if(s.constructor!==t.constructor){let e=Math.min(s.length,t.length);for(let n=0;n<e;n++)t[n]=s[n]}else{let e=Math.min(s.length,t.length);t.set(new s.constructor(s.buffer,0,e))}}var jc=class extends zt{get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}constructor(t,e,n=e*2,i){super(new Bt,i),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=t,this._maxVertexCount=e,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(t),this._multiDrawStarts=new Int32Array(t),this._multiDrawCount=0,this._multiDrawInstances=null,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}_initMatricesTexture(){let t=Math.sqrt(this._maxInstanceCount*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4),n=new tn(e,t,t,hn,bn);this._matricesTexture=n}_initIndirectTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Uint32Array(t*t),n=new tn(e,t,t,Xa,ki);this._indirectTexture=n}_initColorsTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Float32Array(t*t*4).fill(1),n=new tn(e,t,t,hn,bn);n.colorSpace=te.workingColorSpace,this._colorsTexture=n}_initializeGeometry(t){let e=this.geometry,n=this._maxVertexCount,i=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in t.attributes){let o=t.getAttribute(r),{array:a,itemSize:l,normalized:c}=o,u=new a.constructor(n*l),h=new re(u,l,c);e.setAttribute(r,h)}if(t.getIndex()!==null){let r=n>65535?new Uint32Array(i):new Uint16Array(i);e.setIndex(new re(r,1))}this._geometryInitialized=!0}}_validateGeometry(t){let e=this.geometry;if(!!t.getIndex()!=!!e.getIndex())throw new Error('BatchedMesh: All geometries must consistently have "index".');for(let n in e.attributes){if(!t.hasAttribute(n))throw new Error(`BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let i=t.getAttribute(n),r=e.getAttribute(n);if(i.itemSize!==r.itemSize||i.normalized!==r.normalized)throw new Error("BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}setCustomSort(t){return this.customSort=t,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qe);let t=this.boundingBox,e=this._instanceInfo;t.makeEmpty();for(let n=0,i=e.length;n<i;n++){if(e[n].active===!1)continue;let r=e[n].geometryIndex;this.getMatrixAt(n,_n),this.getBoundingBoxAt(r,kl).applyMatrix4(_n),t.union(kl)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new He);let t=this.boundingSphere,e=this._instanceInfo;t.makeEmpty();for(let n=0,i=e.length;n<i;n++){if(e[n].active===!1)continue;let r=e[n].geometryIndex;this.getMatrixAt(n,_n),this.getBoundingSphereAt(r,Us).applyMatrix4(_n),t.union(Us)}}addInstance(t){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:t},i=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(xd),i=this._availableInstanceIds.shift(),this._instanceInfo[i]=n):(i=this._instanceInfo.length,this._instanceInfo.push(n));let r=this._matricesTexture;_n.identity().toArray(r.image.data,i*16),r.needsUpdate=!0;let o=this._colorsTexture;return o&&(FS.toArray(o.image.data,i*4),o.needsUpdate=!0),this._visibilityChanged=!0,i}addGeometry(t,e=-1,n=-1){this._initializeGeometry(t),this._validateGeometry(t);let i={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;i.vertexStart=this._nextVertexStart,i.reservedVertexCount=e===-1?t.getAttribute("position").count:e;let o=t.getIndex();if(o!==null&&(i.indexStart=this._nextIndexStart,i.reservedIndexCount=n===-1?o.count:n),i.indexStart!==-1&&i.indexStart+i.reservedIndexCount>this._maxIndexCount||i.vertexStart+i.reservedVertexCount>this._maxVertexCount)throw new Error("BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(xd),l=this._availableGeometryIds.shift(),r[l]=i):(l=this._geometryCount,this._geometryCount++,r.push(i)),this.setGeometryAt(l,t),this._nextIndexStart=i.indexStart+i.reservedIndexCount,this._nextVertexStart=i.vertexStart+i.reservedVertexCount,l}setGeometryAt(t,e){if(t>=this._geometryCount)throw new Error("BatchedMesh: Maximum geometry count reached.");this._validateGeometry(e);let n=this.geometry,i=n.getIndex()!==null,r=n.getIndex(),o=e.getIndex(),a=this._geometryInfo[t];if(i&&o.count>a.reservedIndexCount||e.attributes.position.count>a.reservedVertexCount)throw new Error("BatchedMesh: Reserved space not large enough for provided geometry.");let l=a.vertexStart,c=a.reservedVertexCount;a.vertexCount=e.getAttribute("position").count;for(let u in n.attributes){let h=e.getAttribute(u),d=n.getAttribute(u);BS(h,d,l);let f=h.itemSize;for(let p=h.count,v=c;p<v;p++){let g=l+p;for(let m=0;m<f;m++)d.setComponent(g,m,0)}d.needsUpdate=!0,d.addUpdateRange(l*f,c*f)}if(i){let u=a.indexStart,h=a.reservedIndexCount;a.indexCount=e.getIndex().count;for(let d=0;d<o.count;d++)r.setX(u+d,l+o.getX(d));for(let d=o.count,f=h;d<f;d++)r.setX(u+d,l);r.needsUpdate=!0,r.addUpdateRange(u,a.reservedIndexCount)}return a.start=i?a.indexStart:a.vertexStart,a.count=i?a.indexCount:a.vertexCount,a.boundingBox=null,e.boundingBox!==null&&(a.boundingBox=e.boundingBox.clone()),a.boundingSphere=null,e.boundingSphere!==null&&(a.boundingSphere=e.boundingSphere.clone()),this._visibilityChanged=!0,t}deleteGeometry(t){let e=this._geometryInfo;if(t>=e.length||e[t].active===!1)return this;let n=this._instanceInfo;for(let i=0,r=n.length;i<r;i++)n[i].geometryIndex===t&&this.deleteInstance(i);return e[t].active=!1,this._availableGeometryIds.push(t),this._visibilityChanged=!0,this}deleteInstance(t){let e=this._instanceInfo;return t>=e.length||e[t].active===!1?this:(e[t].active=!1,this._availableInstanceIds.push(t),this._visibilityChanged=!0,this)}optimize(){let t=0,e=0,n=this._geometryInfo,i=n.map((o,a)=>a).sort((o,a)=>n[o].vertexStart-n[a].vertexStart),r=this.geometry;for(let o=0,a=n.length;o<a;o++){let l=i[o],c=n[l];if(c.active!==!1){if(r.index!==null){if(c.indexStart!==e){let{indexStart:u,vertexStart:h,reservedIndexCount:d}=c,f=r.index,p=f.array,v=t-h;for(let g=u;g<u+d;g++)p[g]=p[g]+v;f.array.copyWithin(e,u,u+d),f.addUpdateRange(e,d),c.indexStart=e}e+=c.reservedIndexCount}if(c.vertexStart!==t){let{vertexStart:u,reservedVertexCount:h}=c,d=r.attributes;for(let f in d){let p=d[f],{array:v,itemSize:g}=p;v.copyWithin(t*g,u*g,(u+h)*g),p.addUpdateRange(t*g,h*g)}c.vertexStart=t}t+=c.reservedVertexCount,c.start=r.index?c.indexStart:c.vertexStart,this._nextIndexStart=r.index?c.indexStart+c.reservedIndexCount:0,this._nextVertexStart=c.vertexStart+c.reservedVertexCount}}return this}getBoundingBoxAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[t];if(i.boundingBox===null){let r=new qe,o=n.index,a=n.attributes.position;for(let l=i.start,c=i.start+i.count;l<c;l++){let u=l;o&&(u=o.getX(u)),r.expandByPoint(Yo.fromBufferAttribute(a,u))}i.boundingBox=r}return e.copy(i.boundingBox),e}getBoundingSphereAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[t];if(i.boundingSphere===null){let r=new He;this.getBoundingBoxAt(t,kl),kl.getCenter(r.center);let o=n.index,a=n.attributes.position,l=0;for(let c=i.start,u=i.start+i.count;c<u;c++){let h=c;o&&(h=o.getX(h)),Yo.fromBufferAttribute(a,h),l=Math.max(l,r.center.distanceToSquared(Yo))}r.radius=Math.sqrt(l),i.boundingSphere=r}return e.copy(i.boundingSphere),e}setMatrixAt(t,e){let n=this._instanceInfo,i=this._matricesTexture,r=this._matricesTexture.image.data;return t>=n.length||n[t].active===!1?this:(e.toArray(r,t*16),i.needsUpdate=!0,this)}getMatrixAt(t,e){let n=this._instanceInfo,i=this._matricesTexture.image.data;return t>=n.length||n[t].active===!1?null:e.fromArray(i,t*16)}setColorAt(t,e){this._colorsTexture===null&&this._initColorsTexture();let n=this._colorsTexture,i=this._colorsTexture.image.data,r=this._instanceInfo;return t>=r.length||r[t].active===!1?this:(e.toArray(i,t*4),n.needsUpdate=!0,this)}getColorAt(t,e){let n=this._colorsTexture.image.data,i=this._instanceInfo;return t>=i.length||i[t].active===!1?null:e.fromArray(n,t*4)}setVisibleAt(t,e){let n=this._instanceInfo;return t>=n.length||n[t].active===!1||n[t].visible===e?this:(n[t].visible=e,this._visibilityChanged=!0,this)}getVisibleAt(t){let e=this._instanceInfo;return t>=e.length||e[t].active===!1?!1:e[t].visible}setGeometryIdAt(t,e){let n=this._instanceInfo,i=this._geometryInfo;return t>=n.length||n[t].active===!1||e>=i.length||i[e].active===!1?null:(n[t].geometryIndex=e,this)}getGeometryIdAt(t){let e=this._instanceInfo;return t>=e.length||e[t].active===!1?-1:e[t].geometryIndex}getGeometryRangeAt(t,e={}){if(t<0||t>=this._geometryCount)return null;let n=this._geometryInfo[t];return e.vertexStart=n.vertexStart,e.vertexCount=n.vertexCount,e.reservedVertexCount=n.reservedVertexCount,e.indexStart=n.indexStart,e.indexCount=n.indexCount,e.reservedIndexCount=n.reservedIndexCount,e.start=n.start,e.count=n.count,e}setInstanceCount(t){let e=this._availableInstanceIds,n=this._instanceInfo;for(e.sort(xd);e[e.length-1]===n.length;)n.pop(),e.pop();if(t<n.length)throw new Error(`BatchedMesh: Instance ids outside the range ${t} are being used. Cannot shrink instance count.`);let i=new Int32Array(t),r=new Int32Array(t);Ns(this._multiDrawCounts,i),Ns(this._multiDrawStarts,r),this._multiDrawCounts=i,this._multiDrawStarts=r,this._maxInstanceCount=t;let o=this._indirectTexture,a=this._matricesTexture,l=this._colorsTexture;o.dispose(),this._initIndirectTexture(),Ns(o.image.data,this._indirectTexture.image.data),a.dispose(),this._initMatricesTexture(),Ns(a.image.data,this._matricesTexture.image.data),l&&(l.dispose(),this._initColorsTexture(),Ns(l.image.data,this._colorsTexture.image.data))}setGeometrySize(t,e){let n=[...this._geometryInfo].filter(a=>a.active);if(Math.max(...n.map(a=>a.vertexStart+a.reservedVertexCount))>t)throw new Error(`BatchedMesh: Geometry vertex values are being used outside the range ${e}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(l=>l.indexStart+l.reservedIndexCount))>e)throw new Error(`BatchedMesh: Geometry index values are being used outside the range ${e}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=t,this._maxIndexCount=e,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new Bt,this._initializeGeometry(r));let o=this.geometry;r.index&&Ns(r.index.array,o.index.array);for(let a in r.attributes)Ns(r.attributes[a].array,o.attributes[a].array)}raycast(t,e){let n=this._instanceInfo,i=this._geometryInfo,r=this.matrixWorld,o=this.geometry;Qe.material=this.material,Qe.geometry.index=o.index,Qe.geometry.attributes=o.attributes,Qe.geometry.boundingBox===null&&(Qe.geometry.boundingBox=new qe),Qe.geometry.boundingSphere===null&&(Qe.geometry.boundingSphere=new He);for(let a=0,l=n.length;a<l;a++){if(!n[a].visible||!n[a].active)continue;let c=n[a].geometryIndex,u=i[c];Qe.geometry.setDrawRange(u.start,u.count),this.getMatrixAt(a,Qe.matrixWorld).premultiply(r),this.getBoundingBoxAt(c,Qe.geometry.boundingBox),this.getBoundingSphereAt(c,Qe.geometry.boundingSphere),Qe.raycast(t,Hl);for(let h=0,d=Hl.length;h<d;h++){let f=Hl[h];f.object=this,f.batchId=a,e.push(f)}Hl.length=0}Qe.material=null,Qe.geometry.index=null,Qe.geometry.attributes={},Qe.geometry.setDrawRange(0,1/0)}copy(t){return super.copy(t),this.geometry=t.geometry.clone(),this.perObjectFrustumCulled=t.perObjectFrustumCulled,this.sortObjects=t.sortObjects,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this._geometryInfo=t._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox!==null?e.boundingBox.clone():null,boundingSphere:e.boundingSphere!==null?e.boundingSphere.clone():null})),this._instanceInfo=t._instanceInfo.map(e=>({...e})),this._maxInstanceCount=t._maxInstanceCount,this._maxVertexCount=t._maxVertexCount,this._maxIndexCount=t._maxIndexCount,this._geometryInitialized=t._geometryInitialized,this._geometryCount=t._geometryCount,this._multiDrawCounts=t._multiDrawCounts.slice(),this._multiDrawStarts=t._multiDrawStarts.slice(),this._matricesTexture=t._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=t._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){return this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this}onBeforeRender(t,e,n,i,r){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let o=i.getIndex(),a=o===null?1:o.array.BYTES_PER_ELEMENT,l=this._instanceInfo,c=this._multiDrawStarts,u=this._multiDrawCounts,h=this._geometryInfo,d=this.perObjectFrustumCulled,f=this._indirectTexture,p=f.image.data;d&&(_n.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(this.matrixWorld),_d.setFromProjectionMatrix(_n,t.coordinateSystem));let v=0;if(this.sortObjects){_n.copy(this.matrixWorld).invert(),Yo.setFromMatrixPosition(n.matrixWorld).applyMatrix4(_n),yg.set(0,0,-1).transformDirection(n.matrixWorld).transformDirection(_n);for(let x=0,y=l.length;x<y;x++)if(l[x].visible&&l[x].active){let _=l[x].geometryIndex;this.getMatrixAt(x,_n),this.getBoundingSphereAt(_,Us).applyMatrix4(_n);let E=!1;if(d&&(E=!_d.intersectsSphere(Us)),!E){let w=h[_],S=OS.subVectors(Us.center,Yo).dot(yg);yd.push(w.start,w.count,S,x)}}let g=yd.list,m=this.customSort;m===null?g.sort(r.transparent?NS:US):m.call(this,g,n);for(let x=0,y=g.length;x<y;x++){let _=g[x];c[v]=_.start*a,u[v]=_.count,p[v]=_.index,v++}yd.reset()}else for(let g=0,m=l.length;g<m;g++)if(l[g].visible&&l[g].active){let x=l[g].geometryIndex,y=!1;if(d&&(this.getMatrixAt(g,_n),this.getBoundingSphereAt(x,Us).applyMatrix4(_n),y=!_d.intersectsSphere(Us)),!y){let _=h[x];c[v]=_.start*a,u[v]=_.count,p[v]=g,v++}}f.needsUpdate=!0,this._multiDrawCount=v,this._visibilityChanged=!1}onBeforeShadow(t,e,n,i,r,o){this.onBeforeRender(t,null,i,r,o)}},Ye=class extends Ve{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new ot(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Qc=new P,th=new P,Mg=new Pt,Zo=new fi,Vl=new He,Md=new P,bg=new P,pi=class extends ae{constructor(t=new Bt,e=new Ye){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Qc.fromBufferAttribute(e,i-1),th.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Qc.distanceTo(th);t.setAttribute("lineDistance",new ft(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Vl.copy(n.boundingSphere),Vl.applyMatrix4(i),Vl.radius+=r,t.ray.intersectsSphere(Vl)===!1)return;Mg.copy(i).invert(),Zo.copy(t.ray).applyMatrix4(Mg);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let v=f,g=p-1;v<g;v+=c){let m=u.getX(v),x=u.getX(v+1),y=Gl(this,t,Zo,l,m,x);y&&e.push(y)}if(this.isLineLoop){let v=u.getX(p-1),g=u.getX(f),m=Gl(this,t,Zo,l,v,g);m&&e.push(m)}}else{let f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let v=f,g=p-1;v<g;v+=c){let m=Gl(this,t,Zo,l,v,v+1);m&&e.push(m)}if(this.isLineLoop){let v=Gl(this,t,Zo,l,p-1,f);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Gl(s,t,e,n,i,r){let o=s.geometry.attributes.position;if(Qc.fromBufferAttribute(o,i),th.fromBufferAttribute(o,r),e.distanceSqToSegment(Qc,th,Md,bg)>n)return;Md.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(Md);if(!(l<t.near||l>t.far))return{distance:l,point:bg.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}var Sg=new P,wg=new P,Wn=class extends pi{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)Sg.fromBufferAttribute(e,i),wg.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Sg.distanceTo(wg);t.setAttribute("lineDistance",new ft(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},eh=class extends pi{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},Ta=class extends Ve{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new ot(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Eg=new Pt,tf=new fi,Wl=new He,Xl=new P,nh=class extends ae{constructor(t=new Bt,e=new Ta){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Wl.copy(n.boundingSphere),Wl.applyMatrix4(i),Wl.radius+=r,t.ray.intersectsSphere(Wl)===!1)return;Eg.copy(i).invert(),tf.copy(t.ray).applyMatrix4(Eg);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=d,v=f;p<v;p++){let g=c.getX(p);Xl.fromBufferAttribute(h,g),Tg(Xl,g,l,i,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let p=d,v=f;p<v;p++)Xl.fromBufferAttribute(h,p),Tg(Xl,p,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Tg(s,t,e,n,i,r,o){let a=tf.distanceSqToPoint(s);if(a<e){let l=new P;tf.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ef=class extends Ue{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isVideoTexture=!0,this.minFilter=o!==void 0?o:ye,this.magFilter=r!==void 0?r:ye,this.generateMipmaps=!1;let u=this;function h(){u.needsUpdate=!0,t.requestVideoFrameCallback(h)}"requestVideoFrameCallback"in t&&t.requestVideoFrameCallback(h)}clone(){return new this.constructor(this.image).copy(this)}update(){let t=this.image;"requestVideoFrameCallback"in t===!1&&t.readyState>=t.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}},nf=class extends Ue{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=Xe,this.minFilter=Xe,this.generateMipmaps=!1,this.needsUpdate=!0}},lo=class extends Ue{constructor(t,e,n,i,r,o,a,l,c,u,h,d){super(null,o,a,l,c,u,i,r,h,d),this.isCompressedTexture=!0,this.image={width:e,height:n},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}},sf=class extends lo{constructor(t,e,n,i,r,o){super(t,e,n,r,o),this.isCompressedArrayTexture=!0,this.image.depth=i,this.wrapR=Vn,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},rf=class extends lo{constructor(t,e,n){super(void 0,t[0].width,t[0].height,e,n,Bi),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=t}},mi=class extends Ue{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},en=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let u=n[i],d=n[i+1]-u,f=(o-u)/d;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new $:new P);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new P,i=[],r=[],o=[],a=new P,l=new Pt;for(let f=0;f<=t;f++){let p=f/t;i[f]=this.getTangentAt(p,new P)}r[0]=new P,o[0]=new P;let c=Number.MAX_VALUE,u=Math.abs(i[0].x),h=Math.abs(i[0].y),d=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Ee(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(Ee(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},co=class extends en{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new $){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ih=class extends co{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function fp(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let d=(o-r)/c-(a-r)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+h)+(l-a)/h;d*=u,f*=u,i(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+n*a}}}var ql=new P,bd=new fp,Sd=new fp,wd=new fp,ho=class extends en{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new P){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=i[(a-1)%r]:(ql.subVectors(i[0],i[1]).add(i[0]),c=ql);let h=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?u=i[(a+2)%r]:(ql.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=ql),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(h),f),v=Math.pow(h.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(u),f);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),bd.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,p,v,g),Sd.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,p,v,g),wd.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,p,v,g)}else this.curveType==="catmullrom"&&(bd.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),Sd.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),wd.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(bd.calc(l),Sd.calc(l),wd.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new P().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ag(s,t,e,n,i){let r=(n-t)*.5,o=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*s+e}function zS(s,t){let e=1-s;return e*e*t}function kS(s,t){return 2*(1-s)*s*t}function HS(s,t){return s*s*t}function aa(s,t,e,n){return zS(s,t)+kS(s,e)+HS(s,n)}function VS(s,t){let e=1-s;return e*e*e*t}function GS(s,t){let e=1-s;return 3*e*e*s*t}function WS(s,t){return 3*(1-s)*s*s*t}function XS(s,t){return s*s*s*t}function la(s,t,e,n,i){return VS(s,t)+GS(s,e)+WS(s,n)+XS(s,i)}var Aa=class extends en{constructor(t=new $,e=new $,n=new $,i=new $){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new $){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(la(t,i.x,r.x,o.x,a.x),la(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},sh=class extends en{constructor(t=new P,e=new P,n=new P,i=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new P){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(la(t,i.x,r.x,o.x,a.x),la(t,i.y,r.y,o.y,a.y),la(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ca=class extends en{constructor(t=new $,e=new $){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new $){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new $){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},rh=class extends en{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ra=class extends en{constructor(t=new $,e=new $,n=new $){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new $){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(aa(t,i.x,r.x,o.x),aa(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Pa=class extends en{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(aa(t,i.x,r.x,o.x),aa(t,i.y,r.y,o.y),aa(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ia=class extends en{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new $){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],u=i[o>i.length-2?i.length-1:o+1],h=i[o>i.length-3?i.length-1:o+2];return n.set(Ag(a,l.x,c.x,u.x,h.x),Ag(a,l.y,c.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new $().fromArray(i))}return this}},oh=Object.freeze({__proto__:null,ArcCurve:ih,CatmullRomCurve3:ho,CubicBezierCurve:Aa,CubicBezierCurve3:sh,EllipseCurve:co,LineCurve:Ca,LineCurve3:rh,QuadraticBezierCurve:Ra,QuadraticBezierCurve3:Pa,SplineCurve:Ia}),ah=class extends en{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new oh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new oh[i.type]().fromJSON(i))}return this}},or=class extends ah{constructor(t){super(),this.type="Path",this.currentPoint=new $,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ca(this.currentPoint.clone(),new $(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new Ra(this.currentPoint.clone(),new $(t,e),new $(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){let a=new Aa(this.currentPoint.clone(),new $(t,e),new $(n,i),new $(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ia(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,i,r,o,a,l),this}absellipse(t,e,n,i,r,o,a,l){let c=new co(t,e,n,i,r,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ar=class s extends Bt{constructor(t=[new $(0,-.5),new $(.5,0),new $(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Ee(i,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/e,h=new P,d=new $,f=new P,p=new P,v=new P,g=0,m=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:g=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,f.x=m*1,f.y=-g,f.z=m*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:g=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(p)}for(let x=0;x<=e;x++){let y=n+x*u*i,_=Math.sin(y),E=Math.cos(y);for(let w=0;w<=t.length-1;w++){h.x=t[w].x*_,h.y=t[w].y,h.z=t[w].x*E,o.push(h.x,h.y,h.z),d.x=x/e,d.y=w/(t.length-1),a.push(d.x,d.y);let S=l[3*w+0]*_,T=l[3*w+1],M=l[3*w+0]*E;c.push(S,T,M)}}for(let x=0;x<e;x++)for(let y=0;y<t.length-1;y++){let _=y+x*t.length,E=_,w=_+t.length,S=_+t.length+1,T=_+1;r.push(E,w,T),r.push(S,T,w)}this.setIndex(r),this.setAttribute("position",new ft(o,3)),this.setAttribute("uv",new ft(a,2)),this.setAttribute("normal",new ft(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}},lh=class s extends ar{constructor(t=1,e=1,n=4,i=8){let r=new or;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:i}}static fromJSON(t){return new s(t.radius,t.length,t.capSegments,t.radialSegments)}},ch=class s extends Bt{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new P,u=new $;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=e;h++,d+=3){let f=n+h/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[d]/t+1)/2,u.y=(o[d+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new ft(o,3)),this.setAttribute("normal",new ft(a,3)),this.setAttribute("uv",new ft(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},fn=class s extends Bt{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let u=[],h=[],d=[],f=[],p=0,v=[],g=n/2,m=0;x(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new ft(h,3)),this.setAttribute("normal",new ft(d,3)),this.setAttribute("uv",new ft(f,2));function x(){let _=new P,E=new P,w=0,S=(e-t)/n;for(let T=0;T<=r;T++){let M=[],b=T/r,R=b*(e-t)+t;for(let F=0;F<=i;F++){let N=F/i,H=N*l+a,q=Math.sin(H),V=Math.cos(H);E.x=R*q,E.y=-b*n+g,E.z=R*V,h.push(E.x,E.y,E.z),_.set(q,S,V).normalize(),d.push(_.x,_.y,_.z),f.push(N,1-b),M.push(p++)}v.push(M)}for(let T=0;T<i;T++)for(let M=0;M<r;M++){let b=v[M][T],R=v[M+1][T],F=v[M+1][T+1],N=v[M][T+1];(t>0||M!==0)&&(u.push(b,R,N),w+=3),(e>0||M!==r-1)&&(u.push(R,F,N),w+=3)}c.addGroup(m,w,0),m+=w}function y(_){let E=p,w=new $,S=new P,T=0,M=_===!0?t:e,b=_===!0?1:-1;for(let F=1;F<=i;F++)h.push(0,g*b,0),d.push(0,b,0),f.push(.5,.5),p++;let R=p;for(let F=0;F<=i;F++){let H=F/i*l+a,q=Math.cos(H),V=Math.sin(H);S.x=M*V,S.y=g*b,S.z=M*q,h.push(S.x,S.y,S.z),d.push(0,b,0),w.x=q*.5+.5,w.y=V*.5*b+.5,f.push(w.x,w.y),p++}for(let F=0;F<i;F++){let N=E+F,H=R+F;_===!0?u.push(H,H+1,N):u.push(H+1,H,N),T+=3}c.addGroup(m,T,_===!0?1:2),m+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},hh=class s extends fn{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},fs=class s extends Bt{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],o=[];a(i),c(n),u(),this.setAttribute("position",new ft(r,3)),this.setAttribute("normal",new ft(r.slice(),3)),this.setAttribute("uv",new ft(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let y=new P,_=new P,E=new P;for(let w=0;w<e.length;w+=3)f(e[w+0],y),f(e[w+1],_),f(e[w+2],E),l(y,_,E,x)}function l(x,y,_,E){let w=E+1,S=[];for(let T=0;T<=w;T++){S[T]=[];let M=x.clone().lerp(_,T/w),b=y.clone().lerp(_,T/w),R=w-T;for(let F=0;F<=R;F++)F===0&&T===w?S[T][F]=M:S[T][F]=M.clone().lerp(b,F/R)}for(let T=0;T<w;T++)for(let M=0;M<2*(w-T)-1;M++){let b=Math.floor(M/2);M%2===0?(d(S[T][b+1]),d(S[T+1][b]),d(S[T][b])):(d(S[T][b+1]),d(S[T+1][b+1]),d(S[T+1][b]))}}function c(x){let y=new P;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(x),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function u(){let x=new P;for(let y=0;y<r.length;y+=3){x.x=r[y+0],x.y=r[y+1],x.z=r[y+2];let _=g(x)/2/Math.PI+.5,E=m(x)/Math.PI+.5;o.push(_,1-E)}p(),h()}function h(){for(let x=0;x<o.length;x+=6){let y=o[x+0],_=o[x+2],E=o[x+4],w=Math.max(y,_,E),S=Math.min(y,_,E);w>.9&&S<.1&&(y<.2&&(o[x+0]+=1),_<.2&&(o[x+2]+=1),E<.2&&(o[x+4]+=1))}}function d(x){r.push(x.x,x.y,x.z)}function f(x,y){let _=x*3;y.x=t[_+0],y.y=t[_+1],y.z=t[_+2]}function p(){let x=new P,y=new P,_=new P,E=new P,w=new $,S=new $,T=new $;for(let M=0,b=0;M<r.length;M+=9,b+=6){x.set(r[M+0],r[M+1],r[M+2]),y.set(r[M+3],r[M+4],r[M+5]),_.set(r[M+6],r[M+7],r[M+8]),w.set(o[b+0],o[b+1]),S.set(o[b+2],o[b+3]),T.set(o[b+4],o[b+5]),E.copy(x).add(y).add(_).divideScalar(3);let R=g(E);v(w,b+0,x,R),v(S,b+2,y,R),v(T,b+4,_,R)}}function v(x,y,_,E){E<0&&x.x===1&&(o[y]=x.x-1),_.x===0&&_.z===0&&(o[y]=E/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.details)}},uh=class s extends fs{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Yl=new P,Zl=new P,Ed=new P,$l=new ci,dh=class extends Bt{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let i=Math.pow(10,4),r=Math.cos($s*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],u=["a","b","c"],h=new Array(3),d={},f=[];for(let p=0;p<l;p+=3){o?(c[0]=o.getX(p),c[1]=o.getX(p+1),c[2]=o.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);let{a:v,b:g,c:m}=$l;if(v.fromBufferAttribute(a,c[0]),g.fromBufferAttribute(a,c[1]),m.fromBufferAttribute(a,c[2]),$l.getNormal(Ed),h[0]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,h[1]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,h[2]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let x=0;x<3;x++){let y=(x+1)%3,_=h[x],E=h[y],w=$l[u[x]],S=$l[u[y]],T=`${_}_${E}`,M=`${E}_${_}`;M in d&&d[M]?(Ed.dot(d[M].normal)<=r&&(f.push(w.x,w.y,w.z),f.push(S.x,S.y,S.z)),d[M]=null):T in d||(d[T]={index0:c[x],index1:c[y],normal:Ed.clone()})}}for(let p in d)if(d[p]){let{index0:v,index1:g}=d[p];Yl.fromBufferAttribute(a,v),Zl.fromBufferAttribute(a,g),f.push(Yl.x,Yl.y,Yl.z),f.push(Zl.x,Zl.y,Zl.z)}this.setAttribute("position",new ft(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},un=class extends or{constructor(t){super(t),this.uuid=Ln(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new or().fromJSON(i))}return this}},qS={triangulate:function(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=Z0(s,0,i,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,u,h,d,f;if(n&&(r=KS(s,t,r,e)),s.length>80*e){a=c=s[0],l=u=s[1];for(let p=e;p<i;p+=e)h=s[p],d=s[p+1],h<a&&(a=h),d<l&&(l=d),h>c&&(c=h),d>u&&(u=d);f=Math.max(c-a,u-l),f=f!==0?32767/f:0}return La(r,o,e,a,l,f,0),o}};function Z0(s,t,e,n,i){let r,o;if(i===lw(s,t,e,n)>0)for(r=t;r<e;r+=n)o=Cg(r,s[r],s[r+1],o);else for(r=e-n;r>=t;r-=n)o=Cg(r,s[r],s[r+1],o);return o&&nu(o,o.next)&&(Ua(o),o=o.next),o}function lr(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(nu(e,e.next)||Me(e.prev,e,e.next)===0)){if(Ua(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function La(s,t,e,n,i,r,o){if(!s)return;!o&&r&&nw(s,n,i,r);let a=s,l,c;for(;s.prev!==s.next;){if(l=s.prev,c=s.next,r?ZS(s,n,i,r):YS(s)){t.push(l.i/e|0),t.push(s.i/e|0),t.push(c.i/e|0),Ua(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=$S(lr(s),t,e),La(s,t,e,n,i,r,2)):o===2&&JS(s,t,e,n,i,r):La(lr(s),t,e,n,i,r,1);break}}}function YS(s){let t=s.prev,e=s,n=s.next;if(Me(t,e,n)>=0)return!1;let i=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,u=i<r?i<o?i:o:r<o?r:o,h=a<l?a<c?a:c:l<c?l:c,d=i>r?i>o?i:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c,p=n.next;for(;p!==t;){if(p.x>=u&&p.x<=d&&p.y>=h&&p.y<=f&&Qr(i,a,r,l,o,c,p.x,p.y)&&Me(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function ZS(s,t,e,n){let i=s.prev,r=s,o=s.next;if(Me(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,u=i.y,h=r.y,d=o.y,f=a<l?a<c?a:c:l<c?l:c,p=u<h?u<d?u:d:h<d?h:d,v=a>l?a>c?a:c:l>c?l:c,g=u>h?u>d?u:d:h>d?h:d,m=of(f,p,t,e,n),x=of(v,g,t,e,n),y=s.prevZ,_=s.nextZ;for(;y&&y.z>=m&&_&&_.z<=x;){if(y.x>=f&&y.x<=v&&y.y>=p&&y.y<=g&&y!==i&&y!==o&&Qr(a,u,l,h,c,d,y.x,y.y)&&Me(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=f&&_.x<=v&&_.y>=p&&_.y<=g&&_!==i&&_!==o&&Qr(a,u,l,h,c,d,_.x,_.y)&&Me(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=m;){if(y.x>=f&&y.x<=v&&y.y>=p&&y.y<=g&&y!==i&&y!==o&&Qr(a,u,l,h,c,d,y.x,y.y)&&Me(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=x;){if(_.x>=f&&_.x<=v&&_.y>=p&&_.y<=g&&_!==i&&_!==o&&Qr(a,u,l,h,c,d,_.x,_.y)&&Me(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function $S(s,t,e){let n=s;do{let i=n.prev,r=n.next.next;!nu(i,r)&&$0(i,n,n.next,r)&&Da(i,r)&&Da(r,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Ua(n),Ua(n.next),n=s=r),n=n.next}while(n!==s);return lr(n)}function JS(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&rw(o,a)){let l=J0(o,a);o=lr(o,o.next),l=lr(l,l.next),La(o,t,e,n,i,r,0),La(l,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function KS(s,t,e,n){let i=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:s.length,c=Z0(s,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(sw(c));for(i.sort(jS),r=0;r<i.length;r++)e=QS(i[r],e);return e}function jS(s,t){return s.x-t.x}function QS(s,t){let e=tw(s,t);if(!e)return t;let n=J0(e,s);return lr(n,n.next),lr(e,e.next)}function tw(s,t){let e=t,n=-1/0,i,r=s.x,o=s.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,i=e.x<e.next.x?e:e.next,d===r))return i}e=e.next}while(e!==t);if(!i)return null;let a=i,l=i.x,c=i.y,u=1/0,h;e=i;do r>=e.x&&e.x>=l&&r!==e.x&&Qr(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(h=Math.abs(o-e.y)/(r-e.x),Da(e,s)&&(h<u||h===u&&(e.x>i.x||e.x===i.x&&ew(i,e)))&&(i=e,u=h)),e=e.next;while(e!==a);return i}function ew(s,t){return Me(s.prev,s,t.prev)<0&&Me(t.next,s,s.next)<0}function nw(s,t,e,n){let i=s;do i.z===0&&(i.z=of(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,iw(i)}function iw(s){let t,e,n,i,r,o,a,l,c=1;do{for(e=s,s=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,a--):(i=n,n=n.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;e=n}r.nextZ=null,c*=2}while(o>1);return s}function of(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function sw(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Qr(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function rw(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!ow(s,t)&&(Da(s,t)&&Da(t,s)&&aw(s,t)&&(Me(s.prev,s,t.prev)||Me(s,t.prev,t))||nu(s,t)&&Me(s.prev,s,s.next)>0&&Me(t.prev,t,t.next)>0)}function Me(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function nu(s,t){return s.x===t.x&&s.y===t.y}function $0(s,t,e,n){let i=Kl(Me(s,t,e)),r=Kl(Me(s,t,n)),o=Kl(Me(e,n,s)),a=Kl(Me(e,n,t));return!!(i!==r&&o!==a||i===0&&Jl(s,e,t)||r===0&&Jl(s,n,t)||o===0&&Jl(e,s,n)||a===0&&Jl(e,t,n))}function Jl(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Kl(s){return s>0?1:s<0?-1:0}function ow(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&$0(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Da(s,t){return Me(s.prev,s,s.next)<0?Me(s,t,s.next)>=0&&Me(s,s.prev,t)>=0:Me(s,t,s.prev)<0||Me(s,s.next,t)<0}function aw(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function J0(s,t){let e=new af(s.i,s.x,s.y),n=new af(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Cg(s,t,e,n){let i=new af(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ua(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function af(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function lw(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var ui=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];Rg(t),Pg(n,t);let o=t.length;e.forEach(Rg);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,Pg(n,e[l]);let a=qS.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Rg(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Pg(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var gi=class s extends Bt{constructor(t=new un([new $(.5,.5),new $(-.5,.5),new $(-.5,-.5),new $(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new ft(i,3)),this.setAttribute("uv",new ft(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:cw,y,_=!1,E,w,S,T;m&&(y=m.getSpacedPoints(u),_=!0,d=!1,E=m.computeFrenetFrames(u,!1),w=new P,S=new P,T=new P),d||(g=0,f=0,p=0,v=0);let M=a.extractPoints(c),b=M.shape,R=M.holes;if(!ui.isClockWise(b)){b=b.reverse();for(let nt=0,at=R.length;nt<at;nt++){let D=R[nt];ui.isClockWise(D)&&(R[nt]=D.reverse())}}let N=ui.triangulateShape(b,R),H=b;for(let nt=0,at=R.length;nt<at;nt++){let D=R[nt];b=b.concat(D)}function q(nt,at,D){return at||console.error("THREE.ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(at,D)}let V=b.length,et=N.length;function L(nt,at,D){let wt,ct,Mt,pt=nt.x-at.x,kt=nt.y-at.y,Et=D.x-nt.x,I=D.y-nt.y,A=pt*pt+kt*kt,G=pt*I-kt*Et;if(Math.abs(G)>Number.EPSILON){let Q=Math.sqrt(A),rt=Math.sqrt(Et*Et+I*I),tt=at.x-kt/Q,Rt=at.y+pt/Q,gt=D.x-I/rt,bt=D.y+Et/rt,Qt=((gt-tt)*I-(bt-Rt)*Et)/(pt*I-kt*Et);wt=tt+pt*Qt-nt.x,ct=Rt+kt*Qt-nt.y;let ht=wt*wt+ct*ct;if(ht<=2)return new $(wt,ct);Mt=Math.sqrt(ht/2)}else{let Q=!1;pt>Number.EPSILON?Et>Number.EPSILON&&(Q=!0):pt<-Number.EPSILON?Et<-Number.EPSILON&&(Q=!0):Math.sign(kt)===Math.sign(I)&&(Q=!0),Q?(wt=-kt,ct=pt,Mt=Math.sqrt(A)):(wt=pt,ct=kt,Mt=Math.sqrt(A/2))}return new $(wt/Mt,ct/Mt)}let k=[];for(let nt=0,at=H.length,D=at-1,wt=nt+1;nt<at;nt++,D++,wt++)D===at&&(D=0),wt===at&&(wt=0),k[nt]=L(H[nt],H[D],H[wt]);let X=[],J,ut=k.concat();for(let nt=0,at=R.length;nt<at;nt++){let D=R[nt];J=[];for(let wt=0,ct=D.length,Mt=ct-1,pt=wt+1;wt<ct;wt++,Mt++,pt++)Mt===ct&&(Mt=0),pt===ct&&(pt=0),J[wt]=L(D[wt],D[Mt],D[pt]);X.push(J),ut=ut.concat(J)}for(let nt=0;nt<g;nt++){let at=nt/g,D=f*Math.cos(at*Math.PI/2),wt=p*Math.sin(at*Math.PI/2)+v;for(let ct=0,Mt=H.length;ct<Mt;ct++){let pt=q(H[ct],k[ct],wt);lt(pt.x,pt.y,-D)}for(let ct=0,Mt=R.length;ct<Mt;ct++){let pt=R[ct];J=X[ct];for(let kt=0,Et=pt.length;kt<Et;kt++){let I=q(pt[kt],J[kt],wt);lt(I.x,I.y,-D)}}}let Nt=p+v;for(let nt=0;nt<V;nt++){let at=d?q(b[nt],ut[nt],Nt):b[nt];_?(S.copy(E.normals[0]).multiplyScalar(at.x),w.copy(E.binormals[0]).multiplyScalar(at.y),T.copy(y[0]).add(S).add(w),lt(T.x,T.y,T.z)):lt(at.x,at.y,0)}for(let nt=1;nt<=u;nt++)for(let at=0;at<V;at++){let D=d?q(b[at],ut[at],Nt):b[at];_?(S.copy(E.normals[nt]).multiplyScalar(D.x),w.copy(E.binormals[nt]).multiplyScalar(D.y),T.copy(y[nt]).add(S).add(w),lt(T.x,T.y,T.z)):lt(D.x,D.y,h/u*nt)}for(let nt=g-1;nt>=0;nt--){let at=nt/g,D=f*Math.cos(at*Math.PI/2),wt=p*Math.sin(at*Math.PI/2)+v;for(let ct=0,Mt=H.length;ct<Mt;ct++){let pt=q(H[ct],k[ct],wt);lt(pt.x,pt.y,h+D)}for(let ct=0,Mt=R.length;ct<Mt;ct++){let pt=R[ct];J=X[ct];for(let kt=0,Et=pt.length;kt<Et;kt++){let I=q(pt[kt],J[kt],wt);_?lt(I.x,I.y+y[u-1].y,y[u-1].x+D):lt(I.x,I.y,h+D)}}}W(),j();function W(){let nt=i.length/3;if(d){let at=0,D=V*at;for(let wt=0;wt<et;wt++){let ct=N[wt];Ct(ct[2]+D,ct[1]+D,ct[0]+D)}at=u+g*2,D=V*at;for(let wt=0;wt<et;wt++){let ct=N[wt];Ct(ct[0]+D,ct[1]+D,ct[2]+D)}}else{for(let at=0;at<et;at++){let D=N[at];Ct(D[2],D[1],D[0])}for(let at=0;at<et;at++){let D=N[at];Ct(D[0]+V*u,D[1]+V*u,D[2]+V*u)}}n.addGroup(nt,i.length/3-nt,0)}function j(){let nt=i.length/3,at=0;xt(H,at),at+=H.length;for(let D=0,wt=R.length;D<wt;D++){let ct=R[D];xt(ct,at),at+=ct.length}n.addGroup(nt,i.length/3-nt,1)}function xt(nt,at){let D=nt.length;for(;--D>=0;){let wt=D,ct=D-1;ct<0&&(ct=nt.length-1);for(let Mt=0,pt=u+g*2;Mt<pt;Mt++){let kt=V*Mt,Et=V*(Mt+1),I=at+wt+kt,A=at+ct+kt,G=at+ct+Et,Q=at+wt+Et;Ot(I,A,G,Q)}}}function lt(nt,at,D){l.push(nt),l.push(at),l.push(D)}function Ct(nt,at,D){Ut(nt),Ut(at),Ut(D);let wt=i.length/3,ct=x.generateTopUV(n,i,wt-3,wt-2,wt-1);Wt(ct[0]),Wt(ct[1]),Wt(ct[2])}function Ot(nt,at,D,wt){Ut(nt),Ut(at),Ut(wt),Ut(at),Ut(D),Ut(wt);let ct=i.length/3,Mt=x.generateSideWallUV(n,i,ct-6,ct-3,ct-2,ct-1);Wt(Mt[0]),Wt(Mt[1]),Wt(Mt[3]),Wt(Mt[1]),Wt(Mt[2]),Wt(Mt[3])}function Ut(nt){i.push(l[nt*3+0]),i.push(l[nt*3+1]),i.push(l[nt*3+2])}function Wt(nt){r.push(nt.x),r.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return hw(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new oh[i.type]().fromJSON(i)),new s(n,t.options)}},cw={generateTopUV:function(s,t,e,n,i){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],u=t[i*3+1];return[new $(r,o),new $(a,l),new $(c,u)]},generateSideWallUV:function(s,t,e,n,i,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],h=t[n*3+2],d=t[i*3],f=t[i*3+1],p=t[i*3+2],v=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new $(o,1-l),new $(c,1-h),new $(d,1-p),new $(v,1-m)]:[new $(a,1-l),new $(u,1-h),new $(f,1-p),new $(g,1-m)]}};function hw(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var fh=class s extends fs{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Na=class s extends fs{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},ph=class s extends Bt{constructor(t=.5,e=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],l=[],c=[],u=[],h=t,d=(e-t)/i,f=new P,p=new $;for(let v=0;v<=i;v++){for(let g=0;g<=n;g++){let m=r+g/n*o;f.x=h*Math.cos(m),f.y=h*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,u.push(p.x,p.y)}h+=d}for(let v=0;v<i;v++){let g=v*(n+1);for(let m=0;m<n;m++){let x=m+g,y=x,_=x+n+1,E=x+n+2,w=x+1;a.push(y,_,w),a.push(_,E,w)}}this.setIndex(a),this.setAttribute("position",new ft(l,3)),this.setAttribute("normal",new ft(c,3)),this.setAttribute("uv",new ft(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},mh=class s extends Bt{constructor(t=new un([new $(0,.5),new $(-.5,-.5),new $(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new ft(i,3)),this.setAttribute("normal",new ft(r,3)),this.setAttribute("uv",new ft(o,2));function c(u){let h=i.length/3,d=u.extractPoints(e),f=d.shape,p=d.holes;ui.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,m=p.length;g<m;g++){let x=p[g];ui.isClockWise(x)===!0&&(p[g]=x.reverse())}let v=ui.triangulateShape(f,p);for(let g=0,m=p.length;g<m;g++){let x=p[g];f=f.concat(x)}for(let g=0,m=f.length;g<m;g++){let x=f[g];i.push(x.x,x.y,0),r.push(0,0,1),o.push(x.x,x.y)}for(let g=0,m=v.length;g<m;g++){let x=v[g],y=x[0]+h,_=x[1]+h,E=x[2]+h;n.push(y,_,E),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return uw(e,t)}static fromJSON(t,e){let n=[];for(let i=0,r=t.shapes.length;i<r;i++){let o=e[t.shapes[i]];n.push(o)}return new s(n,t.curveSegments)}};function uw(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){let i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}var nn=class s extends Bt{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new P,d=new P,f=[],p=[],v=[],g=[];for(let m=0;m<=n;m++){let x=[],y=m/n,_=0;m===0&&o===0?_=.5/e:m===n&&l===Math.PI&&(_=-.5/e);for(let E=0;E<=e;E++){let w=E/e;h.x=-t*Math.cos(i+w*r)*Math.sin(o+y*a),h.y=t*Math.cos(o+y*a),h.z=t*Math.sin(i+w*r)*Math.sin(o+y*a),p.push(h.x,h.y,h.z),d.copy(h).normalize(),v.push(d.x,d.y,d.z),g.push(w+_,1-y),x.push(c++)}u.push(x)}for(let m=0;m<n;m++)for(let x=0;x<e;x++){let y=u[m][x+1],_=u[m][x],E=u[m+1][x],w=u[m+1][x+1];(m!==0||o>0)&&f.push(y,_,w),(m!==n-1||l<Math.PI)&&f.push(_,E,w)}this.setIndex(f),this.setAttribute("position",new ft(p,3)),this.setAttribute("normal",new ft(v,3)),this.setAttribute("uv",new ft(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},gh=class s extends fs{constructor(t=1,e=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],i=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,i,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},vh=class s extends Bt{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],l=[],c=[],u=new P,h=new P,d=new P;for(let f=0;f<=n;f++)for(let p=0;p<=i;p++){let v=p/i*r,g=f/n*Math.PI*2;h.x=(t+e*Math.cos(g))*Math.cos(v),h.y=(t+e*Math.cos(g))*Math.sin(v),h.z=e*Math.sin(g),a.push(h.x,h.y,h.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),d.subVectors(h,u).normalize(),l.push(d.x,d.y,d.z),c.push(p/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let p=1;p<=i;p++){let v=(i+1)*f+p-1,g=(i+1)*(f-1)+p-1,m=(i+1)*(f-1)+p,x=(i+1)*f+p;o.push(v,g,x),o.push(g,m,x)}this.setIndex(o),this.setAttribute("position",new ft(a,3)),this.setAttribute("normal",new ft(l,3)),this.setAttribute("uv",new ft(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},xh=class s extends Bt{constructor(t=1,e=.4,n=64,i=8,r=2,o=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:n,radialSegments:i,p:r,q:o},n=Math.floor(n),i=Math.floor(i);let a=[],l=[],c=[],u=[],h=new P,d=new P,f=new P,p=new P,v=new P,g=new P,m=new P;for(let y=0;y<=n;++y){let _=y/n*r*Math.PI*2;x(_,r,o,t,f),x(_+.01,r,o,t,p),g.subVectors(p,f),m.addVectors(p,f),v.crossVectors(g,m),m.crossVectors(v,g),v.normalize(),m.normalize();for(let E=0;E<=i;++E){let w=E/i*Math.PI*2,S=-e*Math.cos(w),T=e*Math.sin(w);h.x=f.x+(S*m.x+T*v.x),h.y=f.y+(S*m.y+T*v.y),h.z=f.z+(S*m.z+T*v.z),l.push(h.x,h.y,h.z),d.subVectors(h,f).normalize(),c.push(d.x,d.y,d.z),u.push(y/n),u.push(E/i)}}for(let y=1;y<=n;y++)for(let _=1;_<=i;_++){let E=(i+1)*(y-1)+(_-1),w=(i+1)*y+(_-1),S=(i+1)*y+_,T=(i+1)*(y-1)+_;a.push(E,w,T),a.push(w,S,T)}this.setIndex(a),this.setAttribute("position",new ft(l,3)),this.setAttribute("normal",new ft(c,3)),this.setAttribute("uv",new ft(u,2));function x(y,_,E,w,S){let T=Math.cos(y),M=Math.sin(y),b=E/_*y,R=Math.cos(b);S.x=w*(2+R)*.5*T,S.y=w*(2+R)*M*.5,S.z=w*Math.sin(b)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}},cr=class s extends Bt{constructor(t=new Pa(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new P,l=new P,c=new $,u=new P,h=[],d=[],f=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new ft(h,3)),this.setAttribute("normal",new ft(d,3)),this.setAttribute("uv",new ft(f,2));function v(){for(let y=0;y<e;y++)g(y);g(r===!1?e:0),x(),m()}function g(y){u=t.getPointAt(y/e,u);let _=o.normals[y],E=o.binormals[y];for(let w=0;w<=i;w++){let S=w/i*Math.PI*2,T=Math.sin(S),M=-Math.cos(S);l.x=M*_.x+T*E.x,l.y=M*_.y+T*E.y,l.z=M*_.z+T*E.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,h.push(a.x,a.y,a.z)}}function m(){for(let y=1;y<=e;y++)for(let _=1;_<=i;_++){let E=(i+1)*(y-1)+(_-1),w=(i+1)*y+(_-1),S=(i+1)*y+_,T=(i+1)*(y-1)+_;p.push(E,w,T),p.push(w,S,T)}}function x(){for(let y=0;y<=e;y++)for(let _=0;_<=i;_++)c.x=y/e,c.y=_/i,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new oh[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},_h=class extends Bt{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,i=new P,r=new P;if(t.index!==null){let o=t.attributes.position,a=t.index,l=t.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let c=0,u=l.length;c<u;++c){let h=l[c],d=h.start,f=h.count;for(let p=d,v=d+f;p<v;p+=3)for(let g=0;g<3;g++){let m=a.getX(p+g),x=a.getX(p+(g+1)%3);i.fromBufferAttribute(o,m),r.fromBufferAttribute(o,x),Ig(i,r,n)===!0&&(e.push(i.x,i.y,i.z),e.push(r.x,r.y,r.z))}}}else{let o=t.attributes.position;for(let a=0,l=o.count/3;a<l;a++)for(let c=0;c<3;c++){let u=3*a+c,h=3*a+(c+1)%3;i.fromBufferAttribute(o,u),r.fromBufferAttribute(o,h),Ig(i,r,n)===!0&&(e.push(i.x,i.y,i.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new ft(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function Ig(s,t,e){let n=`${s.x},${s.y},${s.z}-${t.x},${t.y},${t.z}`,i=`${t.x},${t.y},${t.z}-${s.x},${s.y},${s.z}`;return e.has(n)===!0||e.has(i)===!0?!1:(e.add(n),e.add(i),!0)}var Lg=Object.freeze({__proto__:null,BoxGeometry:tr,CapsuleGeometry:lh,CircleGeometry:ch,ConeGeometry:hh,CylinderGeometry:fn,DodecahedronGeometry:uh,EdgesGeometry:dh,ExtrudeGeometry:gi,IcosahedronGeometry:fh,LatheGeometry:ar,OctahedronGeometry:Na,PlaneGeometry:Sn,PolyhedronGeometry:fs,RingGeometry:ph,ShapeGeometry:mh,SphereGeometry:nn,TetrahedronGeometry:gh,TorusGeometry:vh,TorusKnotGeometry:xh,TubeGeometry:cr,WireframeGeometry:_h}),yh=class extends Ve{static get type(){return"ShadowMaterial"}constructor(t){super(),this.isShadowMaterial=!0,this.color=new ot(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}},uo=class extends ee{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}},vi=class extends Ve{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xs,this.normalScale=new $(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Hi=class extends vi{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new $(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ee(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ot(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ot(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ot(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},Mh=class extends Ve{static get type(){return"MeshPhongMaterial"}constructor(t){super(),this.isMeshPhongMaterial=!0,this.color=new ot(16777215),this.specular=new ot(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xs,this.normalScale=new $(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=Wa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},bh=class extends Ve{static get type(){return"MeshToonMaterial"}constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.color=new ot(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xs,this.normalScale=new $(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Sh=class extends Ve{static get type(){return"MeshNormalMaterial"}constructor(t){super(),this.isMeshNormalMaterial=!0,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xs,this.normalScale=new $(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}},wh=class extends Ve{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xs,this.normalScale=new $(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=Wa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Eh=class extends Ve{static get type(){return"MeshMatcapMaterial"}constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.color=new ot(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xs,this.normalScale=new $(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.flatShading=t.flatShading,this.fog=t.fog,this}},Th=class extends Ye{static get type(){return"LineDashedMaterial"}constructor(t){super(),this.isLineDashedMaterial=!0,this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}};function qs(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function K0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function j0(s){function t(i,r){return s[i]-s[r]}let e=s.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function lf(s,t,e){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=e[r]*t;for(let l=0;l!==t;++l)i[o++]=s[a+l]}return i}function pp(s,t,e,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(t.push(r.time),e.push.apply(e,o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(t.push(r.time),o.toArray(e,e.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(t.push(r.time),e.push(o)),r=s[i++];while(r!==void 0)}function dw(s,t,e,n,i=30){let r=s.clone();r.name=t;let o=[];for(let l=0;l<r.tracks.length;++l){let c=r.tracks[l],u=c.getValueSize(),h=[],d=[];for(let f=0;f<c.times.length;++f){let p=c.times[f]*i;if(!(p<e||p>=n)){h.push(c.times[f]);for(let v=0;v<u;++v)d.push(c.values[f*u+v])}}h.length!==0&&(c.times=qs(h,c.times.constructor),c.values=qs(d,c.values.constructor),o.push(c))}r.tracks=o;let a=1/0;for(let l=0;l<r.tracks.length;++l)a>r.tracks[l].times[0]&&(a=r.tracks[l].times[0]);for(let l=0;l<r.tracks.length;++l)r.tracks[l].shift(-1*a);return r.resetDuration(),r}function fw(s,t=0,e=s,n=30){n<=0&&(n=30);let i=e.tracks.length,r=t/n;for(let o=0;o<i;++o){let a=e.tracks[o],l=a.ValueTypeName;if(l==="bool"||l==="string")continue;let c=s.tracks.find(function(m){return m.name===a.name&&m.ValueTypeName===l});if(c===void 0)continue;let u=0,h=a.getValueSize();a.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(u=h/3);let d=0,f=c.getValueSize();c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(d=f/3);let p=a.times.length-1,v;if(r<=a.times[0]){let m=u,x=h-u;v=a.values.slice(m,x)}else if(r>=a.times[p]){let m=p*h+u,x=m+h-u;v=a.values.slice(m,x)}else{let m=a.createInterpolant(),x=u,y=h-u;m.evaluate(r),v=m.resultBuffer.slice(x,y)}l==="quaternion"&&new ie().fromArray(v).normalize().conjugate().toArray(v);let g=c.times.length;for(let m=0;m<g;++m){let x=m*f+d;if(l==="quaternion")ie.multiplyQuaternionsFlat(c.values,x,v,0,c.values,x);else{let y=f-d*2;for(let _=0;_<y;++_)c.values[x+_]-=v[_]}}}return s.blendMode=cp,s}var pw={convertArray:qs,isTypedArray:K0,getKeyframeOrder:j0,sortedArray:lf,flattenJSON:pp,subclip:dw,makeClipAdditive:fw},hr=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];t:{e:{let o;n:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break e}o=e.length;break n}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break e}o=n,n=0;break n}break t}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ah=class extends hr{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ws,endingEnd:Ws}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Xs:r=t,a=2*e-n;break;case fa:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Xs:o=t,l=2*n-e;break;case fa:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-e)/(i-e),v=p*p,g=v*p,m=-d*g+2*d*v-d*p,x=(1+d)*g+(-1.5-2*d)*v+(-.5+d)*p+1,y=(-1-f)*g+(1.5+f)*v+.5*p,_=f*g-f*v;for(let E=0;E!==a;++E)r[E]=m*o[u+E]+x*o[c+E]+y*o[l+E]+_*o[h+E];return r}},Fa=class extends hr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(n-e)/(i-e),h=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*h+o[l+d]*u;return r}},Ch=class extends hr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Un=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=qs(e,this.TimeBufferType),this.values=qs(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:qs(t.times,Array),values:qs(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ch(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Fa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ah(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case da:e=this.InterpolantFactoryMethodDiscrete;break;case kc:e=this.InterpolantFactoryMethodLinear;break;case rc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return da;case this.InterpolantFactoryMethodLinear:return kc;case this.InterpolantFactoryMethodSmooth:return rc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&K0(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===rc,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(i)l=!0;else{let h=a*n,d=h-n,f=h+n;for(let p=0;p!==n;++p){let v=e[h+p];if(v!==e[d+p]||v!==e[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let h=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[h+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};Un.prototype.TimeBufferType=Float32Array;Un.prototype.ValueBufferType=Float32Array;Un.prototype.DefaultInterpolation=kc;var Vi=class extends Un{constructor(t,e,n){super(t,e,n)}};Vi.prototype.ValueTypeName="bool";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=da;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var Oa=class extends Un{};Oa.prototype.ValueTypeName="color";var ur=class extends Un{};ur.prototype.ValueTypeName="number";var Rh=class extends hr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let u=c+a;c!==u;c+=4)ie.slerpFlat(r,0,o,c-a,o,c,l);return r}},dr=class extends Un{InterpolantFactoryMethodLinear(t){return new Rh(this.times,this.values,this.getValueSize(),t)}};dr.prototype.ValueTypeName="quaternion";dr.prototype.InterpolantFactoryMethodSmooth=void 0;var Gi=class extends Un{constructor(t,e,n){super(t,e,n)}};Gi.prototype.ValueTypeName="string";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=da;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var fr=class extends Un{};fr.prototype.ValueTypeName="vector";var pr=class{constructor(t="",e=-1,n=[],i=Qh){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=Ln(),this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,i=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(gw(n[o]).scale(i));let r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r}static toJSON(t){let e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let r=0,o=n.length;r!==o;++r)e.push(Un.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(t,e,n,i){let r=e.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=j0(l);l=lf(l,1,u),c=lf(c,1,u),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new ur(".morphTargetInfluences["+e[a].name+"]",l,c).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=t.length;a<l;a++){let c=t[a],u=c.name.match(r);if(u&&u.length>1){let h=u[1],d=i[h];d||(i[h]=d=[]),d.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],e,n));return o}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,d,f,p,v){if(f.length!==0){let g=[],m=[];pp(f,g,m,p),g.length!==0&&v.push(new h(d,g,m))}},i=[],r=t.name||"default",o=t.fps||30,a=t.blendMode,l=t.length||-1,c=t.hierarchy||[];for(let h=0;h<c.length;h++){let d=c[h].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},p;for(p=0;p<d.length;p++)if(d[p].morphTargets)for(let v=0;v<d[p].morphTargets.length;v++)f[d[p].morphTargets[v]]=-1;for(let v in f){let g=[],m=[];for(let x=0;x!==d[p].morphTargets.length;++x){let y=d[p];g.push(y.time),m.push(y.morphTarget===v?1:0)}i.push(new ur(".morphTargetInfluence["+v+"]",g,m))}l=f.length*o}else{let f=".bones["+e[h].name+"]";n(fr,f+".position",d,"pos",i),n(dr,f+".quaternion",d,"rot",i),n(fr,f+".scale",d,"scl",i)}}return i.length===0?null:new this(r,l,i,a)}resetDuration(){let t=this.tracks,e=0;for(let n=0,i=t.length;n!==i;++n){let r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function mw(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ur;case"vector":case"vector2":case"vector3":case"vector4":return fr;case"color":return Oa;case"quaternion":return dr;case"bool":case"boolean":return Vi;case"string":return Gi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function gw(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=mw(s.type);if(s.times===void 0){let e=[],n=[];pp(s.keys,e,n,"value"),s.times=e,s.values=n}return t.parse!==void 0?t.parse(s):new t(s.name,s.times,s.values,s.interpolation)}var Ni={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},Ba=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],p=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null}}},Q0=new Ba,sn=class{constructor(t){this.manager=t!==void 0?t:Q0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};sn.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ii={},cf=class extends Error{constructor(t,e){super(t),this.response=e}},ei=class extends sn{constructor(t){super(t)}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=Ni.get(t);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(Ii[t]!==void 0){Ii[t].push({onLoad:e,onProgress:n,onError:i});return}Ii[t]=[],Ii[t].push({onLoad:e,onProgress:n,onError:i});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=Ii[t],h=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,v=0,g=new ReadableStream({start(m){x();function x(){h.read().then(({done:y,value:_})=>{if(y)m.close();else{v+=_.byteLength;let E=new ProgressEvent("progress",{lengthComputable:p,loaded:v,total:f});for(let w=0,S=u.length;w<S;w++){let T=u[w];T.onProgress&&T.onProgress(E)}m.enqueue(_),x()}},y=>{m.error(y)})}}});return new Response(g)}else throw new cf(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a===void 0)return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{Ni.add(t,c);let u=Ii[t];delete Ii[t];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onLoad&&f.onLoad(c)}}).catch(c=>{let u=Ii[t];if(u===void 0)throw this.manager.itemError(t),c;delete Ii[t];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onError&&f.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}},hf=class extends sn{constructor(t){super(t)}load(t,e,n,i){let r=this,o=new ei(this.manager);o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(t,function(a){try{e(r.parse(JSON.parse(a)))}catch(l){i?i(l):console.error(l),r.manager.itemError(t)}},n,i)}parse(t){let e=[];for(let n=0;n<t.length;n++){let i=pr.parse(t[n]);e.push(i)}return e}},uf=class extends sn{constructor(t){super(t)}load(t,e,n,i){let r=this,o=[],a=new lo,l=new ei(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(r.withCredentials);let c=0;function u(h){l.load(t[h],function(d){let f=r.parse(d,!0);o[h]={width:f.width,height:f.height,format:f.format,mipmaps:f.mipmaps},c+=1,c===6&&(f.mipmapCount===1&&(a.minFilter=ye),a.image=o,a.format=f.format,a.needsUpdate=!0,e&&e(a))},n,i)}if(Array.isArray(t))for(let h=0,d=t.length;h<d;++h)u(h);else l.load(t,function(h){let d=r.parse(h,!0);if(d.isCubemap){let f=d.mipmaps.length/d.mipmapCount;for(let p=0;p<f;p++){o[p]={mipmaps:[]};for(let v=0;v<d.mipmapCount;v++)o[p].mipmaps.push(d.mipmaps[p*d.mipmapCount+v]),o[p].format=d.format,o[p].width=d.width,o[p].height=d.height}a.image=o}else a.image.width=d.width,a.image.height=d.height,a.mipmaps=d.mipmaps;d.mipmapCount===1&&(a.minFilter=ye),a.format=d.format,a.needsUpdate=!0,e&&e(a)},n,i);return a}},mr=class extends sn{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Ni.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=ga("img");function l(){u(),Ni.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(h){u(),i&&i(h),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}},df=class extends sn{constructor(t){super(t)}load(t,e,n,i){let r=new er;r.colorSpace=ke;let o=new mr(this.manager);o.setCrossOrigin(this.crossOrigin),o.setPath(this.path);let a=0;function l(c){o.load(t[c],function(u){r.images[c]=u,a++,a===6&&(r.needsUpdate=!0,e&&e(r))},void 0,i)}for(let c=0;c<t.length;++c)l(c);return r}},ff=class extends sn{constructor(t){super(t)}load(t,e,n,i){let r=this,o=new tn,a=new ei(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(r.withCredentials),a.load(t,function(l){let c;try{c=r.parse(l)}catch(u){if(i!==void 0)i(u);else{console.error(u);return}}c.image!==void 0?o.image=c.image:c.data!==void 0&&(o.image.width=c.width,o.image.height=c.height,o.image.data=c.data),o.wrapS=c.wrapS!==void 0?c.wrapS:Vn,o.wrapT=c.wrapT!==void 0?c.wrapT:Vn,o.magFilter=c.magFilter!==void 0?c.magFilter:ye,o.minFilter=c.minFilter!==void 0?c.minFilter:ye,o.anisotropy=c.anisotropy!==void 0?c.anisotropy:1,c.colorSpace!==void 0&&(o.colorSpace=c.colorSpace),c.flipY!==void 0&&(o.flipY=c.flipY),c.format!==void 0&&(o.format=c.format),c.type!==void 0&&(o.type=c.type),c.mipmaps!==void 0&&(o.mipmaps=c.mipmaps,o.minFilter=Mn),c.mipmapCount===1&&(o.minFilter=ye),c.generateMipmaps!==void 0&&(o.generateMipmaps=c.generateMipmaps),o.needsUpdate=!0,e&&e(o,c)},n,i),o}},pf=class extends sn{constructor(t){super(t)}load(t,e,n,i){let r=new Ue,o=new mr(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}},xi=class extends ae{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ot(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},fo=class extends xi{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ae.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ot(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Td=new Pt,Dg=new P,Ug=new P,za=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new $(512,512),this.map=null,this.mapPass=null,this.matrix=new Pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new nr,this._frameExtents=new $(1,1),this._viewportCount=1,this._viewports=[new jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Dg.setFromMatrixPosition(t.matrixWorld),e.position.copy(Dg),Ug.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ug),e.updateMatrixWorld(),Td.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Td),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Td)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},mf=class extends za{constructor(){super(new Ae(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=io*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},po=class extends xi{constructor(t,e,n=0,i=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ae.DEFAULT_UP),this.updateMatrix(),this.target=new ae,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new mf}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Ng=new Pt,$o=new P,Ad=new P,gf=class extends za{constructor(){super(new Ae(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new $(4,2),this._viewportCount=6,this._viewports=[new jt(2,1,1,1),new jt(0,1,1,1),new jt(3,1,1,1),new jt(1,1,1,1),new jt(3,0,1,1),new jt(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),$o.setFromMatrixPosition(t.matrixWorld),n.position.copy($o),Ad.copy(n.position),Ad.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ad),n.updateMatrixWorld(),i.makeTranslation(-$o.x,-$o.y,-$o.z),Ng.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ng)}},Ph=class extends xi{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new gf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},vf=class extends za{constructor(){super(new hs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},gr=class extends xi{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ae.DEFAULT_UP),this.updateMatrix(),this.target=new ae,this.shadow=new vf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Ih=class extends xi{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}},Lh=class extends xi{constructor(t,e,n=10,i=10){super(t,e),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=i}get power(){return this.intensity*this.width*this.height*Math.PI}set power(t){this.intensity=t/(this.width*this.height*Math.PI)}copy(t){return super.copy(t),this.width=t.width,this.height=t.height,this}toJSON(t){let e=super.toJSON(t);return e.object.width=this.width,e.object.height=this.height,e}},Dh=class{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let t=0;t<9;t++)this.coefficients.push(new P)}set(t){for(let e=0;e<9;e++)this.coefficients[e].copy(t[e]);return this}zero(){for(let t=0;t<9;t++)this.coefficients[t].set(0,0,0);return this}getAt(t,e){let n=t.x,i=t.y,r=t.z,o=this.coefficients;return e.copy(o[0]).multiplyScalar(.282095),e.addScaledVector(o[1],.488603*i),e.addScaledVector(o[2],.488603*r),e.addScaledVector(o[3],.488603*n),e.addScaledVector(o[4],1.092548*(n*i)),e.addScaledVector(o[5],1.092548*(i*r)),e.addScaledVector(o[6],.315392*(3*r*r-1)),e.addScaledVector(o[7],1.092548*(n*r)),e.addScaledVector(o[8],.546274*(n*n-i*i)),e}getIrradianceAt(t,e){let n=t.x,i=t.y,r=t.z,o=this.coefficients;return e.copy(o[0]).multiplyScalar(.886227),e.addScaledVector(o[1],2*.511664*i),e.addScaledVector(o[2],2*.511664*r),e.addScaledVector(o[3],2*.511664*n),e.addScaledVector(o[4],2*.429043*n*i),e.addScaledVector(o[5],2*.429043*i*r),e.addScaledVector(o[6],.743125*r*r-.247708),e.addScaledVector(o[7],2*.429043*n*r),e.addScaledVector(o[8],.429043*(n*n-i*i)),e}add(t){for(let e=0;e<9;e++)this.coefficients[e].add(t.coefficients[e]);return this}addScaledSH(t,e){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(t.coefficients[n],e);return this}scale(t){for(let e=0;e<9;e++)this.coefficients[e].multiplyScalar(t);return this}lerp(t,e){for(let n=0;n<9;n++)this.coefficients[n].lerp(t.coefficients[n],e);return this}equals(t){for(let e=0;e<9;e++)if(!this.coefficients[e].equals(t.coefficients[e]))return!1;return!0}copy(t){return this.set(t.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(t,e=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].fromArray(t,e+i*3);return this}toArray(t=[],e=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].toArray(t,e+i*3);return t}static getBasisAt(t,e){let n=t.x,i=t.y,r=t.z;e[0]=.282095,e[1]=.488603*i,e[2]=.488603*r,e[3]=.488603*n,e[4]=1.092548*n*i,e[5]=1.092548*i*r,e[6]=.315392*(3*r*r-1),e[7]=1.092548*n*r,e[8]=.546274*(n*n-i*i)}},Uh=class extends xi{constructor(t=new Dh,e=1){super(void 0,e),this.isLightProbe=!0,this.sh=t}copy(t){return super.copy(t),this.sh.copy(t.sh),this}fromJSON(t){return this.intensity=t.intensity,this.sh.fromArray(t.sh),this}toJSON(t){let e=super.toJSON(t);return e.object.sh=this.sh.toArray(),e}},Nh=class s extends sn{constructor(t){super(t),this.textures={}}load(t,e,n,i){let r=this,o=new ei(r.manager);o.setPath(r.path),o.setRequestHeader(r.requestHeader),o.setWithCredentials(r.withCredentials),o.load(t,function(a){try{e(r.parse(JSON.parse(a)))}catch(l){i?i(l):console.error(l),r.manager.itemError(t)}},n,i)}parse(t){let e=this.textures;function n(r){return e[r]===void 0&&console.warn("THREE.MaterialLoader: Undefined texture",r),e[r]}let i=this.createMaterialFromType(t.type);if(t.uuid!==void 0&&(i.uuid=t.uuid),t.name!==void 0&&(i.name=t.name),t.color!==void 0&&i.color!==void 0&&i.color.setHex(t.color),t.roughness!==void 0&&(i.roughness=t.roughness),t.metalness!==void 0&&(i.metalness=t.metalness),t.sheen!==void 0&&(i.sheen=t.sheen),t.sheenColor!==void 0&&(i.sheenColor=new ot().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(i.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&i.emissive!==void 0&&i.emissive.setHex(t.emissive),t.specular!==void 0&&i.specular!==void 0&&i.specular.setHex(t.specular),t.specularIntensity!==void 0&&(i.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&i.specularColor!==void 0&&i.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(i.shininess=t.shininess),t.clearcoat!==void 0&&(i.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(i.dispersion=t.dispersion),t.iridescence!==void 0&&(i.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(i.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(i.transmission=t.transmission),t.thickness!==void 0&&(i.thickness=t.thickness),t.attenuationDistance!==void 0&&(i.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&i.attenuationColor!==void 0&&i.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(i.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(i.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(i.fog=t.fog),t.flatShading!==void 0&&(i.flatShading=t.flatShading),t.blending!==void 0&&(i.blending=t.blending),t.combine!==void 0&&(i.combine=t.combine),t.side!==void 0&&(i.side=t.side),t.shadowSide!==void 0&&(i.shadowSide=t.shadowSide),t.opacity!==void 0&&(i.opacity=t.opacity),t.transparent!==void 0&&(i.transparent=t.transparent),t.alphaTest!==void 0&&(i.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(i.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(i.depthFunc=t.depthFunc),t.depthTest!==void 0&&(i.depthTest=t.depthTest),t.depthWrite!==void 0&&(i.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(i.colorWrite=t.colorWrite),t.blendSrc!==void 0&&(i.blendSrc=t.blendSrc),t.blendDst!==void 0&&(i.blendDst=t.blendDst),t.blendEquation!==void 0&&(i.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(i.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(i.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(i.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&i.blendColor!==void 0&&i.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(i.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(i.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(i.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(i.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(i.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(i.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(i.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(i.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(i.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(i.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(i.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(i.rotation=t.rotation),t.linewidth!==void 0&&(i.linewidth=t.linewidth),t.dashSize!==void 0&&(i.dashSize=t.dashSize),t.gapSize!==void 0&&(i.gapSize=t.gapSize),t.scale!==void 0&&(i.scale=t.scale),t.polygonOffset!==void 0&&(i.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(i.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(i.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(i.dithering=t.dithering),t.alphaToCoverage!==void 0&&(i.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(i.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(i.forceSinglePass=t.forceSinglePass),t.visible!==void 0&&(i.visible=t.visible),t.toneMapped!==void 0&&(i.toneMapped=t.toneMapped),t.userData!==void 0&&(i.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?i.vertexColors=t.vertexColors>0:i.vertexColors=t.vertexColors),t.uniforms!==void 0)for(let r in t.uniforms){let o=t.uniforms[r];switch(i.uniforms[r]={},o.type){case"t":i.uniforms[r].value=n(o.value);break;case"c":i.uniforms[r].value=new ot().setHex(o.value);break;case"v2":i.uniforms[r].value=new $().fromArray(o.value);break;case"v3":i.uniforms[r].value=new P().fromArray(o.value);break;case"v4":i.uniforms[r].value=new jt().fromArray(o.value);break;case"m3":i.uniforms[r].value=new Yt().fromArray(o.value);break;case"m4":i.uniforms[r].value=new Pt().fromArray(o.value);break;default:i.uniforms[r].value=o.value}}if(t.defines!==void 0&&(i.defines=t.defines),t.vertexShader!==void 0&&(i.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(i.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(i.glslVersion=t.glslVersion),t.extensions!==void 0)for(let r in t.extensions)i.extensions[r]=t.extensions[r];if(t.lights!==void 0&&(i.lights=t.lights),t.clipping!==void 0&&(i.clipping=t.clipping),t.size!==void 0&&(i.size=t.size),t.sizeAttenuation!==void 0&&(i.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(i.map=n(t.map)),t.matcap!==void 0&&(i.matcap=n(t.matcap)),t.alphaMap!==void 0&&(i.alphaMap=n(t.alphaMap)),t.bumpMap!==void 0&&(i.bumpMap=n(t.bumpMap)),t.bumpScale!==void 0&&(i.bumpScale=t.bumpScale),t.normalMap!==void 0&&(i.normalMap=n(t.normalMap)),t.normalMapType!==void 0&&(i.normalMapType=t.normalMapType),t.normalScale!==void 0){let r=t.normalScale;Array.isArray(r)===!1&&(r=[r,r]),i.normalScale=new $().fromArray(r)}return t.displacementMap!==void 0&&(i.displacementMap=n(t.displacementMap)),t.displacementScale!==void 0&&(i.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(i.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(i.roughnessMap=n(t.roughnessMap)),t.metalnessMap!==void 0&&(i.metalnessMap=n(t.metalnessMap)),t.emissiveMap!==void 0&&(i.emissiveMap=n(t.emissiveMap)),t.emissiveIntensity!==void 0&&(i.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(i.specularMap=n(t.specularMap)),t.specularIntensityMap!==void 0&&(i.specularIntensityMap=n(t.specularIntensityMap)),t.specularColorMap!==void 0&&(i.specularColorMap=n(t.specularColorMap)),t.envMap!==void 0&&(i.envMap=n(t.envMap)),t.envMapRotation!==void 0&&i.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(i.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(i.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(i.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(i.lightMap=n(t.lightMap)),t.lightMapIntensity!==void 0&&(i.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(i.aoMap=n(t.aoMap)),t.aoMapIntensity!==void 0&&(i.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(i.gradientMap=n(t.gradientMap)),t.clearcoatMap!==void 0&&(i.clearcoatMap=n(t.clearcoatMap)),t.clearcoatRoughnessMap!==void 0&&(i.clearcoatRoughnessMap=n(t.clearcoatRoughnessMap)),t.clearcoatNormalMap!==void 0&&(i.clearcoatNormalMap=n(t.clearcoatNormalMap)),t.clearcoatNormalScale!==void 0&&(i.clearcoatNormalScale=new $().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(i.iridescenceMap=n(t.iridescenceMap)),t.iridescenceThicknessMap!==void 0&&(i.iridescenceThicknessMap=n(t.iridescenceThicknessMap)),t.transmissionMap!==void 0&&(i.transmissionMap=n(t.transmissionMap)),t.thicknessMap!==void 0&&(i.thicknessMap=n(t.thicknessMap)),t.anisotropyMap!==void 0&&(i.anisotropyMap=n(t.anisotropyMap)),t.sheenColorMap!==void 0&&(i.sheenColorMap=n(t.sheenColorMap)),t.sheenRoughnessMap!==void 0&&(i.sheenRoughnessMap=n(t.sheenRoughnessMap)),i}setTextures(t){return this.textures=t,this}createMaterialFromType(t){return s.createMaterialFromType(t)}static createMaterialFromType(t){let e={ShadowMaterial:yh,SpriteMaterial:wa,RawShaderMaterial:uo,ShaderMaterial:ee,PointsMaterial:Ta,MeshPhysicalMaterial:Hi,MeshStandardMaterial:vi,MeshPhongMaterial:Mh,MeshToonMaterial:bh,MeshNormalMaterial:Sh,MeshLambertMaterial:wh,MeshDepthMaterial:Ma,MeshDistanceMaterial:ba,MeshBasicMaterial:Ge,MeshMatcapMaterial:Eh,LineDashedMaterial:Th,LineBasicMaterial:Ye,Material:Ve};return new e[t]}},ka=class{static decodeText(t){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(t);let e="";for(let n=0,i=t.length;n<i;n++)e+=String.fromCharCode(t[n]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}},Fh=class extends Bt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},Oh=class extends sn{constructor(t){super(t)}load(t,e,n,i){let r=this,o=new ei(r.manager);o.setPath(r.path),o.setRequestHeader(r.requestHeader),o.setWithCredentials(r.withCredentials),o.load(t,function(a){try{e(r.parse(JSON.parse(a)))}catch(l){i?i(l):console.error(l),r.manager.itemError(t)}},n,i)}parse(t){let e={},n={};function i(f,p){if(e[p]!==void 0)return e[p];let g=f.interleavedBuffers[p],m=r(f,g.buffer),x=Kr(g.type,m),y=new rr(x,g.stride);return y.uuid=g.uuid,e[p]=y,y}function r(f,p){if(n[p]!==void 0)return n[p];let g=f.arrayBuffers[p],m=new Uint32Array(g).buffer;return n[p]=m,m}let o=t.isInstancedBufferGeometry?new Fh:new Bt,a=t.data.index;if(a!==void 0){let f=Kr(a.type,a.array);o.setIndex(new re(f,1))}let l=t.data.attributes;for(let f in l){let p=l[f],v;if(p.isInterleavedBufferAttribute){let g=i(t.data,p.data);v=new us(g,p.itemSize,p.offset,p.normalized)}else{let g=Kr(p.type,p.array),m=p.isInstancedBufferAttribute?ti:re;v=new m(g,p.itemSize,p.normalized)}p.name!==void 0&&(v.name=p.name),p.usage!==void 0&&v.setUsage(p.usage),o.setAttribute(f,v)}let c=t.data.morphAttributes;if(c)for(let f in c){let p=c[f],v=[];for(let g=0,m=p.length;g<m;g++){let x=p[g],y;if(x.isInterleavedBufferAttribute){let _=i(t.data,x.data);y=new us(_,x.itemSize,x.offset,x.normalized)}else{let _=Kr(x.type,x.array);y=new re(_,x.itemSize,x.normalized)}x.name!==void 0&&(y.name=x.name),v.push(y)}o.morphAttributes[f]=v}t.data.morphTargetsRelative&&(o.morphTargetsRelative=!0);let h=t.data.groups||t.data.drawcalls||t.data.offsets;if(h!==void 0)for(let f=0,p=h.length;f!==p;++f){let v=h[f];o.addGroup(v.start,v.count,v.materialIndex)}let d=t.data.boundingSphere;if(d!==void 0){let f=new P;d.center!==void 0&&f.fromArray(d.center),o.boundingSphere=new He(f,d.radius)}return t.name&&(o.name=t.name),t.userData&&(o.userData=t.userData),o}},xf=class extends sn{constructor(t){super(t)}load(t,e,n,i){let r=this,o=this.path===""?ka.extractUrlBase(t):this.path;this.resourcePath=this.resourcePath||o;let a=new ei(this.manager);a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(t,function(l){let c=null;try{c=JSON.parse(l)}catch(h){i!==void 0&&i(h),console.error("THREE:ObjectLoader: Can't parse "+t+".",h.message);return}let u=c.metadata;if(u===void 0||u.type===void 0||u.type.toLowerCase()==="geometry"){i!==void 0&&i(new Error("THREE.ObjectLoader: Can't load "+t)),console.error("THREE.ObjectLoader: Can't load "+t);return}r.parse(c,e)},n,i)}async loadAsync(t,e){let n=this,i=this.path===""?ka.extractUrlBase(t):this.path;this.resourcePath=this.resourcePath||i;let r=new ei(this.manager);r.setPath(this.path),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials);let o=await r.loadAsync(t,e),a=JSON.parse(o),l=a.metadata;if(l===void 0||l.type===void 0||l.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+t);return await n.parseAsync(a)}parse(t,e){let n=this.parseAnimations(t.animations),i=this.parseShapes(t.shapes),r=this.parseGeometries(t.geometries,i),o=this.parseImages(t.images,function(){e!==void 0&&e(c)}),a=this.parseTextures(t.textures,o),l=this.parseMaterials(t.materials,a),c=this.parseObject(t.object,r,l,a,n),u=this.parseSkeletons(t.skeletons,c);if(this.bindSkeletons(c,u),this.bindLightTargets(c),e!==void 0){let h=!1;for(let d in o)if(o[d].data instanceof HTMLImageElement){h=!0;break}h===!1&&e(c)}return c}async parseAsync(t){let e=this.parseAnimations(t.animations),n=this.parseShapes(t.shapes),i=this.parseGeometries(t.geometries,n),r=await this.parseImagesAsync(t.images),o=this.parseTextures(t.textures,r),a=this.parseMaterials(t.materials,o),l=this.parseObject(t.object,i,a,o,e),c=this.parseSkeletons(t.skeletons,l);return this.bindSkeletons(l,c),this.bindLightTargets(l),l}parseShapes(t){let e={};if(t!==void 0)for(let n=0,i=t.length;n<i;n++){let r=new un().fromJSON(t[n]);e[r.uuid]=r}return e}parseSkeletons(t,e){let n={},i={};if(e.traverse(function(r){r.isBone&&(i[r.uuid]=r)}),t!==void 0)for(let r=0,o=t.length;r<o;r++){let a=new Kc().fromJSON(t[r],i);n[a.uuid]=a}return n}parseGeometries(t,e){let n={};if(t!==void 0){let i=new Oh;for(let r=0,o=t.length;r<o;r++){let a,l=t[r];switch(l.type){case"BufferGeometry":case"InstancedBufferGeometry":a=i.parse(l);break;default:l.type in Lg?a=Lg[l.type].fromJSON(l,e):console.warn(`THREE.ObjectLoader: Unsupported geometry type "${l.type}"`)}a.uuid=l.uuid,l.name!==void 0&&(a.name=l.name),l.userData!==void 0&&(a.userData=l.userData),n[l.uuid]=a}}return n}parseMaterials(t,e){let n={},i={};if(t!==void 0){let r=new Nh;r.setTextures(e);for(let o=0,a=t.length;o<a;o++){let l=t[o];n[l.uuid]===void 0&&(n[l.uuid]=r.parse(l)),i[l.uuid]=n[l.uuid]}}return i}parseAnimations(t){let e={};if(t!==void 0)for(let n=0;n<t.length;n++){let i=t[n],r=pr.parse(i);e[r.uuid]=r}return e}parseImages(t,e){let n=this,i={},r;function o(l){return n.manager.itemStart(l),r.load(l,function(){n.manager.itemEnd(l)},void 0,function(){n.manager.itemError(l),n.manager.itemEnd(l)})}function a(l){if(typeof l=="string"){let c=l,u=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(c)?c:n.resourcePath+c;return o(u)}else return l.data?{data:Kr(l.type,l.data),width:l.width,height:l.height}:null}if(t!==void 0&&t.length>0){let l=new Ba(e);r=new mr(l),r.setCrossOrigin(this.crossOrigin);for(let c=0,u=t.length;c<u;c++){let h=t[c],d=h.url;if(Array.isArray(d)){let f=[];for(let p=0,v=d.length;p<v;p++){let g=d[p],m=a(g);m!==null&&(m instanceof HTMLImageElement?f.push(m):f.push(new tn(m.data,m.width,m.height)))}i[h.uuid]=new Ui(f)}else{let f=a(h.url);i[h.uuid]=new Ui(f)}}}return i}async parseImagesAsync(t){let e=this,n={},i;async function r(o){if(typeof o=="string"){let a=o,l=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(a)?a:e.resourcePath+a;return await i.loadAsync(l)}else return o.data?{data:Kr(o.type,o.data),width:o.width,height:o.height}:null}if(t!==void 0&&t.length>0){i=new mr(this.manager),i.setCrossOrigin(this.crossOrigin);for(let o=0,a=t.length;o<a;o++){let l=t[o],c=l.url;if(Array.isArray(c)){let u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h],p=await r(f);p!==null&&(p instanceof HTMLImageElement?u.push(p):u.push(new tn(p.data,p.width,p.height)))}n[l.uuid]=new Ui(u)}else{let u=await r(l.url);n[l.uuid]=new Ui(u)}}}return n}parseTextures(t,e){function n(r,o){return typeof r=="number"?r:(console.warn("THREE.ObjectLoader.parseTexture: Constant should be in numeric form.",r),o[r])}let i={};if(t!==void 0)for(let r=0,o=t.length;r<o;r++){let a=t[r];a.image===void 0&&console.warn('THREE.ObjectLoader: No "image" specified for',a.uuid),e[a.image]===void 0&&console.warn("THREE.ObjectLoader: Undefined image",a.image);let l=e[a.image],c=l.data,u;Array.isArray(c)?(u=new er,c.length===6&&(u.needsUpdate=!0)):(c&&c.data?u=new tn:u=new Ue,c&&(u.needsUpdate=!0)),u.source=l,u.uuid=a.uuid,a.name!==void 0&&(u.name=a.name),a.mapping!==void 0&&(u.mapping=n(a.mapping,vw)),a.channel!==void 0&&(u.channel=a.channel),a.offset!==void 0&&u.offset.fromArray(a.offset),a.repeat!==void 0&&u.repeat.fromArray(a.repeat),a.center!==void 0&&u.center.fromArray(a.center),a.rotation!==void 0&&(u.rotation=a.rotation),a.wrap!==void 0&&(u.wrapS=n(a.wrap[0],Fg),u.wrapT=n(a.wrap[1],Fg)),a.format!==void 0&&(u.format=a.format),a.internalFormat!==void 0&&(u.internalFormat=a.internalFormat),a.type!==void 0&&(u.type=a.type),a.colorSpace!==void 0&&(u.colorSpace=a.colorSpace),a.minFilter!==void 0&&(u.minFilter=n(a.minFilter,Og)),a.magFilter!==void 0&&(u.magFilter=n(a.magFilter,Og)),a.anisotropy!==void 0&&(u.anisotropy=a.anisotropy),a.flipY!==void 0&&(u.flipY=a.flipY),a.generateMipmaps!==void 0&&(u.generateMipmaps=a.generateMipmaps),a.premultiplyAlpha!==void 0&&(u.premultiplyAlpha=a.premultiplyAlpha),a.unpackAlignment!==void 0&&(u.unpackAlignment=a.unpackAlignment),a.compareFunction!==void 0&&(u.compareFunction=a.compareFunction),a.userData!==void 0&&(u.userData=a.userData),i[a.uuid]=u}return i}parseObject(t,e,n,i,r){let o;function a(d){return e[d]===void 0&&console.warn("THREE.ObjectLoader: Undefined geometry",d),e[d]}function l(d){if(d!==void 0){if(Array.isArray(d)){let f=[];for(let p=0,v=d.length;p<v;p++){let g=d[p];n[g]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",g),f.push(n[g])}return f}return n[d]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",d),n[d]}}function c(d){return i[d]===void 0&&console.warn("THREE.ObjectLoader: Undefined texture",d),i[d]}let u,h;switch(t.type){case"Scene":o=new sr,t.background!==void 0&&(Number.isInteger(t.background)?o.background=new ot(t.background):o.background=c(t.background)),t.environment!==void 0&&(o.environment=c(t.environment)),t.fog!==void 0&&(t.fog.type==="Fog"?o.fog=new Yc(t.fog.color,t.fog.near,t.fog.far):t.fog.type==="FogExp2"&&(o.fog=new qc(t.fog.color,t.fog.density)),t.fog.name!==""&&(o.fog.name=t.fog.name)),t.backgroundBlurriness!==void 0&&(o.backgroundBlurriness=t.backgroundBlurriness),t.backgroundIntensity!==void 0&&(o.backgroundIntensity=t.backgroundIntensity),t.backgroundRotation!==void 0&&o.backgroundRotation.fromArray(t.backgroundRotation),t.environmentIntensity!==void 0&&(o.environmentIntensity=t.environmentIntensity),t.environmentRotation!==void 0&&o.environmentRotation.fromArray(t.environmentRotation);break;case"PerspectiveCamera":o=new Ae(t.fov,t.aspect,t.near,t.far),t.focus!==void 0&&(o.focus=t.focus),t.zoom!==void 0&&(o.zoom=t.zoom),t.filmGauge!==void 0&&(o.filmGauge=t.filmGauge),t.filmOffset!==void 0&&(o.filmOffset=t.filmOffset),t.view!==void 0&&(o.view=Object.assign({},t.view));break;case"OrthographicCamera":o=new hs(t.left,t.right,t.top,t.bottom,t.near,t.far),t.zoom!==void 0&&(o.zoom=t.zoom),t.view!==void 0&&(o.view=Object.assign({},t.view));break;case"AmbientLight":o=new Ih(t.color,t.intensity);break;case"DirectionalLight":o=new gr(t.color,t.intensity),o.target=t.target||"";break;case"PointLight":o=new Ph(t.color,t.intensity,t.distance,t.decay);break;case"RectAreaLight":o=new Lh(t.color,t.intensity,t.width,t.height);break;case"SpotLight":o=new po(t.color,t.intensity,t.distance,t.angle,t.penumbra,t.decay),o.target=t.target||"";break;case"HemisphereLight":o=new fo(t.color,t.groundColor,t.intensity);break;case"LightProbe":o=new Uh().fromJSON(t);break;case"SkinnedMesh":u=a(t.geometry),h=l(t.material),o=new Jc(u,h),t.bindMode!==void 0&&(o.bindMode=t.bindMode),t.bindMatrix!==void 0&&o.bindMatrix.fromArray(t.bindMatrix),t.skeleton!==void 0&&(o.skeleton=t.skeleton);break;case"Mesh":u=a(t.geometry),h=l(t.material),o=new zt(u,h);break;case"InstancedMesh":u=a(t.geometry),h=l(t.material);let d=t.count,f=t.instanceMatrix,p=t.instanceColor;o=new ds(u,h,d),o.instanceMatrix=new ti(new Float32Array(f.array),16),p!==void 0&&(o.instanceColor=new ti(new Float32Array(p.array),p.itemSize));break;case"BatchedMesh":u=a(t.geometry),h=l(t.material),o=new jc(t.maxInstanceCount,t.maxVertexCount,t.maxIndexCount,h),o.geometry=u,o.perObjectFrustumCulled=t.perObjectFrustumCulled,o.sortObjects=t.sortObjects,o._drawRanges=t.drawRanges,o._reservedRanges=t.reservedRanges,o._visibility=t.visibility,o._active=t.active,o._bounds=t.bounds.map(v=>{let g=new qe;g.min.fromArray(v.boxMin),g.max.fromArray(v.boxMax);let m=new He;return m.radius=v.sphereRadius,m.center.fromArray(v.sphereCenter),{boxInitialized:v.boxInitialized,box:g,sphereInitialized:v.sphereInitialized,sphere:m}}),o._maxInstanceCount=t.maxInstanceCount,o._maxVertexCount=t.maxVertexCount,o._maxIndexCount=t.maxIndexCount,o._geometryInitialized=t.geometryInitialized,o._geometryCount=t.geometryCount,o._matricesTexture=c(t.matricesTexture.uuid),t.colorsTexture!==void 0&&(o._colorsTexture=c(t.colorsTexture.uuid));break;case"LOD":o=new $c;break;case"Line":o=new pi(a(t.geometry),l(t.material));break;case"LineLoop":o=new eh(a(t.geometry),l(t.material));break;case"LineSegments":o=new Wn(a(t.geometry),l(t.material));break;case"PointCloud":case"Points":o=new nh(a(t.geometry),l(t.material));break;case"Sprite":o=new Zc(l(t.material));break;case"Group":o=new ve;break;case"Bone":o=new Ea;break;default:o=new ae}if(o.uuid=t.uuid,t.name!==void 0&&(o.name=t.name),t.matrix!==void 0?(o.matrix.fromArray(t.matrix),t.matrixAutoUpdate!==void 0&&(o.matrixAutoUpdate=t.matrixAutoUpdate),o.matrixAutoUpdate&&o.matrix.decompose(o.position,o.quaternion,o.scale)):(t.position!==void 0&&o.position.fromArray(t.position),t.rotation!==void 0&&o.rotation.fromArray(t.rotation),t.quaternion!==void 0&&o.quaternion.fromArray(t.quaternion),t.scale!==void 0&&o.scale.fromArray(t.scale)),t.up!==void 0&&o.up.fromArray(t.up),t.castShadow!==void 0&&(o.castShadow=t.castShadow),t.receiveShadow!==void 0&&(o.receiveShadow=t.receiveShadow),t.shadow&&(t.shadow.intensity!==void 0&&(o.shadow.intensity=t.shadow.intensity),t.shadow.bias!==void 0&&(o.shadow.bias=t.shadow.bias),t.shadow.normalBias!==void 0&&(o.shadow.normalBias=t.shadow.normalBias),t.shadow.radius!==void 0&&(o.shadow.radius=t.shadow.radius),t.shadow.mapSize!==void 0&&o.shadow.mapSize.fromArray(t.shadow.mapSize),t.shadow.camera!==void 0&&(o.shadow.camera=this.parseObject(t.shadow.camera))),t.visible!==void 0&&(o.visible=t.visible),t.frustumCulled!==void 0&&(o.frustumCulled=t.frustumCulled),t.renderOrder!==void 0&&(o.renderOrder=t.renderOrder),t.userData!==void 0&&(o.userData=t.userData),t.layers!==void 0&&(o.layers.mask=t.layers),t.children!==void 0){let d=t.children;for(let f=0;f<d.length;f++)o.add(this.parseObject(d[f],e,n,i,r))}if(t.animations!==void 0){let d=t.animations;for(let f=0;f<d.length;f++){let p=d[f];o.animations.push(r[p])}}if(t.type==="LOD"){t.autoUpdate!==void 0&&(o.autoUpdate=t.autoUpdate);let d=t.levels;for(let f=0;f<d.length;f++){let p=d[f],v=o.getObjectByProperty("uuid",p.object);v!==void 0&&o.addLevel(v,p.distance,p.hysteresis)}}return o}bindSkeletons(t,e){Object.keys(e).length!==0&&t.traverse(function(n){if(n.isSkinnedMesh===!0&&n.skeleton!==void 0){let i=e[n.skeleton];i===void 0?console.warn("THREE.ObjectLoader: No skeleton found with UUID:",n.skeleton):n.bind(i,n.bindMatrix)}})}bindLightTargets(t){t.traverse(function(e){if(e.isDirectionalLight||e.isSpotLight){let n=e.target,i=t.getObjectByProperty("uuid",n);i!==void 0?e.target=i:e.target=new ae}})}},vw={UVMapping:qh,CubeReflectionMapping:Bi,CubeRefractionMapping:cs,EquirectangularReflectionMapping:ca,EquirectangularRefractionMapping:ha,CubeUVReflectionMapping:_o},Fg={RepeatWrapping:zi,ClampToEdgeWrapping:Vn,MirroredRepeatWrapping:ua},Og={NearestFilter:Xe,NearestMipmapNearestFilter:Qf,NearestMipmapLinearFilter:Jr,LinearFilter:ye,LinearMipmapNearestFilter:Qo,LinearMipmapLinearFilter:Mn},_f=class extends sn{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Ni.get(t);if(o!==void 0){if(r.manager.itemStart(t),o.then){o.then(c=>{e&&e(c),r.manager.itemEnd(t)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(t,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ni.add(t,c),e&&e(c),r.manager.itemEnd(t),c}).catch(function(c){i&&i(c),Ni.remove(t),r.manager.itemError(t),r.manager.itemEnd(t)});Ni.add(t,l),r.manager.itemStart(t)}},jl,Ha=class{static getContext(){return jl===void 0&&(jl=new(window.AudioContext||window.webkitAudioContext)),jl}static setContext(t){jl=t}},yf=class extends sn{constructor(t){super(t)}load(t,e,n,i){let r=this,o=new ei(this.manager);o.setResponseType("arraybuffer"),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(t,function(l){try{let c=l.slice(0);Ha.getContext().decodeAudioData(c,function(h){e(h)}).catch(a)}catch(c){a(c)}},n,i);function a(l){i?i(l):console.error(l),r.manager.itemError(t)}}},Bg=new Pt,zg=new Pt,Fs=new Pt,Mf=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new Ae,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new Ae,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(t){let e=this._cache;if(e.focus!==t.focus||e.fov!==t.fov||e.aspect!==t.aspect*this.aspect||e.near!==t.near||e.far!==t.far||e.zoom!==t.zoom||e.eyeSep!==this.eyeSep){e.focus=t.focus,e.fov=t.fov,e.aspect=t.aspect*this.aspect,e.near=t.near,e.far=t.far,e.zoom=t.zoom,e.eyeSep=this.eyeSep,Fs.copy(t.projectionMatrix);let i=e.eyeSep/2,r=i*e.near/e.focus,o=e.near*Math.tan($s*e.fov*.5)/e.zoom,a,l;zg.elements[12]=-i,Bg.elements[12]=i,a=-o*e.aspect+r,l=o*e.aspect+r,Fs.elements[0]=2*e.near/(l-a),Fs.elements[8]=(l+a)/(l-a),this.cameraL.projectionMatrix.copy(Fs),a=-o*e.aspect-r,l=o*e.aspect-r,Fs.elements[0]=2*e.near/(l-a),Fs.elements[8]=(l+a)/(l-a),this.cameraR.projectionMatrix.copy(Fs)}this.cameraL.matrixWorld.copy(t.matrixWorld).multiply(zg),this.cameraR.matrixWorld.copy(t.matrixWorld).multiply(Bg)}},mo=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=kg(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=kg();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function kg(){return performance.now()}var Os=new P,Hg=new ie,xw=new P,Bs=new P,bf=class extends ae{constructor(){super(),this.type="AudioListener",this.context=Ha.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._clock=new mo}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(t){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=t,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this}updateMatrixWorld(t){super.updateMatrixWorld(t);let e=this.context.listener,n=this.up;if(this.timeDelta=this._clock.getDelta(),this.matrixWorld.decompose(Os,Hg,xw),Bs.set(0,0,-1).applyQuaternion(Hg),e.positionX){let i=this.context.currentTime+this.timeDelta;e.positionX.linearRampToValueAtTime(Os.x,i),e.positionY.linearRampToValueAtTime(Os.y,i),e.positionZ.linearRampToValueAtTime(Os.z,i),e.forwardX.linearRampToValueAtTime(Bs.x,i),e.forwardY.linearRampToValueAtTime(Bs.y,i),e.forwardZ.linearRampToValueAtTime(Bs.z,i),e.upX.linearRampToValueAtTime(n.x,i),e.upY.linearRampToValueAtTime(n.y,i),e.upZ.linearRampToValueAtTime(n.z,i)}else e.setPosition(Os.x,Os.y,Os.z),e.setOrientation(Bs.x,Bs.y,Bs.z,n.x,n.y,n.z)}},Bh=class extends ae{constructor(t){super(),this.type="Audio",this.listener=t,this.context=t.context,this.gain=this.context.createGain(),this.gain.connect(t.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(t){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=t,this.connect(),this}setMediaElementSource(t){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(t),this.connect(),this}setMediaStreamSource(t){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(t),this.connect(),this}setBuffer(t){return this.buffer=t,this.sourceType="buffer",this.autoplay&&this.play(),this}play(t=0){if(this.isPlaying===!0){console.warn("THREE.Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+t;let e=this.context.createBufferSource();return e.buffer=this.buffer,e.loop=this.loop,e.loopStart=this.loopStart,e.loopEnd=this.loopEnd,e.onended=this.onEnded.bind(this),e.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=e,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(t=0){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+t),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let t=1,e=this.filters.length;t<e;t++)this.filters[t-1].connect(this.filters[t]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let t=1,e=this.filters.length;t<e;t++)this.filters[t-1].disconnect(this.filters[t]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(t){return t||(t=[]),this._connected===!0?(this.disconnect(),this.filters=t.slice(),this.connect()):this.filters=t.slice(),this}setDetune(t){return this.detune=t,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(t){return this.setFilters(t?[t]:[])}setPlaybackRate(t){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.playbackRate=t,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1}getLoop(){return this.hasPlaybackControl===!1?(console.warn("THREE.Audio: this Audio has no playback control."),!1):this.loop}setLoop(t){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.loop=t,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(t){return this.loopStart=t,this}setLoopEnd(t){return this.loopEnd=t,this}getVolume(){return this.gain.gain.value}setVolume(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this}},zs=new P,Vg=new ie,_w=new P,ks=new P,Sf=class extends Bh{constructor(t){super(t),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){super.connect(),this.panner.connect(this.gain)}disconnect(){super.disconnect(),this.panner.disconnect(this.gain)}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(t){return this.panner.refDistance=t,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(t){return this.panner.rolloffFactor=t,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(t){return this.panner.distanceModel=t,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(t){return this.panner.maxDistance=t,this}setDirectionalCone(t,e,n){return this.panner.coneInnerAngle=t,this.panner.coneOuterAngle=e,this.panner.coneOuterGain=n,this}updateMatrixWorld(t){if(super.updateMatrixWorld(t),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(zs,Vg,_w),ks.set(0,0,1).applyQuaternion(Vg);let e=this.panner;if(e.positionX){let n=this.context.currentTime+this.listener.timeDelta;e.positionX.linearRampToValueAtTime(zs.x,n),e.positionY.linearRampToValueAtTime(zs.y,n),e.positionZ.linearRampToValueAtTime(zs.z,n),e.orientationX.linearRampToValueAtTime(ks.x,n),e.orientationY.linearRampToValueAtTime(ks.y,n),e.orientationZ.linearRampToValueAtTime(ks.z,n)}else e.setPosition(zs.x,zs.y,zs.z),e.setOrientation(ks.x,ks.y,ks.z)}},wf=class{constructor(t,e=2048){this.analyser=t.context.createAnalyser(),this.analyser.fftSize=e,this.data=new Uint8Array(this.analyser.frequencyBinCount),t.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let t=0,e=this.getFrequencyData();for(let n=0;n<e.length;n++)t+=e[n];return t/e.length}},zh=class{constructor(t,e,n){this.binding=t,this.valueSize=n;let i,r,o;switch(e){case"quaternion":i=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){let n=this.buffer,i=this.valueSize,r=t*i+i,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[r+a]=n[a];o=e}else{o+=e;let a=e/o;this._mixBufferRegion(n,r,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(t){let e=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,i,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){let e=this.valueSize,n=this.buffer,i=t*e+e,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=e*this._origIndex;this._mixBufferRegion(n,i,l,1-r,e)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*e,1,e);for(let l=e,c=e+e;l!==c;++l)if(n[l]!==n[l+e]){a.setValue(n,i);break}}saveOriginalState(){let t=this.binding,e=this.buffer,n=this.valueSize,i=n*this._origIndex;t.getValue(e,i);for(let r=n,o=i;r!==o;++r)e[r]=e[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){let t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,i,r){if(i>=.5)for(let o=0;o!==r;++o)t[e+o]=t[n+o]}_slerp(t,e,n,i){ie.slerpFlat(t,e,t,e,t,n,i)}_slerpAdditive(t,e,n,i,r){let o=this._workIndex*r;ie.multiplyQuaternionsFlat(t,o,t,e,t,n),ie.slerpFlat(t,e,t,e,t,o,i)}_lerp(t,e,n,i,r){let o=1-i;for(let a=0;a!==r;++a){let l=e+a;t[l]=t[l]*o+t[n+a]*i}}_lerpAdditive(t,e,n,i,r){for(let o=0;o!==r;++o){let a=e+o;t[a]=t[a]+t[n+o]*i}}},mp="\\[\\]\\.:\\/",yw=new RegExp("["+mp+"]","g"),gp="[^"+mp+"]",Mw="[^"+mp.replace("\\.","")+"]",bw=/((?:WC+[\/:])*)/.source.replace("WC",gp),Sw=/(WCOD+)?/.source.replace("WCOD",Mw),ww=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gp),Ew=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gp),Tw=new RegExp("^"+bw+Sw+ww+Ew+"$"),Aw=["material","materials","bones","map"],Ef=class{constructor(t,e,n){let i=n||ue.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ue=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(yw,"")}static parseTrackName(t){let e=Tw.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Aw.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ue.Composite=Ef;ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ue.prototype.GetterByBindingType=[ue.prototype._getValue_direct,ue.prototype._getValue_array,ue.prototype._getValue_arrayElement,ue.prototype._getValue_toArray];ue.prototype.SetterByBindingTypeAndVersioning=[[ue.prototype._setValue_direct,ue.prototype._setValue_direct_setNeedsUpdate,ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_array,ue.prototype._setValue_array_setNeedsUpdate,ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_arrayElement,ue.prototype._setValue_arrayElement_setNeedsUpdate,ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_fromArray,ue.prototype._setValue_fromArray_setNeedsUpdate,ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Tf=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=Ln(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let t={};this._indicesByUUID=t;for(let n=0,i=arguments.length;n!==i;++n)t[arguments[n].uuid]=n;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let e=this;this.stats={objects:{get total(){return e._objects.length},get inUse(){return this.total-e.nCachedObjects_}},get bindingsPerObject(){return e._bindings.length}}}add(){let t=this._objects,e=this._indicesByUUID,n=this._paths,i=this._parsedPaths,r=this._bindings,o=r.length,a,l=t.length,c=this.nCachedObjects_;for(let u=0,h=arguments.length;u!==h;++u){let d=arguments[u],f=d.uuid,p=e[f];if(p===void 0){p=l++,e[f]=p,t.push(d);for(let v=0,g=o;v!==g;++v)r[v].push(new ue(d,n[v],i[v]))}else if(p<c){a=t[p];let v=--c,g=t[v];e[g.uuid]=p,t[p]=g,e[f]=v,t[v]=d;for(let m=0,x=o;m!==x;++m){let y=r[m],_=y[v],E=y[p];y[p]=_,E===void 0&&(E=new ue(d,n[m],i[m])),y[v]=E}}else t[p]!==a&&console.error("THREE.AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=c}remove(){let t=this._objects,e=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_;for(let o=0,a=arguments.length;o!==a;++o){let l=arguments[o],c=l.uuid,u=e[c];if(u!==void 0&&u>=r){let h=r++,d=t[h];e[d.uuid]=u,t[u]=d,e[c]=h,t[h]=l;for(let f=0,p=i;f!==p;++f){let v=n[f],g=v[h],m=v[u];v[u]=g,v[h]=m}}}this.nCachedObjects_=r}uncache(){let t=this._objects,e=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_,o=t.length;for(let a=0,l=arguments.length;a!==l;++a){let c=arguments[a],u=c.uuid,h=e[u];if(h!==void 0)if(delete e[u],h<r){let d=--r,f=t[d],p=--o,v=t[p];e[f.uuid]=h,t[h]=f,e[v.uuid]=d,t[d]=v,t.pop();for(let g=0,m=i;g!==m;++g){let x=n[g],y=x[d],_=x[p];x[h]=y,x[d]=_,x.pop()}}else{let d=--o,f=t[d];d>0&&(e[f.uuid]=h),t[h]=f,t.pop();for(let p=0,v=i;p!==v;++p){let g=n[p];g[h]=g[d],g.pop()}}}this.nCachedObjects_=r}subscribe_(t,e){let n=this._bindingsIndicesByPath,i=n[t],r=this._bindings;if(i!==void 0)return r[i];let o=this._paths,a=this._parsedPaths,l=this._objects,c=l.length,u=this.nCachedObjects_,h=new Array(c);i=r.length,n[t]=i,o.push(t),a.push(e),r.push(h);for(let d=u,f=l.length;d!==f;++d){let p=l[d];h[d]=new ue(p,t,e)}return h}unsubscribe_(t){let e=this._bindingsIndicesByPath,n=e[t];if(n!==void 0){let i=this._paths,r=this._parsedPaths,o=this._bindings,a=o.length-1,l=o[a],c=t[a];e[c]=n,o[n]=l,o.pop(),r[n]=r[a],r.pop(),i[n]=i[a],i.pop()}}},kh=class{constructor(t,e,n=null,i=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=i;let r=e.tracks,o=r.length,a=new Array(o),l={endingStart:Ws,endingEnd:Ws};for(let c=0;c!==o;++c){let u=r[c].createInterpolant(null);a[c]=u,u.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=b0,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n){if(t.fadeOut(e),this.fadeIn(e),n){let i=this._clip.duration,r=t._clip.duration,o=r/i,a=i/r;t.warp(1,o,e),this.warp(a,1,e)}return this}crossFadeTo(t,e,n){return t.crossFadeFrom(this,e,n)}stopFading(){let t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){let i=this._mixer,r=i.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+n,c[0]=t/o,c[1]=e/o,this}stopWarping(){let t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,i){if(!this.enabled){this._updateWeight(t);return}let r=this._startTime;if(r!==null){let l=(t-r)*n;l<0||n===0?e=0:(this._startTime=null,e=n*l)}e*=this._updateTimeScale(t);let o=this._updateTime(e),a=this._updateWeight(t);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case cp:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(o),c[u].accumulateAdditive(a);break;case Qh:default:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(o),c[u].accumulate(i,a)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopWarping(),e===0?this.paused=!0:this.timeScale=e)}}return this._effectiveTimeScale=e,e}_updateTime(t){let e=this._clip.duration,n=this.loop,i=this.time+t,r=this._loopCount,o=n===S0;if(t===0)return r===-1?i:o&&(r&1)===1?e-i:i;if(n===M0){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(i>=e)i=e;else if(i<0)i=0;else{this.time=i;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(r===-1&&(t>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=e||i<0){let a=Math.floor(i/e);i-=e*a,r+=Math.abs(a);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=t>0?e:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(l===1){let c=t<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(r&1)===1)return e-i}return i}_setEndings(t,e,n){let i=this._interpolantSettings;n?(i.endingStart=Xs,i.endingEnd=Xs):(t?i.endingStart=this.zeroSlopeAtStart?Xs:Ws:i.endingStart=fa,e?i.endingEnd=this.zeroSlopeAtEnd?Xs:Ws:i.endingEnd=fa)}_scheduleFading(t,e,n){let i=this._mixer,r=i.time,o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=e,a[1]=r+t,l[1]=n,this}},Cw=new Float32Array(1),Af=class extends Gn{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(t,e){let n=t._localRoot||this._root,i=t._clip.tracks,r=i.length,o=t._propertyBindings,a=t._interpolants,l=n.uuid,c=this._bindingsByRootAndName,u=c[l];u===void 0&&(u={},c[l]=u);for(let h=0;h!==r;++h){let d=i[h],f=d.name,p=u[f];if(p!==void 0)++p.referenceCount,o[h]=p;else{if(p=o[h],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,f));continue}let v=e&&e._propertyBindings[h].binding.parsedPath;p=new zh(ue.create(n,f,v),d.ValueTypeName,d.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,f),o[h]=p}a[h].resultBuffer=p.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){let n=(t._localRoot||this._root).uuid,i=t._clip.uuid,r=this._actionsByClip[i];this._bindAction(t,r&&r.knownActions[0]),this._addInactiveAction(t,i,n)}let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let r=e[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let r=e[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){let e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,n){let i=this._actions,r=this._actionsByClip,o=r[e];if(o===void 0)o={knownActions:[t],actionByRoot:{}},t._byClipCacheIndex=0,r[e]=o;else{let a=o.knownActions;t._byClipCacheIndex=a.length,a.push(t)}t._cacheIndex=i.length,i.push(t),o.actionByRoot[n]=t}_removeInactiveAction(t){let e=this._actions,n=e[e.length-1],i=t._cacheIndex;n._cacheIndex=i,e[i]=n,e.pop(),t._cacheIndex=null;let r=t._clip.uuid,o=this._actionsByClip,a=o[r],l=a.knownActions,c=l[l.length-1],u=t._byClipCacheIndex;c._byClipCacheIndex=u,l[u]=c,l.pop(),t._byClipCacheIndex=null;let h=a.actionByRoot,d=(t._localRoot||this._root).uuid;delete h[d],l.length===0&&delete o[r],this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let r=e[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(t){let e=this._actions,n=t._cacheIndex,i=this._nActiveActions++,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_takeBackAction(t){let e=this._actions,n=t._cacheIndex,i=--this._nActiveActions,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_addInactiveBinding(t,e,n){let i=this._bindingsByRootAndName,r=this._bindings,o=i[e];o===void 0&&(o={},i[e]=o),o[n]=t,t._cacheIndex=r.length,r.push(t)}_removeInactiveBinding(t){let e=this._bindings,n=t.binding,i=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[i],l=e[e.length-1],c=t._cacheIndex;l._cacheIndex=c,e[c]=l,e.pop(),delete a[r],Object.keys(a).length===0&&delete o[i]}_lendBinding(t){let e=this._bindings,n=t._cacheIndex,i=this._nActiveBindings++,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_takeBackBinding(t){let e=this._bindings,n=t._cacheIndex,i=--this._nActiveBindings,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_lendControlInterpolant(){let t=this._controlInterpolants,e=this._nActiveControlInterpolants++,n=t[e];return n===void 0&&(n=new Fa(new Float32Array(2),new Float32Array(2),1,Cw),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){let e=this._controlInterpolants,n=t.__cacheIndex,i=--this._nActiveControlInterpolants,r=e[i];t.__cacheIndex=i,e[i]=t,r.__cacheIndex=n,e[n]=r}clipAction(t,e,n){let i=e||this._root,r=i.uuid,o=typeof t=="string"?pr.findByName(i,t):t,a=o!==null?o.uuid:t,l=this._actionsByClip[a],c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=Qh),l!==void 0){let h=l.actionByRoot[r];if(h!==void 0&&h.blendMode===n)return h;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let u=new kh(this,o,e,n);return this._bindAction(u,c),this._addInactiveAction(u,a,r),u}existingAction(t,e){let n=e||this._root,i=n.uuid,r=typeof t=="string"?pr.findByName(n,t):t,o=r?r.uuid:t,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){let t=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)t[n].stop();return this}update(t){t*=this.timeScale;let e=this._actions,n=this._nActiveActions,i=this.time+=t,r=Math.sign(t),o=this._accuIndex^=1;for(let c=0;c!==n;++c)e[c]._update(i,t,r,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(t)}getRoot(){return this._root}uncacheClip(t){let e=this._actions,n=t.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){let o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let u=c._cacheIndex,h=e[e.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,h._cacheIndex=u,e[u]=h,e.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(t){let e=t.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,l=a[e];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let i=this._bindingsByRootAndName,r=i[e];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(t,e){let n=this.existingAction(t,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},Cf=class s{constructor(t){this.value=t}clone(){return new s(this.value.clone===void 0?this.value:this.value.clone())}},Rw=0,Rf=class extends Gn{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:Rw++}),this.name="",this.usage=pa,this.uniforms=[]}add(t){return this.uniforms.push(t),this}remove(t){let e=this.uniforms.indexOf(t);return e!==-1&&this.uniforms.splice(e,1),this}setName(t){return this.name=t,this}setUsage(t){return this.usage=t,this}dispose(){return this.dispatchEvent({type:"dispose"}),this}copy(t){this.name=t.name,this.usage=t.usage;let e=t.uniforms;this.uniforms.length=0;for(let n=0,i=e.length;n<i;n++){let r=Array.isArray(e[n])?e[n]:[e[n]];for(let o=0;o<r.length;o++)this.uniforms.push(r[o].clone())}return this}clone(){return new this.constructor().copy(this)}},Pf=class extends rr{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}},If=class{constructor(t,e,n,i,r){this.isGLBufferAttribute=!0,this.name="",this.buffer=t,this.type=e,this.itemSize=n,this.elementSize=i,this.count=r,this.version=0}set needsUpdate(t){t===!0&&this.version++}setBuffer(t){return this.buffer=t,this}setType(t,e){return this.type=t,this.elementSize=e,this}setItemSize(t){return this.itemSize=t,this}setCount(t){return this.count=t,this}},Gg=new Pt,Va=class{constructor(t,e,n=0,i=1/0){this.ray=new fi(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new ro,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Gg.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Gg),this}intersectObject(t,e=!0,n=[]){return Lf(t,this,n,e),n.sort(Wg),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)Lf(t[i],this,n,e);return n.sort(Wg),n}};function Wg(s,t){return s.distance-t.distance}function Lf(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)Lf(r[o],t,e,!0)}}var ps=class{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Ee(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},Df=class{constructor(t=1,e=0,n=0){return this.radius=t,this.theta=e,this.y=n,this}set(t,e,n){return this.radius=t,this.theta=e,this.y=n,this}copy(t){return this.radius=t.radius,this.theta=t.theta,this.y=t.y,this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+n*n),this.theta=Math.atan2(t,n),this.y=e,this}clone(){return new this.constructor().copy(this)}},Uf=class s{constructor(t,e,n,i){s.prototype.isMatrix2=!0,this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}},Xg=new $,Nf=class{constructor(t=new $(1/0,1/0),e=new $(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Xg.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Xg).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},qg=new P,Ql=new P,Ff=class{constructor(t=new P,e=new P){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){qg.subVectors(t,this.start),Ql.subVectors(this.end,this.start);let n=Ql.dot(Ql),r=Ql.dot(qg)/n;return e&&(r=Ee(r,0,1)),r}closestPointToPoint(t,e,n){let i=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(i).add(this.start)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},Yg=new P,Of=class extends ae{constructor(t,e){super(),this.light=t,this.matrixAutoUpdate=!1,this.color=e,this.type="SpotLightHelper";let n=new Bt,i=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let o=0,a=1,l=32;o<l;o++,a++){let c=o/l*Math.PI*2,u=a/l*Math.PI*2;i.push(Math.cos(c),Math.sin(c),1,Math.cos(u),Math.sin(u),1)}n.setAttribute("position",new ft(i,3));let r=new Ye({fog:!1,toneMapped:!1});this.cone=new Wn(n,r),this.add(this.cone),this.update()}dispose(){this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorld.copy(this.light.matrixWorld);let t=this.light.distance?this.light.distance:1e3,e=t*Math.tan(this.light.angle);this.cone.scale.set(e,e,t),Yg.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(Yg),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},as=new P,tc=new Pt,Cd=new Pt,Bf=class extends Wn{constructor(t){let e=tv(t),n=new Bt,i=[],r=[],o=new ot(0,0,1),a=new ot(0,1,0);for(let c=0;c<e.length;c++){let u=e[c];u.parent&&u.parent.isBone&&(i.push(0,0,0),i.push(0,0,0),r.push(o.r,o.g,o.b),r.push(a.r,a.g,a.b))}n.setAttribute("position",new ft(i,3)),n.setAttribute("color",new ft(r,3));let l=new Ye({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,l),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=t,this.bones=e,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1}updateMatrixWorld(t){let e=this.bones,n=this.geometry,i=n.getAttribute("position");Cd.copy(this.root.matrixWorld).invert();for(let r=0,o=0;r<e.length;r++){let a=e[r];a.parent&&a.parent.isBone&&(tc.multiplyMatrices(Cd,a.matrixWorld),as.setFromMatrixPosition(tc),i.setXYZ(o,as.x,as.y,as.z),tc.multiplyMatrices(Cd,a.parent.matrixWorld),as.setFromMatrixPosition(tc),i.setXYZ(o+1,as.x,as.y,as.z),o+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(t)}dispose(){this.geometry.dispose(),this.material.dispose()}};function tv(s){let t=[];s.isBone===!0&&t.push(s);for(let e=0;e<s.children.length;e++)t.push.apply(t,tv(s.children[e]));return t}var zf=class extends zt{constructor(t,e,n){let i=new nn(e,4,2),r=new Ge({wireframe:!0,fog:!1,toneMapped:!1});super(i,r),this.light=t,this.color=n,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){this.geometry.dispose(),this.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},Pw=new P,Zg=new ot,$g=new ot,kf=class extends ae{constructor(t,e,n){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="HemisphereLightHelper";let i=new Na(e);i.rotateY(Math.PI*.5),this.material=new Ge({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);let r=i.getAttribute("position"),o=new Float32Array(r.count*3);i.setAttribute("color",new re(o,3)),this.add(new zt(i,this.material)),this.update()}dispose(){this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let t=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let e=t.geometry.getAttribute("color");Zg.copy(this.light.color),$g.copy(this.light.groundColor);for(let n=0,i=e.count;n<i;n++){let r=n<i/2?Zg:$g;e.setXYZ(n,r.r,r.g,r.b)}e.needsUpdate=!0}this.light.updateWorldMatrix(!0,!1),t.lookAt(Pw.setFromMatrixPosition(this.light.matrixWorld).negate())}},Hf=class extends Wn{constructor(t=10,e=10,n=4473924,i=8947848){n=new ot(n),i=new ot(i);let r=e/2,o=t/e,a=t/2,l=[],c=[];for(let d=0,f=0,p=-a;d<=e;d++,p+=o){l.push(-a,0,p,a,0,p),l.push(p,0,-a,p,0,a);let v=d===r?n:i;v.toArray(c,f),f+=3,v.toArray(c,f),f+=3,v.toArray(c,f),f+=3,v.toArray(c,f),f+=3}let u=new Bt;u.setAttribute("position",new ft(l,3)),u.setAttribute("color",new ft(c,3));let h=new Ye({vertexColors:!0,toneMapped:!1});super(u,h),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},Vf=class extends Wn{constructor(t=10,e=16,n=8,i=64,r=4473924,o=8947848){r=new ot(r),o=new ot(o);let a=[],l=[];if(e>1)for(let h=0;h<e;h++){let d=h/e*(Math.PI*2),f=Math.sin(d)*t,p=Math.cos(d)*t;a.push(0,0,0),a.push(f,0,p);let v=h&1?r:o;l.push(v.r,v.g,v.b),l.push(v.r,v.g,v.b)}for(let h=0;h<n;h++){let d=h&1?r:o,f=t-t/n*h;for(let p=0;p<i;p++){let v=p/i*(Math.PI*2),g=Math.sin(v)*f,m=Math.cos(v)*f;a.push(g,0,m),l.push(d.r,d.g,d.b),v=(p+1)/i*(Math.PI*2),g=Math.sin(v)*f,m=Math.cos(v)*f,a.push(g,0,m),l.push(d.r,d.g,d.b)}}let c=new Bt;c.setAttribute("position",new ft(a,3)),c.setAttribute("color",new ft(l,3));let u=new Ye({vertexColors:!0,toneMapped:!1});super(c,u),this.type="PolarGridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},Jg=new P,ec=new P,Kg=new P,Gf=class extends ae{constructor(t,e,n){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="DirectionalLightHelper",e===void 0&&(e=1);let i=new Bt;i.setAttribute("position",new ft([-e,e,0,e,e,0,e,-e,0,-e,-e,0,-e,e,0],3));let r=new Ye({fog:!1,toneMapped:!1});this.lightPlane=new pi(i,r),this.add(this.lightPlane),i=new Bt,i.setAttribute("position",new ft([0,0,0,0,0,1],3)),this.targetLine=new pi(i,r),this.add(this.targetLine),this.update()}dispose(){this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),Jg.setFromMatrixPosition(this.light.matrixWorld),ec.setFromMatrixPosition(this.light.target.matrixWorld),Kg.subVectors(ec,Jg),this.lightPlane.lookAt(ec),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(ec),this.targetLine.scale.z=Kg.length()}},nc=new P,we=new ao,Wf=class extends Wn{constructor(t){let e=new Bt,n=new Ye({color:16777215,vertexColors:!0,toneMapped:!1}),i=[],r=[],o={};a("n1","n2"),a("n2","n4"),a("n4","n3"),a("n3","n1"),a("f1","f2"),a("f2","f4"),a("f4","f3"),a("f3","f1"),a("n1","f1"),a("n2","f2"),a("n3","f3"),a("n4","f4"),a("p","n1"),a("p","n2"),a("p","n3"),a("p","n4"),a("u1","u2"),a("u2","u3"),a("u3","u1"),a("c","t"),a("p","c"),a("cn1","cn2"),a("cn3","cn4"),a("cf1","cf2"),a("cf3","cf4");function a(p,v){l(p),l(v)}function l(p){i.push(0,0,0),r.push(0,0,0),o[p]===void 0&&(o[p]=[]),o[p].push(i.length/3-1)}e.setAttribute("position",new ft(i,3)),e.setAttribute("color",new ft(r,3)),super(e,n),this.type="CameraHelper",this.camera=t,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=o,this.update();let c=new ot(16755200),u=new ot(16711680),h=new ot(43775),d=new ot(16777215),f=new ot(3355443);this.setColors(c,u,h,d,f)}setColors(t,e,n,i,r){let a=this.geometry.getAttribute("color");a.setXYZ(0,t.r,t.g,t.b),a.setXYZ(1,t.r,t.g,t.b),a.setXYZ(2,t.r,t.g,t.b),a.setXYZ(3,t.r,t.g,t.b),a.setXYZ(4,t.r,t.g,t.b),a.setXYZ(5,t.r,t.g,t.b),a.setXYZ(6,t.r,t.g,t.b),a.setXYZ(7,t.r,t.g,t.b),a.setXYZ(8,t.r,t.g,t.b),a.setXYZ(9,t.r,t.g,t.b),a.setXYZ(10,t.r,t.g,t.b),a.setXYZ(11,t.r,t.g,t.b),a.setXYZ(12,t.r,t.g,t.b),a.setXYZ(13,t.r,t.g,t.b),a.setXYZ(14,t.r,t.g,t.b),a.setXYZ(15,t.r,t.g,t.b),a.setXYZ(16,t.r,t.g,t.b),a.setXYZ(17,t.r,t.g,t.b),a.setXYZ(18,t.r,t.g,t.b),a.setXYZ(19,t.r,t.g,t.b),a.setXYZ(20,t.r,t.g,t.b),a.setXYZ(21,t.r,t.g,t.b),a.setXYZ(22,t.r,t.g,t.b),a.setXYZ(23,t.r,t.g,t.b),a.setXYZ(24,e.r,e.g,e.b),a.setXYZ(25,e.r,e.g,e.b),a.setXYZ(26,e.r,e.g,e.b),a.setXYZ(27,e.r,e.g,e.b),a.setXYZ(28,e.r,e.g,e.b),a.setXYZ(29,e.r,e.g,e.b),a.setXYZ(30,e.r,e.g,e.b),a.setXYZ(31,e.r,e.g,e.b),a.setXYZ(32,n.r,n.g,n.b),a.setXYZ(33,n.r,n.g,n.b),a.setXYZ(34,n.r,n.g,n.b),a.setXYZ(35,n.r,n.g,n.b),a.setXYZ(36,n.r,n.g,n.b),a.setXYZ(37,n.r,n.g,n.b),a.setXYZ(38,i.r,i.g,i.b),a.setXYZ(39,i.r,i.g,i.b),a.setXYZ(40,r.r,r.g,r.b),a.setXYZ(41,r.r,r.g,r.b),a.setXYZ(42,r.r,r.g,r.b),a.setXYZ(43,r.r,r.g,r.b),a.setXYZ(44,r.r,r.g,r.b),a.setXYZ(45,r.r,r.g,r.b),a.setXYZ(46,r.r,r.g,r.b),a.setXYZ(47,r.r,r.g,r.b),a.setXYZ(48,r.r,r.g,r.b),a.setXYZ(49,r.r,r.g,r.b),a.needsUpdate=!0}update(){let t=this.geometry,e=this.pointMap,n=1,i=1;we.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),Te("c",e,t,we,0,0,-1),Te("t",e,t,we,0,0,1),Te("n1",e,t,we,-n,-i,-1),Te("n2",e,t,we,n,-i,-1),Te("n3",e,t,we,-n,i,-1),Te("n4",e,t,we,n,i,-1),Te("f1",e,t,we,-n,-i,1),Te("f2",e,t,we,n,-i,1),Te("f3",e,t,we,-n,i,1),Te("f4",e,t,we,n,i,1),Te("u1",e,t,we,n*.7,i*1.1,-1),Te("u2",e,t,we,-n*.7,i*1.1,-1),Te("u3",e,t,we,0,i*2,-1),Te("cf1",e,t,we,-n,0,1),Te("cf2",e,t,we,n,0,1),Te("cf3",e,t,we,0,-i,1),Te("cf4",e,t,we,0,i,1),Te("cn1",e,t,we,-n,0,-1),Te("cn2",e,t,we,n,0,-1),Te("cn3",e,t,we,0,-i,-1),Te("cn4",e,t,we,0,i,-1),t.getAttribute("position").needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose()}};function Te(s,t,e,n,i,r,o){nc.set(i,r,o).unproject(n);let a=t[s];if(a!==void 0){let l=e.getAttribute("position");for(let c=0,u=a.length;c<u;c++)l.setXYZ(a[c],nc.x,nc.y,nc.z)}}var ic=new qe,Xf=class extends Wn{constructor(t,e=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=new Float32Array(24),r=new Bt;r.setIndex(new re(n,1)),r.setAttribute("position",new re(i,3)),super(r,new Ye({color:e,toneMapped:!1})),this.object=t,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(t){if(t!==void 0&&console.warn("THREE.BoxHelper: .update() has no longer arguments."),this.object!==void 0&&ic.setFromObject(this.object),ic.isEmpty())return;let e=ic.min,n=ic.max,i=this.geometry.attributes.position,r=i.array;r[0]=n.x,r[1]=n.y,r[2]=n.z,r[3]=e.x,r[4]=n.y,r[5]=n.z,r[6]=e.x,r[7]=e.y,r[8]=n.z,r[9]=n.x,r[10]=e.y,r[11]=n.z,r[12]=n.x,r[13]=n.y,r[14]=e.z,r[15]=e.x,r[16]=n.y,r[17]=e.z,r[18]=e.x,r[19]=e.y,r[20]=e.z,r[21]=n.x,r[22]=e.y,r[23]=e.z,i.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(t){return this.object=t,this.update(),this}copy(t,e){return super.copy(t,e),this.object=t.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}},qf=class extends Wn{constructor(t,e=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new Bt;r.setIndex(new re(n,1)),r.setAttribute("position",new ft(i,3)),super(r,new Ye({color:e,toneMapped:!1})),this.box=t,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(t){let e=this.box;e.isEmpty()||(e.getCenter(this.position),e.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(t))}dispose(){this.geometry.dispose(),this.material.dispose()}},Yf=class extends pi{constructor(t,e=1,n=16776960){let i=n,r=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],o=new Bt;o.setAttribute("position",new ft(r,3)),o.computeBoundingSphere(),super(o,new Ye({color:i,toneMapped:!1})),this.type="PlaneHelper",this.plane=t,this.size=e;let a=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],l=new Bt;l.setAttribute("position",new ft(a,3)),l.computeBoundingSphere(),this.add(new zt(l,new Ge({color:i,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(t){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(t)}dispose(){this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},jg=new P,sc,Rd,Zf=class extends ae{constructor(t=new P(0,0,1),e=new P(0,0,0),n=1,i=16776960,r=n*.2,o=r*.2){super(),this.type="ArrowHelper",sc===void 0&&(sc=new Bt,sc.setAttribute("position",new ft([0,0,0,0,1,0],3)),Rd=new fn(0,.5,1,5,1),Rd.translate(0,-.5,0)),this.position.copy(e),this.line=new pi(sc,new Ye({color:i,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new zt(Rd,new Ge({color:i,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(t),this.setLength(n,r,o)}setDirection(t){if(t.y>.99999)this.quaternion.set(0,0,0,1);else if(t.y<-.99999)this.quaternion.set(1,0,0,0);else{jg.set(t.z,0,-t.x).normalize();let e=Math.acos(t.y);this.quaternion.setFromAxisAngle(jg,e)}}setLength(t,e=t*.2,n=e*.2){this.line.scale.set(1,Math.max(1e-4,t-e),1),this.line.updateMatrix(),this.cone.scale.set(n,e,n),this.cone.position.y=t,this.cone.updateMatrix()}setColor(t){this.line.material.color.set(t),this.cone.material.color.set(t)}copy(t){return super.copy(t,!1),this.line.copy(t.line),this.cone.copy(t.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},$f=class extends Wn{constructor(t=1){let e=[0,0,0,t,0,0,0,0,0,0,t,0,0,0,0,0,0,t],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],i=new Bt;i.setAttribute("position",new ft(e,3)),i.setAttribute("color",new ft(n,3));let r=new Ye({vertexColors:!0,toneMapped:!1});super(i,r),this.type="AxesHelper"}setColors(t,e,n){let i=new ot,r=this.geometry.attributes.color.array;return i.set(t),i.toArray(r,0),i.toArray(r,3),i.set(e),i.toArray(r,6),i.toArray(r,9),i.set(n),i.toArray(r,12),i.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}},Jf=class{constructor(){this.type="ShapePath",this.color=new ot,this.subPaths=[],this.currentPath=null}moveTo(t,e){return this.currentPath=new or,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,n,i){return this.currentPath.quadraticCurveTo(t,e,n,i),this}bezierCurveTo(t,e,n,i,r,o){return this.currentPath.bezierCurveTo(t,e,n,i,r,o),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(t){function e(m){let x=[];for(let y=0,_=m.length;y<_;y++){let E=m[y],w=new un;w.curves=E.curves,x.push(w)}return x}function n(m,x){let y=x.length,_=!1;for(let E=y-1,w=0;w<y;E=w++){let S=x[E],T=x[w],M=T.x-S.x,b=T.y-S.y;if(Math.abs(b)>Number.EPSILON){if(b<0&&(S=x[w],M=-M,T=x[E],b=-b),m.y<S.y||m.y>T.y)continue;if(m.y===S.y){if(m.x===S.x)return!0}else{let R=b*(m.x-S.x)-M*(m.y-S.y);if(R===0)return!0;if(R<0)continue;_=!_}}else{if(m.y!==S.y)continue;if(T.x<=m.x&&m.x<=S.x||S.x<=m.x&&m.x<=T.x)return!0}}return _}let i=ui.isClockWise,r=this.subPaths;if(r.length===0)return[];let o,a,l,c=[];if(r.length===1)return a=r[0],l=new un,l.curves=a.curves,c.push(l),c;let u=!i(r[0].getPoints());u=t?!u:u;let h=[],d=[],f=[],p=0,v;d[p]=void 0,f[p]=[];for(let m=0,x=r.length;m<x;m++)a=r[m],v=a.getPoints(),o=i(v),o=t?!o:o,o?(!u&&d[p]&&p++,d[p]={s:new un,p:v},d[p].s.curves=a.curves,u&&p++,f[p]=[]):f[p].push({h:a,p:v[0]});if(!d[0])return e(r);if(d.length>1){let m=!1,x=0;for(let y=0,_=d.length;y<_;y++)h[y]=[];for(let y=0,_=d.length;y<_;y++){let E=f[y];for(let w=0;w<E.length;w++){let S=E[w],T=!0;for(let M=0;M<d.length;M++)n(S.p,d[M].p)&&(y!==M&&x++,T?(T=!1,h[M].push(S)):m=!0);T&&h[y].push(S)}}x>0&&m===!1&&(f=h)}let g;for(let m=0,x=d.length;m<x;m++){l=d[m].s,c.push(l),g=f[m];for(let y=0,_=g.length;y<_;y++)l.holes.push(g[y].h)}return c}},Ga=class extends Gn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}},Kf=class extends Re{constructor(t=1,e=1,n=1,i={}){console.warn('THREE.WebGLMultipleRenderTargets has been deprecated and will be removed in r172. Use THREE.WebGLRenderTarget and set the "count" parameter to enable MRT.'),super(t,e,{...i,count:n}),this.isWebGLMultipleRenderTargets=!0}get texture(){return this.textures}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var ev={type:"change"},xp={type:"start"},iv={type:"end"},iu=new fi,nv=new Hn,Iw=Math.cos(70*Ze.DEG2RAD),Oe=new P,En=2*Math.PI,fe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},vp=1e-6,su=class extends Ga{constructor(t,e=null){super(t,e),this.state=fe.NONE,this.enabled=!0,this.target=new P,this.cursor=new P,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ms.ROTATE,MIDDLE:ms.DOLLY,RIGHT:ms.PAN},this.touches={ONE:gs.ROTATE,TWO:gs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new P,this._lastQuaternion=new ie,this._lastTargetPosition=new P,this._quat=new ie().setFromUnitVectors(t.up,new P(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ps,this._sphericalDelta=new ps,this._scale=1,this._panOffset=new P,this._rotateStart=new $,this._rotateEnd=new $,this._rotateDelta=new $,this._panStart=new $,this._panEnd=new $,this._panDelta=new $,this._dollyStart=new $,this._dollyEnd=new $,this._dollyDelta=new $,this._dollyDirection=new P,this._mouse=new $,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Dw.bind(this),this._onPointerDown=Lw.bind(this),this._onPointerUp=Uw.bind(this),this._onContextMenu=Hw.bind(this),this._onMouseWheel=Ow.bind(this),this._onKeyDown=Bw.bind(this),this._onTouchStart=zw.bind(this),this._onTouchMove=kw.bind(this),this._onMouseDown=Nw.bind(this),this._onMouseMove=Fw.bind(this),this._interceptControlDown=Vw.bind(this),this._interceptControlUp=Gw.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(ev),this.update(),this.state=fe.NONE}update(t=null){let e=this.object.position;Oe.copy(e).sub(this.target),Oe.applyQuaternion(this._quat),this._spherical.setFromVector3(Oe),this.autoRotate&&this.state===fe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=En:n>Math.PI&&(n-=En),i<-Math.PI?i+=En:i>Math.PI&&(i-=En),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Oe.setFromSpherical(this._spherical),Oe.applyQuaternion(this._quatInverse),e.copy(this.target).add(Oe),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Oe.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new P(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new P(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Oe.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(iu.origin.copy(this.object.position),iu.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(iu.direction))<Iw?this.object.lookAt(this.target):(nv.setFromNormalAndCoplanarPoint(this.object.up,this.target),iu.intersectPlane(nv,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>vp||8*(1-this._lastQuaternion.dot(this.object.quaternion))>vp||this._lastTargetPosition.distanceToSquared(this.target)>vp?(this.dispatchEvent(ev),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?En/60*this.autoRotateSpeed*t:En/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Oe.setFromMatrixColumn(e,0),Oe.multiplyScalar(-t),this._panOffset.add(Oe)}_panUp(t,e){this.screenSpacePanning===!0?Oe.setFromMatrixColumn(e,1):(Oe.setFromMatrixColumn(e,0),Oe.crossVectors(this.object.up,Oe)),Oe.multiplyScalar(t),this._panOffset.add(Oe)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;Oe.copy(i).sub(this.target);let r=Oe.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=i/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(En*this._rotateDelta.x/e.clientHeight),this._rotateUp(En*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(En*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-En*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(En*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-En*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panStart.set(n,i)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,r=Math.sqrt(n*n+i*i);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),i=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(i,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(En*this._rotateDelta.x/e.clientHeight),this._rotateUp(En*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,r=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new $,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Lw(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function Dw(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function Uw(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(iv),this.state=fe.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Nw(s){let t;switch(s.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case ms.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=fe.DOLLY;break;case ms.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=fe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=fe.ROTATE}break;case ms.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=fe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=fe.PAN}break;default:this.state=fe.NONE}this.state!==fe.NONE&&this.dispatchEvent(xp)}function Fw(s){switch(this.state){case fe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case fe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case fe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function Ow(s){this.enabled===!1||this.enableZoom===!1||this.state!==fe.NONE||(s.preventDefault(),this.dispatchEvent(xp),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(iv))}function Bw(s){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(s)}function zw(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case gs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=fe.TOUCH_ROTATE;break;case gs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=fe.TOUCH_PAN;break;default:this.state=fe.NONE}break;case 2:switch(this.touches.TWO){case gs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=fe.TOUCH_DOLLY_PAN;break;case gs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=fe.TOUCH_DOLLY_ROTATE;break;default:this.state=fe.NONE}break;default:this.state=fe.NONE}this.state!==fe.NONE&&this.dispatchEvent(xp)}function kw(s){switch(this._trackPointer(s),this.state){case fe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case fe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case fe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case fe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=fe.NONE}}function Hw(s){this.enabled!==!1&&s.preventDefault()}function Vw(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Gw(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var zu=Nx(gv());var lu={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Nn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},uE=new hs(-1,1,1,-1,0,1),Sp=class extends Bt{constructor(){super(),this.setAttribute("position",new ft([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ft([0,2,0,0,2,0],2))}},dE=new Sp,ys=class{constructor(t){this._mesh=new zt(dE,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,uE)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Mo=class extends Nn{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof ee?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Wi.clone(t.uniforms),this.material=new ee({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new ys(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Za=class extends Nn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let i=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}},cu=class extends Nn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var hu=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new $);this._width=n.width,this._height=n.height,e=new Re(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:wn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Mo(lu),this.copyPass.material.blending=Qn,this.clock=new mo}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let i=0,r=this.passes.length;i<r;i++){let o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Za!==void 0&&(o instanceof Za?n=!0:o instanceof cu&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new $);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var uu=class extends Nn{constructor(t,e,n=null,i=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ot}render(t,e,n){let i=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=i}};var vv={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ot(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var bo=class s extends Nn{constructor(t,e,n,i){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new $(t.x,t.y):new $(256,256),this.clearColor=new ot(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Re(r,o,{type:wn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let d=new Re(r,o,{type:wn});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new Re(r,o,{type:wn});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}let a=vv;this.highPassUniforms=Wi.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ee({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new $(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let u=lu;this.copyUniforms=Wi.clone(u.uniforms),this.blendMaterial=new ee({uniforms:this.copyUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:Js,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new ot,this.oldClearAlpha=1,this.basic=new Ge,this.fsQuad=new ys(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new $(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){let e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new ee({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new $(.5,.5)},direction:{value:new $(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new ee({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};bo.BlurDirectionX=new $(1,0);bo.BlurDirectionY=new $(0,1);var xv={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var du=class extends Nn{constructor(){super();let t=xv;this.uniforms=Wi.clone(t.uniforms),this.material=new uo({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new ys(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},te.getTransfer(this._outputColorSpace)===oe&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Hh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Vh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Gh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Wh?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Xh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===xo&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var wo=2*Math.PI,Xi=0,So=1,wp=2;function fE(){let s=document.createElement("canvas");s.width=s.height=256;let t=s.getContext("2d");t.translate(128,128),t.strokeStyle="#fff",t.lineCap="round";function e(i,r,o,a,l){t.beginPath(),t.moveTo(i,r),t.lineTo(o,a),t.lineWidth=l,t.stroke()}for(let i=0;i<6;i++){e(0,0,114,0,11);for(let r of[-1,1])e(24,0,44,24*r,8),e(49,0,79,28*r,10),e(74,0,95,16*r,8),e(28,0,19,16*r,6);t.rotate(wo/6)}let n=new mi(s);return n.anisotropy=4,n}function pE(s,t,e,n){let i=new ee({uniforms:{tint:{value:t},lace:{value:e},sun:n},defines:{KIND:s},transparent:!0,depthWrite:!1,side:De,vertexShader:`
      varying vec2 plane;
      varying vec3 eye,facet;
      varying float visibility;
      attribute float intensity;
      void main(){
        vec4 e=modelViewMatrix*instanceMatrix[3];
        vec3 u=mat3(modelViewMatrix)*instanceMatrix[0].xyz;
        vec3 v=mat3(modelViewMatrix)*instanceMatrix[1].xyz;
        facet=normalize(cross(u,v));
        eye=-e.xyz;
        plane=position.xy;
        #if KIND == 0
          // Suspended powder catches diffuse light in every direction.
          e.xy+=position.xy*length(u);
        #else
          e.xyz+=position.x*u+position.y*v;
        #endif
        // Preserve the portrait even at the peak of the burst.
        visibility=intensity*mix(.57,1.,smoothstep(.105,.365,length(e.xy)));
        gl_Position=projectionMatrix*e;
      }`,fragmentShader:`
      uniform vec3 tint,sun;
      uniform sampler2D lace;
      varying vec2 plane;
      varying vec3 eye,facet;
      varying float visibility;
      void main(){
        float r2=dot(plane,plane);
        float alpha=0.;
        vec3 color=tint;
        #if KIND == 0
          alpha=(exp(-4.2*r2)*.68+.22*(1.-smoothstep(.03,.61,r2)))*(1.-smoothstep(.65,1.,r2));
          color*=1.13;
        #elif KIND == 1

          float light=abs(dot(facet,normalize(mat3(viewMatrix)*sun)));
          float veins=texture2D(lace,plane*.5+.5).a;
          alpha=min(.98,veins*1.46+.068*exp(-3.4*r2))*(.85+.15*light);
          color*=.88+.65*light;
        #else
          // Only an actual reflection of a studio light flashes silver.
          vec3 R=reflect(-normalize(eye),facet);
          float a=max(0.,dot(R,normalize(mat3(viewMatrix)*sun)));
          float b=max(0.,dot(R,normalize(vec3(.84,.4,.36))));
          float flash=pow(a,17.)+.84*pow(b,26.);
          vec2 edge=abs(plane);
          float bevel=max(max(edge.x,edge.y*1.24),.73*edge.x+.82*edge.y);
          float outline=1.-smoothstep(.72,1.,bevel);
          float fresnel=pow(1.-min(1.,abs(dot(normalize(eye),facet))),2.);
          alpha=outline*(.35+.48*fresnel+.80*flash);
          color=tint*(.24+.42*abs(R.y)+1.35*fresnel+4.7*flash);
        #endif
        gl_FragColor=vec4(color,clamp(alpha*visibility,0.,1.));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`});return i.forceSinglePass=!0,i}var Ep=new P,_v=new P,yv=new Pt,$a=new ie,Mv=new ie,bv=new ie,Tp=new P,mE=new P(0,0,1),gE=new P(0,1,0),vE=new ie().setFromAxisAngle(new P(1,0,0),-Math.PI/2),fu=class{constructor(t,{random:e,floor:n,radius:i,bedRadius:r}){this.parent=t,this.random=e,this.floor=n,this.radius=i,this.bedRadius=r,this.colors=[new ot,new ot,new ot],this.light={value:new P(-.4,.7,.5)};let o=fE();this.materials=this.colors.map((a,l)=>pE(l,a,o,this.light)),this.meshes=[],this.shakeT=1/0}setColors(t,e,n,i){this.colors[Xi].set(t),this.colors[So].set(i||e),this.colors[wp].set(n)}setLighting(t){this.light.value.fromArray(t).normalize()}build(t,e,n){for(let i of this.meshes)this.parent.remove(i),i.geometry.dispose(),i.dispose();this.counts=t,this.offset=[0,t[0],t[0]+t[1]],this.meshes=t.map((i,r)=>{let o=new Sn(2,2),a=new ti(new Float32Array(Math.max(i,1)),1);o.setAttribute("intensity",a.setUsage(tu));let l=new ds(o,this.materials[r],Math.max(1,i));return l.count=i,l.userData.keepMat=!0,l.frustumCulled=!1,l.instanceMatrix.setUsage(tu),l.renderOrder=4,this.parent.add(l),l}),this.ambient=e,this.n=t.reduce((i,r)=>i+r,0);for(let i of["pos","vel","axis"])this[i]=new Float32Array(this.n*3);for(let i of["size","term","spin","yaw","angle","phase","delay","land","weight","response"])this[i]=new Float32Array(this.n);this.kind=new Uint8Array(this.n),this.status=new Uint8Array(this.n),this.reset(n)}reset(t){this.refreshAll=!0;let e=this.rng=this.random(t);this.vel.fill(0),this.land.fill(1);for(let n=0;n<this.n;n++){let i=this.kind[n]=n<this.offset[1]?Xi:n<this.offset[2]?So:wp,r=n*3,o=e(),a=e();this.phase[n]=e()*wo,this.yaw[n]=e()*wo,this.angle[n]=e()*wo,this.spin[n]=(e()<.5?-1:1)*(i===wp?4+4*e():1.3+2.6*e()),this.size[n]=i===Xi?.006+.011*o*o:i===So?.024+.026*o:.009+.013*o,this.term[n]=i===Xi?.256+.108*a+.049*o:i===So?.302+.116*a+.069*o:.415+.165*a+.085*o,this.response[n]=i===Xi?.152+.094*a:i===So?.195+.093*a:.23+.105*a,this.weight[n]=i===Xi?.57+.36*e():.74+.25*e(),Tp.set(e()-.5,e()-.5,(e()-.5)*.7).normalize().toArray(this.axis,r);let l=e()*wo;if(n-this.offset[i]<this.ambient[i]){let c=-.31+e()*.94;this.pos[r]=Math.sqrt(.82*.82-c*c)*(.4+.54*e()),this.pos[r+1]=c,this.pos[r+2]=l,this.status[n]=3}else{let c=this.bedRadius*.955*Math.sqrt(e()),u=c*Math.sin(l),h=c*Math.cos(l);this.pos[r]=u,this.pos[r+1]=this.floor(u,h)+.003,this.pos[r+2]=h,this.status[n]=2}}this.shakeT=1/0,this.acc=0,this.swirl=0}shake(){this.shakeT=0;for(let t=0;t<this.n;t++)this.status[t]!==3&&(this.delay[t]=.016+this.rng()*.23+(this.rng()>.62?.19:0),this.status[t]===1?(this.vel[3*t+1]=Math.min(4.6,this.vel[3*t+1]+.56+this.rng()),this.delay[t]=0):this.status[t]=0)}get active(){return Number.isFinite(this.shakeT)}advance(t){if(!this.active){this.acc=0;return}let e=1/60;for(this.acc+=Math.min(t,.1);this.acc>=e;)this.step(e),this.acc-=e}step(t){if(!this.active)return;let e=this.shakeT+=t,n=this.pos,i=this.vel,r=this.rng,o=2.54*Math.exp(-e/1.61)*Math.min(1,e/.27),a=2.61*Math.exp(-e/.74)*Math.min(1,e/.14),l=.69*Math.exp(-e/1.32),c=1.48*Math.sin(e*15.8)*Math.exp(-e/.54);this.swirl+=o*t;let u=0;for(let h=0;h<this.n;h++){if(this.status[h]===3)continue;if(this.status[h]===2){this.land[h]<1&&(this.land[h]=Math.min(1,this.land[h]+t*5),u++);continue}if(u++,e<this.delay[h])continue;let d=h*3,f=this.kind[h],p=this.response[h],v=t/p,g=n[d],m=n[d+1],x=n[d+2];if(this.status[h]===0){this.status[h]=1,this.land[h]=0;let R=Math.sin(16*this.delay[h]);i[d]=1.04*R-1.36*x+(r()-.5)*1.39,i[d+1]=2.26+r()*2.68,i[d+2]=1.38*g+(r()-.5)*1.74,m+=.009}let y=(f===Xi?.034:.102)*Math.sin(this.phase[h]+this.angle[h]*1.72),_=a*1.42*(m-.05)-p*o*o*.82,E=-x*o+g*_+c*(.5-m)+l*Math.sin(3*m+4*e+x)+y,w=a*(1-2.5*(g*g+x*x))+.59*l*Math.cos(3*g-4*x+2.8*e),S=g*o+x*_+l*Math.sin(4*g+3*m-2.9*e)-y*.65;i[d]+=(E-i[d])*v,i[d+1]+=(w-i[d+1]-this.term[h])*v,i[d+2]+=(S-i[d+2])*v,g+=i[d]*t,m+=i[d+1]*t,x+=i[d+2]*t;let T=this.radius-.014-this.size[h],M=Math.hypot(g,m,x);if(M>T){let R=g/M,F=m/M,N=x/M;g=R*T,m=F*T,x=N*T;let H=Math.max(0,i[d]*R+i[d+1]*F+i[d+2]*N);i[d]-=R*H,i[d+1]-=F*H,i[d+2]-=N*H}let b=this.floor(g,x)+.003;m<=b&&(m=b,e>this.delay[h]+.28&&i[d+1]<=.04?(this.status[h]=2,i[d]=i[d+1]=i[d+2]=0):i[d+1]=Math.abs(i[d+1])*.18),n[d]=g,n[d+1]=m,n[d+2]=x,this.angle[h]+=this.spin[h]*t*(.52+Math.min(1.05,Math.abs(i[d])+Math.abs(i[d+2])))}u||(this.shakeT=1/0)}write(t,e){let n=wo*t/e,i=this.active||this.refreshAll;this.refreshAll=this.active;for(let r=0;r<this.meshes.length;r++){let o=this.offset[r],a=i?this.counts[r]:this.ambient[r];if(!a)continue;for(let h=o;h<o+a;h++)this.writeOne(h,n);let l=this.meshes[r],c=l.instanceMatrix,u=l.geometry.attributes.intensity;(!c.updateRanges.length||i)&&(c.clearUpdateRanges(),c.addUpdateRange(0,a*16)),c.needsUpdate=!0,i&&(u.needsUpdate=!0)}}writeOne(t,e){let n=this.kind[t],i=t*3,r=t-this.offset[n],o=this.meshes[n],a=this.size[t],l=this.status[t],c=this.weight[t],u=this.angle[t];if(l===3){let f=this.pos[i+2]+this.swirl+.144*Math.sin(e+this.phase[t]),p=this.pos[i]*(1+.034*Math.sin(e+this.yaw[t]));Ep.set(p*Math.sin(f),this.pos[i+1]+.055*Math.sin(e+this.yaw[t])+.022*Math.sin(e*2+this.phase[t]),p*Math.cos(f)),u+=e*Math.sign(this.spin[t]),c*=.71}else Ep.fromArray(this.pos,i),c*=1-this.land[t]*(n===Xi?.89:n===So?.59:.55);n===Xi?$a.identity():(Tp.fromArray(this.axis,i),$a.setFromAxisAngle(Tp,u),Mv.setFromAxisAngle(mE,this.yaw[t]+(l===3?this.angle[t]:u)*.44),$a.multiply(Mv),l!==3&&this.land[t]>0&&(bv.setFromAxisAngle(gE,this.yaw[t]).multiply(vE),$a.slerp(bv,this.land[t])));let h=l===1?Math.min(1,(this.shakeT-this.delay[t])*12):1,d=a*(.58+.42*h);_v.set(d,d,d),yv.compose(Ep,$a,_v),o.setMatrixAt(r,yv),o.geometry.attributes.intensity.array[r]=c}};function wv(s,t=!1){let e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new Bt,c=0;for(let u=0;u<s.length;++u){let h=s[u],d=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in h.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(h.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in h.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(h.morphAttributes[f])}if(t){let f;if(e)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,u),c+=f}}if(e){let u=0,h=[];for(let d=0;d<s.length;++d){let f=s[d].index;for(let p=0;p<f.count;++p)h.push(f.getX(p)+u);u+=s[d].attributes.position.count}l.setIndex(h)}for(let u in r){let h=Sv(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<h;++d){let f=[];for(let v=0;v<o[u].length;++v)f.push(o[u][v][d]);let p=Sv(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}return l}function Sv(s){let t,e,n,i=-1,r=0;for(let c=0;c<s.length;++c){let u=s[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=u.gpuType),i!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let o=new t(r),a=new re(o,e,n),l=0;for(let c=0;c<s.length;++c){let u=s[c];if(u.isInterleavedBufferAttribute){let h=l/e;for(let d=0,f=u.count;d<f;d++)for(let p=0;p<e;p++){let v=u.getComponent(d,p);a.setComponent(d+h,p,v)}}else o.set(u.array,l);l+=u.count*e}return i!==void 0&&(a.gpuType=i),a}var Fn=2*Math.PI,Be=(...s)=>new P(...s),Ms=(s,t,e)=>Be(e*Math.sin(s),t,e*Math.cos(s)),_i=.842,mu=(Fn-2*_i)/5,gu=Array.from({length:7},(s,t)=>({start:t<2?(t-1)*_i:_i+(t-2)*mu,step:t<2?_i:mu})),xE=Be(1,0,0),Eo=Be(0,1,0),_E=.022;function Ev(s,t){let e=.5+.5*Math.cos(6*s),n=.01*Math.sin(13*s+.9)+.006*Math.sin(21*s-1.7)+.004*Math.sin(8*s-.2);return Ms(s,-.691-.024*e-n,t+.003*e)}function pu(s,t=!1){let e=Math.abs(Math.atan2(Math.sin(s),Math.cos(s))),n=e<_i?e/_i:(e-_i)/mu%1,i=4*n*(1-n),r=-.722-.02*Math.min(1,e/_i);return Ms(s,r-(t?.04:.03)*i,t?.874:.844+.004*i)}var Av=`
uniform sampler2D wrapMap;
vec2 wrapUV(vec3 p){
  return vec2(.5+atan(p.x,p.z)/6.2831853,(-p.y-.46)/.65);
}`,Cv=`
${Av}
uniform bool uWood;
uniform float uNight, uPower;
uniform vec4 uDecor;
uniform vec3 uBulb;
float grainNoise(vec2 x){
  vec2 i=floor(x), t=fract(x);
  t=t*t*(3.-2.*t);
  float j=i.x+i.y*71.;
  return mix(mix(hash(j),hash(j+1.),t.x),mix(hash(j+71.),hash(j+72.),t.x),t.y);
}
vec3 mahogany(vec3 p, vec3 n, vec3 v, float h, float edge){
  // Long interlocked fibres under a clear piano lacquer. Follow the band at
  // the lip and vary the figure slowly across the face without concentric knots.
  vec2 xz=p.xz;
  float x=dot(xz,vec2(.86,.51)), z=dot(xz,vec2(-.51,.86));
  float cut=h-.042*(z-.44)*(z-.44)+.008*x+.004*sin(x*7.+z*2.);
  cut+=.012*(grainNoise(vec2(x*3.-z,cut*7.))-.5);
  float broad=grainNoise(vec2(x*1.7+z*2.,cut*33.));
  float fibre=cut+.0026*grainNoise(vec2(x*6.,cut*22.));
  float thread=grainNoise(vec2(x*4.-z*3.,fibre*123.));
  float fleck=grainNoise(vec2(x*48.+z*17.,fibre*464.));
  float detail=(thread-.5)*.40/(1.+64.*fwidth(fibre))
              +(fleck-.5)*.48/(1.+245.*fwidth(fibre));
  float shift=sin(72.*cut+3.*broad+2.2*n.x)*.085;
  float silk=.82+.42*(broad-.5)+detail+shift;
  vec3 lightDir=normalize(vec3(mix(.61,-.64,uNight),.6,.82));
  float key=.41+.81*max(0.,dot(n,mat3(viewMatrix)*lightDir));
  float shade=1.-.13*smoothstep(.916,.985,h)-.34*(1.-smoothstep(.71,.75,h))
               -.19*band(h,.742,.013)-.64*smoothstep(.980,1.006,h);
  vec3 body=uTint*silk*key*shade*vec3(.87,.86,.93);
  vec3 r=reflect(-v,n);
  float a=atan(r.x,r.z);
  float sheen=.028*band(a,-1.47,.31)+.024*band(a,1.65,.28)+.006*band(a,.4,.72);
  float reflection=pow(max(dot(r,mat3(viewMatrix)*lightDir),0.),7.);
  sheen+=.034*reflection*(.53+.47*broad);
  sheen+=.059*band(r.y,.62,.10)+.048*band(r.y,-.58,.085)+.046*edge;
  body+=vec3(1.,.91,.86)*sheen*(.59+.22*silk);
  return body;
}
vec3 decorLight(vec3 c,vec3 p,float h){
  if(h<.646 || dot(uDecor,vec4(1.))==0.)return c;
  vec2 uv=wrapUV(p);
  vec2 shift=vec2(mix(.0036,-.0036,uNight),-.030);
  vec3 light=texture2D(wrapMap,uv).rgb;
  float spread=texture2D(wrapMap,uv+shift).b;
  float occlusion=(1.-.47*light.r)*(1.-.46*spread);
  float reflection=light.g*uPower*(.22+.78*uNight);
  vec3 warmth=uBulb*reflection*mix(vec3(.26,.22,.15),vec3(.17),float(uWood));
  return mix(c,(c+warmth)*occlusion,smoothstep(.650,.700,h));
}`;function Rv(){let s=[],t=[],e=2401,n=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296;function i(c){let[u,h,d,f,p]=c,v=.844+d,g=u/.844;s.push(Math.sin(g)*v,-Ze.clamp(h,.78,.963),Math.cos(g)*v),t.push(f,p)}function r(c,u,h){i(c),i(u),i(h)}function o(c,u,h,d,f,p,v,g){let m=Math.cos(h),x=Math.sin(h),y=(E,w,S,T=1,M=0)=>{let b=u-x*E+m*w,R=Ze.smoothstep(b,.773,.804)*(1-Ze.smoothstep(b,.95,.975));return[c+m*E+x*w,b,(v+S)*R-6e-4,p*T*R,M]},_=d/g;for(let E of[-1,1]){for(let w=0;w<g;w++){let S=w/g,T=S*d,M=Math.min(.13+S*1.44,1-S)*f*(.8+.27*n()),b=T+M*.88,R=E*M,F=y(T,0,0,.84),N=y(T+.46*_,0,.0019,1,.78),H=y(b+.32*_,R,.001,1,.48);r(F,y(b,R,0,.57),N),r(y(b,R,0,.57),H,N),r(N,H,y(T+_,0,0,.9)),r(y(T+_,0,0,.9),H,y(b+.71*_,R*.94,0,.52))}for(let w=0;w<5;w++){let S=(b,R)=>y(d*b,R*E*.0026*(1-b),R?.002:.004,1,R?0:1),T=w/5,M=(w+1)/5;r(S(T,0),S(T,1),S(M,0)),w!==4&&r(S(T,1),S(M,1),S(M,0))}}}let a=.844*Math.PI;for(let c of[-1,1]){let u=h=>c>0?h:Math.PI-h;for(let h=0;h<9;h++){let d=.598+h*.244+(h===0?0:.024*(n()-.5)),f=.953-.016*n(),p=.83+.17*Math.cos(h*2.37);for(let[v,g]of[2.94,2.58,2.19,1.74,1.16,.74,.33].entries()){let m=[.204,.187,.156,.152,.13,.17,.165][v]*(.78+.25*n());o(c*d,f,u(g+(n()-.5)*.19),m*p,m*.48*p,.39+n()*.31,.003+v*29e-5,16)}}for(let[h,d,f,p]of[[.646,.871,.085,.24],[.808,.825,.034,.69],[1.02,.892,.072,.08],[1.31,.846,.087,.51],[1.69,.89,.077,.2],[2.11,.842,.095,.26],[2.38,.907,.05,.68]])for(let v=0;v<6;v++){let g=u(p+v*Fn/6);o(c*h,d,g,f*(.91+.13*n()),f*.655,.96,.008,12)}}for(let c=0;c<6;c++)o(a,.873,.34+c*Fn/6,.097,.064,.86,.008,12);let l=new Bt;return l.setAttribute("position",new ft(s,3)),l.setAttribute("uv",new ft(t,2)),l.computeVertexNormals(),l}function yE(s,t,e){let n=[],i=[],r=[];for(let a=0;a<=s;a++)for(let l=0;l<=t;l++){let c=a/s,u=l/t,h=n.length/3;n.push(...e(c,2*u-1).toArray()),i.push(c,u),a&&l&&r.push(h-t-2,h-t-1,h,h-t-2,h,h-1)}let o=new Bt;return o.setAttribute("position",new ft(n,3)),o.setAttribute("uv",new ft(i,2)),o.setIndex(r),o.computeVertexNormals(),o}function Ap(s,t,e,n=Be()){let i=new zt(t,e);return i.userData.keepMat=!0,i.position.copy(n),s.add(i),i}function Cp(s,t,e,n,i=!1){let r=new ho(e,i);Ap(s,new cr(r,e.length*2,n,5,i),t)}function ME(s,t,e,n=1){return new ee({side:De,defines:{[s]:1},uniforms:{pigment:{value:new ot(t)},gain:{value:n},night:e.uNight,toBase:e.toBase,decor:e.uDecor,wrapMap:e.wrapMap,studio:e.uLight,lamps:e.uPower,lightTint:e.uBulb},vertexShader:`
      varying vec3 N,V,P;
      uniform mat4 toBase;
      varying vec2 st;
      void main(){
        vec4 pos=vec4(position,1.);
        vec3 n=normal;
        #ifdef USE_INSTANCING
          pos=instanceMatrix*pos;
          mat3 b=mat3(instanceMatrix);
          n=b*(n/vec3(dot(b[0],b[0]),dot(b[1],b[1]),dot(b[2],b[2])));
        #endif
        N=normalMatrix*n;st=uv;
        P=(toBase*modelMatrix*pos).xyz;
        vec4 eye=modelViewMatrix*pos;
        V=-eye.xyz;
        gl_Position=projectionMatrix*eye;
      }`,fragmentShader:`
      ${Av}
      uniform vec3 pigment,lightTint;
      uniform vec4 decor;
      uniform float gain,night,lamps,studio;
      varying vec3 N,V,P;
      varying vec2 st;
      float beam(float x,float w){return exp(-x*x/(w*w));}
      void main(){
        vec3 n=normalize(N),v=normalize(V);
        if(!gl_FrontFacing)n=-n;
        vec3 r=reflect(-v,n);
        vec3 key=mat3(viewMatrix)*normalize(mix(vec3(.6,1.,.7),vec3(-.63,.87,.56),night));
        vec3 fill=mat3(viewMatrix)*normalize(vec3(.85,.52,-.8));
        float s=clamp(dot(n,key)*.67+.33,0.,1.);
        float edge=1.-clamp(dot(n,v),0.,1.);
        float spot=clamp(dot(r,key),0.,1.);
        float strip=beam(r.x-.78,.105)*smoothstep(.05,.6,r.z);
        float back=pow(clamp(dot(fill,n),0.,1.),2.);
        vec3 c=pigment*gain;
        vec3 bounce=mix(vec3(.35,.35,.38),vec3(.17,.19,.29),night);
        vec3 light=bounce+mix(vec3(1.12,1.05,.93),vec3(.79,.80,.88),night)*s
          +vec3(.42,.59,.78)*back;
        float glow=lamps*(.32+.68*night);
        float lift=0.;
        if(glow>0.){
          float offset=length(P.xz)-(.852+${_E}*decor.y);
          lift=glow*texture2D(wrapMap,wrapUV(P)).g*beam(offset,.068);
          light+=lightTint*lift*(.88+.55*max(0.,n.y));
        }
        #ifdef BRASS
          float reflectance=.056+1.25*beam(r.y-.53,.235)+.38*beam(r.y+.53,.17)
                  +.11*s+1.27*strip+1.8*pow(spot,14.);
          c=c*reflectance+vec3(1.,.88,.69)*(.26*edge*edge+.84*pow(spot,42.));
          c*=.8+.2*s+.17*lift;
        #elif defined(STAR)
          c=pigment*(.7+.4*s+.4*strip+.58*lift)+.24*edge;
        #elif defined(LINK)
          float glint=beam(r.y-.41,.24)+.6*beam(r.y+.51,.22)+.44*strip;
          c=pigment*(.18+.35*s+.78*glint+.12*edge)+.24*pow(spot,12.);
          c+=vec3(1.,.88,.68)*lift*.4;
        #elif defined(SILVER)
          float panel=beam(r.y-.49,.17)+.64*beam(r.y+.62,.19)+.83*strip;
          c=pigment*(.038+.13*s+1.41*panel+.48*edge*edge+1.3*pow(spot,18.));
          c+=vec3(1.,.80,.52)*lift*.62;
        #elif defined(CUT_ICE)
          // Flashes of the studio on the crown, deeper blue on the pavilion.
          float panel=beam(r.y-.54,.18)+.39*beam(r.y+.63,.14)+.49*strip;
          float facet=.10+.35*s+.21*st.x+.52*back+.54*beam(r.x+.44,.17);
          c=c*facet+vec3(.82,.92,1.)*(panel*.86+2.3*pow(spot,24.)+.14*edge);
          c+=vec3(1.,.80,.63)*lift*.4;
        #elif defined(NACRE)
          float band=beam(edge-.52,.28);
          vec3 lustre=mix(vec3(.51,.65,1.),vec3(1.,.77,.84),.5+.5*n.y);
          c=c*(.18+.68*s+.21*back)+lustre*(.26*band+.12*edge)
            +.49*pow(spot,5.)+.9*pow(spot,38.)+.23*strip+lightTint*lift*.4;
        #elif defined(HOLLY)
          float vein=1.-smoothstep(.0,.061,abs(st.y-.5));
          float curl=.72+.73*smoothstep(.0,1.,st.x);
          c=c*light*curl+vec3(.63,.77,.71)*(.044*vein+.13*pow(spot,23.)+.045*strip);
        #elif defined(FIR)
          float spring=smoothstep(0.,1.,st.x);
          c=c*light*(.22+.95*spring)+(.022*pow(spot,9.)+.008*edge)*spring;
          c+=vec3(.021,.029,.019)*spring*spring*(.35+.65*s);
        #elif defined(LAMP)
          // A round point of light with a soft centre, even at grazing angles.
          float core=1.-smoothstep(.01,.94,edge);
          c=c*(.12+.14*core)+glow*(c*(.54+2.3*core)+vec3(.63*core*core));
        #elif defined(PEARL)
          c=c*(light*.60+.11)+.18*pow(spot,6.)+.61*pow(spot,37.)+vec3(.15,.19,.26)*edge;
        #else
          c=c*(light*.84+.035)+.09*edge*edge+1.25*pow(spot,40.)+.12*strip;
        #endif
        #ifndef LAMP
          c*=studio;
        #endif
        gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}function rn(s,t,e){let n=[];function i(o,a,l=a,c=a,u=new ie){n.push(new Pt().compose(o,u,Be(a,l,c)))}function r(){if(!n.length)return;let o=new ds(t,e,n.length);return o.userData.keepMat=!0,n.forEach((a,l)=>o.setMatrixAt(l,a)),s.add(o),o}return{put:i,flush:r}}function bE(s){let t=[],e=[],n=[],i=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296;function r(c,u,h,d){let f=Be(u.y-c.y,c.x-u.x,0).normalize(),p=t.length/3,v=(m,x,y)=>{let _=c.clone().lerp(u,m).addScaledVector(f,x*h);t.push(_.x,_.y,_.z+y),e.push(.52*m+.48*_.y,(1+x)*.5)};v(0,0,0),v(.45,-1,d),v(.46,0,d+.64*h),v(.45,1,d),v(1,0,.003);let g=p;n.push(g,g+1,g+2,g,g+2,g+3,g+1,g+4,g+2,g+2,g+4,g+3)}let o=i()*.19-.095,a=c=>Be(o*c*c,c,.13*Math.sin(c*2.2));r(a(0),a(1),.034,.06);for(let c=0;c<10;c++)for(let u of[-1,1]){let h=.035+c*.078+.044*i(),d=a(h),f=(.21+.16*i())*(1-.57*h),p=d.clone().add(Be(u*f,.16+.18*i(),i()*.2-.03));r(d,p,.026+.016*i(),.038)}let l=new Bt;return l.setAttribute("position",new ft(t,3)),l.setAttribute("uv",new ft(e,2)),l.setIndex(n),l.computeVertexNormals(),l}function SE(){return yE(11,6,(s,t)=>{let e=Math.sin(Math.PI*s),n=.198*Math.pow(Math.max(0,e),.84)*(1.16-.32*s);return Be(t*n+.043*s*s,s,.12*e-.06*s+.04*e*Math.abs(t)+.04*s*t)})}function wE(s,t){let e=rn(s,SE(),t.leaf),n=t.greens.map((v,g)=>rn(s,bE(723+g*829),v)),i=v=>pu(v),r=v=>Ms(v,0,1),o=9001,a=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296,l=278,c=[];for(let v=0;v<l;v++){let E=function(S,T,M,b,R,F){M*=.62;let N=y.clone().multiplyScalar(Math.cos(T)).addScaledVector(_,Math.sin(T)).addScaledVector(x,R).normalize(),H=Be().crossVectors(N,x).normalize(),q=Be().crossVectors(H,N),V=new ie().setFromRotationMatrix(new Pt().makeBasis(H,N,q));V.multiply(new ie().setFromAxisAngle(Eo,F));let et=m.clone().addScaledVector(x,S===e?.009:.002);S.put(et,M*b,M,M*.87,V)},g=Fn*v/l,m=i(g),x=r(g),y=i(g+.001).sub(i(g-.001)).normalize(),_=Be().crossVectors(y,x).normalize();c.push(m);for(let S of[-1,1])E(n[(v+S+3)%3],S*(.5+.29*a()),.048+.013*a(),.85,.23+.16*a(),a()-.5);let w=v%2?-1:1;E(n[v%3],w*(.15+.27*a()),.039+.014*a(),.94,.5+.14*a(),a()-.5),E(n[(v+2)%3],Math.PI+w*.63,.044,1.06,.48,-.25),v%3===0&&E(e,w*(.38+.23*a()),.03+.01*a(),.9,.39+.14*a(),w*(.25+.51*a()))}Cp(s,t.greens[0],c,.0036,!0);for(let v of[e,...n])v.flush();let u=new nn(1,14,10),h=rn(s,u,t.berry),d=rn(s,u,t.gold),f=rn(s,u,t.pearl);function p(v,g,m){let x=i(v),y=r(v),_=i(v+.002).sub(i(v-.002)).normalize(),E=Be().crossVectors(_,y),w=(S,T,M,b,R)=>S.put(x.clone().addScaledVector(y,.033*g+R).addScaledVector(_,M*g).addScaledVector(E,b*g),T*g);m?(w(h,.013,-.01,.002,.002),w(h,.01,.011,.008,0),w(h,.008,.006,-.01,.004),w(d,.004,-.007,-.013,.005)):(w(f,.009,0,0,.002),w(d,.004,.013,.004,0))}for(let[v,{start:g,step:m}]of gu.entries())g===0?p(g,1,!1):p(g,.89,!0),v>=2?(p(g+m*.28,.78,!1),p(g+m*.7,.72,!0)):p(g+m*(v?.64:.36),.77,!1);for(let v of[h,f,d])v.flush()}function Pv(s,t,e){let n=new ee({transparent:!0,depthWrite:!1,blending:Js,uniforms:{tint:e.uBulb,power:e.uPower,night:e.uNight},vertexShader:`
      varying vec2 coord;
      void main(){
        coord=position.xy;
        vec4 p=modelViewMatrix*instanceMatrix[3];
        p.xy+=position.xy*instanceMatrix[0].x;
        gl_Position=projectionMatrix*p;
      }`,fragmentShader:`
      varying vec2 coord;
      uniform vec3 tint;
      uniform float power,night;
      void main(){
        float r=dot(coord,coord);
        float halo=exp(-r*6.)*.16+exp(-r*24.)*.48;
        gl_FragColor=vec4(tint,halo*power*mix(.13,.88,night));
        #include <colorspace_fragment>
      }`});n.blending=go,n.blendSrc=ls,n.blendDst=vs,n.blendSrcAlpha=vo,n.blendDstAlpha=vs;let i=rn(s,new Sn(2,2),n);t.forEach(([r,o])=>i.put(r,o*(o>.02?4.1:5.2))),s.userData.halo=i.flush()}function EE(s,{bronze:t,bulb:e},n){let i=[];for(let l=0;l<264;l++)i.push(Ev(Fn*l/264,.846));Cp(s,t,i,.00155,!0);let r=rn(s,new nn(1,16,12),e),o=[],a=[[[.074,9],[.19,24],[.29,5],[.387,14],[.49,6],[.68,19],[.84,5],[.93,10]],[[.094,27],[.202,7],[.345,14],[.416,5],[.55,23],[.72,8],[.798,5],[.913,16]],[[.06,6],[.194,20],[.31,12],[.42,5],[.54,8],[.69,26],[.82,8],[.9,13]],[[.07,24],[.21,9],[.26,5],[.37,17],[.51,6],[.67,9],[.79,26],[.934,5]],[[.086,10],[.16,5],[.32,27],[.439,11],[.52,5],[.61,14],[.74,7],[.89,22]],[[.06,5],[.183,17],[.26,7],[.4,26],[.56,6],[.635,12],[.81,8],[.9,19]],[[.084,11],[.14,5],[.3,24],[.443,6],[.52,13],[.63,5],[.77,23],[.923,8]]];for(let[l,{start:c,step:u}]of gu.entries())for(let[h,d]of a[l]){let f=d*.001,p=Ev(c+u*h,.846+Math.min(.007,f*.7));r.put(p,f),o.push([p,f])}return r.flush(),Pv(s,o,n),o}function TE(s,{gold:t,bulb:e,charm:n},i){let r=[],o=Array.from({length:336},(h,d)=>pu(Fn*d/336,!0));Cp(s,t,o,.00105,!0);let a=rn(s,new fn(.65,1,1,8),t),l=rn(s,new nn(1,14,10),e),c=new un;c.moveTo(0,1),c.quadraticCurveTo(.13,.1,.69,0),c.quadraticCurveTo(.13,-.1,0,-1),c.quadraticCurveTo(-.13,-.1,-.69,0),c.quadraticCurveTo(-.13,.1,0,1);let u=rn(s,new gi(c,{depth:.11,bevelSize:.028,bevelThickness:.05,bevelSegments:1,curveSegments:5}),n);for(let[h,{start:d,step:f}]of gu.entries()){let p=[[.112,.009,.012],[.276,.005,.009],[.442,.01,.014],[.614,.0055,.011],[.907,.006,.009]],v=x=>d+f*(h%2?x:1-x);for(let[x,y,_]of p){let E=pu(v(x),!0);a.put(E.clone().addScaledVector(Eo,-_*.5),y*.56,_,y*.56),E.y-=_+y*.68,l.put(E,y),r.push([E,y])}let g=v(.766),m=pu(g,!0);a.put(m.clone().addScaledVector(Eo,-.005),.00125,.011,.00125),m.y-=.023,u.put(m,.013,.015,.013,new ie().setFromAxisAngle(Eo,g))}return a.flush(),l.flush(),u.flush(),Pv(s,r,i),r}function Iv(s,t){let e=new en;e.getPoint=(r,o=Be())=>o.set(.0108*Math.cos(r*Fn),.00535*Math.sin(r*Fn),0);let n=rn(s,new cr(e,18,.00108,6,!0),t);function i(r,o=!1){let a=new en;a.getPoint=r,a.arcLengthDivisions=64;let l=a.getLength(),c=.017,u=o?1:2,h=Math.max(u,u*Math.round(l/(c*u))),d=l/(h*c);for(let f=0;f<h;f++){let p=a.getUtoTmapping((f+.5)/h),v=r(p),g=a.getTangent(p),m=Be().crossVectors(Be(v.x,0,v.z),g).normalize(),x=Be().crossVectors(g,m),y=new ie().setFromRotationMatrix(new Pt().makeBasis(g,m,x)),_=o?Math.atan2(v.x,v.z)-Math.PI/4:-.42;y.multiply(new ie().setFromAxisAngle(xE,_+(f%2?Math.PI/2:0))),n.put(v,d,1,1,y)}}return{run:i,flush:n.flush}}function AE(s,{chain:t,nacre:e}){let n=rn(s,new nn(1,12,8),e),i=Iv(s,t);for(let[r,{start:o,step:a}]of gu.entries()){let l=r<2,c=h=>{let d=o+h*a,f=l?1-(d/_i)**2:4*h*(1-h);return Ms(d,-.756-(l?.027:.068)*f,.853+.002*f)};i.run(c);let u=c(0);if(o!==0){let h=Ms(o,u.y,.795),d=u.clone().sub(h);Ap(s,new fn(.0016,.0016,d.length(),7),t,u.clone().lerp(h,.5)).quaternion.setFromUnitVectors(Eo,d.normalize())}n.put(u,.0085),n.put(c(.5),.012);for(let h of[.22,.78])n.put(c(h),.0065)}i.flush(),n.flush(),LE(s)}function CE(){let s=[],t=[];function e(i,r,o,a,l,c,u,h,d=!1){let f=d?12:8,p=[],v=[],g=[],m=Math.sin(l),x=Math.cos(l),y=(w,S,T)=>[r+w*x+S*m,o-w*m+S*x,a+T];for(let w=0;w<f;w++){let S=Fn*w/f,T=Math.cos(S)*c,M=Math.sin(S)*u*(d?1:1-.42*Math.abs(Math.cos(S)));v.push(y(M,T,0)),g.push(y(M,T,-h*.23)),p.push(y(.54*M,.55*T,h*(d?.74:.63)))}let _=y(0,0,h),E=y(0,0,-h*.85);for(let w=0;w<f;w++){let S=(w+1)%f;i.push(..._,...p[S],...p[w],...p[w],...p[S],...v[w],...v[w],...p[S],...v[S],...v[w],...v[S],...g[w],...g[w],...v[S],...g[S],...g[w],...g[S],...E)}}for(let i=0;i<6;i++){let r=Fn*i/6,o=(a,l,c,u,h,d,f,p,v)=>{e(a,Math.cos(r)*l+Math.sin(r)*c,Math.cos(r)*c-Math.sin(r)*l,u,r+h,d,f,p,v)};o(s,0,.514,0,0,.504,.083,.072);for(let a of[-1,1])o(s,.114*a,.578,.014,.86*a,.198,.061,.044),o(t,.106*a,.567,.043,.86*a,.158,.042,.047);o(t,0,.369,.068,0,.202,.079,.068),o(t,0,.817,.044,0,.18,.078,.06),o(s,.146,.254,.006,Math.PI/6,.167,.077,.057),o(t,.154,.268,.052,Math.PI/6,.135,.061,.048),o(s,0,.695,.06,0,.052,.052,.047,!0)}e(s,0,0,.075,0,.213,.213,.091,!0),e(t,0,0,.146,0,.172,.172,.116,!0);function n(i){let r=new Bt,o=[];for(let a=0;a<i.length;a+=3)o.push(Math.min(1,i[a+2]*6+.28),0);return r.setAttribute("position",new ft(i,3)),r.setAttribute("uv",new ft(o,2)),r.computeVertexNormals(),r}return[n(s),n(t)]}function RE(s,{silver:t,ice:e,pendantLinks:n}){let[i,r]=CE(),o=rn(s,i,t),a=rn(s,r,e),l=Iv(s,n),c=rn(s,new nn(1,9,6),t),u=rn(s,new fn(1,1,1,7),t);function h(d,f,p,v){let x=Ms(d,-.756,.853),y=Ms(d,-.756,.795),_=x.clone().sub(y);u.put(x.clone().lerp(y,.5),.0018,_.length(),.0018,new ie().setFromUnitVectors(Eo,_.normalize())),c.put(x,.006);let E=d-.13*Math.sin(d),w=new ie().setFromEuler(new dn(-.055,E,v,"YXZ")),S=Ms(d,-p,.853+.012),T=Be(0,f*.982,0).applyQuaternion(w).add(S);l.run(M=>x.clone().lerp(T,M),!0),o.put(S,f,f,f,w),a.put(S,f,f,f,w)}for(let d=0;d<6;d++){let f=_i+d*mu,p=d<3?1:-1;h(f,d===0||d===5?.06:.052,.862,p*.074)}for(let d of[o,a,l,c,u])d.flush()}function Tv(s,t,e,n){let i=new Float32Array(t*e),r=new Float32Array(t*e);for(let o=0;o<e;o++){let a=o*t,l=0;for(let c=-2*n;c<t;c++){let u=c+n,h=c-n-1;l+=s[a+(u+t)%t],h>=-n&&(l-=s[a+(h+t)%t]),c>=0&&(i[a+c]=l/(2*n+1))}}for(let o=0;o<t;o++){let a=0;for(let l=-n;l<e;l++)l+n<e&&(a+=i[(l+n)*t+o]),l>n&&(a-=i[(l-n-1)*t+o]),l>=0&&(r[l*t+o]=a/(2*n+1))}return r}function PE(s,t=[],e=0){let o=new Uint8Array(270336),a=new Uint8Array(270336*4),l=new Pt,c=new Pt,u=Be();function h(g,m,x,y,_,E,w){x-=1536*Math.round((x-g)/1536),_-=1536*Math.round((_-g)/1536);let S=Math.floor(Math.min(g,x,_)),T=Math.ceil(Math.max(g,x,_)),M=Math.max(0,Math.floor(Math.min(m,y,E))),b=Math.min(175,Math.ceil(Math.max(m,y,E))),R=x-g,F=y-m,N=_-g,H=E-m,q=R*H-F*N;if(!(Math.abs(q)<.001))for(let V=M;V<=b;V++)for(let et=S;et<=T;et++){let L=et+.5-g,k=V+.5-m,X=(L*H-k*N)/q,J=(R*k-F*L)/q;if(X>=0&&J>=0&&J+X<=1){let ut=V*1536+(et+1536)%1536;o[ut]<w&&(o[ut]=w)}}}s.updateMatrixWorld(!0);let d=s.matrixWorld.clone().invert();s.traverse(g=>{if(!g.isMesh||g.material.transparent)return;let m=g.geometry.attributes.position,x=g.geometry.index?.array,y=new Float32Array(m.count*2);for(let _=0;_<(g.count??1);_++){l.multiplyMatrices(d,g.matrixWorld),g.isInstancedMesh&&(g.getMatrixAt(_,c),l.multiply(c));for(let E=0;E<m.count;E++)u.fromBufferAttribute(m,E).applyMatrix4(l),y[E*2]=1536*(.5+Math.atan2(u.x,u.z)/Fn),y[E*2+1]=176*(-u.y-e-.46)/.65;for(let E=0;E<(x?.length??m.count);E+=3){let w=2*(x?x[E]:E),S=2*(x?x[E+1]:E+1),T=2*(x?x[E+2]:E+2);h(y[w],y[w+1],y[S],y[S+1],y[T],y[T+1],g.material.defines?.FIR?218:250)}}});let f=(g,m)=>Tv(Tv(g,1536,176,m),1536,176,m),p=f(o,2),v=f(p,6);for(let g=0;g<270336;g++)a[g*4]=p[g],a[g*4+2]=v[g],a[g*4+3]=255;for(let[g,m]of t){let x=1536*(.5+Math.atan2(g.x,g.z)/Fn),y=176*(-g.y-e-.46)/.65;for(let _=Math.max(0,Math.round(y)-48);_<=Math.min(175,y+48);_++)for(let E=Math.round(x)-50;E<=x+50;E++){let w=((E-x)*.844*Fn/1536)**2+((_-y)*.65/176)**2,S=((1536+E)%1536+_*1536)*4+1;a[S]=Math.min(255,a[S]+m/.013*(155*Math.exp(-670*w)+72*Math.exp(-128*w)))}}return{w:1536,h:176,data:a}}function IE({w:s,h:t,data:e}){let n=new tn(e,s,t);return n.wrapS=zi,n.generateMipmaps=!0,n.magFilter=ye,n.minFilter=Mn,n.needsUpdate=!0,n}function LE(s){let t=new Map;s.updateMatrixWorld(!0);let e=s.matrixWorld.clone().invert();s.traverse(n=>{!n.isMesh||n.isInstancedMesh||(t.has(n.material)||t.set(n.material,[]),t.get(n.material).push(n))});for(let[n,i]of t){if(i.length<2)continue;let r=i.map(o=>{let a=o.geometry.clone().applyMatrix4(new Pt().multiplyMatrices(e,o.matrixWorld));return o.removeFromParent(),a});Ap(s,wv(r),n)}}function Lv(s,t){let e=new ve,n=new ve,i=new ve,r=new ve,o=new ve;s.add(e,n,i,r,o);let a={...t,toBase:{value:new Pt}},l=(f,p,v)=>ME(f,p,a,v),c={gold:l("BRASS",15383674),bronze:l("BRASS",9991243),charm:l("STAR",16768145),berry:l("ENAMEL",16777215),pearl:l("PEARL",16772569),bulb:l("LAMP",16777215),silver:l("SILVER",13754095),chain:l("LINK",16777215),pendantLinks:l("LINK",13754095),ice:l("CUT_ICE",16777215),nacre:l("NACRE",16777215),leaf:l("HOLLY",16777215,1.21),greens:[.58,.96,1.31].map(f=>l("FIR",16777215,f))},u=[[e,()=>wE(e,c)],[n,()=>EE(n,c,t)],[i,()=>TE(i,c,t)],[r,()=>RE(r,c)],[o,()=>AE(o,c)]],h=[],d=0;return{updateFrame(){d&&(s.updateWorldMatrix(!0,!1),a.toBase.value.copy(s.matrixWorld).invert())},lighting(f,p,v){t.uNight.value=f==="night"?1:0,t.uPower.value=n.visible||i.visible?p:0;for(let g of[n,i])g.userData.halo&&(g.userData.halo.visible=v)},update(f,p){e.visible=f.garland,n.visible=f.lights&&!f.garland,i.visible=f.lights&&f.garland,r.visible=f.flakes,o.visible=f.pearls,n.position.y=-.022,o.scale.x=o.scale.z=f.garland?1.021:f.lights?1.013:1,r.scale.x=r.scale.z=o.scale.x;let v=u.reduce((g,[m],x)=>g|m.visible<<x,0);if(v!==d){d=v;let g=t.wrapMap.value;g&&g.image.data.fill(0);for(let[m,[x,y]]of u.entries()){if(!x.visible)continue;if(!h[m]){let T=y();h[m]=PE(x,T||[],x.position.y)}let{data:_,w:E,h:w}=h[m];g||(g=t.wrapMap.value=IE({w:E,h:w,data:new Uint8Array(_.length)}));let S=g.image.data;for(let T=0;T<_.length;T+=4)S[T]=Math.max(S[T],_[T]),S[T+1]=Math.max(S[T+1],_[T+1]),S[T+2]=Math.max(S[T+2],_[T+2]),S[T+3]=255}g&&(g.needsUpdate=!0)}c.greens.forEach(g=>g.uniforms.pigment.value.set(p.pine)),c.leaf.uniforms.pigment.value.set(p.pine),c.berry.uniforms.pigment.value.set(p.berry),c.bulb.uniforms.pigment.value.set(p.bulb),c.ice.uniforms.pigment.value.set(p.jewel),c.nacre.uniforms.pigment.value.set(p.pearl),c.chain.uniforms.pigment.value.set(p.pearlChain),t.uBulb.value.set(p.bulb),t.uDecor.value.set(+f.pearls,+f.garland,+f.lights,+f.flakes)}}}var xu=[{id:"Arial Black",weight:900,italic:!0},{id:"Arial",weight:600},{id:"Cinzel",latin:!0,weight:600},{id:"Bodoni Moda",latin:!0,weight:600},{id:"Noto Serif KR",weight:600},{id:"Gowun Batang",weight:700},{id:"Pretendard",weight:600},{id:"Gowun Dodum",weight:400},{id:"Nanum Pen Script",weight:400,scale:1.4},{id:"Italianno",latin:!0,weight:400,scale:1.5}],vu=new Map,Rp="system:",Nv=s=>typeof s=="string"&&s.trim()&&s.length<=200&&!/[\x00-\x1f\x7f]/.test(s),_u=s=>'"'+s.replace(/["\\]/g,"\\$&")+'"';function Dv({postscriptName:s,fullName:t,family:e}){let n=[s,t,e].map(i=>Nv(i)?i.trim():"");return n.some(Boolean)?Rp+JSON.stringify(n):""}function Ja(s){if(typeof s!="string"||!s.startsWith(Rp)||s.length>1300)return null;try{let t=JSON.parse(s.slice(Rp.length));if(Array.isArray(t)&&t.length===3&&t.some(Boolean)&&t.every(e=>e===""||Nv(e)))return t}catch{}return null}var Uv=([s,t,e])=>t||e||s;function Pp(s){return xu.some(t=>t.id===s)||!!Ja(s)}function DE(s){if(vu.has(s))return vu.get(s);let t=Ja(s);if(!t)return null;let e="MemorialPlate"+vu.size,n=[...new Set(t.filter(Boolean))].map(o=>"local("+_u(o)+")"),i=new FontFace(e,n.join(","));document.fonts.add(i);let r={id:e,weight:400,face:i};return vu.set(s,r),r}function yu(s){let t=xu.find(n=>n.id===s)||DE(s)||xu[1],e=(t.italic?"italic ":"")+t.weight+" ";return{...t,css:n=>e+n+"px "+_u(t.id)+', Arial, "Malgun Gothic", sans-serif'}}async function Ka(s,t){let e=yu(s);if(e.face)return e.face.load();if(t)return document.fonts.load(e.css(64),t)}function Fv(s,t){let e=[],n=!1,i="",r=!1,o=Array.from(document.querySelectorAll("[data-plate-font]"),l=>{let c=l.dataset.plateFont,u=c==="font",h=u?"\uBA54\uC778 \uBB38\uAD6C":"\uBCF4\uC870 \uBB38\uAD6C",d=u?"plateFont":"plateSubFont";l.innerHTML=`
      <div class="font-source-tabs" role="group" aria-label="${h} \uAE00\uAF34 \uCD9C\uCC98">
        <button type="button" data-font-tab="app">\uC9C0\uC6D0 \uAE00\uAF34</button>
        <button type="button" data-font-tab="system">\uC2DC\uC2A4\uD15C \uAE00\uAF34</button>
      </div>
      <select id="${d}" class="font-preview-select" aria-label="${h} \uC9C0\uC6D0 \uAE00\uAF34"></select>
      <div class="font-source-panel system-font-panel" hidden>
        <button type="button" class="system-font-browse">\uB0B4 \uCEF4\uD4E8\uD130 \uAE00\uAF34 \uBCF4\uAE30</button>
        <div class="sg-local-name">
          <input type="text" maxlength="200" autocomplete="off" aria-label="${h} \uC124\uCE58 \uAE00\uAF34 \uAC80\uC0C9 \uB610\uB294 \uC9C1\uC811 \uC785\uB825" placeholder="\uAE00\uAF34 \uAC80\uC0C9 \uB610\uB294 \uC9C1\uC811 \uC785\uB825">
          <button type="button" class="system-font-browse" data-apply>\uC801\uC6A9</button>
        </div>
        <select class="system-font-select" aria-label="${h} \uC2DC\uC2A4\uD15C \uAE00\uAF34" hidden></select>
        <small role="status" data-system-font-status></small>
      </div>`;let f=L=>l.querySelector(L),p=f("#"+d),v=f(".system-font-panel"),g=f(".system-font-select"),m=f(".system-font-browse"),x=f("input"),y=f("small"),_=Array.from(l.querySelectorAll("[data-font-tab]")),E,w,S=0,T="",M=!1;p.add(new Option("\uC9C0\uC6D0 \uAE00\uAF34 \uC120\uD0DD","")),p.options[0].disabled=!0;for(let L of xu){let k=new Option(L.id,L.id);k.style.fontFamily=_u(L.id),p.add(k)}function b(){m.disabled=n,m.textContent=e.length?"\uAE00\uAF34 \uBAA9\uB85D \uC0C8\uB85C\uACE0\uCE68":"\uB0B4 \uCEF4\uD4E8\uD130 \uAE00\uAF34 \uBCF4\uAE30",y.textContent=T||i||"\uC124\uCE58\uB41C \uAE00\uAF34\uC758 \uC774\uB984\uB9CC \uC800\uC7A5\uD574\uC694.",y.dataset.state=(T?M:r)?"error":"ready"}function R(L){w=L?"system":"app",p.hidden=L,v.hidden=!L;for(let k of _){let X=k.dataset.fontTab===w;k.classList.toggle("selected",X),k.setAttribute("aria-pressed",String(X))}}let F=L=>L.toLowerCase().replace(/[\s_-]+/g,"");function N(){let L=F(x.value),k=document.createDocumentFragment(),X=new Option("\uC2DC\uC2A4\uD15C \uAE00\uAF34 \uC120\uD0DD","");X.disabled=!0,k.append(X);let J=0;for(let{key:ut,label:Nt,family:W,index:j}of e){if(L&&!j.includes(L))continue;let xt=new Option(Nt,ut);xt.style.fontFamily=_u(W),k.append(xt),J++}g.replaceChildren(k),L&&e.length?(X.textContent=J?"\uAC80\uC0C9 \uACB0\uACFC "+J+"\uAC1C":"\uAC80\uC0C9 \uACB0\uACFC \uC5C6\uC74C",g.selectedIndex=0,g.hidden=!1):H()}function H(){let L=Ja(E);L?(g.value=E,g.value||(g.add(new Option(Uv(L),E)),g.value=E)):g.value="",g.hidden=!L&&!e.length}function q(L=!1){let k=s()[c];if(!L&&E===k)return;S++,E=k;let X=Ja(k);p.value=X?"":k;let J=!!x.value;if(x.value="",T="",M=!1,R(!!X),J?N():H(),b(),X){let ut=S;Ka(k).catch(()=>{S===ut&&(T="\uC774 \uAE30\uAE30\uC5D0\uC11C \uAE00\uAF34\uC744 \uCC3E\uC9C0 \uBABB\uD574 \uAE30\uBCF8 \uAE00\uAF34\uB85C \uD45C\uC2DC\uD574\uC694.",M=!0,b())})}}async function V(L){if(!L)return;let k=++S;try{if(await Ka(L),k!==S)return;E===L?q(!0):t("plate."+c,L)}catch{if(k!==S)return;x.value||H(),M=!0,T="\uC124\uCE58\uB41C \uAE00\uAF34 \uC774\uB984\uC744 \uD655\uC778\uD574 \uC8FC\uC138\uC694. \uAE30\uC874 \uC120\uD0DD\uC744 \uC720\uC9C0\uD588\uC5B4\uC694.",b()}}for(let L of _)L.addEventListener("click",()=>{S++;let k=L.dataset.fontTab==="system";R(k),k&&!e.length&&!i&&a()});m.addEventListener("click",a),g.addEventListener("change",()=>V(g.value)),p.addEventListener("change",()=>{p.value&&t("plate."+c,p.value)});function et(){let L=x.value.trim();if(!L)return x.focus();let k=e.find(J=>F(J.label)===F(L)),X=g.options.length===2&&e.length?g.options[1].value:null;V(k?.key||X||Dv({fullName:L}))}return f("[data-apply]").addEventListener("click",et),x.addEventListener("input",()=>{S++,T="",M=!1,N(),b()}),x.addEventListener("keydown",L=>{L.key==="Enter"&&!L.isComposing&&(L.preventDefault(),et())}),{sync:q,options:N,report:b,focus:()=>(v.hidden?p:g.hidden?m:g).focus({preventScroll:!0})}});async function a(){if(!n){n=!0,r=!1,i="\uC124\uCE58\uB41C \uAE00\uAF34\uC744 \uD655\uC778\uD558\uACE0 \uC788\uC5B4\uC694.",o.forEach(l=>l.report());try{if(!window.queryLocalFonts){i="\uBAA9\uB85D\uC744 \uC9C0\uC6D0\uD558\uC9C0 \uC54A\uB294 \uBE0C\uB77C\uC6B0\uC800\uC608\uC694. \uC124\uCE58\uB41C \uAE00\uAF34 \uC774\uB984\uC744 \uC785\uB825\uD574 \uC8FC\uC138\uC694.";return}let l=await window.queryLocalFonts(),c=new Map;for(let h of l){let d=Dv(h);if(!d)continue;let f=Ja(d),p=Uv(f),v=f.join(" ").toLowerCase().replace(/[\s_-]+/g,"");c.set(d,{key:d,label:p,family:f[2]||p,index:v})}let u=new Intl.Collator("ko",{numeric:!0});e=Array.from(c.values()).sort((h,d)=>u.compare(h.label,d.label)),o.forEach(h=>h.options()),i=e.length?"\uAE00\uAF34 "+e.length+"\uAC1C \xB7 \uD30C\uC77C\uC740 \uC800\uC7A5\uB418\uC9C0 \uC54A\uC544\uC694.":"\uBAA9\uB85D\uC774 \uBE44\uC5B4 \uC788\uC5B4\uC694. \uAE00\uAF34 \uC774\uB984\uC744 \uC9C1\uC811 \uC785\uB825\uD574 \uC8FC\uC138\uC694."}catch{r=!0,i="\uBAA9\uB85D\uC744 \uBCF4\uB824\uBA74 \uB85C\uCEEC \uAE00\uAF34 \uC811\uADFC\uC744 \uD5C8\uC6A9\uD574 \uC8FC\uC138\uC694. \uC774\uB984\uC73C\uB85C\uB3C4 \uC801\uC6A9\uD560 \uC218 \uC788\uC5B4\uC694."}finally{n=!1,o.forEach(l=>l.report())}}}return{sync:l=>o.forEach(c=>c.sync(l)),focus:()=>o[0].focus()}}var yr=Math.PI*2,UE=[[-.4,.72,1,.303,.26,.79],[-.08,.838,1,.29,-.22,.54],[.277,.826,1,.325,.81,.91],[.487,.65,1,.207,.44,.83],[.637,.438,1,.277,-.11,.91],[.392,.418,1,.122,.91,.45],[-.605,.444,1,.259,.51,.98],[-.765,.222,1,.121,.18,.55],[-.601,.033,1,.193,.34,.64],[-.74,-.283,1,.195,.85,.68],[-.382,-.35,1,.127,.09,.72],[.679,-.07,1,.192,.3,.65],[.69,-.305,1,.11,.78,.56],[.377,-.384,1,.125,.43,.67],[.789,.081,1,.181,.99,.53],[-.684,.251,1,.155,.983,.54],[-.625,.626,1,.177,.18,.57],[.674,.567,1,.218,.54,.61],[.525,.277,1,.094,.05,.77],[.595,-.333,1,.115,.12,.91],[-.767,-.196,1,.15,.657,.62],[-.236,.585,1,.095,.83,.59],[-.502,.337,1,.082,.06,.52],[.67,.012,1,.059,.64,.57],[-.494,-.048,1,.071,.74,.65],[.512,.298,1,.065,.43,.74],[.524,-.19,1,.054,-.21,.76],[-.41,.49,1,.062,.71,.6],[-.905,.367,1,.193,.738,.49],[-.961,-.09,1,.234,.04,.88],[.922,.332,1,.273,.45,.86],[.946,-.225,1,.243,.78,.73],[.782,.599,-1,.255,.163,.82],[-.45,.89,-1,.211,.03,.8],[.054,.992,-1,.293,.513,.68],[-.783,.589,-1,.335,.83,.79],[-.56,.294,-1,.217,.13,.82],[.23,.447,-1,.363,.76,.87],[-.146,.275,-1,.132,.401,.74],[.557,-.016,-1,.268,.5,.67],[-.741,-.13,-1,.309,.872,.94],[-.323,-.334,-1,.24,.695,.83],[.248,-.33,-1,.162,.22,.77],[.775,-.347,-1,.139,.94,.73],[-.362,.464,-1,.224,.135,.92],[.551,.48,-1,.206,.59,.84],[.02,.69,-1,.24,.47,.78],[.38,.732,-1,.212,.48,.85],[-.748,.277,-1,.26,-.73,.96],[.796,.183,-1,.281,.67,.76],[-.443,.069,-1,.184,.157,.94],[.273,.083,-1,.232,.61,.95],[-.046,-.047,-1,.28,.834,.94],[.049,-.372,-1,.125,.56,.93],[.538,-.277,-1,.185,.86,.94],[-.589,-.371,-1,.135,.74,.96],[-.77,-.444,-1,.154,.39,.85],[.36,-.141,-1,.133,.27,.94],[-.161,.614,-1,.147,.06,.89],[-.211,-.152,-1,.128,-.73,.79]],NE=[[-.534,-.246,.43,.21,-.32,-.34,-.32,.96],[.596,.149,.451,.186,.87,.12,.11,.97],[.27,.637,.227,.198,.095,-.34,.23,1],[-.559,.248,.173,.225,.836,-.12,-.63,.95],[.507,-.314,.336,.173,.26,.58,-.16,1],[-.701,-.092,-.106,.16,-.73,.59,.86,.64],[.677,.042,-.219,.194,.64,.57,-.97,.76],[-.041,.633,-.245,.237,.44,-.47,.81,.73],[.457,.29,-.458,.255,.41,.62,.25,.54],[-.458,-.028,-.541,.201,.613,-.41,.21,.55],[.324,-.252,-.528,.204,.52,.36,.71,.67],[-.302,.478,-.452,.239,-.62,.09,.27,.92],[-.547,.312,-.319,.188,.17,.83,.65,.77],[-.584,-.218,-.354,.191,.84,.53,-.35,.86],[-.322,-.241,-.54,.152,.07,-.426,.33,.8],[.083,.391,-.64,.243,.19,-.13,.16,.77],[.379,.524,-.395,.17,.47,-.62,.52,.95],[.531,-.078,-.332,.236,-.63,-.065,-.427,.93],[.577,-.302,-.157,.15,.17,.38,.27,.75],[.281,.178,-.54,.117,.93,.06,-.56,.85],[-.306,.167,-.473,.145,.07,-.13,.37,.72],[-.07,-.11,-.71,.129,.2,.39,.21,.89],[.097,-.315,-.643,.131,.14,.09,-.28,.81],[-.401,.365,.621,.087,.64,.17,.13,.97],[-.449,-.078,.672,.079,.52,.02,-.19,1],[-.325,-.305,.661,.069,.19,.14,.27,.98],[.452,.396,.585,.073,.12,-.38,.05,.97],[.41,-.166,.628,.087,.35,.08,.23,.96],[.12,.639,.571,.058,.16,.32,.16,.96]];function Ov(){let s=4859781;return()=>(s=Math.imul(1664525,s)+1013904223|0,(s>>>0)/4294967296)}var ni=s=>Math.min(1,Math.max(0,s)),Mu=s=>s-Math.floor(s);function FE(s){let t=s>>1,e=new Uint8Array(s*t*4),n=new Uint16Array(s*t).fill(65535),i=Ov(),r=new Float32Array(s),o=new Float32Array(s);for(let l=0;l<s;l++){let c=((l+.5)/s-.5)*yr;r[l]=Math.sin(c),o[l]=Math.cos(c)}for(let[l,c,u,h,d,f]of UE){let p=u*Math.sqrt(1-l*l-c*c),v=Math.asin(c),m=(Math.atan2(l,p)/yr+.5)*s,x=Math.hypot(l,p),y=h*1.16,_=Math.max(0,Math.floor((.5+(v-y)/Math.PI)*t)),E=Math.min(t,Math.ceil((.5+(v+y)/Math.PI)*t)),w=Array.from({length:6},(M,b)=>{let R=d+b*yr/6;return{u:Math.cos(R),v:Math.sin(R),length:.7+.43*i(),width:.345+.3*i(),period:22+Math.floor(18*i()),tilt:i()-.5,cut:i(),bias:i()-.5}}),S=Math.cos(y),T=1/Math.sin(h);for(let M=_;M<E;M++){let b=((M+.5)/t-.5)*Math.PI,R=Math.sin(b),F=Math.cos(b),N=(S-c*R)/(x*F);if(N>=1)continue;let H=Math.acos(Math.max(-1,N))*s/yr,q=Math.floor(m-H),V=Math.min(q+s,Math.ceil(m+H));for(let et=q;et<V;et++){let L=(et+s)%s,k=M*s+L,X=F*r[L],J=F*o[L],ut=(X*p-J*l)/x*T,Nt=(R*x-(X*l+J*p)*c/x)*T,W=w[(Math.round((Math.atan2(Nt,ut)-d)*6/yr)+12)%6],j=(W.u*ut+W.v*Nt)/W.length,xt=(W.u*Nt-W.v*ut)/W.length,lt=Math.abs(xt),Ct=xt>0?1:-1,Ot=j-.61*lt,Ut=Ot*W.period+W.cut,Wt=Mu(Ut),nt=Math.floor(Ut),at=Mu(19.3*Math.sin(nt*4.11+Ct+W.cut*9)),D=Mu(Ut*.185+.26*W.bias),wt=.76+.3*at+.152*Wt-.213*D,ct=ni((j-.4)*3.2)*(.21+W.cut*.4)*ni(.59-D),Mt=j>.35&&j<.77&&at<.18&&W.cut<.49?.65:1,pt=W.width*(1+Ct*.27*W.bias)*(wt-ct)*Mt,kt=j+lt/pt;if(Math.max(kt,(j*.94+lt*.23)*1.008)>=1||j<0)continue;let I=(j+lt*.57)*h*1e5;if(I>n[k])continue;n[k]=I;let A=ni(1-lt*52),G=ni(1-Math.abs(Wt-.13)*8),Q=ni(1-(1-kt)*56),rt=ni(1-Math.abs(D-.12)*15),tt=i()-.5,Rt=lt/(j+.002),gt=ni(.5+tt*.6+(at-.5)*.35+G*.5),bt=Mu((j+lt*.52)*10+W.cut),Qt=(Rt>.36?-.21:.18)+W.tilt*.3,ht=Ct*(Qt+.14*(Wt-.5)+.12*(at-.5)+.09*tt+.18*G),Tt=.11+.1*bt+W.bias*.45+.07*tt,Ht=W.u*Tt-W.v*ht,Gt=W.v*Tt+W.u*ht,At=Ht*p/x-Gt*l*c/x,ne=Gt*x,qt=-Ht*l/x-Gt*p*c/x,de=.18+.4*gt+.28*rt+.49*A+.23*Q+.14*bt,O=f*(.26+.29*gt+.24*Wt+.13*Ct*W.bias+.16*G+.21*Q+.22*A+.16*rt),mt=k*4;e[mt]=255*ni(.5+.84*(At*o[L]-qt*r[L])),e[mt+1]=255*ni(.5+.84*(ne*F-(At*r[L]+qt*o[L])*R)),e[mt+2]=255*ni(de),e[mt+3]=255*ni(O)}}}let a=new tn(e,s,t);return a.wrapS=zi,a.minFilter=Mn,a.magFilter=ye,a.generateMipmaps=!0,a.anisotropy=4,a.needsUpdate=!0,a}function Bv(s){let t=new ve,e=new ot,n=new ot,i={value:new P(1,1,1)},r={value:1},o={value:new P(-.64,.72,.37).normalize()},a=window.matchMedia("(max-width:600px)").matches,l=FE(a?2048:4096),c=new nn(.978,128,86,0,yr,0,2.276);for(let u of[!0,!1]){let h=new ee({uniforms:{uIce:{value:l},uTint:{value:n},uGain:i,uKey:o,uDensity:r,uFar:{value:u?1:0}},transparent:!0,depthWrite:!1,side:u?Ce:Dn,vertexShader:`
        varying vec3 localN,eyeP;
        void main(){
          localN=normalize(position);
          vec4 p=modelViewMatrix*vec4(position,1.);
          eyeP=p.xyz;
          gl_Position=projectionMatrix*p;
        }`,fragmentShader:`
        uniform sampler2D uIce;
        uniform vec3 uGain,uKey;
        uniform float uFar,uDensity;
        uniform vec3 uTint;
        uniform mat3 normalMatrix;
        varying vec3 localN,eyeP;
        const float pi=3.14159265;
        void main(){
          vec3 p=normalize(localN);
          vec2 uv=vec2(atan(p.x,p.z)*.5,asin(clamp(p.y,-1.,1.)))/pi+.5;
          vec2 dx=dFdx(uv),dy=dFdy(uv);
          dx.x-=floor(dx.x+.5);dy.x-=floor(dy.x+.5);
          vec4 f=textureGrad(uIce,uv,dx,dy);
          // A longer light path through the back of the glass softens distant ice.
          if(uFar>.5) f=mix(f,textureLod(uIce,uv,4.45),.72);
          if(f.a<.004) discard;
          vec3 t=normalize(vec3(p.z,0.,-p.x)),b=cross(p,t);
          vec3 n=normalize(normalMatrix*p);
          vec3 v=normalize(-eyeP);
          float facing=abs(dot(n,v));
          vec2 sl=(f.xy-.5)*1.19;
          vec3 facet=normalize(normalMatrix*(p+t*sl.x+b*sl.y));
          vec3 l=mat3(viewMatrix)*uKey;
          vec3 r=reflect(-v,facet);
          float glint=pow(max(0.,dot(r,l)),26.)+pow(max(0.,dot(r,normalize(vec3(.92,.35,-.4)))),44.);
          float shine=pow(max(0.,dot(r,l)),130.);
          float split=abs(dot(facet,l));
          float scatter=.034+.49*f.b+.58*split+.16*max(0.,n.y);
          float softness=.86+.41*dot(n,l);
          vec3 tint=uTint*(softness*scatter+glint*1.6)+vec3(1.,.935,.92)*shine*1.32;
          float fog=1.-smoothstep(.02,.52,facing);
          float clearView=smoothstep(.038,.27,1.-facing);
          float coverage=mix(.10,1.,clearView);
          float alpha=f.a*mix(.87*coverage,.51,uFar)*uDensity*(.93+.14*fog+.4*glint);
          gl_FragColor=vec4(tint*uGain,min(alpha,.93));
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`}),d=new zt(c,h);d.userData.keepMat=!0,d.renderOrder=u?2:5,t.add(d)}return OE(t,e,i,r,o),s.add(t),{crystals:t,color:e,surfaceColor:n,strength:i,density:r,key:o}}function OE(s,t,e,n,i){let r=Ov(),o=new ee({uniforms:{uTint:{value:t},uGain:e,uKey:i,uDensity:n},transparent:!0,depthWrite:!1,side:De,vertexShader:`
      attribute float thickness;
      varying vec3 n,eye;
      varying float depth,behind;
      void main(){
        vec4 pos=modelViewMatrix*vec4(position,1.);
        behind=smoothstep(-.12,.22,(pos.xyz-(modelViewMatrix*vec4(0.,0.,0.,1.)).xyz).z * -1.);
        eye=-pos.xyz;n=normalMatrix*normal;depth=thickness;
        gl_Position=projectionMatrix*pos;
      }`,fragmentShader:`
      uniform vec3 uGain,uKey;
      uniform float uDensity;
      uniform vec3 uTint;
      varying vec3 n,eye;
      varying float depth,behind;
      void main(){
        vec3 N=normalize(n),V=normalize(eye);
        vec3 R=reflect(-V,N);
        vec3 lamp=mat3(viewMatrix)*uKey;
        float glint=pow(max(0.,dot(R,lamp)),18.)+
                   .77*pow(max(0.,dot(R,normalize(vec3(.76,.23,.62)))),36.);
        float fresnel=pow(1.-min(1.,abs(dot(N,V))),2.);
        float lit=abs(dot(N,lamp));
        float directional=clamp(.9-.65*dot(eye.xy,lamp.xy),.48,1.32);
        float light=(.17+.96*lit+.41*fresnel)*directional+glint*1.86;
        float screenRadius=length(eye.xy);
        float centre=mix(smoothstep(.31,.535,screenRadius),.74,behind);
        float a=depth*(.7+.45*lit+.46*glint)*mix(.13,1.,centre);
        gl_FragColor=vec4(uTint*uGain*light,min(.95,a*uDensity));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`});o.forceSinglePass=!0;for(let[a,l,c,u,h,d,f,p]of NE){let x=function(E,w,S,T){v.push(...E,...w,...S),g.push(T*p*m,T*p*m,T*p*m)},v=[],g=[],m=u<.11?1.42:1;for(let E=0;E<6;E++){let w=E*yr/6,S=Math.cos(w),T=Math.sin(w),M=.64+.4*r(),b=.524+.253*r(),R=.16*(r()-.5),F=.17*(r()-.5),N=(q,V,et)=>[q*S-V*T,q*T+V*S,et+R*q+F*V-.072*q*q],H=(u<.11?7:22)+Math.floor(8*r());for(let q of[-1,1]){let V=b*(.84+.28*r()),et=r()*3,L=.46*M*q;x(N(0,0,.024),N(.36*M,L*.423,-.019),N(.89*M,0,-.018),.32),x(N(0,0,.024),N(.29*M,L*.339,.005),N(.36*M,L*.423,-.019),.22);for(let k=0;k<H;k++){let X=k/H,J=M/H,ut=X*M,Nt=Math.min(.064+X*1.19,1-X)*V*M*(.83+.21*r()+.098*Math.sin(et+k*.86)),W=q*Nt,j=ut+Nt*(.58+.14*V),xt=.031*(1-X),lt=xt-Nt*(.068+.131*r()),Ct=N(ut,0,xt),Ot=N(ut+J,0,xt-.001),Ut=N(j,W,lt),Wt=N(j+.67*J,W*.936,lt-.001),nt=N(ut+.55*J,0,xt+.006+.003*r()),at=N(j+.42*J,W*1.048,lt+.003),D=.32+.29*r();if(x(Ct,nt,Ut,D),x(nt,at,Ut,D),x(nt,Ot,at,D*.91),x(Ot,Wt,at,D*.91),k%4===0){let wt=N(j+J*.33,W*.99,lt+.006);x(Ct,N(ut+.19*J,0,xt+.006),wt,.9)}}for(let k=0;k<8;k++){let X=k/8,J=(k+1)/8,ut=(Nt,W)=>N(Nt*M,q*W*(1-Nt),.038*(1-Nt)-W*.49);x(ut(X,0),ut(J,0),ut(X,.014),.93),x(ut(J,0),ut(J,.014),ut(X,.014),.78)}}}let y=new Bt;y.setAttribute("position",new ft(v,3)),y.setAttribute("thickness",new ft(g,1)),y.computeVertexNormals(),y.scale(u,u,u),y.rotateZ(h),y.rotateX(d),y.rotateY(f),y.translate(a,l,c);let _=new zt(y,o);_.userData.keepMat=!0,_.renderOrder=c>.32?4:2,s.add(_)}}var BE=Math.PI*2,ja=.756,zE=-.551,bu=Ze.smoothstep;function zv(s,t,e){let n=Math.atan2(t,s),i=bu(-t,-.32,.55),r=bu(e,.43+.1*t+.028*Math.cos(n*5),.719),o=.051+.032*i+.023*Math.cos(n*6+.7)+.013*Math.cos(n*9+2.8)+.009*Math.sin(s*26+t*17)+.006*Math.cos(32*t-8*s),a=.006*Math.cos(49*s-24*t)+.004*Math.sin(77*t+51*s),l=r*(o+a)+.023*i*bu(e,.42,.6);return Math.max(-.004,l-.04*bu(e,.68,.772))}function Su(s,t){return zE+zv(s,t,Math.min(ja,Math.hypot(s,t)))}function kE(){let s=[],t=[];function n(r,o){let a=s.length/3;for(let l=0;l<192;l++){let c=l*BE/192,u=r*Math.sin(c),h=r*Math.cos(c);if(s.push(u,o(u,h),h),a){let d=a+l,f=a+(l+1)%192;t.push(d-192,d,f,d-192,f,f-192)}}}for(let r=0;r<=68;r++)n(ja*r/68,Su);for(let[r,o,a]of[[.761,-.554,.86],[.763,-.56,.69],[.76,-.568,.51],[.749,-.582,.43],[.733,-.604,.24],[.707,-.632,.08],[.68,-.655,0]])n(r,(l,c)=>o+a*zv(l,c,ja));let i=new Bt;return i.setAttribute("position",new ft(s,3)),i.setIndex(t),i.computeVertexNormals(),i}function HE(){return new ee({uniforms:{snow:{value:new ot},ice:{value:new ot},keyDir:{value:new P},gain:{value:1},night:{value:1},standA:{value:new jt},standB:{value:new jt},castA:{value:new jt},castB:{value:new jt},maskA:{value:null},maskB:{value:null},yaw:{value:new $(1,0)}},vertexShader:`
      varying vec3 P,N,V;
      void main(){
        P=position;N=normal;
        V=(vec4(cameraPosition-modelMatrix[3].xyz,0.)*modelMatrix).xyz-position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      uniform vec3 snow,ice,keyDir;
      uniform float gain,night;
      uniform vec4 standA,standB;
      uniform vec4 castA,castB;
      uniform sampler2D maskA,maskB;
      uniform vec2 yaw;
      varying vec3 P,N,V;
      float hash(vec2 p) {
        vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));
        q+=dot(q,q.yzx+33.33);
        return fract((q.x+q.y)*q.z);
      }
      float noise(vec2 p){
        vec2 t=floor(p),f=fract(p);
        f=f*f*(3.-2.*f);
        return mix(mix(hash(t),hash(t+vec2(1.,0.)),f.x),
                   mix(hash(t+vec2(0.,1.)),hash(t+vec2(1.)),f.x),f.y);
      }
      float shadow(vec4 disk) {
        if(disk.z<=0.)return 0.;
        vec2 d=P.xz-disk.xy;
        vec2 uv=vec2(dot(d,vec2(yaw.x,-yaw.y)),dot(d,yaw))/disk.zw;
        vec2 offset=(d+keyDir.xz*disk.z*.35)/disk.z;
        float castShade=exp(-dot(offset,offset)*1.9);
        float contact=exp(-dot(uv,uv)*1.28);
        return .20*contact+.10*castShade;
      }
      float projection(vec4 disk,vec4 shape,sampler2D mask){
        if(disk.z<=0.)return 0.;
        vec2 dir=vec2(yaw.x,-yaw.y),normal=yaw.yx;
        float den=dot(normal,keyDir.xz);
        if(abs(den)<.035)return 0.;
        vec2 delta=disk.xy-P.xz;
        float t=dot(delta,normal)/den;
        if(t<=0.)return 0.;
        float y=P.y+t*keyDir.y;
        vec2 uv=vec2(dot(t*keyDir.xz-delta,dir)-shape.x,y-shape.y)*shape.zw+.5;
        if(any(greaterThan(abs(uv-.5),vec2(.5))))return 0.;
        return texture2D(mask,uv).a*smoothstep(.035,.18,abs(den))*.22/(1.+t*1.35);
      }
      void main(){
        vec3 n=normalize(N),v=normalize(V);
        vec2 p=P.xz;
        float r=length(p);
        float coarse=noise(14.*p)+.36*noise(38.*p);
        float grain=noise(172.*p+P.y*102.);
        float frost=smoothstep(.28,.62,r-.28*P.z+.10*(coarse-.68)+.026*(grain-.5));
        float side=1.-smoothstep(-.63,-.522,P.y);
        float light=clamp(dot(n,keyDir),0.,1.);
        vec3 diffuse=mix(ice,snow,frost);
        float shade=mix(.60+.18*light,.58+.44*light,frost);
        shade*=1.-.17*side;
        shade+=.080*(coarse-.68)+(.042+.184*frost)*(grain-.5);
        float occlusion=max(shadow(standA),shadow(standB));
        float castShade=max(projection(standA,castA,maskA),projection(standB,castB,maskB));
        occlusion+=(1.-occlusion)*castShade*(1.-side);
        vec3 halfDir=normalize(v+normalize(vec3(-.36,.47,-.92)));
        float sheen=pow(max(dot(n,halfDir),0.),32.);
        vec3 c=diffuse*shade*gain+(.035+.08*sheen)*(1.-frost)*ice;
        c+=vec3(.15,.18,.22)*side*(.35+.65*abs(n.x));
        float dust=smoothstep(.81,.97,grain)*smoothstep(.45,.84,coarse);
        c+=dust*frost*vec3(.55,.60,.65);
        vec2 offset=p-vec2(.025,.16);
        float pool=exp(-5.*dot(offset,offset))*(1.-side);
        c*=mix(vec3(1.,.985,.965),vec3(.52,.69,.96),night);
        c+=diffuse*gain*pool*mix(vec3(.08,.06,.025),vec3(.38,.23,.115),night)*shade;
        c*=1.-occlusion*vec3(1.,.92,.78);
        gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}function kv(){let s=new ve,t=new zt(kE(),HE());t.userData.keepMat=!0,s.add(t);let e=t.material.uniforms,{crystals:n,color:i,surfaceColor:r,strength:o,density:a,key:l}=Bv(s);return{root:s,colliders:[],crystals:n,density:a,drawCalls:1+n.children.length,setStands(c,u){e.yaw.value.set(Math.cos(u),Math.sin(u)),[e.standA,e.standB].forEach(({value:h},d)=>{let f=c[d],p=d?e.maskB:e.maskA,v=d?e.castB:e.castA;if(!f){h.set(0,0,0,0),p.value=null;return}h.set(f.wx,f.wz,f.sl.rx*f.standSize,f.sl.rz*f.standSize);let g=f.sl,m=f.sz;p.value=g.shadow,v.value.set(g.print.position.x*m,f.gy+g.mount.plateGroup.position.y*f.standSize+g.print.position.y*m,152/(192*m*g.shadowSpan.x),152/(192*m*g.shadowSpan.y))})},setColors(c,u){e.snow.value.set(c.snow),e.ice.value.set(c.lake),i.set(c.tree),r.set(u||c.tree)},setLighting(c,u,h){o.value.set(u?.72:1.05,u?.86:1.03,u?1.08:.96),o.value.multiplyScalar(h),e.night.value=u?1:0,e.keyDir.value.fromArray(c.sunPos).normalize(),l.value.copy(e.keyDir.value),e.gain.value=h*Math.min(1.16,.96+c.sun*.066)}}}function Hv(s){return s.blending=go,s.blendEquation=li,s.blendSrc=ls,s.blendDst=vs,s.blendSrcAlpha=vo,s.blendDstAlpha=vs,s.userData.additive=!0,s.transparent=!0,s.depthWrite=!1,s}var st=(s,t=document)=>t.querySelector(s),mn=(s,t=document)=>Array.from(t.querySelectorAll(s)),pe=(s,t,e)=>Math.min(e,Math.max(t,s));var On=Math.PI*2;function VE(s){return function(){s|=0,s=s+1831565813|0;let t=Math.imul(s^s>>>15,1|s);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var qv=()=>new Promise(s=>requestAnimationFrame(()=>s())),Vv=()=>new Promise(s=>setTimeout(s,0)),Pu="memorial-log-snowglobe-v4",GE=["memorial-log-snowglobe-v3","memorial-log-snowglobe-v2"],Tr=20261225,Ip=1,sl=.955,Yv=1.4,Zv=2.2,Gv=sl-.004,WE=-.6,$v=ja,Es=-1.015,Jv=1.02,XE=(Jv+Es)/2,Iu=.845,qE=-.869,Kv=.178,Lu=2.58,YE=.03,ZE=.012,$E=.016,JE=.002,Fp=20,KE=50,jv=["exposure","contrast","saturation","temperature","tint","split","fade","vignette","grain"],Ar={background:"#35486b",water:"#91bede",rim:"#bce3ff",lake:"#d3dfe9",snow:"#e7f5ff",glitter:"#e5efff",tree:"#e0f5ff"},$p={frost:["\uC720\uB9AC \uD45C\uBA74 \uC11C\uB9AC","tree"],flake:["\uB208\uACB0\uC815 \uC785\uC790","tree"],powder:["\uB208\uAC00\uB8E8","snow"]},yi={...Ar,base:"#e2e5e9",trim:"#b5bac1",wallA:"#ae5146",wallB:"#f6d7aa",wallC:"#32787c",roof:"#303552",awning:"#902940",window:"#ffda71",lamp:"#ffdfcc",plate:"#575e67",plateText:"#363e47",wood:"#79302b",woodTrim:"#e6bc83",woodText:"#fff2d2",woodSub:"#ffdfad",pine:"#27634c",berry:"#b31739",bulb:"#ffce87",jewel:"#9ac8fb",pearl:"#fff9f0",pearlChain:"#d1deef"},Ji={none:{label:"\uC6D0\uBCF8",v:{exposure:0,contrast:0,saturation:0,temperature:0,tint:0,split:0,shadow:"#2f6f8f",highlight:"#ffb070",fade:0,vignette:0,grain:0}},cinema:{label:"\uC2DC\uB124\uB9C8",v:{exposure:0,contrast:.14,saturation:.06,temperature:.04,tint:0,split:.35,shadow:"#1f6f86",highlight:"#ffad66",fade:.04,vignette:.4,grain:.12}},warm:{label:"\uB530\uB73B\uD55C \uD06C\uB9AC\uC2A4\uB9C8\uC2A4",v:{exposure:.04,contrast:.06,saturation:.12,temperature:.32,tint:.04,split:.15,shadow:"#7a3f4f",highlight:"#ffcf86",fade:0,vignette:.32,grain:0}},cold:{label:"\uCC28\uAC00\uC6B4 \uACA8\uC6B8",v:{exposure:.02,contrast:.1,saturation:-.12,temperature:-.32,tint:-.03,split:.2,shadow:"#2a4f8a",highlight:"#dff0ff",fade:.03,vignette:.28,grain:0}},film:{label:"\uD544\uB984 \xB7 \uBE48\uD2F0\uC9C0",v:{exposure:.02,contrast:-.06,saturation:-.18,temperature:.14,tint:.03,split:.25,shadow:"#3c5a52",highlight:"#ffd9a8",fade:.22,vignette:.4,grain:.3}},pastel:{label:"\uD30C\uC2A4\uD154 \xB7 \uBABD\uAE00",v:{exposure:.1,contrast:-.14,saturation:-.04,temperature:.02,tint:.1,split:.2,shadow:"#9d8ac9",highlight:"#ffe1ec",fade:.14,vignette:0,grain:0}},anime:{label:"\uC560\uB2C8 \xB7 \uC120\uBA85",v:{exposure:.04,contrast:.12,saturation:.28,temperature:0,tint:0,split:.1,shadow:"#3b4fa0",highlight:"#fff0c8",fade:0,vignette:.12,grain:0}}},jE={night:{hemiSky:"#4a5b8c",hemiGround:"#141820",hemi:.55,sunColor:"#a9bcff",sun:.75,sunPos:[-2.2,4,1.6],env:.32,glass:1.6,window:2.2,shop:.55,lamp:3,fairy:1,bloom:.28,exposure:1.05,floorShadow:.32},day:{hemiSky:"#eef3ff",hemiGround:"#a4adb8",hemi:1.05,sunColor:"#fff4e6",sun:2,sunPos:[2.4,4.4,3.4],env:.95,glass:2,window:.55,shop:.15,lamp:.25,fairy:.35,bloom:.13,exposure:1,floorShadow:.16}},QE=[["background","\uBC30\uACBD"],["water","\uBB3C\uBE5B"],["rim","\uC720\uB9AC \uBE5B"],["base","\uBC1B\uCE68\uB300"],["trim","\uD14C\uB450\uB9AC"],["snow","\uB208"],["lake","\uBC14\uB2E5 \uC5BC\uC74C"],["tree","\uB208\uACB0\uC815"],["glitter","\uC740\uBC15"]],Op=s=>typeof s=="string"&&/^#[0-9a-f]{6}$/i.test(s),Po=Object.keys(Ar).filter(s=>s!=="background"),Qv=()=>Object.fromEntries(Object.keys($p).map(s=>[s,""]));function Jp(){return{printOne:oi(),printTwo:oi(),attribution:MemorialCredit.clean(),app:"memorial-log-snowglobe",version:7,popBase:!0,silverBase:!0,frostBed:!0,season:"winter",scene:"frozen-lake",time:"night",colors:{...yi},sceneLight:1,bulbPower:1,finish:"metal",mahogany:!0,decor:{frost:!0,garland:!1,lights:!1,flakes:!1,pearls:!1},customBackground:!1,seasonDetails:{winter:Qv()},seasonColors:{winter:Object.fromEntries(Po.map(s=>[s,Ar[s]]))},image:null,image2:null,figureSize:1.12,figureX:0,figureY:0,figureZ:.32,figureYaw:0,figureGap:.04,border:.04,bgMode:"solid",bgEffects:!0,celestial:!1,crystals:!0,frostAmount:1,iceEdition:!0,glassGloss:1,waterDensity:.35,snowAmount:55,flakeAmount:29,silverFoil:!0,glitterAmount:12,floaters:!0,bokeh:!1,style:"real",quality:"auto",grade:{...Ji.none.v,enabled:!0,preset:"none"},plate:{enabled:!0,text:"MEMORIAL LOG",sub:"",font:"Pretendard",subFont:"Arial"},export:{ratio:"4:5",png:2e3,gif:0,transparent:!1,idle:"sway"},view:{az:0,polar:1.42,zoom:1},uiTheme:""}}function tx(s){let t=Jp();if(!s||typeof s!="object")return t;if((function i(r,o){Object.keys(r).forEach(a=>{if(!(a in o))return;let l=r[a],c=o[a];if(l&&typeof l=="object"&&!Array.isArray(l)){c&&typeof c=="object"&&i(l,c);return}if(l===null){typeof c=="string"&&c.indexOf("data:image/")===0&&(r[a]=c);return}typeof l==typeof c&&(typeof c!="number"||Number.isFinite(c))&&(r[a]=c)})})(t,s),t.season="winter",t.sceneLight=pe(t.sceneLight,.55,1.45),t.bulbPower=pe(t.bulbPower,0,1.6),t.finish!=="wood"&&(t.finish="metal"),s.decor?.frost==null&&(t.decor.frost=!1),!s.mahogany){for(let[i,r]of Object.entries({wood:"#a76946",berry:"#cb1e39",bulb:"#ffb656"}))t.colors[i].toLowerCase()===r&&(t.colors[i]=yi[i]);t.colors.trim!==yi.trim&&(t.colors.woodTrim=t.colors.trim),t.mahogany=!0}t.scene="frozen-lake",t.version=7;let e=t.seasonColors.winter,n=t.seasonDetails.winter;for(let i of Object.keys(n))Op(n[i])||(n[i]="");if(s.season&&s.season!=="winter"){for(let i of Po)t.colors[i]=e[i];t.customBackground||(t.colors.background=Ar.background)}t.frostAmount=pe(t.frostAmount,0,1.6),s.crystals==null&&(t.celestial=!1),Object.keys(t.colors).forEach(i=>{Op(t.colors[i])||(t.colors[i]=yi[i])}),typeof s.customBackground!="boolean"&&(t.customBackground=t.colors.background.toLowerCase()!==Ar.background);for(let i of Po)e[i]=t.colors[i];return t.time!=="day"&&(t.time="night"),Pp(t.plate.font)||(t.plate.font="Cinzel"),Pp(t.plate.subFont)||(t.plate.subFont="Arial"),["4:5","1:1"].indexOf(t.export.ratio)<0&&(t.export.ratio="4:5"),!(s.version>=7)&&t.export.gif===480&&(t.export.gif=0),[0,360,480,640,1024,1280].includes(t.export.gif)||(t.export.gif=0),[1350,2e3,3e3].includes(t.export.png)||(t.export.png=2e3),["sway","spin"].indexOf(t.export.idle)<0&&(t.export.idle="sway"),t.style="real",["solid","transparent"].indexOf(t.bgMode)<0&&(t.bgMode="solid"),s&&s.export&&s.export.transparent===!0&&!s.bgMode&&(t.bgMode="transparent"),["auto","high","low"].indexOf(t.quality)<0&&(t.quality="auto"),!Ji[t.grade.preset]&&t.grade.preset!=="custom"&&(t.grade.preset="custom"),jv.forEach(i=>{t.grade[i]=pe(t.grade[i],-1,1)}),["shadow","highlight"].forEach(i=>{/^#[0-9a-f]{6}$/i.test(t.grade[i])||(t.grade[i]=Ji.none.v[i])}),t.figureSize=pe(t.figureSize,.22,Zv),t.figureX=pe(t.figureX,-.3,.3),t.printOne=oi(t.printOne),t.printTwo=oi(t.printTwo),t.attribution=MemorialCredit.clean(t.attribution),t.figureY=pe(t.figureY,-.04,.3),t.figureZ=pe(t.figureZ,-.15,.35),t.figureYaw=pe(t.figureYaw,-.8,.8),t.figureGap=pe(t.figureGap,0,.3),["","light","dark"].indexOf(t.uiTheme)<0&&(t.uiTheme=""),t.border=pe(t.border,.015,.09),t.glassGloss=pe(t.glassGloss,0,1.5),t.waterDensity=pe(t.waterDensity,0,1),t.snowAmount=pe(t.snowAmount,0,100),t.flakeAmount=pe(t.flakeAmount,0,100),t.glitterAmount=pe(t.glitterAmount,0,100),t}var U=Jp();try{let s=localStorage.getItem(Pu)||GE.map(t=>localStorage.getItem(t)).find(Boolean);if(s){let t=JSON.parse(s);if(t&&!localStorage.getItem(Pu)&&(t.time="night"),t?.figureSize===.48&&t.figureZ===.1&&!t.image&&!t.image2&&(t.figureSize=1.12,t.figureZ=.32),t&&!t.popBase){for(let[e,n]of Object.entries({"#52647b":"#536b99","#203950":"#b6dfff","#e9c68c":"#87a4ed","#225958":"#e0f5ff","#ffb252":"#ffda71","#ffc874":"#ffdfcc","#f1d3a3":"#6b5fff","#37242a":"#2344dc","#619bb4":"#a2d7fa"}))for(let i of Object.keys(t.colors||{}))t.colors[i]===e&&(t.colors[i]=n);t.plate?.text==="Winter Nocturne"&&t.plate.sub==="M E M O R I A L    \u2022    2 0 2 6"&&Object.assign(t.plate,{text:"Snow Pop",sub:"MEMORIAL LOG",font:t.plate.font==="Cinzel"?"Arial Black":t.plate.font})}if(t?.crystals==null&&t?.colors?.background==="#e7e3f5"&&(t.colors.background=yi.background),!t?.iceEdition&&t?.colors?.background==="#536b99"&&(t.colors.background=yi.background),t&&!t.silverBase){for(let[e,n]of Object.entries({base:"#b6dfff",trim:"#87a4ed",plate:"#6b5fff",plateText:"#2344dc"}))t.colors?.[e]===n&&(t.colors[e]=yi[e]);t.plate?.text==="Snow Pop"&&t.plate.sub==="MEMORIAL LOG"&&Object.assign(t.plate,{text:"MEMORIAL LOG",sub:"",font:t.plate.font==="Arial Black"?"Pretendard":t.plate.font})}!t?.frostBed&&t?.colors?.lake==="#a2d7fa"&&(t.colors.lake=yi.lake),!t?.silverFoil&&t?.colors?.glitter?.toLowerCase()==="#ffdf92"&&(t.colors.glitter=yi.glitter),U=tx(t)}}catch{}var Tn=st("#sgCanvas"),Ao=st("#sgCredit"),ex=MemorialCredit.mount({outputBottom:ix,dimensions:()=>hl(U.export.png),surface:Ao,controls:st("#creditSettings"),read:()=>U.attribution,write:s=>{U.attribution=s,rl="",Cn(),pn()},select:()=>st('#layerList [data-layer-select="attribution"]').click(),busy:()=>Bn}),nx=new P,rl="";function ix(s,t){return Math.round(Math.min(s-t*1.25,(1-nx.y)*s*.5+Math.max(t*1.45,s*.026)))}function sx(s,t,e,n,i=!1){let r=MemorialCredit.fontSize(t,e);nx.copy($e.position).setY(0).setLength(.796).setY(Es).project($e);let o=ix(e,r);if(i){let a=[t,e,o,n,U.colors.background,JSON.stringify(U.attribution)].join("/");if(rl===a)return;rl=a,(Ao.width!==t||Ao.height!==e)&&(Ao.width=t,Ao.height=e),s.clearRect(0,0,t,e)}ex.paint(s,t,e,{preview:i,size:r,bottom:o+r*.9})}var Ie=new Sa({canvas:Tn,antialias:!0,alpha:!0});Ie.setPixelRatio(Math.min(window.devicePixelRatio||1,2));Ie.outputColorSpace=ke;Ie.toneMapping=xo;Ie.toneMappingExposure=1;Ie.shadowMap.enabled=!1;var We=new sr,tT=new ir(Ie);We.environment=tT.fromScene(eT(),.04).texture;We.environmentIntensity=.5;function eT(){let s=new sr,t=new zt(new nn(20,32,16),new Ge({side:Ce,vertexColors:!0})),e=t.geometry.attributes.position,n=[];for(let o=0;o<e.count;o++){let l=.1+.22*((e.getY(o)/20+1)/2);n.push(l,l*1.02,l*1.06)}t.geometry.setAttribute("color",new ft(n,3)),s.add(t);let i=(()=>{let o=document.createElement("canvas");o.width=o.height=128;let a=o.getContext("2d"),l=a.createRadialGradient(64,64,0,64,64,64);return l.addColorStop(0,"#fff"),l.addColorStop(.55,"rgba(255,255,255,0.85)"),l.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=l,a.fillRect(0,0,128,128),new mi(o)})(),r=(o,a,l,c,u,h)=>{let d=new zt(new Sn(o*1.3,a*1.3),new Ge({color:new ot().setScalar(h),map:i,transparent:!0,side:De,depthWrite:!1}));d.position.set(l,c,u),d.lookAt(0,0,0),s.add(d)};return r(5,4,-7,8,6,7),r(1.4,9,9,1,3,4.5),r(8,3,0,6,-9,2.2),r(14,14,0,-12,0,.5),s}We.background=new ot(U.colors.background);var $e=new Ae(28,4/5,.1,60),be=new su($e,Tn);be.target.set(0,XE,0);be.enablePan=!1;be.enableDamping=!0;be.dampingFactor=.08;be.rotateSpeed=.7;be.zoomSpeed=.6;be.minPolarAngle=.95;be.maxPolarAngle=1.72;var Eu=new fo(16777215,12042956,.75);We.add(Eu);var Ro=new gr(16774632,2.1);We.add(Ro,Ro.target);Ro.target.position.set(0,-.3,0);var ol=new po(16773600,.9,3.5,.425,.9,1.2);ol.position.set(.9,.6,2.4);We.add(ol,ol.target);var Kp=new gr(13034495,.7);Kp.position.set(-2.6,1.55,-3.7);We.add(Kp);var Si=new hu(Ie,new Re(1,1,{type:wn,samples:4}));Si.setPixelRatio(1);var nT=new uu(We,$e),An=new bo(new $(256,256),.4,.35,.96);An.highPassUniforms.smoothWidth.value=.24;An.materialHighPassFilter.fragmentShader=An.materialHighPassFilter.fragmentShader.replace("float v = luminance( texel.xyz );",`if (any(isnan(texel)) || any(isinf(texel))) texel = vec4(0.);
   texel.rgb = clamp(texel.rgb, vec3(0.), vec3(6.));
   float v = luminance( texel.xyz );`);var bs=new Mo({uniforms:{tDiffuse:{value:null},uAspect:{value:.8},uPlain:{value:!1},uPaper:{value:new ot},uExposure:{value:0},uContrast:{value:0},uSaturation:{value:0},uTemp:{value:0},uTint:{value:0},uSplit:{value:0},uShadowCol:{value:new ot},uHighCol:{value:new ot},uFade:{value:0},uVignette:{value:0},uGrain:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
    uniform sampler2D tDiffuse; uniform float uAspect;
    uniform bool uPlain;
    uniform vec3 uPaper;
    uniform float uExposure, uContrast, uSaturation, uTemp, uTint, uSplit, uFade, uVignette, uGrain;
    uniform vec3 uShadowCol, uHighCol;
    varying vec2 vUv;
    const vec3 W = vec3(0.2126, 0.7152, 0.0722);
    float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    void main() {
      vec4 src = texture2D(tDiffuse, vUv);
      if (src.a < .0001) { gl_FragColor=uPlain?vec4(uPaper,1.):vec4(0.); return; }
      vec3 c = src.rgb;
      c *= exp2(uExposure * 1.5);
      c *= vec3(1.0 + uTemp * 0.16 + uTint * 0.06, 1.0 - uTint * 0.10, 1.0 - uTemp * 0.18 + uTint * 0.06);
      float l = dot(c, W);
      c = mix(vec3(l), c, 1.0 + uSaturation);
      c = (c - 0.5) * (1.0 + uContrast) + 0.5;
      float l2 = clamp(dot(c, W), 0.0, 1.0);
      c += (uShadowCol - vec3(dot(uShadowCol, W))) * uSplit * 0.55 * (1.0 - smoothstep(0.0, 0.55, l2));
      c += (uHighCol - vec3(dot(uHighCol, W))) * uSplit * 0.45 * smoothstep(0.45, 1.0, l2);
      c = c * (1.0 - uFade * 0.22) + uFade * 0.1;
      vec2 d = (vUv - 0.5) * vec2(uAspect, 1.0);
      c *= mix(1.0, 1.0-smoothstep(0.25, 0.95, length(d) * 1.15), uVignette);
      c += (hash(floor(vUv * 1400.0)) - 0.5) * uGrain * 0.11;
      c = clamp(c,0.,1.);
      gl_FragColor = uPlain ? vec4(mix(uPaper,c,src.a),1.) : vec4(c*src.a,src.a);
    }`}),Bp=new du;Bp.material.fragmentShader=Bp.material.fragmentShader.replace("gl_FragColor = texture2D( tDiffuse, vUv );",`gl_FragColor = texture2D( tDiffuse, vUv );
   if (gl_FragColor.a>0. && gl_FragColor.a<1.) gl_FragColor.rgb/=gl_FragColor.a;`);Si.addPass(nT);Si.addPass(An);Si.addPass(Bp);Si.addPass(bs);function rx(){let s=U.grade;return s.enabled?jv.some(t=>Math.abs(s[t])>1e-4):!1}function tl(){Cn();let s=U.grade,t=bs.uniforms,e=s.enabled;t.uExposure.value=e?s.exposure:0,t.uContrast.value=e?s.contrast:0,t.uSaturation.value=e?s.saturation:0,t.uTemp.value=e?s.temperature:0,t.uTint.value=e?s.tint:0,t.uSplit.value=e?s.split:0,t.uFade.value=e?s.fade:0,t.uVignette.value=e?s.vignette:0,t.uGrain.value=e?s.grain:0,t.uShadowCol.value.set(s.shadow),t.uHighCol.value.set(s.highlight),bs.enabled=rx()}function ku(){Cr.updateFrame(),Er.enabled&&(Mi.updateWorldMatrix(!0,!1),Er.toLocal.value.copy(Mi.matrixWorld).invert());let s=Ie.getSize(new $);bs.uniforms.uAspect.value=s.x/Math.max(1,s.y);let t=bs.enabled&&!U.bgEffects&&We.background===Tu;if(bs.uniforms.uPlain.value=t,t){bs.uniforms.uPaper.value.copy(Tu).convertLinearToSRGB(),We.background=null,Ie.setClearColor(0,0);try{Si.render()}finally{We.background=Tu}}else An.enabled||bs.enabled?Si.render():Ie.render(We,$e);Bn||sx(Ao.getContext("2d"),Tn.width,Tn.height,vn(),!0)}var gn=new zt(new Sn(3.8,3.8),new ee({uniforms:{sun:{value:new $},foot:{value:.793},tilt:{value:0}},transparent:!0,depthWrite:!1,toneMapped:!1,vertexShader:`
    varying vec2 p;
    void main(){
      p=vec2(position.x,-position.y);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,fragmentShader:`
    varying vec2 p;
    uniform vec2 sun;
    uniform float foot,tilt;
    void main(){
      vec2 d=p+sun*.092;
      float parallel=dot(d,sun);
      float radius=length(d-sun*parallel*.12);
      float edge=length(p)-foot;
      // As one end lifts, its contact softens while the footprint stays
      // on the floor. Neutral attenuation also works on transparent PNGs.
      float lift=clamp((p.x*tilt+foot*abs(tilt))*10.,0.,1.);
      float e=max(0.,edge+.012);
      float nearShade=.48*(1.-.89*lift)*exp(-e*e/(.0017+.003*lift));
      float softShade=.19*exp(-e*e/.014)+.145*(1.-smoothstep(.51,1.12,radius));
      gl_FragColor=vec4(0.,0.,0.,nearShade+softShade);
      #include <colorspace_fragment>
    }`}));gn.rotation.x=-Math.PI/2;gn.position.y=Es-.001;gn.userData.keepMat=!0;We.add(gn);var ii=new ve;ii.position.y=Es;We.add(ii);var Mi=new ve;Mi.position.y=-Es;ii.add(Mi);var Rr=new ve;Mi.add(Rr);function iT(){return new ee({transparent:!0,depthWrite:!1,uniforms:{uLight:{value:1},uGif:{value:!1},uNight:{value:1},uRim:{value:new ot(U.colors.rim)},uGloss:{value:1}},vertexShader:`
      varying vec3 N,V;
      void main(){
        vec4 e=modelViewMatrix*vec4(position,1.);
        N=normalMatrix*normal;
        V=-e.xyz;
        gl_Position=projectionMatrix*e;
      }`,fragmentShader:`
      varying vec3 N,V;
      uniform float uLight,uGloss,uNight;
      uniform vec3 uRim;
      uniform bool uGif;
      float bell(float x){return exp(-x*x);}
      void main(){
        vec3 n=normalize(N),v=normalize(V);
        float mu=clamp(dot(n,v),0.,1.);
        float radius=sqrt(max(0.,1.-mu*mu));
        if(radius<.88 || uGloss<=.001)discard;
        vec2 dir=normalize((n-mu*v).xy);
        float turn=.18*viewMatrix[2].x+.21*viewMatrix[2].y;
        vec2 d=mat2(cos(turn),sin(turn),-sin(turn),cos(turn))*dir;
        vec3 sky=vec3(.46,.812,1.);
        vec3 lavender=vec3(.75,.60,1.);
        vec3 tint=mix(sky,lavender,smoothstep(-.72,.72,d.x+.24*d.y));
        tint=mix(tint,uRim,.16);
        // Keep the tint on the thin wall only. The two rim meshes
        // already provide the falloff at grazing angles.
        float gap=radius-(.975-.004*d.x+.003*d.y);
        vec2 light=normalize(vec2(mix(.85,-.91,uNight),.54));
        float key=dot(d,light);
        float side=.45+.72*key*key;
        float wall=.123*bell(gap/.009)+.029*bell((gap+.008)/.022);
        // A narrow dark return beside the sky reflection defines the
        // thickness of the wall, including against pale backgrounds.
        float bevel=bell((gap-.011)/.006);
        tint=mix(tint,tint*vec3(.20,.26,.34),bevel);
        wall+=.16*bevel;
        tint+=vec3(.65,.52,.37)*pow(max(0.,key),8.);
        float a=wall*side*uGloss*uLight;
        // GIF has a binary mask. Tint the existing rim without filling the interior.
        if(uGif)a*=smoothstep(.92,.993,radius);
        gl_FragColor=vec4(tint,a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}function sT(){return new ee({uniforms:{uTint:{value:new ot(U.colors.base)},uTrim:{value:new ot(U.colors.trim)},uLight:{value:1},uWood:{value:!1},uDecor:{value:new jt},uBulb:{value:new ot},uRelief:{value:1},uNight:{value:1},uPower:{value:0},wrapMap:{value:null}},vertexShader:`
      varying vec3 N,V,P;
      #ifdef CARVED
        varying vec3 cutNormal;
        varying vec2 facets;
      #endif
      void main(){
        vec4 e=modelViewMatrix*vec4(position,1.);
        #ifdef CARVED
          N=normalMatrix*vec3(position.x,0.,position.z);
          cutNormal=normalMatrix*normal;
          facets=uv;
        #else
          N=normalMatrix*normal;
        #endif
        V=-e.xyz; P=position;
        gl_Position=projectionMatrix*e;
      }`,fragmentShader:`
      varying vec3 N,V,P;
      #ifdef CARVED
        varying vec3 cutNormal;
        varying vec2 facets;
        uniform float uRelief;
      #endif
      uniform vec3 uTint, uTrim;
      uniform float uLight;
      float band(float x,float center,float width){
        float d=(x-center)/width;
        return exp(-d*d);
      }
      float hash(float p){return fract(sin(mod(p,673.21)*137.247)*4353.531);}
      ${Cv}
      void main(){
        vec3 n=normalize(N),v=normalize(V);
        vec3 r=reflect(-v,n);
        float a=atan(r.x,r.z);
        float h=-P.y;
        float edge=pow(1.-clamp(dot(v,n),0.,1.),3.);
        // Two strip softboxes, a dark flag and the cool horizon reflected in the silver.
        float brushed=.16+.42*band(a,.12,.91)+1.12*band(a,-1.14,.49)
          +.85*band(a,1.48,.45)+.32*band(a,-2.65,.29)+.48*band(a,2.68,.38)
          -.10*band(a,-.53,.23)-.12*band(a,1.04,.18);
        float lat=P.y*860.+.32*sin(16.*P.x+8.*P.z);
        brushed+=(hash(floor(lat))-.5)*.115/(1.+fwidth(lat)*.45);
        brushed*=1.04-.18*smoothstep(.81,.97,h);
        float polish=.082+.30*band(a,.02,.6)+1.85*band(a,-1.18,.32)
          +1.12*band(a,1.50,.23)+.37*band(a,-2.45,.26)+.62*band(a,2.45,.15);
        polish+=1.85*band(r.y,.58,.135)+.71*band(r.y,-.56,.11)+.32*band(r.y,.82,.35);
        float face=smoothstep(.743,.786,h)*(1.-smoothstep(.963,.992,h));
        float satin=.20+.46*brushed+.075*band(a,-1.13,.9)+.09*band(a,1.49,.90);
        float gl=mix(.19+.216*polish+.15*brushed,satin,face);
        gl+=.085*band(h,.767,.007)+.12*band(h,.976,.004);
        gl*=1.-.29*band(h,.734,.01)-.79*smoothstep(.991,1.008,h);
        gl=mix(gl,.105+.14*brushed,smoothstep(.979,.986,h));
        vec3 metal=uTint*gl*mix(vec3(.81,.90,1.03),vec3(1.01,1.,.99),smoothstep(.08,.9,gl));
        vec3 finish=uWood ? mahogany(P,n,v,h,edge) : metal+.12*edge;
        // One polished line tucked into the foot, below the satin face.
        float seam=1.-smoothstep(.0018,.003+min(.003,fwidth(h)*.55),abs(h-.986));
        finish=mix(finish,uTrim*(.23+.48*brushed+.20*min(1.65,polish)),seam);
        #ifdef CARVED
          if(h<=.7801||h>=.9629)discard;
          vec3 facet=normalize(cutNormal);
          if(dot(facet,n)<0.)facet=-facet;
          vec3 k=normalize(vec3(mix(.6,-.63,uNight),.87,.56));
          vec3 reflected=reflect(-v,facet);
          float flash=.84*band(reflected.x,-.67,.26)+.48*band(reflected.x,.88,.13)
                     +.52*pow(max(0.,dot(reflected,k)),18.);
          float split=dot(facet-n,k);
          float light=.5+.77*split+.47*flash+.42*facets.y;
          vec3 ice=finish*(.30+.61*light)+mix(vec3(.58,.75,.98),uTrim,.26)*(.19+.26*light);
          vec3 gold=finish*(.38+.6*light)+uTrim*(.09+.32*light);
          finish=mix(finish,uWood?gold:ice,facets.x*uRelief);
        #endif
        gl_FragColor=vec4(decorLight(finish,P,h)*uLight,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}var Vt={base:sT(),trim:new vi({color:U.colors.trim,metalness:.32,roughness:.23,emissiveIntensity:.38}),pearl:new Hi({color:"#fbf6ee",roughness:.22,clearcoat:1,clearcoatRoughness:.1,sheen:1,sheenColor:"#ffe9f2",iridescence:.6}),waterBack:new Ge({color:U.colors.water,transparent:!0,opacity:.4,side:Ce,depthWrite:!1}),waterFront:new Ge({color:U.colors.water,transparent:!0,opacity:.12,depthWrite:!1}),glassReflect:iT(),acrylicFace:new Hi({color:"#f3faff",roughness:.16,transparent:!0,opacity:.065,depthWrite:!1}),socket:new Ge({color:"#e2f0ff",transparent:!0,opacity:.032,depthWrite:!1}),acrylicEdge:new Hi({color:"#eef7ff",roughness:.12,transparent:!0,opacity:.6,emissive:"#d3e8ff",emissiveIntensity:.18,depthWrite:!1}),acrylicReflect:Hv(new Hi({color:0,roughness:.23,envMapIntensity:1.2}))};function ox(s,t){return new ee({uniforms:{uColor:{value:new ot(U.colors.rim)},uStrength:{value:t},uNight:{value:1}},vertexShader:"varying vec3 vN; varying vec3 vV; void main(){ vec4 wp = modelMatrix * vec4(position,1.0); vN = normalize(mat3(modelMatrix) * normal); vV = normalize(cameraPosition - wp.xyz); gl_Position = projectionMatrix * viewMatrix * wp; }",fragmentShader:`
      uniform vec3 uColor;
      uniform float uStrength,uNight;
      varying vec3 vN,vV;
      void main(){
        float mu=clamp(abs(dot(normalize(vN), normalize(vV))),0.,1.);
        float rim=pow(1.-mu,6.)*(1.-smoothstep(.39,.58,mu));
        vec3 direction=normalize(vec3(mix(.84,-.9,uNight),.63,.14));
        float s=dot(normalize(vN),direction);
        float shoulder=pow(max(0.,s),5.);
        vec3 color=uColor*(.64+.85*shoulder+.42*s*s);
        gl_FragColor=vec4(color,rim*uStrength*(.83+.48*s*s));
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,side:s})}Vt.rimFront=ox(Dn,.55);Vt.rimBack=ox(Ce,.22);var Mr={n:112,ext:.8,top:null};function rT(s){if(!s.length){Mr.top=null;return}let t=Mr.n,e=new Float32Array(t*t).fill(-9),n=new Va,i=new P(0,-1,0),r=new P;Rr.updateMatrixWorld(!0);for(let o=0;o<t;o++)for(let a=0;a<t;a++){let l=-Mr.ext+(a+.5)/t*2*Mr.ext,c=-Mr.ext+(o+.5)/t*2*Mr.ext;if(Math.hypot(l,c)>$v)continue;r.set(l,1.2,c),n.set(r,i);let u=n.intersectObjects(s,!1)[0];u&&(e[o*t+a]=u.point.y)}Mr.top=e}var Co=new ve;function oT(){let s=new un;s.absarc(0,0,.164,Math.PI*.36,Math.PI*1.64,!1),s.bezierCurveTo(-.105,-.081,-.105,.081,.164*Math.cos(Math.PI*.36),.164*Math.sin(Math.PI*.36));let t=new vi({color:16766352,emissive:16759129,emissiveIntensity:1.5,roughness:.3}),e=new zt(new gi(s,{depth:.026,bevelThickness:.008,bevelSize:.006,bevelSegments:4,curveSegments:32}),t);e.position.set(-.456,.506,-.265),e.rotation.z=.49,Co.add(e);let n=new un;n.moveTo(0,1);for(let[r,o]of[[.61,0],[0,-1],[-.61,0],[0,1]])n.quadraticCurveTo(0,0,r,o);let i=new gi(n,{depth:.12,bevelEnabled:!1});for(let[r,o,a]of[[-.62,.23,.039],[-.27,.624,.031],[.205,.637,.041],[.452,.425,.078],[.536,.212,.036],[.39,.205,.051],[-.13,.709,.027]]){let c=Math.sqrt(.8779690000000001-r*r-.0576),u=new zt(i,t);if(u.position.set(r,o,-.24),u.scale.setScalar(a),Co.add(u),a>.038){let h=new zt(new fn(.0016,.0016,c-o,6),Vt.trim);h.position.set(r,(c+o)/2,-.24),Co.add(h)}}Rr.add(Co)}var si=null,Cr,To;function jp(){let s=U.colors,t=Vt.base.uniforms,e=U.finish==="wood";if(t.uWood.value=e,t.uRelief.value=U.decor.flakes?.4:U.decor.garland?.63:1,t.uTint.value.set(e?s.wood:s.base),t.uTrim.value.set(e?s.woodTrim:s.trim),U.decor.frost&&!To){let n=Vt.base,i=new ee({defines:{CARVED:1},uniforms:n.uniforms,side:De,vertexShader:n.vertexShader,fragmentShader:n.fragmentShader});To=new zt(Rv(),i),To.userData.keepMat=!0,Mi.add(To)}To&&(To.visible=U.decor.frost),Cr.update(U.decor,s),Cr.lighting(U.time,U.bulbPower,U.bgEffects)}function Qp(){si.crystals.visible=U.crystals,si.density.value=U.frostAmount}function aT(){let s=[[0,Es],[.776,Es],[.79,-1.011],[.796,-1.006],[.798,-.996],[.818,-.995],[.828,-.993],[.833,-.99],[.834,-.986],[.834,-.982],[.84,-.978],[.843,-.972],[.844,-.964],[.844,-.78],[.843,-.772],[.839,-.764],[.832,-.757],[.823,-.752],[.81,-.749],[.77,-.744],[.753,-.74],[.746,-.736],[.743,-.73],[.742,-.716],[.738,-.707],[.728,-.698],[.722,-.661],[0,-.655]].map(([l,c])=>new $(l,c)),t=new zt(new ar(s,256),Vt.base);t.userData.keepMat=!0,Mi.add(t),Cr=Lv(Mi,Vt.base.uniforms),Pe.texture=new mi(Pe.canvas),Pe.texture.colorSpace=ke,Pe.texture.anisotropy=Ie.capabilities.getMaxAnisotropy(),Pe.material=new vi({map:Pe.texture,emissiveMap:Pe.texture,emissive:16777215,emissiveIntensity:.75,transparent:!0,depthWrite:!1,roughness:.55}),Pe.mesh=new zt(new fn(Iu,Iu,Kv,64,1,!0,-Lu/2,Lu),Pe.material),Pe.mesh.renderOrder=2,Pe.mesh.position.y=qE,Pe.mesh.userData.keepMat=!0,Mi.add(Pe.mesh),si=kv(),Rr.add(si.root),rT(si.colliders),oT();let e=new nn(1,112,68,0,On,0,2.42),n=new zt(e,Vt.waterBack);n.scale.setScalar(sl),n.renderOrder=1;let i=new zt(e,Vt.rimBack);i.scale.setScalar(Ip),i.renderOrder=2;let r=new zt(e,Vt.waterFront);r.scale.setScalar(sl),r.renderOrder=5;let o=new zt(e,Vt.glassReflect);o.scale.setScalar(Ip),o.renderOrder=8;let a=new zt(e,Vt.rimFront);a.scale.setScalar(Ip),a.renderOrder=7,Mi.add(n,i,r,o,a)}var Pe={canvas:document.createElement("canvas"),texture:null,material:null,mesh:null,frame:null};Pe.canvas.width=2048;Pe.canvas.height=Math.round(2048*Kv/(Iu*Lu));function Io(){Cn();let s=Pe.canvas.width,t=Pe.canvas.height,e=Pe.canvas.getContext("2d");e.clearRect(0,0,s,t);let n=yu(U.plate.font),i=yu(U.plate.subFont),r=U.plate.text.trim(),o=U.plate.sub.trim(),a=U.finish==="wood",l=U.decor.lights||U.decor.garland||U.decor.pearls,c=U.decor.frost?.772:U.decor.flakes?1.14:1.23,u=s*c/(Lu*Iu),h=[];e.textAlign="center",e.textBaseline="middle";function d(p,v,g,m,x,y,_,E=!0){if(!p)return;let w=!!(o&&r),S=t*(E?l?.173:.026:l?.624:.59),T=t*(w&&E?l?.572:.538:.944),M;do{e.font=x(v),"letterSpacing"in e&&(e.letterSpacing=(v*m).toFixed(1)+"px"),M=e.measureText(p);let R=M.actualBoundingBoxAscent+M.actualBoundingBoxDescent<=T-S;if(M.width<=u&&R||v<=g)break;v*=.96}while(!0);let b=pe(t*y,S+M.actualBoundingBoxAscent,T-M.actualBoundingBoxDescent);h.push({text:p,face:e.font,space:e.letterSpacing,y:b,colour:_})}d(r,t*(o?.3:.315)*(n.scale||1),20,n.latin?.16:.17,n.css,(o?.361:.52)+(l?.047:0),a?U.colors.woodText:U.colors.plateText),d(o,t*(r?.178:.315)*(i.scale||1),14,.21,i.css,r?l?.775:.741:l?.567:.52,a?U.colors.woodSub:U.colors.plate,!r);let f=s*.5;for(let p of h)e.font=p.face,"letterSpacing"in e&&(e.letterSpacing=p.space),e.fillStyle=a?"#230b07bf":"#ffffff9c",e.fillText(p.text,f,p.y+2.2,u),e.fillStyle=p.colour,e.fillText(p.text,f,p.y,u);"letterSpacing"in e&&(e.letterSpacing="0px"),Pe.texture&&(Pe.texture.needsUpdate=!0)}var el,zp=Promise.resolve();function Du(){jp(),Pe.mesh.visible=!!U.plate.enabled,Io();let s=U.plate,t=Promise.allSettled([Ka(s.font,s.text),Ka(s.subFont,s.sub)]);zp=t,t.then(()=>{t===zp&&!Bn&&Io()})}async function ax(){U.plate.enabled&&(await Promise.race([zp,new Promise(s=>setTimeout(s,4e3))]),Io())}var on={root:new ve,token:0,info:null,shrunk:!1,slots:[]};Rr.add(on.root);var Er={enabled:!1,toLocal:{value:new Pt},radius2:{value:0}};function lx(s){s.onBeforeCompile=t=>{t.uniforms.figureToLocal=Er.toLocal,t.uniforms.figureRadius2=Er.radius2,t.vertexShader=`uniform mat4 figureToLocal; varying vec3 figureLocal;
`+t.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
figureLocal=(figureToLocal*modelMatrix*vec4(transformed,1.)).xyz;`),t.fragmentShader=`varying vec3 figureLocal; uniform float figureRadius2;
`+t.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
       if (figureRadius2 > 0. && (figureLocal.y < ${WE} ||
         dot(figureLocal,figureLocal) > figureRadius2)) discard;`)},s.customProgramCacheKey=()=>"globe-figure-clip"}[Vt.acrylicFace,Vt.acrylicEdge,Vt.acrylicReflect,Vt.socket].forEach(lx);function cx(s){return new Promise((t,e)=>{let n=new Image;n.onload=()=>t(n),n.onerror=e,n.src=s})}function kp(s,t){let e=s.naturalWidth||s.width,n=s.naturalHeight||s.height,i=Math.min(1,t/Math.max(e,n)),r=Math.max(1,Math.round(e*i)),o=Math.max(1,Math.round(n*i)),a=document.createElement("canvas");a.width=r,a.height=o;let l=a.getContext("2d",{willReadFrequently:!0});l.drawImage(s,0,0,r,o);let c=l.getImageData(0,0,r,o).data,u=r,h=o,d=-1,f=-1,p=0;for(let y=0;y<o;y++)for(let _=0;_<r;_++){let E=c[(y*r+_)*4+3];E<250&&p++,E>12&&(_<u&&(u=_),_>d&&(d=_),y<h&&(h=y),y>f&&(f=y))}let v=p>r*o*.02;if(d<0)return{canvas:a,hasAlpha:!1};let g=d-u+1,m=f-h+1;if(g===r&&m===o)return{canvas:a,hasAlpha:v};let x=document.createElement("canvas");return x.width=g,x.height=m,x.getContext("2d").drawImage(a,u,h,g,m,0,0,g,m),{canvas:x,hasAlpha:v}}function lT(s,t){let n=400/Math.max(s.width,s.height),i=Math.max(4,Math.round(s.width*n)),r=Math.max(4,Math.round(s.height*n)),o=Math.max(3,Math.round(t*400)),a=null;for(let l=0;l<4&&(a=hT(s,i,r,o),!(a.components<=1));l++)o=Math.round(o*1.35)+1;return a}function cT(s,t,e,n){let i=t*e,r=new Float32Array(i),o=new Uint8Array(i),a=new Int32Array(e),l=new Float32Array(e+1),c=t+e;for(let u=0;u<e;u++){let h=u*t,d=c;for(let f=h;f<h+t;f++)d=s[4*f+3]>60?0:d+1,r[f]=d;d=c;for(let f=h+t-1;f>=h;f--)d=Math.min(r[f],d+1),r[f]=d*d}for(let u=0;u<t;u++){let h=0;a[0]=0,l[0]=-1/0,l[1]=1/0;for(let d=1;d<e;d++){let f=r[d*t+u]+d*d,p;do{let v=a[h];if(p=(f-r[v*t+u]-v*v)/(2*(d-v)),p>l[h])break;h--}while(h>=0);a[++h]=d,l[h]=p,l[h+1]=1/0}h=0;for(let d=0;d<e;d++){for(;l[h+1]<d;)h++;let f=a[h];r[f*t+u]+(d-f)**2<=n*n&&(o[d*t+u]=1)}}return o}function hT(s,t,e,n){let i=n+3,r=Math.round(Math.max(t,e)*.06)+n,o=t+i*2,a=e+i*2,l=document.createElement("canvas");l.width=o,l.height=a;let c=l.getContext("2d",{willReadFrequently:!0});c.drawImage(s,i,i,t,e);let u=c.getImageData(0,0,o,a).data,h=cT(u,o,a,n);uT(h,o,a);let d=Math.floor(h.lastIndexOf(1)/o)+r;return{mask:h,W:o,H:a,pad:i,iw:t,ih:e,originY:d,b:n,components:dT(h,o,a)}}function uT(s,t,e){let n=new Uint8Array(t*e),i=[],r=o=>{!n[o]&&!s[o]&&(n[o]=1,i.push(o))};for(let o=0;o<t;o++)r(o),r((e-1)*t+o);for(let o=0;o<e;o++)r(o*t),r(o*t+t-1);for(;i.length;){let o=i.pop(),a=o%t,l=o/t|0;a>0&&r(o-1),a<t-1&&r(o+1),l>0&&r(o-t),l<e-1&&r(o+t)}for(let o=0;o<t*e;o++)s[o]=n[o]?0:1}function dT(s,t,e){let n=new Uint8Array(t*e),i=0,r=[];for(let o=0;o<t*e;o++)if(!(!s[o]||n[o]))for(i++,n[o]=1,r.push(o);r.length;){let a=r.pop(),l=a%t,c=a/t|0;for(let u=-1;u<=1;u++)for(let h=-1;h<=1;h++){let d=l+h,f=c+u;if(d<0||f<0||d>=t||f>=e)continue;let p=f*t+d;s[p]&&!n[p]&&(n[p]=1,r.push(p))}}return i}var fT=[[],[[3,2]],[[2,1]],[[3,1]],[[0,1]],[[0,1],[3,2]],[[0,2]],[[0,3]],[[0,3]],[[0,2]],[[0,3],[2,1]],[[0,1]],[[3,1]],[[1,2]],[[3,2]],[]];function pT(s,t,e){let n=t*e*2,i=new Int32Array(n).fill(-1),r=new Int32Array(n).fill(-1),o=(u,h)=>{i[u]<0?i[u]=h:r[u]=h,i[h]<0?i[h]=u:r[h]=u};for(let u=0;u<e-1;u++)for(let h=0;h<t-1;h++){let d=s[u*t+h],f=s[u*t+h+1],p=s[(u+1)*t+h+1],v=s[(u+1)*t+h],g=d<<3|f<<2|p<<1|v;if(g===0||g===15)continue;let m=[(u*t+h)*2,(u*t+h+1)*2+1,((u+1)*t+h)*2,(u*t+h)*2+1];fT[g].forEach(([x,y])=>o(m[x],m[y]))}let a=new Uint8Array(n),l=[],c=u=>{let h=u>>1,d=h%t,f=h/t|0;return u&1?[d,f+.5]:[d+.5,f]};for(let u=0;u<n;u++){if(i[u]<0||a[u])continue;let h=[],d=-1,f=u,p=0;for(;p++<n;){a[f]=1,h.push(c(f));let v=i[f]!==d?i[f]:r[f];if(v<0||v===u)break;d=f,f=v}h.length>8&&l.push(h)}return l}function Wv(s,t){if(s.length<4)return s.slice();let e=new Uint8Array(s.length);e[0]=e[s.length-1]=1;let n=[[0,s.length-1]];for(;n.length;){let[i,r]=n.pop(),o=0,a=-1,[l,c]=s[i],[u,h]=s[r],d=u-l,f=h-c,p=Math.hypot(d,f)||1;for(let v=i+1;v<r;v++){let g=Math.abs(f*s[v][0]-d*s[v][1]+u*c-h*l)/p;g>o&&(o=g,a=v)}o>t&&a>0&&(e[a]=1,n.push([i,a],[a,r]))}return s.filter((i,r)=>e[r])}function mT(s,t){let e=s.length,n=pe(t*.43,2.25,5.8),i=Math.ceil(2.75*n),r=Array.from({length:2*i+1},(h,d)=>Math.exp(-.5*((d-i)/n)**2)),o=r.reduce((h,d)=>h+d,0),a=s.map(([h,d],f)=>{let p=0,v=0;for(let g=0;g<r.length;g++){let m=s[(f+g-i+e*i)%e];p+=m[0]*r[g],v+=m[1]*r[g]}return[p/o,v/o]}),l=e>>1,c=Wv(a.slice(0,l+1),.135),u=Wv(a.slice(l).concat([a[0]]),.135);return c.slice(0,-1).concat(u.slice(0,-1))}function gT(s){let t=s.attributes.position,e=s.attributes.normal,n=s.groups[1]?.start;if(n===void 0)return;let i=new Map,r=[];for(let o=n;o<t.count;o++){let a=Math.round(t.getX(o)*1e6)+","+Math.round(t.getY(o)*1e6)+","+Math.round(t.getZ(o)*1e6),l=i.get(a);l||(l=new P,i.set(a,l)),l.x+=e.getX(o),l.y+=e.getY(o),l.z+=e.getZ(o),r.push(l)}for(let o of i.values())o.normalize();r.forEach((o,a)=>e.setXYZ(a+n,o.x,o.y,o.z))}var vT=s=>{let t=0;for(let e=0;e<s.length;e++){let n=s[e],i=s[(e+1)%s.length];t+=n[0]*i[1]-i[0]*n[1]}return t/2};function xT(){let s=document.createElement("canvas");s.width=600,s.height=760;let t=s.getContext("2d"),e="#2c3a4c";t.lineJoin="round",t.lineCap="round";let n=(i,r,o,a)=>{t.beginPath(),t.arc(i,r,o,0,On),t.fillStyle=a,t.fill(),t.lineWidth=9,t.strokeStyle=e,t.stroke()};t.strokeStyle="#6b4a35",t.lineWidth=11,[[150,515,50,420,82,452,70,405],[450,515,552,425,520,455,540,410]].forEach(([i,r,o,a,l,c,u,h])=>{t.beginPath(),t.moveTo(i,r),t.lineTo(o,a),t.moveTo(l,c),t.lineTo(u,h),t.stroke()}),n(300,565,178,"#ffffff"),t.fillStyle="#e3ecf4",t.beginPath(),t.ellipse(300,650,150,70,0,0,Math.PI),t.fill(),n(300,300,132,"#ffffff"),t.fillStyle="#c8464a",t.strokeStyle=e,t.lineWidth=8,t.beginPath(),t.roundRect(178,398,244,50,24),t.fill(),t.stroke(),t.beginPath(),t.roundRect(328,420,54,150,16),t.fill(),t.stroke(),t.strokeStyle="#f2d6b8",t.lineWidth=7,[470,505,540].forEach(i=>{t.beginPath(),t.moveTo(334,i),t.lineTo(376,i),t.stroke()}),t.fillStyle="#3d5a80",t.strokeStyle=e,t.lineWidth=9,t.beginPath(),t.moveTo(176,262),t.bezierCurveTo(176,120,424,120,424,262),t.closePath(),t.fill(),t.stroke(),t.fillStyle="#2b4566",t.beginPath(),t.roundRect(164,238,272,52,20),t.fill(),t.stroke(),t.strokeStyle="rgba(255,255,255,0.25)",t.lineWidth=5;for(let i=0;i<9;i++)t.beginPath(),t.moveTo(190+i*28,248),t.lineTo(190+i*28,280),t.stroke();return n(300,132,36,"#f4f1ec"),t.fillStyle=e,[[255,318],[345,318]].forEach(([i,r])=>{t.beginPath(),t.arc(i,r,14,0,On),t.fill()}),t.fillStyle="#ffffff",[[260,312],[350,312]].forEach(([i,r])=>{t.beginPath(),t.arc(i,r,5,0,On),t.fill()}),t.fillStyle="rgba(240,140,150,0.55)",[[228,352],[372,352]].forEach(([i,r])=>{t.beginPath(),t.ellipse(i,r,22,13,0,0,On),t.fill()}),t.fillStyle="#f08a3c",t.strokeStyle=e,t.lineWidth=6,t.beginPath(),t.moveTo(298,332),t.lineTo(366,346),t.lineTo(298,358),t.closePath(),t.fill(),t.stroke(),t.strokeStyle=e,t.lineWidth=6,t.beginPath(),t.arc(300,362,20,.25*Math.PI,.75*Math.PI),t.stroke(),[520,582,644].forEach(i=>n(300,i,12,"#3d5a80")),s}var _T=.86;on.slots=[0,1].map(()=>({group:new ve,url:void 0,src:null,builtFrom:null,border:-1,hasAlpha:!0,isSample:!1,pts:null,halfW:0,disposables:[],printMat:null}));on.slots.forEach(s=>on.root.add(s.group));function tm(){return!U.image&&!U.image2?[0]:[U.image?0:-1,U.image2?1:-1].filter(s=>s>=0)}async function yT(s){let t=on.slots[s],e=(s?U.image2:U.image)||null;if(t.url===e&&t.src)return t;if(t.url=e,t.src=null,e)try{let n=kp(await cx(e),1024);t.src=n.canvas,t.hasAlpha=n.hasAlpha,t.isSample=!1}catch{t.src=null}return t.src||(t.src=kp(xT(),1024).canvas,t.hasAlpha=!0,t.isSample=!0),t}function MT(s){let t=s.src,e=lT(t,U.border),n=pT(e.mask,e.W,e.H).map(X=>mT(X,e.b)).filter(X=>Math.abs(vT(X))>65);if(!n.length)return;let i=1/0;n.forEach(X=>X.forEach(J=>{i=Math.min(i,J[1])}));let r=e.W/2,o=1/(e.originY-i),a=_T,l=$E/a,c=JE/a,u=YE/a,h=ZE/a,d=n.map(X=>new un(X.map(J=>new $((J[0]-r)*o,(e.originY-J[1])*o)))),f=0;for(n.forEach(X=>X.forEach(J=>{f=Math.max(f,Math.abs(J[0]-r)*o)})),s.disposables.forEach(X=>X.dispose()),s.disposables=[];s.group.children.length;)s.group.remove(s.group.children[0]);let p=new ve;p.position.y=u-h;let v=new gi(d,{depth:l,bevelEnabled:!0,bevelThickness:c,bevelSize:c,bevelSegments:2,curveSegments:4});v.translate(0,0,-l/2),gT(v);let g=new fn(.029,.041,1,20,1,!0),m=new zt(g,Vt.socket);m.userData.keepMat=!0,m.renderOrder=2,s.mount={plateGroup:p,socket:m,restY:p.position.y};let x=new zt(v,[Vt.acrylicFace,Vt.acrylicEdge]);x.renderOrder=3;let y=new zt(v,Vt.acrylicReflect);y.renderOrder=4;let _=new mi(t);_.colorSpace=ke,_.anisotropy=Ie.capabilities.getMaxAnisotropy();let E=new vi({map:_,alphaTest:.5,side:De,roughness:.55,emissive:16777215,emissiveMap:_,emissiveIntensity:.3});lx(E),E.alphaToCoverage=!0;let w=new Sn(e.iw*o,e.ih*o),S=document.createElement("canvas");S.width=S.height=192;let T=S.getContext("2d");T.filter="blur(6px)",T.drawImage(t,20,20,152,152),s.shadow=new mi(S),s.shadow.generateMipmaps=!1,s.shadow.minFilter=ye,s.shadowSpan=new $(e.iw*o,e.ih*o);let M=new zt(w,E);M.userData.keepMat=!0,s.print=M,s.frontZ=l/2+c+.0015/a,M.position.set((e.pad+e.iw/2-r)*o,(e.originY-(e.pad+e.ih/2))*o,0),M.castShadow=!0,p.add(M,x,y);let b=pe(f*.62,.13/a,.36/a),R=pe(b*.55,.09/a,.15/a);s.rx=b,s.rz=R;let F=new fn(1,1,u,72),N=new zt(F,[Vt.acrylicEdge,Vt.acrylicFace,Vt.acrylicFace]);N.scale.set(b,1,R),N.position.y=u/2,N.renderOrder=3;let H=new zt(F,Vt.acrylicReflect);H.scale.copy(N.scale),H.position.copy(N.position),H.renderOrder=4,s.group.add(N,H,m,p),s.disposables.push(v,_,E,w,F,g,s.shadow);let q=[],V=l/2+.02/a,et=u-h,L=1/0;function k(X,J){let ut=J+.75*Math.abs(X);ut<L&&(L=ut,s.mount.x=X,s.mount.y=J+.014)}n.forEach(X=>X.forEach((J,ut)=>{let Nt=(J[0]-r)*o,W=(e.originY-J[1])*o,j=X[(ut+1)%X.length];k(Nt,W),Nt*(j[0]-r)<0&&k(0,W+Nt*(j[1]-J[1])/(j[0]-J[0])),q.push([Nt,et+W,V,1],[Nt,et+W,-V,1])}));for(let X=0;X<16;X++){let J=X/16*On;q.push([Math.cos(J)*b,0,Math.sin(J)*R])}s.pts=q,s.halfW=Math.max(f,b),s.printMat=E,s.border=U.border,s.builtFrom=t}var Lp=!1,Dp=!1;function hx(s){let t=on.slots[s],e=t.printMat?.map;!e||!t.src||(e.image=gm(t.src,s?U.printTwo:U.printOne,!0),e.needsUpdate=!0,Cn())}function ux(){let s=st("#printSettings"),t=ul.layer==="figure2"?1:0,e=t?"printTwo":"printOne";if(!tm().includes(t)){s.replaceChildren();return}xm(s,U[e],n=>{U[e]=n,hx(t),pn()},!0)}async function qi(){if(Lp){Dp=!0;return}Lp=!0;try{do{Dp=!1;let s=tm();for(let t of[0,1]){let e=on.slots[t];e.group.visible=s.indexOf(t)>=0,e.group.visible&&(await yT(t),(e.border!==U.border||e.builtFrom!==e.src)&&MT(e),hx(t))}}while(Dp)}finally{Lp=!1}dx(),fx(),Sx(),ux()}function dx(){Cn();let s=tm().map(p=>on.slots[p]).filter(p=>p.pts);if(!s.length)return;let t=Math.min(U.figureSize,Yv),e=U.figureSize/t,n=U.figureYaw,i=Math.cos(n),r=Math.sin(n),o=(p,v=1)=>{let g=t*p*v,m=U.figureGap*p,x=s.map(E=>E.halfW*2*g),_=-(x.reduce((E,w)=>E+w,0)+m*(s.length-1))/2;return s.map((E,w)=>{let S=_+x[w]/2;_+=x[w]+m;let T=U.figureX+S*i,M=U.figureZ-S*r;return{sl:E,wx:T,wz:M,sz:g,gy:Su(T,M)-.006}})},a=(p,v)=>p.every(({sl:g,wx:m,wz:x,sz:y,gy:_})=>g.pts.every(([E,w,S,T=0])=>{let M=E*y,b=S*y,R=m+M*i+b*r,F=_+(w+U.figureY*T)*y,N=x-M*r+b*i;return R*R+F*F+N*N<=v*v})),l=s.reduce((p,v)=>p+2*v.halfW*t,U.figureGap),c=s.length===2?Math.min(1,1.2/l):1,u=o(c),h=0;for(;!a(u,sl-.05)&&h++<80;)c*=.97,u=o(c);let d=t*c;e>1&&(u=o(c,e)),Er.enabled=e>1,Er.radius2.value=Er.enabled?Gv**2:0,on.shrunk=e===1&&c<.999;let f=!1;for(let p of u){let{sl:v,wx:g,wz:m,sz:x,gy:y}=p,_=v.mount,E=U.figureY-.69*(1-1/e);_.plateGroup.position.y=_.restY+E*e,_.plateGroup.scale.setScalar(e);let w=(_.y+E)*e,S=_.x*e,T=pe(S,-v.rx*.75,v.rx*.75);if(_.socket.visible=w>0,_.socket.scale.y=Math.max(.001,Math.hypot(w,S-T)),_.socket.rotation.z=Math.atan2(T-S,w),_.socket.position.set((S+T)/2,_.restY+w/2,0),v.group.position.set(g,y,m),v.group.rotation.y=n,v.group.scale.setScalar(d),p.standSize=d,e>1){let M=v.shadowSpan.x/2,b=v.shadowSpan.y/2,R=y+_.plateGroup.position.y*d+v.print.position.y*x,F=R-b*x,N=R+b*x,H=Math.abs(g*i-m*r+v.print.position.x*x)+M*x,q=Math.abs(m*i+g*r)+v.frontZ*x;f||=F<y||H**2+Math.max(F**2,N**2)+q**2>Gv**2}}on.root.position.set(0,0,0),on.root.rotation.set(0,0,0),si.setStands(u,n),on.info={zoom:e,cropped:f}}function fx(){let s=U.time==="day"?.12:.53;for(let t of on.slots)t.printMat&&(t.printMat.emissiveIntensity=s)}var me=new fu(Rr,{random:VE,floor:Su,radius:sl,bedRadius:$v});function al(){let s=Zi.low?.65:1,t=[U.snowAmount*31,U.flakeAmount*2.5,U.glitterAmount*7].map(n=>Math.round(n*s)),e=t.map((n,i)=>U.floaters?Math.round(n*[.016,.055,.04][i]):0);me.build(t,e,Tr)}function Lo(s,t=null){if(gn.material.uniforms.tilt.value=0,!(s>=0)||s>=1.6){gn.position.x=0,ii.position.x=0,ii.rotation.z=0;return}let e=Math.exp(-s/.48)*(1-Ze.smoothstep(s,1.1,1.6)),n=On*1.85*s,i=Ze.smoothstep(s,0,.115);ii.position.x=(1-i)*(t?.x||0)+i*.032*e*Math.sin(n),gn.position.x=ii.position.x,ii.rotation.z=(1-i)*(t?.angle||0)-i*.085*e*Math.sin(n+.22),gn.material.uniforms.tilt.value=ii.rotation.z}var Tu=new ot;function Pr(s,t){t?(We.background=null,Ie.setClearColor(0,0)):We.background=Tu.set(U.colors.background)}function vn(){return U.bgMode==="transparent"}function em(){let s=U.waterDensity*U.waterDensity;Vt.waterFront.opacity=.08*s,Vt.waterBack.opacity=(U.time==="day"?.4:.175)*s}function Do(){let s=U.colors;Pr($e.aspect||Ts(),vn()),Xn.classList.toggle("sg-plain",!U.bgEffects),Nu.classList.toggle("sg-transparent",vn()),An.enabled=No(),document.documentElement.style.setProperty("--sg-stage",s.background),jp(),Vt.trim.emissive.set(s.trim),Vt.trim.color.set(s.trim),Vt.waterFront.color.set(s.water),Vt.waterBack.color.set(s.water),em(),Vt.glassReflect.uniforms.uRim.value.set(s.rim),Vt.rimFront.uniforms.uColor.value.set(s.rim),Vt.rimBack.uniforms.uColor.value.set(s.rim);let t=U.seasonDetails.winter;me.setColors(t.powder||s.snow,s.tree,s.glitter,bx(t)),si.setColors(s,t.frost),Qp(),Io()}function ll(){Qp(),em(),Co.visible=U.celestial,Pr($e.aspect,vn());let s=jE[U.time],t=U.time==="night",e=U.sceneLight;Eu.color.set(s.hemiSky),Eu.groundColor.set(s.hemiGround),Eu.intensity=s.hemi*e,Ro.color.set(s.sunColor),Ro.intensity=s.sun*e,Ro.position.set(...s.sunPos),We.environmentIntensity=s.env*e,Vt.acrylicReflect.envMapIntensity=.52/Math.max(.2,s.env),Vt.base.uniforms.uLight.value=(t?.83:1.09)*e,Cr.lighting(U.time,U.bulbPower,U.bgEffects),An.strength=s.bloom,Ie.toneMappingExposure=s.exposure,gn.material.uniforms.sun.value.set(s.sunPos[0],s.sunPos[2]).normalize(),ol.intensity=(t?2.35:.54)*e,ol.color.set(t?16770503:16773855),Kp.intensity=(t?1.22:.65)*e,gn.visible=U.bgEffects,fx(),me.setLighting(s.sunPos),si&&si.setLighting(s,t,e);for(let n of[Vt.glassReflect,Vt.rimFront,Vt.rimBack])n.uniforms.uNight.value=t?1:0;Vt.glassReflect.uniforms.uLight.value=s.glass*Math.sqrt(U.sceneLight)/1.55,Vt.rimFront.uniforms.uStrength.value=.52,Vt.rimBack.uniforms.uStrength.value=.085,px()}function px(){Vt.glassReflect.uniforms.uGloss.value=U.glassGloss}var Zi={low:!1};function bT(){return U.quality!=="auto"?U.quality:(navigator.hardwareConcurrency||8)<=4||(navigator.deviceMemory||8)<=4||/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)?"low":"high"}function No(){return U.bgEffects&&!Zi.low&&U.bgMode!=="transparent"}function Uu(){Zi.low=bT()==="low",An.enabled=No();let s=st("#qualityNote");s&&(s.textContent=U.quality==="auto"?`\uC790\uB3D9: \uC9C0\uAE08 \uAE30\uAE30\uC5D0\uC120 ${Zi.low?"\uAC00\uBCCD\uAC8C":"\uACE0\uD654\uC9C8"}\uB85C \uADF8\uB824\uC694.`:Zi.low?"\uBE5B \uBC88\uC9D0\uC744 \uB044\uACE0 \uB208 \uC785\uC790\uB97C \uC904\uC5EC \uAC00\uBCCD\uAC8C \uADF8\uB824\uC694.":"")}var Nu=st("#frame"),Xn=st("#stage");function Ts(){return U.export.ratio==="1:1"?1:4/5}function nm(s){let t=Ze.degToRad($e.fov),e=(Jv-Es)/2/Math.tan(t/2),n=2*Math.atan(Math.tan(t/2)*s),i=1.035/Math.tan(n/2);return Math.max(e,i)*1.08+1}function Ki(s,t){let e=nm(t)*pe(s.zoom||1,.7,1.6),n=new ps(e,pe(s.polar,be.minPolarAngle,be.maxPolarAngle),s.az);$e.position.setFromSpherical(n).add(be.target);let i=pe((1-t)/.2,0,1);$e.zoom=1+.155*i,$e.setViewOffset(t,1,0,.058-.009*i,t,1),$e.lookAt(be.target)}function ws(){let s=nm($e.aspect);return{az:be.getAzimuthalAngle(),polar:be.getPolarAngle(),zoom:$e.position.distanceTo(be.target)/s}}function Yi(){Cn();let s=Ts(),t=Xn.clientWidth<550,e=Math.max(120,Xn.clientWidth-(t?24:48)),n=Math.max(160,Xn.clientHeight-116),i=e,r=i/s;r>n&&(r=n,i=r*s),Nu.style.width=`${Math.round(i)}px`,Nu.style.height=`${Math.round(r)}px`;let o=Math.min(window.devicePixelRatio||1,Zi.low?1:2);mx(Math.round(i),Math.round(r),o),Pr(s,vn());let a=nm(s);be.minDistance=a*.7,be.maxDistance=a*1.6,Ki(U.view,s),be.update()}var Up=new $;function mx(s,t,e){Ie.getSize(Up),!(Ie.getPixelRatio()===e&&Up.x===s&&Up.y===t&&Si.readBuffer.width===Tn.width&&Si.readBuffer.height===Tn.height)&&(Ie.setDrawingBufferSize(s,t,e),Si.setSize(Math.floor(s*e),Math.floor(t*e)))}var Bn=!1,Fu=!1,Ss=0,Hp=performance.now(),cl=-10,Vp={x:0,angle:0},Au=!0,Np=-1/0;function Cn(){Au=!0}be.addEventListener("change",Cn);document.addEventListener("visibilitychange",Cn);Tn.addEventListener("webglcontextrestored",Cn);function gx(s){if(requestAnimationFrame(gx),Bn||document.hidden)return;let t=$i||me.active||Ss-cl<1.61;if(!Au&&!t&&!me.refreshAll&&(!me.ambient.some(Boolean)||s-Np<(Zi.low?49:32))||Zi.low&&!Au&&s-Np<32)return;let e=Math.min(.1,(s-Hp)/1e3);Hp=s,Np=s,Au=!1,Ss+=e,me.advance(e),Lo(Ss-cl,Vp),me.write(Ss%4,4),$i?wT(s):be.update(),ku()}var $i=null;function ST(s){let t=s==="spin",e=t?6:4,n=performance.now(),i=ws();$i={kind:s,period:e,start:n,base:i}}function wT(s){if(!$i)return;let{kind:t,period:e,start:n,base:i}=$i,r=(s-n)/1e3/e;if(r>=1){Ki(i,Ts()),$i=null;return}let o=t==="spin"?i.az+On*r:i.az+.42*Math.sin(On*r);Ki({...i,az:o,polar:i.polar+(t==="spin"?0:.03*Math.sin(2*On*r))},Ts())}function Gp(){Bn||Ss-cl<.16||(Cn(),Hp=performance.now(),Vp.x=ii.position.x,Vp.angle=ii.rotation.z,me.shake(),cl=Ss)}var Sr=document.createElement("canvas"),nl=Sr.getContext("2d",{willReadFrequently:!0});function hl(s){let t=Ts(),e,n;t<1?(n=s,e=Math.round(n*t)):e=n=s;let i=Math.min(Ie.capabilities.maxTextureSize,4096),r=Math.min(1,i/Math.max(e,n));return[Math.round(e*r),Math.round(n*r)]}function Wp(s,t){(Sr.width!==s||Sr.height!==t)&&(Sr.width=s,Sr.height=t),mx(s,t,1),$e.aspect=s/t,$e.updateProjectionMatrix(),ku(),nl.clearRect(0,0,s,t),nl.drawImage(Ie.domElement,0,0,s,t),sx(nl,s,t,!We.background)}function vx(s,t,e,n=!1){Pr(s/t,e),An.enabled=!e&&!n&&U.bgEffects&&!Zi.low,Wp(s,t)}function im(){let s=new Date,t=e=>String(e).padStart(2,"0");return`${s.getFullYear()}${t(s.getMonth()+1)}${t(s.getDate())}-${t(s.getHours())}${t(s.getMinutes())}`}function sm(s,t){let e=document.createElement("a");e.href=URL.createObjectURL(s),e.download=t,document.body.appendChild(e),e.click(),e.remove(),setTimeout(()=>URL.revokeObjectURL(e.href),4e3)}function wr(s,t,e){let n=st("#progress");if(n.hidden=!s,!s)return;t&&(st("#progressTitle").textContent=t);let i=Math.round(pe(e||0,0,1)*100);st("#progressBar").style.width=`${i}%`,st("#progressText").textContent=`${i}%`}function xx(){$i&&(Ki($i.base,Ts()),$i=null),Bn=!0,Fu=!1,U.view=ws();let s=document.createElement("canvas");return s.className="sg-export-still",s.setAttribute("aria-hidden","true"),s.width=Tn.width,s.height=Tn.height,ku(),s.getContext("2d").drawImage(Tn,0,0),Tn.after(s),Tn.style.visibility="hidden",{view:{...U.view},still:s}}function _x(s){An.enabled=No(),Ie.setClearColor(0,0),Lo(-1),me.reset(Tr),cl=-10,U.view=s.view,Bn=!1,Io(),Yi(),me.write(Ss%4,4);try{ku()}finally{Tn.style.visibility="",s.still.remove()}}async function yx(){if(Bn)return;let s=xx();wr(!0,"PNG \uB9CC\uB4DC\uB294 \uC911",.3);try{await ax(),await qv();let[t,e]=hl(U.export.png);Ki(s.view,t/e),me.write(Ss%4,4),vx(t,e,vn()),wr(!0,"PNG \uB9CC\uB4DC\uB294 \uC911",.9);let n=await new Promise(i=>Sr.toBlob(i,"image/png"));sm(n,`memorial-snowglobe-${im()}.png`)}catch(t){console.error(t),alert("PNG\uB97C \uB9CC\uB4E4\uC9C0 \uBABB\uD588\uC5B4\uC694. \uD06C\uAE30\uB97C \uC904\uC5EC \uB2E4\uC2DC \uC2DC\uB3C4\uD574 \uC8FC\uC138\uC694.")}finally{wr(!1),_x(s)}}function ET(s){let t=U.export.idle==="spin",e=t?6:4,n=e*Fp;return{frames:n,period:e,setup(){me.reset(Tr),Lo(-1)},at(i,r,o){let a=i/n,l=t?s.az+On*a:s.az+.42*Math.sin(On*a);Ki({...s,az:l,polar:s.polar+(t?0:.03*Math.sin(2*On*a))},r/o),me.write(a*e,e),Pr(r/o,vn())}}}function TT(s){let e=.016666666666666666;me.reset(Tr);let n=0,i=!1;for(;n<10&&(!i&&n>=.5&&(me.shake(),i=!0),me.step(e),n+=e,!(i&&!me.active)););let r=Math.min(10,n+.4),o=Math.ceil(r*Fp),a=0;return i=!1,{frames:o,period:4,setup(){me.reset(Tr),a=0,i=!1},at(l,c,u){let h=l/Fp;for(;a+e<=h+1e-6;)!i&&a>=.5&&(me.shake(),i=!0),me.step(e),a+=e;Lo(h-.5),Ki(s,c/u),me.write(h%4,4),Pr(c/u,vn())}}}function Xp(s){return hl(s?Math.round(s/Ts()):U.export.png)}function AT(){let s=e=>e.join(" \xD7 ");for(let e of st("#pngSize").options)e.textContent=s(hl(+e.value));for(let e of st("#gifSize").options)+e.value&&(e.textContent=s(Xp(+e.value)));let t=s(Xp(U.export.gif));rl="",Cn(),st("#pngSpec").textContent=s(hl(U.export.png)),st("#idleSpec").textContent=(U.export.idle==="spin"?"\uD55C \uBC14\uD034":"\uC88C\uC6B0 \uD68C\uC804")+" \xB7 "+t,st("#shakeSpec").textContent=t}var Mx=108;function Cu(s,t,e,n){let i=1/0,r=0;for(let o=0;o<s.length;o++){let a=s[o],l=t-a[0],c=e-a[1],u=n-a[2],h=l*l+c*c+u*u;if(h<i&&(i=h,r=o,!h))break}return r}function CT(s,t){if(t==null||!gn.visible||!U.bgEffects)return[];let e=t>>16,n=t>>8&255,i=t&255,r=e*e+n*n+i*i;if(r<64)return[];let o=Array.from({length:Math.min(18,Math.ceil(Math.sqrt(r)/4))},()=>({weight:0}));for(let[a,l]of s){let c=a>>16,u=a>>8&255,h=a&255,d=(c*e+u*n+h*i)/r;if(d<.16||d>=1||l<2)continue;let f=(c-d*e)**2+(u-d*n)**2+(h-d*i)**2;if(f>48)continue;let p=o[Math.floor(Math.sqrt(1-d)*o.length)],v=l/(1+f*.05);v>p.weight&&(p.weight=v,p.rgb=a)}return o.filter(a=>a.weight>0).map(({rgb:a})=>[a>>16,a>>8&255,a&255])}function RT(s,t,e){if(!t)return[[0,0,0]];let n=new Map,i=Math.max(1,Math.ceil(t/(4*16e4)))*4;for(let h=0;h<t;h+=i){let d=s[h]<<16|s[h+1]<<8|s[h+2];n.set(d,(n.get(d)||0)+1)}let r=CT(n,e),o=(0,zu.quantize)(s.slice(0,t),255-r.length),a=[];for(let[h,d]of n)d>t/i*.001&&a.push(h);a.sort((h,d)=>n.get(d)-n.get(h));let l=new Set(a.slice(0,12));e!=null&&l.add(e);let c=new Uint8Array(255);for(let h of r){let d=Cu(o,...h);h.every((f,p)=>o[d][p]===f)?c[d]=1:(c[o.length]=1,o.push(h))}for(let h of l){let d=h>>16,f=h>>8&255,p=h&255,v=Cu(o,d,f,p);if(!(c[v]&&h!==e)){if(c[v]&&h===e&&o.length<255){c[o.length]=1,o.push([d,f,p]);continue}o[v]=[d,f,p],c[v]=1}}let u=new Float64Array(o.length*4);for(let h=0;h<3;h++){u.fill(0);for(let[d,f]of n){let p=d>>16,v=d>>8&255,g=d&255,m=Cu(o,p,v,g);if(c[m])continue;let x=m*4;u[x]+=f*p,u[x+1]+=f*v,u[x+2]+=f*g,u[x+3]+=f}for(let d=0;d<o.length;d++){let f=d*4,p=u[f+3];if(p)for(let v=0;v<3;v++)o[d][v]=Math.round(u[f+v]/p)}}return o}function PT(s,t){let e=new Uint8Array(16777216);return function(i){let r=new Uint8Array(i.length/4);for(let o=0,a=0;o<r.length;o++,a+=4){if(t&&i[a+3]<Mx)continue;let l=i[a],c=i[a+1],u=i[a+2],h=l<<16|c<<8|u;e[h]||(e[h]=Cu(s,l,c,u)+1),r[o]=e[h]-(t?0:1)}return r}}async function qp(s){if(Bn)return;let t=xx(),e=vn(),n=gn.visible,i=Vt.waterBack.opacity,r=Vt.rimFront.uniforms.uStrength.value;e&&(gn.visible=!1,Vt.glassReflect.uniforms.uGif.value=!0,Vt.waterBack.opacity=Math.min(i,.15),Vt.rimFront.uniforms.uStrength.value=.97);let o=s==="shake"?"\uD754\uB4E4\uAE30 GIF \uB9CC\uB4DC\uB294 \uC911":"\uAE30\uBCF8 GIF \uB9CC\uB4DC\uB294 \uC911";wr(!0,o,0);try{await ax(),await qv();let[a,l]=Xp(U.export.gif);An.enabled=No();let c=s==="shake"?TT(t.view):ET(t.view);c.setup();let u=Math.max(1,Math.round(c.frames/14)),h=9e4,d=new Uint8Array(Math.ceil(c.frames/u)*h*4),f=Math.max(3,a*l/h),p=0,v=null;for(let S=0;S<c.frames;S++){if(c.at(S,a,l),S%u!==0)continue;Wp(a,l);let T=nl.getImageData(0,0,a,l).data;!e&&S===0&&(!U.bgEffects||!rx()||!U.grade.vignette&&!U.grade.grain)&&(v=T[0]<<16|T[1]<<8|T[2]);let M=S*.61803398875%1*f;for(let b=0;b<h;b++){let R=4*Math.floor(M+b*f);if(R>=T.length)break;e&&T[R+3]<Mx||(d[p++]=T[R],d[p++]=T[R+1],d[p++]=T[R+2],d[p++]=255)}if(wr(!0,o,.15*S/c.frames),await Vv(),Fu)throw new Error("cancel")}let g=RT(d,p,v),m=PT(g,e),x=e?[[0,0,0],...g]:[...g,[0,0,0]],y=null,_=e?null:new Uint8Array(a*l);c.setup();let E=(0,zu.GIFEncoder)(),w=[];for(let S=0;S<c.frames;S++){c.at(S,a,l),Wp(a,l);let T=nl.getImageData(0,0,a,l).data,M=m(T),b=s==="shake"&&S===c.frames-1?900:KE;if(y)for(let R=0;R<M.length;R++)_[R]=M[R]===y[R]?g.length:M[R];if(E.writeFrame(y?_:M,a,l,{palette:S===0?x:null,delay:b,transparent:e||!!y,transparentIndex:e?0:g.length,dispose:e?2:1}),e||(y=M),w.push(new Blob([E.bytesView()])),E.stream.reset(),wr(!0,o,.15+.85*(S+1)/c.frames),await Vv(),Fu)throw new Error("cancel")}E.finish(),sm(new Blob([...w,E.bytesView()],{type:"image/gif"}),`memorial-snowglobe-${s==="shake"?"shake":"loop"}-${im()}.gif`)}catch(a){a.message!=="cancel"&&(console.error(a),alert("GIF\uB97C \uB9CC\uB4E4\uC9C0 \uBABB\uD588\uC5B4\uC694. \uD06C\uAE30\uB97C \uC904\uC5EC \uB2E4\uC2DC \uC2DC\uB3C4\uD574 \uC8FC\uC138\uC694."))}finally{gn.visible=n,Vt.glassReflect.uniforms.uGif.value=!1,Vt.waterBack.opacity=i,Vt.rimFront.uniforms.uStrength.value=r,wr(!1),_x(t)}}var il=0;function pn(){clearTimeout(il),il=setTimeout(rm,400)}function rm(){if(il){clearTimeout(il),il=0;try{localStorage.setItem(Pu,JSON.stringify(U)),st("#saveNote").textContent="\uC790\uB3D9 \uC800\uC7A5\uB428"}catch{try{localStorage.setItem(Pu,JSON.stringify({...U,image:null,image2:null})),st("#saveNote").textContent="\uC774\uBBF8\uC9C0\uB294 \uC6A9\uB7C9\uC774 \uCEE4\uC11C \uC790\uB3D9 \uC800\uC7A5\uC5D0\uC11C \uBE60\uC84C\uC5B4\uC694 \u2014 JSON \uC800\uC7A5\uC744 \uC774\uC6A9\uD574 \uC8FC\uC138\uC694"}catch{st("#saveNote").textContent="\uC790\uB3D9 \uC800\uC7A5\uC744 \uC4F8 \uC218 \uC5C6\uB294 \uD658\uACBD\uC774\uC5D0\uC694"}}}}window.addEventListener("pagehide",rm);document.addEventListener("visibilitychange",()=>{document.hidden&&rm()});function Uo(s,t){return t.split(".").reduce((e,n)=>e?e[n]:void 0,s)}function IT(s,t,e){let n=t.split("."),i=n.pop();n.reduce((r,o)=>r[o],s)[i]=e}var LT=Object.fromEntries([...QE,["plate","\uBCF4\uC870 \uBB38\uAD6C"],["plateText","\uAE00\uC790"],["wood","\uC6D0\uBAA9 \uC0C9"],["woodTrim","\uD14C\uB450\uB9AC"],["woodText","\uAE00\uC790"],["woodSub","\uBCF4\uC870 \uBB38\uAD6C"],["pine","\uC194\uC78E"],["berry","\uC5F4\uB9E4"],["bulb","\uC804\uAD6C"],["jewel","\uB208\uACB0\uC815 \uD39C\uB358\uD2B8"],["pearl","\uC9C4\uC8FC"],["pearlChain","\uCCB4\uC778"]]),Ou=[{id:"attribution",icon:"T",name:"Memorial Log Credit",sub:()=>"\uCD9C\uCC98",inspector:"attribution"},{id:"figure1",icon:"\u25A7",name:"\uCE90\uB9AD\uD130 1",sub:()=>U.image?"ACRYLIC \xB7 \uC774\uBBF8\uC9C0":U.image2?"EMPTY \xB7 \uBE44\uC5B4 \uC788\uC74C":"SAMPLE \xB7 \uC0D8\uD50C",inspector:"figure"},{id:"figure2",icon:"\u25A7",name:"\uCE90\uB9AD\uD130 2",sub:()=>U.image2?"ACRYLIC \xB7 \uC774\uBBF8\uC9C0":"EMPTY \xB7 \uB098\uB780\uD788 \uD55C \uBA85 \uB354",inspector:"figure"},{id:"plate",icon:"T",name:"\uAC01\uC778 \uBB38\uAD6C",sub:()=>"TEXT \xB7 \uBC1B\uCE68\uB300",inspector:"plate",toggle:"plate.enabled"},{id:"snow",icon:"\u273B",name:"\uC785\uC790 \xB7 \uC740\uBC15",sub:()=>"PARTICLES \xB7 \uC785\uC790",inspector:"snow",toggle:"floaters"},{id:"scene",icon:"\u2727",name:"\uB208\uACB0\uC815 \xB7 \uBC14\uB2E5",sub:()=>"SCENE \xB7 \uACA8\uC6B8",inspector:"scene",toggle:"crystals"},{id:"light",icon:"\u263C",name:"\uC870\uBA85 \xB7 \uB80C\uB354",sub:()=>`${U.time.toUpperCase()} \xB7 \uB9AC\uC5BC`,inspector:"light"},{id:"glass",icon:"\u25CB",name:"\uC720\uB9AC \xB7 \uBB3C",sub:()=>"GLASS \xB7 \uBB3C\uBE5B",inspector:"glass"},{id:"background",icon:"\u25A9",name:"\uBC30\uACBD",sub:()=>vn()?"BACKGROUND \xB7 \uD22C\uBA85":U.colors.background.toUpperCase(),inspector:"background",toggle:"bgMode"},{id:"base",icon:"\u25A0",name:"\uBC1B\uCE68\uB300",sub:()=>"BASE \xB7 \uC18C\uC7AC\uC640 \uC7A5\uC2DD",inspector:"base"},{id:"grade",icon:"\u25D0",name:"\uC0C9\uAC10 \uBCF4\uC815",sub:()=>`GRADE \xB7 ${U.grade.preset==="custom"?"\uC9C1\uC811 \uC124\uC815":Ji[U.grade.preset].label}`,inspector:"grade",toggle:"grade.enabled"}],ul={layer:"figure1"};function Ru(s,t){return`<div class="sg-paint" data-color-path="${s}">
    <span class="sg-paint-name">${t}</span>
    <input type="color" data-key="${s}" aria-label="${t} \uC0C9\uC0C1">
    <input type="text" data-color-code="${s}" autocomplete="off" spellcheck="false" maxlength="7" aria-label="${t} \uC0C9\uC0C1 \uCF54\uB4DC">
    <button type="button" data-reset="${s}" aria-label="${t} \uC0C9\uC0C1 \uCD08\uAE30\uD654" title="\uC6D0\uB798\uB300\uB85C">\u21BA</button>
  </div>`}function bx(s){return s.flake||""}function Yp(s){let t=Uo(U,s);if(t||!s.startsWith("seasonDetails."))return t;let[,e,n]=s.split(".");if(n==="flake")return bx(U.seasonDetails[e])||U.colors.tree;let i=$p[n][1];return U.colors[i]||i}function DT(){let s="winter",n=st("#seasonPaint");if(n.dataset.season!==s){n.dataset.season=s;let a=$p,l=c=>Ru("seasonDetails."+s+"."+c,a[c][0]);n.innerHTML=Object.keys(a).filter(c=>c!=="powder").map(l).join(""),st("#particlePaint").innerHTML=l("flake")+l("powder"),st("#seasonPowder").innerHTML=l("powder"),st("#paletteTitle").textContent="\uACA8\uC6B8 \uC0C9\uC0C1";for(let[c,u]of Object.entries({tree:"\uB208\uACB0\uC815 \uAE30\uBCF8\uC0C9",snow:"\uBC14\uB2E5 \uAC00\uC7A5\uC790\uB9AC",lake:"\uBC14\uB2E5 \uC548\uCABD"})){let h=st('[data-color-path="colors.'+c+'"]');h.querySelector(".sg-paint-name").textContent=u,h.querySelector("[type=color]").setAttribute("aria-label",u+" \uC0C9\uC0C1"),h.querySelector("[type=text]").setAttribute("aria-label",u+" \uC0C9\uC0C1 \uCF54\uB4DC"),h.querySelector("button").setAttribute("aria-label",u+" \uC0C9\uC0C1 \uCD08\uAE30\uD654")}}let i=st("#seasonColorBtn i"),r=U.colors.tree,o=U.seasonDetails[s];i.style.setProperty("--paint-a",r),i.style.setProperty("--paint-b",o.frost||U.colors.lake)}function UT(){mn("input[type=color][data-key]").forEach(s=>{s.value=Yp(s.dataset.key)}),mn("[data-color-code]").forEach(s=>{s!==document.activeElement&&(s.value=Yp(s.dataset.colorCode).toUpperCase())}),mn('.sg-paint[data-color-path^="seasonDetails."]').forEach(s=>{s.classList.toggle("custom",!!Uo(U,s.dataset.colorPath))})}function NT(){let s=st(".editor-panel");s.addEventListener("input",t=>{let e=t.target;if(e.matches("input[type=color][data-key]"))qn(e.dataset.key,e.value);else if(e.dataset.colorCode){let n="#"+e.value.trim().replace(/^#/,"").toLowerCase();Op(n)&&qn(e.dataset.colorCode,n)}}),s.addEventListener("focusin",t=>{t.target.dataset.colorCode&&t.target.select()}),s.addEventListener("focusout",t=>{let e=t.target;e.dataset.colorCode&&(e.value=Yp(e.dataset.colorCode).toUpperCase())}),s.addEventListener("keydown",t=>{t.target.dataset.colorCode&&t.key==="Enter"&&(t.preventDefault(),t.target.blur())}),s.addEventListener("click",t=>{let e=t.target.closest("[data-reset]");if(!e)return;t.preventDefault();let n=e.dataset.reset,[i,r]=n.split(".");if(i==="seasonDetails")return qn(n,"");if(i==="grade")return qn(n,Ji.none.v[r]);r==="background"&&(U.customBackground=!1),U.colors[r]=Ar[r]??yi[r],Po.includes(r)&&(U.seasonColors.winter[r]=U.colors[r]),bi(),Do(),pn()}),st("#resetSeasonColors").addEventListener("click",()=>{U.seasonDetails.winter=Qv();for(let t of Po)U.seasonColors.winter[t]=U.colors[t]=Ar[t];bi(),Do(),pn()})}function FT(){mn("[data-color-list]").forEach(s=>{s.innerHTML=s.dataset.colorList.split(",").map(t=>Ru("colors."+t,LT[t])).join("")}),st("#gradeColors").innerHTML=Ru("grade.shadow","\uADF8\uB9BC\uC790 \uC0C9")+Ru("grade.highlight","\uBC1D\uC740 \uBD80\uBD84 \uC0C9"),st("#gradePreset").innerHTML=Object.entries(Ji).map(([s,t])=>`<option value="${s}">${t.label}</option>`).join("")+'<option value="custom">\uC9C1\uC811 \uC124\uC815</option>',el=Fv(()=>U.plate,qn),om()}function om(){st("#layerList").innerHTML=Ou.map(s=>{let t=s.toggle==="bgMode"?!vn():!s.toggle||!!Uo(U,s.toggle),e=s.id==="attribution"?'<span class="layer-protected-mark" title="\uD544\uC218 \uCD9C\uCC98 \uB808\uC774\uC5B4 \xB7 \uC228\uAE40 \uBC0F \uC0AD\uC81C \uBD88\uAC00">\u25C6</span>':s.toggle?`<button type="button" class="layer-action${t?"":" off"}" data-layer-toggle="${s.id}" data-visible="${s.id}" title="${s.name} ${t?"\uC228\uAE30\uAE30":"\uBCF4\uC774\uAE30"}" aria-label="${s.name} ${t?"\uC228\uAE30\uAE30":"\uBCF4\uC774\uAE30"}" aria-pressed="${t}"></button>`:"";return`<div class="layer-row protected-layer-row single-action${ul.layer===s.id?" selected":""}" data-layer-row="${s.id}"><button type="button" class="layer-select" data-layer-select="${s.id}" title="${s.name}"><i>${s.icon}</i><span><strong>${s.name}</strong><small>${s.sub()}</small></span></button>${e}</div>`}).join("")}function br(s){ul.layer=s,(s==="figure1"||s==="figure2")&&ux();let t=Ou.find(e=>e.id===s)||Ou[0];mn(".layer-row").forEach(e=>e.classList.toggle("selected",e.dataset.layerRow===s)),mn("[data-inspector]").forEach(e=>e.classList.toggle("active",e.dataset.inspector===t.inspector)),t.inspector==="figure"&&(st("#figureInspectorName").textContent=s==="figure2"?"\uCE90\uB9AD\uD130 2":"\uCE90\uB9AD\uD130 1")}function Xv(s){qn("bgMode",s?"solid":"transparent")}function bi(){ex.sync(),el.sync(),mn("[data-finish]").forEach(t=>t.setAttribute("aria-pressed",String(t.dataset.finish===U.finish))),mn("[data-for-finish]").forEach(t=>t.hidden=t.dataset.forFinish!==U.finish),st("#greeneryPaint").hidden=!U.decor.garland,st("#bulbPaint").hidden=!U.decor.lights,st("#bulbControl").hidden=!U.decor.lights,st("#jewelPaint").hidden=!U.decor.flakes,st("#pearlPaint").hidden=!U.decor.pearls,DT(),st("#bgVisible").checked=!vn(),UT(),mn("[data-key]").forEach(t=>{let e=Uo(U,t.dataset.key);t.type!=="color"&&(t.type==="checkbox"?t.checked=!!e:t.value!==String(e)&&(t.value=e))}),mn("[data-out]").forEach(t=>{let e=Uo(U,t.dataset.out),n=t.dataset.fmt;t.textContent=n==="pct"?`${Math.round(e*100)}%`:n==="int"?`${Math.round(e)}`:n==="signed"?`${e>0?"+":""}${Math.round(e*100)}`:Number(e).toFixed(2)}),st("#gradePreset").value=Ji[U.grade.preset]?U.grade.preset:"custom";let s=st("#gradePanel");s&&s.classList.toggle("off",!U.grade.enabled),mn("#timeSwitch [data-time]").forEach(t=>t.classList.toggle("active",t.dataset.time===U.time)),AT(),om(),Bu()}function Bu(){let s=Math.round(100/pe(U.view.zoom||1,.7,1.6)),t=Math.round(Ze.radToDeg(U.view.az||0));[["#viewZoomRange",s],["#viewZoomInput",s],["#viewRotationRange",t],["#viewRotationInput",t]].forEach(([e,n])=>{let i=st(e);i&&document.activeElement!==i&&(i.value=n)})}function Zp(){let s=U.uiTheme;if(!s)try{let t=JSON.parse(localStorage.getItem("log-ticket-standalone-v40")||"null");s=t&&t.uiTheme==="dark"?"dark":"light"}catch{s="light"}document.body.classList.toggle("ui-dark",s==="dark"),st("#uiThemeBtn").textContent=s==="dark"?"\uB77C\uC774\uD2B8 \uBAA8\uB4DC":"\uB2E4\uD06C \uBAA8\uB4DC"}function Sx(){let s=st("#imageNote");if(!s)return;let t=[],e=on.slots;!U.image&&!U.image2?t.push("\uC9C0\uAE08\uC740 \uC0D8\uD50C \uCE90\uB9AD\uD130\uC608\uC694. \uBC30\uACBD\uC774 \uD22C\uBA85\uD55C SD \uC774\uBBF8\uC9C0(PNG)\uB97C \uC62C\uB9AC\uBA74 \uC544\uD06C\uB9B4 \uC2A4\uD0E0\uB4DC\uB85C \uB9CC\uB4E4\uC5B4 \uC5BC\uC74C \uC704\uC5D0 \uC138\uC6CC\uC694. \uB450 \uC7A5\uC744 \uC62C\uB9AC\uBA74 \uB098\uB780\uD788 \uC11C\uC694."):t.push(U.image&&U.image2?"\uB450 \uCE90\uB9AD\uD130\uB97C \uB098\uB780\uD788 \uC138\uC6E0\uC5B4\uC694. \uAC04\uACA9\uC73C\uB85C \uAC70\uB9AC\uB97C \uC870\uC808\uD574\uC694.":"\uC62C\uB9B0 \uC774\uBBF8\uC9C0\uC758 \uC724\uACFD\uC744 \uB530\uB77C \uC544\uD06C\uB9B4 \uD310\uC744 \uC798\uB77C \uC138\uC6E0\uC5B4\uC694."),[0,1].forEach(r=>{(r?U.image2:U.image)&&e[r]&&!e[r].hasAlpha&&t.push(`\uCE90\uB9AD\uD130 ${r+1}\uC740 \uD22C\uBA85 \uBC30\uACBD\uC774 \uC5C6\uC5B4 \uC0AC\uAC01\uD615 \uC544\uD06C\uB9B4\uC774 \uB410\uC5B4\uC694.`)});let{zoom:n=1,cropped:i}=on.info||{};st("#fitFigureBtn").hidden=n<=1,st("#figureFitNote").textContent=n>1?`\uC804\uCCB4 \uB9DE\uCDA4\uC758 ${Math.round(n*100)}% \xB7 ${i?"\uC720\uB9AC \uACBD\uACC4\uB098 \uB208 \uBC14\uB2E5\uC5D0\uC11C \uC77C\uBD80\uAC00 \uC798\uB9B4 \uC218 \uC788\uC5B4\uC694.":"\uADF8\uB9BC \uC804\uCCB4\uAC00 \uBCF4\uC5EC\uC694."}`:on.shrunk?"\uC720\uB9AC \uC548\uC5D0 \uB9DE\uCDC4\uC5B4\uC694. 1.40\uC744 \uB118\uAE30\uBA74 \uB354 \uCEE4\uC838\uC694.":"1.40\uAE4C\uC9C0\uB294 \uC804\uCCB4 \uB9DE\uCDA4, \uADF8 \uC774\uC0C1\uC740 \uD655\uB300\uD574\uC694.",s.textContent=t.join(" "),st("#clearImageBtn").hidden=!U.image,st("#clearImageBtn2").hidden=!U.image2,st("#slotName1").textContent=U.image?"\uCE90\uB9AD\uD130 1 \xB7 \uC62C\uB9BC":"\uCE90\uB9AD\uD130 1",st("#slotName2").textContent=U.image2?"\uCE90\uB9AD\uD130 2 \xB7 \uC62C\uB9BC":"\uCE90\uB9AD\uD130 2",st("#slotUpload1").textContent=U.image?"\uC774\uBBF8\uC9C0 \uAD50\uCCB4":"\uC774\uBBF8\uC9C0 \uCD94\uAC00",st("#slotUpload2").textContent=U.image2?"\uC774\uBBF8\uC9C0 \uAD50\uCCB4":"\uC774\uBBF8\uC9C0 \uCD94\uAC00",om()}var am=s=>{let t=!1;return()=>{t||(t=!0,requestAnimationFrame(()=>{t=!1,s()}))}},OT=am(()=>al()),BT=am(()=>{dx(),Sx()});function zT(s){Cn(),s==="glassGloss"?px():s==="sceneLight"?ll():s==="bulbPower"?Cr.lighting(U.time,U.bulbPower,U.bgEffects):s==="finish"||s.startsWith("decor.")?(jp(),Io()):s==="waterDensity"?em():s.startsWith("colors.")||s.startsWith("seasonDetails.")?Do():s.indexOf("plate.")===0?Du():["figureSize","figureX","figureY","figureZ","figureYaw","figureGap"].indexOf(s)>=0?BT():s==="border"?qi():s==="bgMode"||s==="bgEffects"?(Pr($e.aspect,vn()),Xn.classList.toggle("sg-plain",!U.bgEffects),Nu.classList.toggle("sg-transparent",vn()),gn.visible=U.bgEffects,Cr.lighting(U.time,U.bulbPower,U.bgEffects),An.enabled=No()):s==="frostAmount"||s==="crystals"?Qp():s==="celestial"?Co.visible=U.celestial:s==="time"?(ll(),bi()):s==="snowAmount"||s==="flakeAmount"||s==="glitterAmount"||s==="floaters"?OT():s==="export.ratio"?(U.view=ws(),Yi()):s.indexOf("grade.")===0?(s!=="grade.enabled"&&(U.grade.preset="custom"),tl(),bi()):s==="quality"&&(Uu(),al(),Yi())}function kT(s){return new Promise((t,e)=>{let n=new FileReader;n.onload=()=>t(n.result),n.onerror=e,n.readAsDataURL(s)})}async function Qa(s,t){if(!(!s||!/^image\//.test(s.type))){t==null&&(t=U.image?U.image2?0:1:0);try{let e=await cx(await kT(s)),n=kp(e,1024);U[t?"printTwo":"printOne"]=oi(),br(t?"figure2":"figure1"),t?U.image2=n.canvas.toDataURL("image/png"):U.image=n.canvas.toDataURL("image/png"),await qi(),pn()}catch{alert("\uC774\uBBF8\uC9C0\uB97C \uC77D\uC9C0 \uBABB\uD588\uC5B4\uC694. PNG\uB098 WEBP \uD30C\uC77C\uB85C \uB2E4\uC2DC \uC2DC\uB3C4\uD574 \uC8FC\uC138\uC694.")}}}function qn(s,t,e=!0){s==="season"||s==="style"||(s==="figureSize"&&(t=pe(t,.22,Zv)),s==="colors.background"&&(U.customBackground=!0),IT(U,s,t),s.startsWith("colors.")&&Po.includes(s.slice(7))&&(U.seasonColors.winter[s.slice(7)]=t),bi(),zT(s),e&&pn())}function wu(s){Cn(),U.view={...ws(),...s},Ki(U.view,Ts()),be.update(),Bu(),pn()}function HT(){st("#editEngraving").addEventListener("click",()=>{br("plate"),st(".panel-scroll").scrollTop=0,el.focus()}),mn("[data-finish]").forEach(l=>l.addEventListener("click",()=>qn("finish",l.dataset.finish))),FT(),st("#fitFigureBtn").addEventListener("click",()=>qn("figureSize",Yv)),st("#bgVisible").addEventListener("change",l=>Xv(l.target.checked)),NT(),mn("[data-key]:not([type=color])").forEach(l=>{let c=l.type==="range"||l.type==="text";l.addEventListener(c?"input":"change",()=>{let u=l.dataset.key,h;l.type==="checkbox"?h=l.checked:l.type==="range"||l.dataset.num!==void 0?h=parseFloat(l.value):h=l.value,(u==="plate.text"||u==="plate.sub")&&h.trim()&&(U.plate.enabled=!0),qn(u,h)})}),st("#gradePreset").addEventListener("change",l=>{let c=l.target.value;if(!Ji[c]){bi();return}U.grade={...U.grade,...Ji[c].v,preset:c,enabled:!0},bi(),tl(),pn()}),st("#layerList").addEventListener("click",l=>{let c=l.target.closest("[data-layer-toggle]");if(c){let h=Ou.find(d=>d.id===c.dataset.layerToggle);h.toggle==="bgMode"?Xv(vn()):qn(h.toggle,!Uo(U,h.toggle));return}let u=l.target.closest("[data-layer-select]");u&&br(u.dataset.layerSelect)});let s=0,t=l=>{s=l,st("#imageInput").click()};st("#uploadBtn").addEventListener("click",()=>{br("figure1"),t(0)}),st("#uploadBtn2").addEventListener("click",()=>{br("figure2"),t(1)}),mn("[data-upload-slot]").forEach(l=>l.addEventListener("click",()=>t(+l.dataset.uploadSlot))),st("#imageInput").addEventListener("change",l=>{Qa(l.target.files[0],s),l.target.value=""}),st("#clearImageBtn").addEventListener("click",()=>{U.image=null,U.printOne=oi(),qi(),pn()}),st("#clearImageBtn2").addEventListener("click",()=>{U.image2=null,U.printTwo=oi(),qi(),pn()}),st("#openTemplateBtn").addEventListener("click",()=>{location.href="../index.html"}),st("#uiThemeBtn").addEventListener("click",()=>{U.uiTheme=document.body.classList.contains("ui-dark")?"light":"dark",Zp(),pn()});let e=matchMedia("(max-width:900px)");function n(l,c){document.body.classList.toggle("layers-collapsed",!l),document.body.classList.toggle("editor-collapsed",!c),st("#toggleLayersBtn").setAttribute("aria-pressed",String(!l)),st("#toggleInspectorBtn").setAttribute("aria-pressed",String(!c))}function i(){n(!e.matches,!e.matches)}i(),e.addEventListener("change",i),st("#seasonColorBtn").addEventListener("click",()=>{if(e.matches&&ul.layer==="scene"&&!document.body.classList.contains("editor-collapsed")){n(!1,!1);return}n(e.matches?!1:!document.body.classList.contains("layers-collapsed"),!0),br("scene"),st(".panel-scroll").scrollTop=0,st("#seasonColors").getBoundingClientRect().bottom>window.innerHeight&&st("#seasonColors").scrollIntoView({block:"start"})}),st("#stage").addEventListener("pointerdown",()=>{e.matches&&n(!1,!1)}),st("#layerList").addEventListener("click",l=>{e.matches&&l.target.closest("[data-layer-select]")&&n(!1,!0)}),st("#quickShake").onclick=()=>st("#shakeBtn").click(),st("#toggleLayersBtn").addEventListener("click",l=>{if(e.matches)return n(document.body.classList.contains("layers-collapsed"),!1);let c=document.body.classList.toggle("layers-collapsed");l.currentTarget.setAttribute("aria-pressed",String(c))}),st("#toggleInspectorBtn").addEventListener("click",l=>{if(e.matches)return n(!1,document.body.classList.contains("editor-collapsed"));let c=document.body.classList.toggle("editor-collapsed");l.currentTarget.setAttribute("aria-pressed",String(c))});let r=st("#exportMenu");["#saveJsonBtn","#pngBtn","#gifIdleBtn","#gifShakeBtn"].forEach(l=>st(l).addEventListener("click",()=>{r.open=!1})),st("#exportHelpBtn").addEventListener("click",l=>{l.preventDefault();let c=st("#exportHelp");c.hidden=!c.hidden,l.currentTarget.setAttribute("aria-expanded",String(!c.hidden))}),r.addEventListener("toggle",()=>{r.open||(st("#exportHelp").hidden=!0,st("#exportHelpBtn").setAttribute("aria-expanded","false"))}),r.addEventListener("keydown",l=>{l.key==="Escape"&&(r.open=!1,r.querySelector("summary").focus())}),document.addEventListener("click",l=>{r.open&&!r.contains(l.target)&&(r.open=!1)}),mn("#timeSwitch [data-time]").forEach(l=>l.addEventListener("click",()=>qn("time",l.dataset.time)));let o=l=>wu({zoom:100/pe(l,65,140)});st("#viewZoomRange").addEventListener("input",l=>o(+l.target.value)),st("#viewZoomInput").addEventListener("change",l=>o(+l.target.value)),st("#zoomMinus").addEventListener("click",()=>o(Math.round(100/U.view.zoom)-5)),st("#zoomPlus").addEventListener("click",()=>o(Math.round(100/U.view.zoom)+5)),st("#zoomFit").addEventListener("click",()=>wu({zoom:1}));let a=l=>wu({az:Ze.degToRad((l+540)%360-180)});st("#viewRotationRange").addEventListener("input",l=>a(+l.target.value)),st("#viewRotationInput").addEventListener("change",l=>a(+l.target.value)),st("#rotateLeft").addEventListener("click",()=>a(Math.round(Ze.radToDeg(U.view.az))-15)),st("#rotateRight").addEventListener("click",()=>a(Math.round(Ze.radToDeg(U.view.az))+15)),st("#rotateReset").addEventListener("click",()=>wu({az:0})),be.addEventListener("change",am(()=>{Bn||(U.view=ws(),Bu())})),st("#playBtn").addEventListener("click",()=>{r.open=!1,ST(U.export.idle)}),["dragenter","dragover"].forEach(l=>Xn.addEventListener(l,c=>{c.preventDefault(),Xn.classList.add("dragging")})),["dragleave","drop"].forEach(l=>Xn.addEventListener(l,c=>{c.preventDefault(),Xn.classList.remove("dragging")})),Xn.addEventListener("drop",l=>{let c=Array.from(l.dataTransfer&&l.dataTransfer.files||[]).filter(h=>/^image\//.test(h.type));if(c.length>=2){Qa(c[0],0).then(()=>Qa(c[1],1));return}let u=null;if(U.image&&U.image2){let h=Xn.getBoundingClientRect();u=l.clientX>h.left+h.width/2?1:0}Qa(c[0],u)}),window.addEventListener("paste",l=>{let c=Array.from(l.clipboardData&&l.clipboardData.items||[]).find(u=>u.type.indexOf("image/")===0);c&&Qa(c.getAsFile())}),st("#shakeBtn").addEventListener("click",Gp),Tn.addEventListener("dblclick",Gp),st("#resetViewBtn").addEventListener("click",()=>{U.view={az:0,polar:1.42,zoom:1},Yi(),Bu(),pn()}),be.addEventListener("end",()=>{U.view=ws(),pn()}),st("#pngBtn").addEventListener("click",yx),st("#gifIdleBtn").addEventListener("click",()=>qp("idle")),st("#gifShakeBtn").addEventListener("click",()=>qp("shake")),st("#cancelExport").addEventListener("click",()=>{Fu=!0}),st("#saveJsonBtn").addEventListener("click",()=>{U.view=ws(),sm(new Blob([JSON.stringify(U)],{type:"application/json"}),`memorial-snowglobe-${im()}.json`)}),st("#loadJsonBtn").addEventListener("click",()=>st("#loadJsonInput").click()),st("#loadJsonInput").addEventListener("change",async l=>{let c=l.target.files[0];if(l.target.value="",!!c)try{let u=JSON.parse(await c.text());if(!u||u.app!=="memorial-log-snowglobe")throw new Error("format");U=tx(u),el.sync(!0),Zp(),bi(),Do(),ll(),tl(),Uu(),Du(),al(),Yi(),await qi(),pn()}catch{alert("\uC6CC\uD130\uBCFC JSON \uD30C\uC77C\uC774 \uC544\uB2C8\uC5D0\uC694.")}}),st("#resetAllBtn").addEventListener("click",async()=>{confirm("\uC6CC\uD130\uBCFC \uC124\uC815\uC744 \uCC98\uC74C \uC0C1\uD0DC\uB85C \uB418\uB3CC\uB9B4\uAE4C\uC694? \uC62C\uB9B0 \uC774\uBBF8\uC9C0\uB3C4 \uC9C0\uC6CC\uC838\uC694.")&&(U={...Jp(),uiTheme:U.uiTheme},el.sync(!0),bi(),Do(),ll(),tl(),Uu(),Du(),al(),Yi(),await qi(),pn())}),new ResizeObserver(()=>{Bn||Yi()}).observe(Xn),document.fonts.addEventListener("loadingdone",()=>{rl="",Cn()})}async function VT(){aT(),HT(),Zp(),bi(),br(ul.layer),Do(),Du(),Uu(),tl(),al(),ll(),Yi(),await qi(),st("#loading").hidden=!0,document.body.classList.add("sg-ready"),requestAnimationFrame(gx),window.MemorialSnowGlobe={get street(){return si},THREE:xr,renderer:Ie,get bloomOn(){return An.enabled},get state(){return U},shake:Gp,exportPNG:yx,exportGIF:qp,rebuildFigure:qi,get particles(){return me},fitReport(){Rr.updateMatrixWorld(!0);let s=0,t="",e=new P;return si.root.traverse(n=>{if(!n.isMesh||n.isInstancedMesh||n.isSprite)return;let i=n.geometry.attributes.position;for(let r=0;r<i.count;r+=1){e.fromBufferAttribute(i,r).applyMatrix4(n.matrixWorld);let o=e.length();o>s&&(s=o,t=n.geometry.type+"@"+e.toArray().map(a=>a.toFixed(2)).join(","))}}),{worst:s,name:t}},setImage:async(s,t=0)=>{t?U.image2=s:U.image=s,await qi()},set(s,t){qn(s,t,!1)},snapshot(s,t,e={}){Bn=!0;let n={...ws(),...e.view||{}};if(me.reset(Tr),e.shakeAt!=null){me.shake();for(let o=0;o<e.shakeAt;o+=1/60)me.step(1/60);Lo(e.shakeAt)}Ki(n,s/t),me.write(e.clock||0,4);let i=e.transparent!=null?!!e.transparent:U.bgMode==="transparent";vx(s,t,i,e.noBloom),An.enabled=No();let r=Sr.toDataURL("image/png");return Lo(-1),me.reset(Tr),Bn=!1,Yi(),r}}}VT();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
