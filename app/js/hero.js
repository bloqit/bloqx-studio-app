/* Landing hero: a pile of loose parcels on the floor flies through the air and lands, sorted, on Bloq.X shelves. */
(function(){
  var cv=document.getElementById("hero"),T=window.THREE,B=window.__bx;if(!cv||!T||!B)return;
  var r;try{r=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true})}catch(e){return}
  var reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;
  r.setPixelRatio(Math.min(devicePixelRatio||1,1.5));r.setClearColor(0x000000,0);r.outputEncoding=T.sRGBEncoding;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;
  var sc=new T.Scene();sc.fog=new T.Fog(0x050609,7,15);
  try{if(T.RoomEnvironment){var pg=new T.PMREMGenerator(r);sc.environment=pg.fromScene(new T.RoomEnvironment(),.04).texture;pg.dispose()}}catch(e){}
  var cam=new T.PerspectiveCamera(50,1,.1,40);
  sc.add(new T.HemisphereLight(0x8a8d99,0x2a2420,.35));
  var key=new T.SpotLight(0xffe2c0,2.2,14,.7,.6,1);key.position.set(-2.6,3.6,2.4);key.target.position.set(0,.6,-.6);key.castShadow=true;key.shadow.mapSize.set(1024,1024);key.shadow.bias=-.0004;sc.add(key,key.target);
  var rim=new T.PointLight(0xef4a23,4.5,8);rim.position.set(3.4,1.4,-.6);sc.add(rim);
  var floorTex=(function(){var c=document.createElement("canvas");c.width=c.height=256;var x=c.getContext("2d");x.fillStyle="#1b1815";x.fillRect(0,0,256,256);for(var i=0;i<3000;i++){x.fillStyle="rgba("+(Math.random()<.5?"255,240,220":"0,0,0")+","+Math.random()*.07+")";x.fillRect(Math.random()*256,Math.random()*256,1+Math.random()*3,1+Math.random()*3)}var t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(6,6);t.encoding=T.sRGBEncoding;return t})();
  var floor=new T.Mesh(new T.PlaneGeometry(24,24),new T.MeshStandardMaterial({map:floorTex,roughness:.62,metalness:.08,envMapIntensity:.5}));floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;sc.add(floor);
  var wall=new T.Mesh(new T.PlaneGeometry(24,8),new T.MeshStandardMaterial({color:0x1f2125,roughness:.92,envMapIntensity:.12}));wall.position.set(0,4,-1.95);sc.add(wall);
  /* shelves: 4 modules, black frame, brushed boards, acrylic dividers, as the Shop hardware */
  var SM=B.shelfMats(),PMt=B.parcelMats(),ys=B.SHELFY[1800],W=.6,H=1.8,D=.356,NM=4,NDIV=2,Z0=-1.6,slots=[],i,l,m,s2;
  function bxm(w,h,d,mat,x,y,z){var o=new T.Mesh(new T.BoxGeometry(w,h,d),mat);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;sc.add(o);return o}
  var iw=W-.012;
  var dv=new T.InstancedMesh(new T.BoxGeometry(.014,.11,.27),SM.div,NM*6*NDIV),cl=new T.InstancedMesh(new T.BoxGeometry(.02,.014,.27),SM.blk,NM*6*NDIV),m4=new T.Matrix4(),k=0;
  var leds=[];
  for(m=0;m<NM;m++){var mx=(m-(NM-1)/2)*W;
    bxm(.018,H,D,SM.blk,mx-W/2+.009,H/2,Z0);bxm(.018,H,D,SM.blk,mx+W/2-.009,H/2,Z0);bxm(W-.036,H-.08,.006,SM.blk,mx,(H+.08)/2,Z0-D/2+.003);bxm(W-.036,.08,D-.01,SM.blk,mx,.04,Z0+.005);
    for(l=0;l<ys.length;l++)bxm(W-.036,.024,D-.008,SM.brush,mx,ys[l]-.012,Z0+.004);
    for(l=0;l<6;l++){for(i=0;i<NDIV;i++){var dx=mx-iw/2+iw*(i+1)/(NDIV+1);m4.makeTranslation(dx,ys[l]+.055,Z0);dv.setMatrixAt(k,m4);m4.makeTranslation(dx,ys[l]+.007,Z0);cl.setMatrixAt(k,m4);k++}
      for(s2=0;s2<=NDIV;s2++){var sx=mx-iw/2+iw*(s2+.5)/(NDIV+1);slots.push({x:sx,y:ys[l]+.004,sw:iw/(NDIV+1)-.03,gap:ys[l+1]-ys[l],l:l});
        var led=new T.Mesh(new T.BoxGeometry(iw/(NDIV+1)-.05,.004,.02),new T.MeshBasicMaterial({color:0x19ff8c,transparent:true,opacity:0}));led.position.set(sx,ys[l]+.012,Z0+D/2-.012);sc.add(led);leds.push(led)}}}
  sc.add(dv,cl);
  var seed=7;function R(){seed=(seed*16807)%2147483647;return seed/2147483647}
  /* parcels */
  var order=slots.map(function(_,n){return n}).sort(function(){return R()-.5}).slice(0,Math.min(78,slots.length));
  var piles=[[-1.2,.3],[0,.9],[1.1,.2],[1.9,1.1],[-.5,1.5],[.7,1.6],[-1.7,1.1],[.2,-.2],[1.5,-.4]],ph=piles.map(function(){return [0,0,0]}),P=[];
  order.forEach(function(n,idx){var sl=slots[n],bag=R()<.32,w=Math.max(.06,sl.sw*(.62+R()*.34)),h=Math.min(sl.gap-.06,bag?.035+R()*.04:.09+R()*.15),d=.17+R()*.13,mat=bag?PMt.bag[idx%PMt.bag.length]:PMt.box[idx%PMt.box.length];
    var o=new T.Mesh(new T.BoxGeometry(w,h,d),mat);o.castShadow=true;o.receiveShadow=true;sc.add(o);
    var pi=Math.floor(R()*piles.length),pl=piles[pi],lay=ph[pi],ox=pl[0]+(R()-.5)*.5,oz=pl[1]+(R()-.5)*.5,oy=lay[0]+h/2;lay[0]+=h*.9;lay[1]++;
    var tilt=lay[1]>2?(R()-.5)*.5:0;
    P.push({o:o,w:w,h:h,d:d,from:new T.Vector3(ox,oy,oz),fe:new T.Euler(tilt,R()*6.28,(R()-.5)*.3*(lay[1]>1?1:0)),to:new T.Vector3(sl.x,sl.y+h/2,Z0+(D-d)/2-.04+.0),t0:4.2+idx*.055,dur:1.35+R()*.5,lift:1.1+R()*.9,side:(R()-.5)*1.2,led:leds[n]});
    o.position.copy(P[P.length-1].from);o.rotation.copy(P[P.length-1].fe)});
  var LOOP=17;
  function ease(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}
  function place(tm){
    P.forEach(function(p,ix){var u=Math.min(1,Math.max(0,(tm-p.t0)/p.dur)),e=ease(u),o=p.o;
      var a=p.from,b=p.to,mid=new T.Vector3((a.x+b.x)/2+p.side,Math.max(a.y,b.y)+p.lift,(a.z+b.z)/2+.6);
      var x=(1-e)*(1-e)*a.x+2*(1-e)*e*mid.x+e*e*b.x,y=(1-e)*(1-e)*a.y+2*(1-e)*e*mid.y+e*e*b.y,z=(1-e)*(1-e)*a.z+2*(1-e)*e*mid.z+e*e*b.z;
      if(u<=0)y+=Math.sin(tm*1.3+ix)*.006;o.position.set(x,y,z);
      o.rotation.set(p.fe.x*(1-e)+Math.sin(u*3.14)*.7,p.fe.y*(1-e),p.fe.z*(1-e)+Math.sin(u*3.14)*.4*(ix%2?1:-1));
      p.led.material.opacity=u>=1?Math.min(1,(tm-p.t0-p.dur)*3)*.9:0})}
  var px=0,py=0,tx=0,ty=0;addEventListener("pointermove",function(e){tx=(e.clientX/innerWidth-.5)*2;ty=(e.clientY/innerHeight-.5)*2},{passive:true});
  function size(){var w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;r.setSize(w,h,false);cam.aspect=w/h;if(w>=900)cam.setViewOffset(w,h,-w*.2,0,w,h);else cam.setViewOffset(w,h,0,h*.2,w,h);cam.updateProjectionMatrix()}
  addEventListener("resize",size);
  var t0=null;
  function frame(t){
    requestAnimationFrame(frame);
    var scr=document.getElementById("sWelcome");if(!scr||!scr.classList.contains("on")||document.hidden)return;
    if(cv.width!==Math.round(cv.clientWidth*r.getPixelRatio()))size();
    if(t0===null)t0=t;var tm=reduce?12:((t-t0)/1000)%LOOP;
    cv.style.opacity=tm<.5?String(tm/.5):tm>LOOP-1.2?String(Math.max(0,(LOOP-tm)/1.2)):"1";
    px+=(tx-px)*.04;py+=(ty-py)*.04;
    var ang=Math.sin(tm*.22)*.35,asp=cam.aspect||1,back=asp<.8?6.4:4.3;
    cam.position.set(Math.sin(ang)*back*.45+px*.25,1.45+py*.12,Math.cos(ang)*back*.55+ (asp<.8?2.6:1.6));cam.lookAt(0,.85,-.7);
    place(tm);r.render(sc,cam);
  }
  size();requestAnimationFrame(frame);
})();
