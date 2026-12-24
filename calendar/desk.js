// Generated studio plates are loaded on demand. Data URLs keep PNG export
// origin-clean even when the editor is opened directly from the filesystem.
const DeskStudio=(()=>{
  const base=new URL('../data/',document.currentScript.src);
  const plates={},tasks={};
  const specs={
    portrait:{top:[[121,100],[948,105]],bottom:[[13,1310],[820,1386]],edge:[[30,1336],[842,1410],[956,109]],board:[[22,1368],[855,1447],[1046,1297]],wire:51},
    landscape:{top:[[141,75],[1355,105]],bottom:[[5,868],[1223,960]],edge:[[21,896],[1261,990],[1376,109]],board:[[16,936],[1255,1036],[1478,888]],wire:52}
  };
  function load(key,src){
    const img=new Image();img.src=src;plates[key]=img;
  }
  function prepare(wide){
    const key=wide?'landscape':'portrait';
    if(!tasks[key])tasks[key]=new Promise((resolve,reject)=>{
      const script=document.createElement('script');
      script.src=new URL('calendar-desk-'+key+'.js',base);
      script.onload=()=>plates[key].decode().then(resolve,reject);
      script.onerror=reject;document.head.append(script);
    }).catch(err=>{delete tasks[key];throw err});
    return tasks[key];
  }
  const at=([x,y],[u,v],a)=>y+(v-y)*(a-x)/(u-x);
  const across=(p,q,y)=>p[0]+(q[0]-p[0])*(y-p[1])/(q[1]-p[1]);
  const rgb=hex=>hex.slice(1).match(/../g).map(s=>parseInt(s,16));
  let cache;
  function plate(key,{stand,binding,paper}){
    const token=[key,stand,binding,paper].join('/');
    if(cache?.token===token)return cache.canvas;
    const img=plates[key],w=img.width,h=img.height;
    const canvas=CalendarPrint.create(w,h),ctx=canvas.getContext('2d');
    ctx.drawImage(img,0,0);
    const image=ctx.getImageData(0,0,w,h),d=image.data;
    const {top:[a,b],bottom:[c,f],edge:[g,i,j],board:[k,m,n],wire}=specs[key];
    const frame=rgb(stand),coil=rgb(binding),page=rgb(paper);
    for(let y=0;y<h;y++){
      const left=across(a,c,y),right=across(j,i,y);
      for(let x=0,pos=4*y*w;x<w;x++,pos+=4){
        if(!d[pos+3])continue;
        const top=at(a,b,x),v=y-top,L=(d[pos]+2*d[pos+1]+d[pos+2])/4;
        if((y<a[1]&&x<a[0]-2)||(y>=a[1]&&y<c[1]&&x<left-1)){
          d[pos+3]=0;continue;
        }
        if(y>at(k,m,x)&&y>at(m,n,x))continue;
        const onWire=v<wire&&x>a[0]+10&&x<b[0]-12&&(v<-21||L<87);
        if(onWire){
          if(binding==='#191b22')continue;
          const shade=Math.min(1,L/35),shine=Math.max(0,(L-35)/220);
          for(let t=0;t<3;t++)d[pos+t]=coil[t]*shade+(255-coil[t])*shine;
        }else if(v<0||y>at(g,i,x)||x>right){
          if(v<-24||L>244)continue;
          const shade=L/155;
          for(let t=0;t<3;t++)d[pos+t]=frame[t]*shade+L*.055;
        }else if(v<wire+16&&L>85&&x<across(b,f,y)){
          for(let t=0;t<3;t++)d[pos+t]=page[t]*L/242;
        }
      }
    }
    ctx.putImageData(image,0,0);cache={token,canvas};return canvas;
  }
  return {prepare,load,plate,specs};
})();
function renderDesk(canvas,sheet,state){
  const {create}=CalendarPrint;
  const closed=points=>{
    const p=new Path2D();
    points.forEach(([x,y])=>p.lineTo(x,y));p.closePath();return p;
  };

  // Inverse planar projection. Sampling a single texture avoids cracks between
  // adjacent strips and keeps every baseline on the same vanishing point.
  function projectLeaf(ctx,source,corners,res){
    const [[x0,y0],[x1,y1],[x2,y2],[x3,y3]]=corners.map(([x,y])=>[x*res,y*res]);
    const u=x1-x2,v=x3-x2,s=y1-y2,t=y3-y2;
    const dx=x0-x1+x2-x3,dy=y0-y1+y2-y3;
    const g=(dx*t-v*dy)/(u*t-v*s),h=(u*dy-dx*s)/(u*t-v*s);
    // Invert in coordinates relative to the top-left corner, including the perspective terms.
    const a=(x1-x0)*(1+g),b=(x3-x0)*(1+h),d=(y1-y0)*(1+g),e=(y3-y0)*(1+h);
    const det=a*e-b*d;
    const left=Math.floor(Math.min(x0,x3))-2,up=Math.floor(Math.min(y0,y1))-2;
    const width=Math.ceil(Math.max(x1,x2))-left+2,rows=Math.ceil(Math.max(y2,y3))-up+2;
    const out=create(width,rows),o=out.getContext('2d');
    const sw=source.width,sh=source.height;
    const src=source.getContext('2d').getImageData(0,0,sw,sh).data;
    const image=o.createImageData(width,rows),dst=image.data;
    const step=g*b-h*a,stepX=h*d-g*e;
    for(let j=0;j<rows;j++){
      const y=up+j+.5-y0,x=left+.5-x0;
      let q=det+step*y+stepX*x,tx=e*x-b*y,ty=a*y-d*x;
      for(let i=0,pos=j*width*4;i<width;i++,pos+=4,tx+=e,ty-=d,q+=stepX){
        const px=tx/q;
        if(px<-.012||px>1.012)continue;
        const sx=Math.min(sw-1.001,Math.max(0,px*sw-.5));
        const sy=Math.min(sh-1.001,Math.max(0,(ty/q)*sh-.5));
        const ix=sx|0,iy=sy|0,fx=sx-ix,fy=sy-iy;
        const k=(iy*sw+ix)*4,m=k+sw*4;
        const w0=(1-fx)*(1-fy),w1=fx*(1-fy),w2=(1-fx)*fy,w3=fx*fy;
        for(let ch=0;ch<3;ch++)dst[pos+ch]=src[k+ch]*w0+src[k+4+ch]*w1+src[m+ch]*w2+src[m+4+ch]*w3;
        dst[pos+3]=255;
      }
    }
    o.putImageData(image,0,0);
    ctx.save();ctx.clip(closed(corners));ctx.resetTransform();ctx.drawImage(out,left,up);ctx.restore();
    out.width=out.height=1;
  }
  const key=sheet.width>sheet.height?'landscape':'portrait';
  const plate=DeskStudio.plate(key,state);
  const ctx=canvas.getContext('2d');
  const r=.96*Math.min(canvas.width/plate.width,canvas.height/plate.height);
  const x=(canvas.width-plate.width*r)/2,y=(canvas.height-plate.height*r)/2;
  ctx.imageSmoothingQuality='high';
  ctx.drawImage(plate,x,y,plate.width*r,plate.height*r);
  const {top:[a,b],bottom:[c,d],wire}=DeskStudio.specs[key];
  const start=(p,q)=>[p[0]+(q[0]-p[0])*wire/(q[1]-p[1]),p[1]+wire];
  const corners=[start(a,c),start(b,d),d,c].map(([u,v])=>[x+u*r,y+v*r]);
  projectLeaf(ctx,sheet,corners,1);
  ctx.save();ctx.clip(closed(corners));
  const tone=ctx.createLinearGradient(x,y,x+plate.width*r,y+plate.height*r);
  tone.addColorStop(0,'#1c18300b');tone.addColorStop(.55,'#22213103');tone.addColorStop(1,'#3e334410');
  ctx.fillStyle=tone;ctx.fillRect(0,0,canvas.width,canvas.height);ctx.restore();
}
