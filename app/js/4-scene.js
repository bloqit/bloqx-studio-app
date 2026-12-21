/* Bloq.X Shop View: three.js scene: materials, shelves, parcels, story animation, 3D mode, rendering.
   Classic script. Shares top-level names with the other app/js files; load them in number order. */
"use strict";
/* ---------- three ---------- */
var renderer=null;try{renderer=new THREE.WebGLRenderer({canvas:$("gl"),antialias:true,alpha:true,preserveDrawingBuffer:true});
renderer.setClearColor(0,0);renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.outputEncoding=THREE.sRGBEncoding}catch(e){renderer={off:true,render:function(){},clear:function(){},setSize:function(){},setPixelRatio:function(){}}}
var scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(50,1,.05,200);
var hemi=new THREE.HemisphereLight(0xffffff,0x8a8a8a,.7),envOn=false;scene.add(hemi);
try{if(!renderer.off&&THREE.RoomEnvironment){var pm=new THREE.PMREMGenerator(renderer);scene.environment=pm.fromScene(new THREE.RoomEnvironment(),.04).texture;pm.dispose();hemi.intensity=.22;envOn=true}}catch(e){}
function tex(w,h,fn){var c=document.createElement("canvas");c.width=w;c.height=h;fn(c.getContext("2d"),w,h);var t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=4;return t}
var TX={
  box:tex(256,256,function(x,w,h){x.fillStyle="#c39a6b";x.fillRect(0,0,w,h);for(var i=0;i<900;i++){x.fillStyle="rgba("+(Math.random()<.5?"255,235,200":"90,60,30")+","+(Math.random()*.07)+")";x.fillRect(Math.random()*w,Math.random()*h,1+Math.random()*30,1)}
    x.fillStyle="rgba(226,196,150,.9)";x.fillRect(0,h*.44,w,h*.12);x.fillStyle="rgba(255,255,255,.18)";x.fillRect(0,h*.44,w,2);x.fillStyle="#f7f6f2";x.fillRect(w*.56,h*.62,w*.32,h*.22);x.fillStyle="#2a2a2a";for(var j=0;j<5;j++)x.fillRect(w*.59,h*.66+j*9,w*(.12+Math.random()*.14),3);x.fillRect(w*.59,h*.79,w*.2,6);x.strokeStyle="rgba(80,50,20,.35)";x.lineWidth=3;x.strokeRect(1.5,1.5,w-3,h-3)}),
  bag:tex(256,256,function(x,w,h){var g=x.createLinearGradient(0,0,w,h);g.addColorStop(0,"#f1efea");g.addColorStop(.5,"#dedbd4");g.addColorStop(1,"#efede8");x.fillStyle=g;x.fillRect(0,0,w,h);for(var i=0;i<26;i++){x.strokeStyle="rgba(120,115,105,"+(.05+Math.random()*.1)+")";x.lineWidth=1+Math.random()*2;x.beginPath();var y=Math.random()*h;x.moveTo(0,y);x.bezierCurveTo(w*.3,y+Math.random()*40-20,w*.6,y+Math.random()*40-20,w,y+Math.random()*30-15);x.stroke()}
    x.fillStyle="#fff";x.fillRect(w*.2,h*.3,w*.5,h*.28);x.fillStyle="#333";for(var j=0;j<4;j++)x.fillRect(w*.24,h*.35+j*12,w*(.2+Math.random()*.2),3)}),
  wood:tex(256,64,function(x,w,h){x.fillStyle="#f4f5f3";x.fillRect(0,0,w,h);for(var i=0;i<120;i++){x.fillStyle="rgba(120,125,130,"+Math.random()*.06+")";x.fillRect(0,Math.random()*h,w,1)}})
};
var sun=new THREE.DirectionalLight(0xffffff,.75);setTimeout(function(){if(envOn)sun.intensity=.45},0);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.camera.left=-8;sun.shadow.camera.right=8;sun.shadow.camera.top=8;sun.shadow.camera.bottom=-8;sun.shadow.bias=-.0005;scene.add(sun);scene.add(sun.target);
var ground=new THREE.Mesh(new THREE.PlaneGeometry(60,60),new THREE.ShadowMaterial({opacity:.28}));ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;scene.add(ground);
var root=new THREE.Group();scene.add(root);
var M={frame:new THREE.MeshStandardMaterial({color:0x8d9399,roughness:.45,metalness:.3}),board:new THREE.MeshStandardMaterial({color:0xf4f5f3,roughness:.6}),div:new THREE.MeshStandardMaterial({color:0xe2e4e3,roughness:.3,envMapIntensity:.5}),
  led:new THREE.MeshBasicMaterial({color:0x19ff8c}),shelfm:new THREE.MeshStandardMaterial({color:0x9aa0a6,roughness:.36,metalness:.7,envMapIntensity:.85,side:THREE.DoubleSide}),white:new THREE.MeshStandardMaterial({color:0xe6e7e6,map:TX.wood,roughness:.55,envMapIntensity:.4}),base:new THREE.MeshStandardMaterial({color:0x3a403c,roughness:.7}),caster:new THREE.MeshBasicMaterial({colorWrite:false,depthWrite:false}),
  ent:new THREE.MeshBasicMaterial({color:0x3b82f6,transparent:true,opacity:.3,depthWrite:false}),ghost:new THREE.MeshBasicMaterial({color:0xc9a77c,transparent:true,opacity:.28,depthWrite:false}),lkeep:new THREE.LineBasicMaterial({color:0xffffff}),box:new THREE.MeshStandardMaterial({color:0xffffff,map:TX.box,roughness:.88,envMapIntensity:.35}),bag:new THREE.MeshStandardMaterial({color:0xffffff,map:TX.bag,roughness:.38,envMapIntensity:.7}),dark:new THREE.MeshStandardMaterial({color:0x16171a,roughness:.5}),
  zok:new THREE.MeshBasicMaterial({color:0x16a34a,transparent:true,opacity:.22,depthWrite:false}),zbad:new THREE.MeshBasicMaterial({color:0xdc2626,transparent:true,opacity:.38,depthWrite:false}),
  lsel:new THREE.LineBasicMaterial({color:0xffffff}),lok:new THREE.LineBasicMaterial({color:0x34d399}),ftint:new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.07,depthWrite:false}),lbad:new THREE.LineBasicMaterial({color:0xdc2626}),hide:new THREE.MeshBasicMaterial({visible:false}),
  floor:new THREE.LineBasicMaterial({color:0xffffff,transparent:true,opacity:.7})};

/* photoreal materials: kraft and printed cartons, mailer bags, black powder-coat frame, brushed boards, acrylic dividers */
function kraftTex(o){return tex(256,256,function(x,w,h){var i,j;x.fillStyle=o.base;x.fillRect(0,0,w,h);
  for(i=0;i<1500;i++){x.fillStyle="rgba("+(Math.random()<.5?"255,235,200":"70,45,20")+","+(Math.random()*.08)+")";x.fillRect(Math.random()*w,Math.random()*h,1+Math.random()*26,1)}
  var g=x.createLinearGradient(0,0,w,0);g.addColorStop(0,"rgba(0,0,0,.14)");g.addColorStop(.12,"rgba(0,0,0,0)");g.addColorStop(.88,"rgba(0,0,0,0)");g.addColorStop(1,"rgba(0,0,0,.14)");x.fillStyle=g;x.fillRect(0,0,w,h);
  if(o.tape){x.fillStyle=o.tape;x.fillRect(0,h*.44,w,h*.12);x.fillStyle="rgba(255,255,255,.22)";x.fillRect(0,h*.44,w,2);x.fillStyle="rgba(0,0,0,.12)";x.fillRect(0,h*.56-2,w,2)}
  if(o.label){x.fillStyle="#f7f6f2";x.fillRect(w*.52,h*.62,w*.38,h*.24);x.fillStyle="#222";for(j=0;j<4;j++)x.fillRect(w*.55,h*.66+j*10,w*(.15+Math.random()*.15),3);for(j=0;j<18;j++)x.fillRect(w*.55+j*5,h*.82,2+(j%3),h*.03)}
  if(o.print){x.fillStyle=o.print;x.fillRect(w*.08,h*.12,w*.3,h*.1);x.fillRect(w*.08,h*.26,w*.2,h*.04)}
  if(o.sticker){x.fillStyle=o.sticker;x.beginPath();x.arc(w*.25,h*.75,w*.09,0,7);x.fill()}
  x.strokeStyle="rgba(60,40,15,.35)";x.lineWidth=3;x.strokeRect(1.5,1.5,w-3,h-3)})}
function bagTex(c1,c2,lab){return tex(256,256,function(x,w,h){var i,g=x.createLinearGradient(0,0,w,h);g.addColorStop(0,c1);g.addColorStop(.5,c2);g.addColorStop(1,c1);x.fillStyle=g;x.fillRect(0,0,w,h);
  for(i=0;i<30;i++){x.strokeStyle="rgba(255,255,255,"+(.05+Math.random()*.14)+")";x.lineWidth=1+Math.random()*2.5;x.beginPath();var y=Math.random()*h;x.moveTo(0,y);x.bezierCurveTo(w*.3,y+Math.random()*40-20,w*.6,y+Math.random()*40-20,w,y+Math.random()*30-15);x.stroke()}
  for(i=0;i<22;i++){x.strokeStyle="rgba(0,0,0,"+(.04+Math.random()*.1)+")";x.lineWidth=1+Math.random()*2;x.beginPath();var y2=Math.random()*h;x.moveTo(0,y2);x.bezierCurveTo(w*.4,y2+Math.random()*30-15,w*.7,y2+Math.random()*30-15,w,y2+Math.random()*24-12);x.stroke()}
  if(lab){x.fillStyle="#fff";x.fillRect(w*.2,h*.3,w*.5,h*.28);x.fillStyle="#333";for(i=0;i<4;i++)x.fillRect(w*.24,h*.35+i*12,w*(.2+Math.random()*.2),3)}})}
function parcelMats(){
  var kv=[{base:"#c39a6b",tape:"rgba(214,183,132,.92)",label:1},{base:"#a97c4f",tape:"rgba(235,232,222,.55)",label:1,print:"rgba(40,30,20,.6)"},{base:"#d6b78a",tape:"rgba(150,105,60,.9)",print:"rgba(30,30,30,.7)"},{base:"#e9e5dc",tape:"rgba(214,183,132,.9)",label:1,sticker:"#ef4a23"},{base:"#b88b5c",tape:"rgba(214,183,132,.92)",label:1}],
      bv=[["#d5d8dc","#aeb3b9",1],["#d8b050","#b98d2e",1],["#f1efea","#dcd9d1",1],["#9aa0a8","#7d838b",0]];
  return {box:kv.map(function(o){return new THREE.MeshStandardMaterial({color:0xffffff,map:kraftTex(o),roughness:.9,envMapIntensity:.35})}),
          bag:bv.map(function(b){return new THREE.MeshStandardMaterial({color:0xffffff,map:bagTex(b[0],b[1],b[2]),roughness:.32,metalness:.12,envMapIntensity:.85})})}}
function shelfMats(){
  var brushed=tex(256,64,function(x,w,h){x.fillStyle="#d4d7da";x.fillRect(0,0,w,h);for(var i=0;i<220;i++){x.fillStyle="rgba("+(Math.random()<.5?"255,255,255":"90,95,100")+","+Math.random()*.12+")";x.fillRect(0,Math.random()*h,w,1)}});
  var speck=tex(128,128,function(x,w,h){x.fillStyle="#1d1f23";x.fillRect(0,0,w,h);for(var i=0;i<500;i++){x.fillStyle="rgba(255,255,255,"+Math.random()*.05+")";x.fillRect(Math.random()*w,Math.random()*h,1,1)}});
  return {blk:new THREE.MeshStandardMaterial({color:0xffffff,map:speck,roughness:.5,metalness:.55,envMapIntensity:.9,side:THREE.DoubleSide}),
    brush:new THREE.MeshStandardMaterial({color:0xffffff,map:brushed,roughness:.4,metalness:.8,envMapIntensity:1}),
    div:new THREE.MeshPhysicalMaterial({color:0xeaf6ff,transparent:true,opacity:.3,roughness:.06,metalness:0,clearcoat:1,envMapIntensity:1.5,depthWrite:false,side:THREE.DoubleSide})}}
var PM=parcelMats(),SM=shelfMats();M.shelfm=SM.blk;M.white=SM.brush;M.base=SM.blk;M.div=SM.div;
function pmat(q){return q.bag?PM.bag[q.v%PM.bag.length]:PM.box[q.v%PM.box.length]}
window.__bx={parcelMats:parcelMats,shelfMats:shelfMats,SHELFY:SHELFY};
var shTex=null;function shadowTex(){if(shTex)return shTex;var c=document.createElement('canvas');c.width=c.height=128;var x=c.getContext('2d');x.shadowColor='rgba(0,0,0,1)';x.shadowBlur=26;x.fillStyle='#000';x.fillRect(32,32,64,64);shTex=new THREE.CanvasTexture(c);return shTex}
var shMat=null;function shadowMat(){return shMat||(shMat=new THREE.MeshBasicMaterial({map:shadowTex(),transparent:true,opacity:.7,depthWrite:false}))}
function bx(w,h,d,m,x,y,z,sh){var o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);if(sh!==false){o.castShadow=true}return o}
function rng(seed){var s=0;for(var i=0;i<seed.length;i++)s=(s*31+seed.charCodeAt(i))>>>0;return function(){s=(s*1664525+1013904223)>>>0;return s/4294967296}}
function dropBox(it){var t=T(it),g=new THREE.Group(),w=t.w,h=t.h,d=t.d;g.add(bx(w,h,d,M.board,0,h/2,0));g.add(bx(w*.7,.09,.02,M.dark,0,h*.76,d/2+.006,false));g.add(bx(w,.03,.012,M.led,0,h-.02,d/2+.004,false));
  var hb=bx(w,h,d,M.hide,0,h/2,0,false);hb.userData.pick=it.id;g.add(hb);g.position.set(it.x,0,it.z);g.rotation.y=it.rot*Math.PI/180;return g}
/* real 3D models from the Shop configurator, copied into this artifact */
var BLOB={"M600-1800":"models/m600-1800.glb","M300-1800":"models/m300-1800.glb","M600-900":"models/m600-900.glb","M300-900":"models/m300-900.glb",DIV:"models/divider.glb"};
var models={},divModel=null,G={led:new THREE.CylinderGeometry(.006,.006,.003,12).rotateX(Math.PI/2),plate:new THREE.BoxGeometry(.014,.11,.27)};
function setModel(t,gltf){
  var raw=gltf.scene,D=TYPES[t],B=new THREE.Box3(),sz=new THREE.Vector3();raw.position.set(0,0,0);raw.rotation.set(0,0,0);raw.scale.setScalar(1);raw.updateMatrixWorld(true);
  B.setFromObject(raw).getSize(sz);if(Math.max(sz.x,sz.y,sz.z)>20)raw.scale.setScalar(.001);raw.updateMatrixWorld(true);B.setFromObject(raw).getSize(sz);
  if(D.h>D.w&&sz.z>sz.y*1.3)raw.rotation.x=-Math.PI/2;raw.updateMatrixWorld(true);B.setFromObject(raw).getSize(sz);
  var ry=Math.abs(sz.x-D.w)>Math.abs(sz.z-D.w)+.001?Math.PI/2:0,o=new THREE.Group(),inner=new THREE.Group();inner.add(raw);inner.rotation.y=ry;o.add(inner);o.updateMatrixWorld(true);
  B.setFromObject(o);var c=B.getCenter(new THREE.Vector3());inner.position.set(-c.x,-B.min.y,-c.z);
  raw.traverse(function(x){if(x.isMesh){x.castShadow=false;x.receiveShadow=false;x.material=M.shelfm;if(x.geometry.index)x.geometry=x.geometry.toNonIndexed();x.geometry.computeVertexNormals()}});
  models[t]=o;
}
function setDiv(gltf){
  var pos=[];gltf.scene.updateMatrixWorld(true);gltf.scene.traverse(function(o){if(o.isMesh){var g=o.geometry.clone();g.applyMatrix4(o.matrixWorld);if(g.index)g=g.toNonIndexed();var a=g.attributes.position.array;for(var i=0;i<a.length;i++)pos.push(a[i])}});
  if(!pos.length)return;var geo=new THREE.BufferGeometry();geo.setAttribute("position",new THREE.Float32BufferAttribute(pos,3));geo.computeBoundingBox();var b=geo.boundingBox;
  if(Math.max(b.max.x-b.min.x,b.max.y-b.min.y,b.max.z-b.min.z)>5){geo.scale(.001,.001,.001);geo.computeBoundingBox();b=geo.boundingBox}
  geo.translate(-(b.min.x+b.max.x)/2,-b.min.y,-(b.min.z+b.max.z)/2);geo.computeVertexNormals();geo.computeBoundingBox();
  divModel={geo:geo,zmax:geo.boundingBox.max.z,ledY:Math.min(.03,geo.boundingBox.max.y*.15)};
}
function loadModels(){
  if(!THREE.GLTFLoader||!window.fetch)return;var L=new THREE.GLTFLoader();
  Object.keys(BLOB).forEach(function(k){fetch(BLOB[k]).then(function(r){if(!r.ok)throw 0;return r.arrayBuffer()}).then(function(buf){L.parse(buf,"",function(g){try{if(k==="DIV")setDiv(g);else setModel(k,g);if(P&&camOK&&(step==="design"||step==="floor"))refresh()}catch(e){}},function(){})}).catch(function(){})});
}
function parcelList(it){var t=T(it),w=t.w,d=DEPTH,r=rng(it.id),ys=SHELFY[t.h>=1.8?1800:900],n=dvOf(it),iw=w-.012,out=[],l,i;
  for(l=0;l<t.lv;l++){var gap=ys[l+1]-ys[l],sw=iw/(n+1);for(i=0;i<=n;i++){if(r()<.6){var cx=-iw/2+sw*(i+.5),pw=Math.max(.03,sw-.03)*(.6+r()*.35),ph=Math.min(gap-.06,.07+r()*.16),pd=d*(.45+r()*.3),bag=!(r()<.65);out.push({x:cx,y:ys[l]+.004+ph/2,z:(d-pd)/2-.04,w:pw,h:ph,d:pd,bag:bag,v:l*5+i*3+(it.id.charCodeAt(0)||0)})}}}return out}
/* every parcel: where it sits on its shelf, and where it lies in the pile on the floor (illustration of today) */
function parcelPlan(){
  var out=[],r=rng("mess"+P.items.length),hm={},cx=P.W/2,cz=P.D*.6,rx=Math.min(P.W*.3,1.7),rz=Math.min(P.D*.24,1.2);
  P.items.filter(isMod).forEach(function(it){var a=it.rot*Math.PI/180,c=Math.cos(a),sn=Math.sin(a);parcelList(it).forEach(function(q){
    var x=clamp(cx+(r()+r()+r()-1.5)/1.5*rx,.3,P.W-.3),z=clamp(cz+(r()+r()+r()-1.5)/1.5*rz,.3,P.D-.15),k=Math.round(x/.16)+"_"+Math.round(z/.16),y=hm[k]||0,flat=q.bag||r()<.5,hh=flat?Math.min(q.w,q.h):q.h;hm[k]=y+hh*.92;
    out.push({w:q.w,h:q.h,d:q.d,bag:q.bag,v:q.v,to:[it.x+q.x*c+q.z*sn,q.y,it.z-q.x*sn+q.z*c,a],from:[x,y+hh/2,z,r()*Math.PI*2],flat:flat&&q.h>q.w?1:0})})});
  return out}
function parcelMesh(q){var m=bx(q.w,q.h,q.d,pmat(q),q.from[0],q.from[1],q.from[2]);m.rotation.set(0,q.from[3],q.flat?Math.PI/2:0);return m}
function shelf(it,empty){
  if(T(it).drop)return dropBox(it);
  var t=T(it),g=new THREE.Group(),w=t.w,h=t.h,d=DEPTH,r=rng(it.id),ys=SHELFY[h>=1.8?1800:900],n=dvOf(it),iw=w-.012,i,l;
  if(models[it.type])g.add(models[it.type].clone(true));
  else{var st=.018;g.add(bx(st,h,d,M.shelfm,-w/2+st/2,h/2,0,false),bx(st,h,d,M.shelfm,w/2-st/2,h/2,0,false),bx(w-2*st,h-.08,.006,M.white,0,(h+.08)/2,-d/2+.003,false),bx(w-2*st,.08,d-.01,M.base,0,.04,.005,false));
    for(l=0;l<ys.length;l++)g.add(bx(w-2*st,.024,d-.008,M.white,0,ys[l]-.012,.004,false))}
  var total=t.lv*n;
  if(total>0){var m4=new THREE.Matrix4(),dv=new THREE.InstancedMesh(divModel?divModel.geo:G.plate,M.div,total),led=new THREE.InstancedMesh(G.led,M.led,total),k=0,zf=(divModel?divModel.zmax:.135)+.0015,yl=divModel?divModel.ledY:.028,yo=divModel?0:.055;
    for(l=0;l<t.lv;l++)for(i=0;i<n;i++){var x=-iw/2+iw*(i+1)/(n+1);m4.makeTranslation(x,ys[l]+yo,0);dv.setMatrixAt(k,m4);m4.makeTranslation(x,ys[l]+yl,zf);led.setMatrixAt(k,m4);k++}
    g.add(dv,led);if(!divModel){var cl=new THREE.InstancedMesh(new THREE.BoxGeometry(.02,.014,.27),M.shelfm,total),k2=0;for(l=0;l<t.lv;l++)for(i=0;i<n;i++){m4.makeTranslation(-iw/2+iw*(i+1)/(n+1),ys[l]+.007,0);cl.setMatrixAt(k2++,m4)}g.add(cl)}}
  if(!empty)parcelList(it).forEach(function(q){g.add(bx(q.w,q.h,q.d,pmat(q),q.x,q.y,q.z,false))});
  var cs=bx(w,h,d,M.caster,0,h/2,0);g.add(cs);
  var hb=bx(w,h,d,M.hide,0,h/2,0,false);hb.userData.pick=it.id;g.add(hb);
  g.position.set(it.x,it.y||0,it.z);g.rotation.y=it.rot*Math.PI/180;g.userData.id=it.id;return g;
}
function keepBox(it){var t=T(it),g=new THREE.Group(),d=t.d;
  if(t.flat){var pl=new THREE.Mesh(new THREE.PlaneGeometry(t.w,d),M.ent);pl.rotation.x=-Math.PI/2;pl.position.y=.008;g.add(pl);var pts=[[-t.w/2,-d/2],[t.w/2,-d/2],[t.w/2,d/2],[-t.w/2,d/2],[-t.w/2,-d/2]].map(function(p){return new THREE.Vector3(p[0],.01,p[1])});g.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),M.lkeep))}
  else{g.add(bx(t.w,t.h,d,M.ghost,0,t.h/2,0,false));var e=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(t.w,t.h,d)),M.lkeep);e.position.y=t.h/2;g.add(e)}
  var hb=bx(t.w,Math.max(.3,t.h),d,M.hide,0,Math.max(.3,t.h)/2,0,false);hb.userData.pick=it.id;g.add(hb);g.position.set(it.x,0,it.z);g.rotation.y=it.rot*Math.PI/180;return g}
function covers(items){var g=new THREE.Group();runs(items).forEach(function(r){var a=r[0],b=r[r.length-1],al=a.rot%180===0?"x":"z",f=fdir(a);
  [[a,-1],[b,1]].forEach(function(e){var it=e[0],c=bx(.007,T(it).h,DEPTH,M.shelfm,0,T(it).h/2,0,false);c.position[al]=it[al]+e[1]*(T(it).w/2+.0035);c.position[al==="x"?"z":"x"]=it[al==="x"?"z":"x"];if(al==="z")c.rotation.y=Math.PI/2;g.add(c)});
  for(var i=0;i<r.length-1;i++){var p=r[i],q=r[i+1],hh=Math.max(T(p).h,T(q).h),tr=bx(al==="x"?.068:.007,hh,al==="x"?.007:.068,M.shelfm,p.x+f[0]*(DEPTH/2+.0035),hh/2,p.z+f[1]*(DEPTH/2+.0035),false);tr.position[al]=p[al]+T(p).w/2;g.add(tr)}});return g}
function camMast(it){var t=T(it),g=new THREE.Group(),top=Math.max(2.35,t.h+.5);g.add(bx(.02,top-t.h,.02,M.dark,0,(top+t.h)/2,-DEPTH/2+.02));var arm=bx(.02,.02,.5,M.dark,0,top,-DEPTH/2+.26);g.add(arm);var head=bx(.09,.06,.11,M.dark,0,top-.04,-DEPTH/2+.5);head.rotation.x=.6;g.add(head);
  g.position.set(it.x,0,it.z);g.rotation.y=it.rot*Math.PI/180;return g}
var clean=false,flags={};
function rebuild(){
  while(root.children.length){var c=root.children.pop();c.traverse(function(o){if(o.geometry)o.geometry.dispose()})}
  if(story)return;
  if(!P||!camOK)return;flags={};
  var show=step==="design"&&!clean&&!mode3;
  if(show){var ft=new THREE.Mesh(new THREE.PlaneGeometry(P.W,P.D),M.ftint);ft.rotation.x=-Math.PI/2;ft.position.set(P.W/2,.002,P.D/2);root.add(ft)}
  if(step==="floor"||show){var pts=[[0,0],[P.W,0],[P.W,P.D],[0,P.D],[0,0]].map(function(p){return new THREE.Vector3(p[0],.004,p[1])});root.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),M.floor))}
  if(step==="floor"){var gp=[];for(var x=0;x<=P.W+.001;x+=.5){gp.push(new THREE.Vector3(x,.003,0),new THREE.Vector3(x,.003,P.D))}for(var z=0;z<=P.D+.001;z+=.5){gp.push(new THREE.Vector3(0,.003,z),new THREE.Vector3(P.W,.003,z))}
    root.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(gp),M.floor));
    var ref=bx(.5,1.75,.3,new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.35}),P.W/2,.875,P.D/2,false);root.add(ref);return}
  if(before&&step!=="floor"){if(P.hideBefore)return;parcelPlan().forEach(function(q){root.add(parcelMesh(q))});return}
  P.items.forEach(function(it){
    if(T(it).keep){if(show){var kb=keepBox(it);root.add(kb);if(sel===it.id){var tk=T(it),ek=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(tk.w+.04,Math.max(.05,tk.h)+.04,tk.d+.04)),M.lsel);ek.position.y=Math.max(.05,tk.h)/2;kb.add(ek)}}return}
    var bad=conflict(it,P.items);if(bad)flags[it.id]=bad;var g=shelf(it);root.add(g);
    {var tq=T(it),sh=new THREE.Mesh(new THREE.PlaneGeometry(tq.w*2.1,dep(it)*2.4),shadowMat());sh.rotation.set(-Math.PI/2,0,0);sh.rotation.z=-it.rot*Math.PI/180;sh.position.set(it.x,.003,it.z);sh.renderOrder=-1;root.add(sh)}
    if(show){var fb=body(it),fp=[[-1,-1],[1,-1],[1,1],[-1,1],[-1,-1]].map(function(q){return new THREE.Vector3(it.x+q[0]*fb.hx,.006,it.z+q[1]*fb.hz)});root.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(fp),it.ok?M.lok:M.floor))}
    if(show){var zn=zone(it),zm=new THREE.Mesh(new THREE.PlaneGeometry(zn.hx*2,zn.hz*2),bad?M.zbad:M.zok);zm.rotation.x=-Math.PI/2;zm.position.set(zn.x,.006,zn.z);root.add(zm);
      if(bad||sel===it.id||it.ok){var t=T(it),e=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(t.w+.02,t.h+.02,dep(it)+.02)),bad?M.lbad:(it.ok&&sel!==it.id?M.lok:M.lsel));e.position.y=t.h/2;g.add(e)}}});
  root.add(covers(P.items));
  if(P.cams)camSpots(P.items).forEach(function(it){root.add(camMast(it))});
}
var story=null,before=false,mode3=false,cam3=new THREE.PerspectiveCamera(50,1,.05,200),orb={yaw:0,pitch:0,zoom:1,auto:false,t0:0},room3=null,avg=[.9,.9,.88];
function photoAvg(){try{var c=document.createElement("canvas");c.width=c.height=8;var x=c.getContext("2d");x.drawImage($("photo"),0,0,8,8);var d=x.getImageData(0,0,8,8).data,r=0,g=0,b=0;for(var i=0;i<d.length;i+=4){r+=d[i];g+=d[i+1];b+=d[i+2]}avg=[r/64/255,g/64/255,b/64/255]}catch(e){}
  var m=Math.max(avg[0],avg[1],avg[2],.01);hemi.color.setRGB(.5+.5*avg[0]/m,.5+.5*avg[1]/m,.5+.5*avg[2]/m);sun.color.copy(hemi.color)}
/* a simple 3D room made from the photo: the picture is projected onto the floor, walls and ceiling */
function buildRoom3(){
  if(room3){scene.remove(room3);room3.traverse(function(o){if(o.geometry)o.geometry.dispose()})}
  var pc=document.createElement("canvas");pc.width=P.iw;pc.height=P.ih;pc.getContext("2d").drawImage($("photo"),0,0,P.iw,P.ih);var t=new THREE.CanvasTexture(pc);t.minFilter=t.magFilter=THREE.LinearFilter;t.generateMipmaps=false;
  var pv=new THREE.Matrix4().multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);
  var mat=new THREE.ShaderMaterial({side:THREE.DoubleSide,uniforms:{map:{value:t},pv:{value:pv},bg:{value:new THREE.Vector3(avg[0],avg[1],avg[2])}},
    vertexShader:"varying vec3 vW;void main(){vec4 w=modelMatrix*vec4(position,1.0);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",
    fragmentShader:"uniform sampler2D map;uniform mat4 pv;uniform vec3 bg;varying vec3 vW;void main(){vec4 c=pv*vec4(vW,1.0);vec2 uv=c.xy/c.w*0.5+0.5;float e=min(min(uv.x,1.0-uv.x),min(uv.y,1.0-uv.y));float k=c.w>0.0?smoothstep(0.0,0.03,e):0.0;vec3 col=texture2D(map,clamp(uv,0.0,1.0)).rgb;gl_FragColor=vec4(mix(bg,col,k),1.0);}"});
  var cp=new THREE.Vector3().setFromMatrixPosition(cam.matrix),H=P.H||2.8,x0=P.walls.l?0:-3,x1=P.walls.r?P.W:P.W+3,z0=P.walls.b?0:-3,z1=Math.max(P.D,cp.z)+2,g=new THREE.Group();
  var pl=function(w,h,x,y,z,rx,ry){var m=new THREE.Mesh(new THREE.PlaneGeometry(w,h,1,1),mat);m.position.set(x,y,z);m.rotation.set(rx,ry,0);g.add(m)};
  pl(x1-x0,z1-z0,(x0+x1)/2,-.003,(z0+z1)/2,-Math.PI/2,0);pl(x1-x0,z1-z0,(x0+x1)/2,H,(z0+z1)/2,Math.PI/2,0);
  if(P.walls.b)pl(x1-x0,H,(x0+x1)/2,H/2,0,0,0);if(P.walls.l)pl(z1-z0,H,0,H/2,(z0+z1)/2,0,Math.PI/2);if(P.walls.r)pl(z1-z0,H,P.W,H/2,(z0+z1)/2,0,-Math.PI/2);
  room3=g;scene.add(g);
}
function orbit(){
  var p0=new THREE.Vector3().setFromMatrixPosition(cam.matrix),f=new THREE.Vector3(0,0,-1).transformDirection(cam.matrix),c=new THREE.Vector3(P.W/2,1,P.D/2),dist=Math.max(1.5,c.sub(p0).dot(f)),t=p0.clone().addScaledVector(f,dist);
  var off=p0.clone().sub(t).multiplyScalar(orb.zoom),right=new THREE.Vector3().crossVectors(new THREE.Vector3(0,1,0),off).normalize();
  off.applyAxisAngle(right,-orb.pitch).applyAxisAngle(new THREE.Vector3(0,1,0),orb.yaw);
  cam3.position.copy(t).add(off);cam3.position.y=Math.max(.35,Math.min((P.H||2.8)-.15,cam3.position.y));if(P.walls.l)cam3.position.x=Math.max(.25,cam3.position.x);if(P.walls.r)cam3.position.x=Math.min(P.W-.25,cam3.position.x);if(P.walls.b)cam3.position.z=Math.max(.6,cam3.position.z);cam3.position.z=Math.min(Math.max(P.D,p0.z)+1.6,cam3.position.z);cam3.up.set(0,1,0);cam3.lookAt(t);cam3.fov=cam.fov;cam3.aspect=cam.aspect;cam3.updateProjectionMatrix();
}
function setMode3(on){
  mode3=!!on&&camOK&&!renderer.off;$("m3").textContent=mode3?"Back to photo":"Walk around";$("m3").classList.toggle("on",mode3);sel=null;
  if(!mode3&&story){story=null;$("st").textContent="Play the story";$("st").classList.remove("on")}
  if(mode3){buildRoom3();orb.yaw=orb.pitch=0;orb.zoom=1;orb.auto=!REDUCE;orb.t0=performance.now();tip("Drag to look around. Scroll or pinch to zoom.");loop3()}else{if(room3)room3.visible=false;tip("")}
  refresh();if(typeof selUI==="function"&&!mode3)selUI();
}
var REDUCE=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function loop3(){if(!mode3)return;if(story)stepStory();if(orb.auto){var t=(performance.now()-orb.t0)/1000;orb.yaw=.16*Math.sin(t*.55);orb.pitch=.04*Math.sin(t*.4)}if(orb.auto||story)draw();requestAnimationFrame(loop3)}
/* the story: parcels on the floor, shelves go in, every parcel flies to its slot */
function ease(u){u=clamp(u,0,1);return u*u*(3-2*u)}
function startStory(){
  if(!mode3)setMode3(true);if(!mode3)return;story=null;before=false;$("ba").classList.remove("on");$("ba").textContent="Before / After";
  while(root.children.length){var c=root.children.pop();c.traverse(function(o){if(o.geometry)o.geometry.dispose()})}
  var mods=P.items.filter(function(i){return !T(i).keep}).slice().sort(function(a,b){return (a.rot-b.rot)||(a.x-b.x)||(a.z-b.z)}),st={t0:performance.now(),sh:[],pa:[],late:new THREE.Group(),n:0,cap:""};
  mods.forEach(function(it){var g=shelf(it,true);g.visible=false;root.add(g);st.sh.push(g)});
  st.late.add(covers(P.items));if(P.cams)camSpots(P.items).forEach(function(it){st.late.add(camMast(it))});st.late.visible=false;root.add(st.late);
  var rr=rng("fly");parcelPlan().forEach(function(q){var m=parcelMesh(q);root.add(m);st.pa.push({m:m,q:q,d:rr()})});st.n=st.pa.length;
  orb.auto=true;orb.t0=performance.now();story=st;$("st").textContent="Stop the story";$("st").classList.add("on");
}
function endStory(){if(!story)return;story=null;$("st").textContent="Play the story";$("st").classList.remove("on");tip("");refresh()}
function stepStory(){
  var st=story,t=(performance.now()-st.t0)/1000,N=st.sh.length||1,k=kpi(P.items),cap;
  st.sh.forEach(function(g,i){var u=ease((t-1.6-i*2.2/N)/.55);g.visible=u>0;g.position.y=(1-u)*.6;g.scale.set(1,Math.max(.001,u),1)});
  st.late.visible=t>4.4;
  st.pa.forEach(function(o){var u=ease((t-4.6-o.d*3.6)/.9),q=o.q,f=q.from,to=q.to;o.m.position.set(f[0]+(to[0]-f[0])*u,f[1]+(to[1]-f[1])*u+Math.sin(Math.PI*u)*.45,f[2]+(to[2]-f[2])*u);o.m.rotation.set(0,f[3]+(to[3]-f[3])*u,q.flat?Math.PI/2*(1-u):0)});
  cap=t<1.6?"Today: "+st.n+" parcels on the floor.":t<4.4?"Smart shelves go in.":t<9.3?"Every parcel gets its own lit slot.":"Room for "+fmt(k.slots)+" parcels. About "+fmt(k.day)+" a day.";
  if(cap!==st.cap){st.cap=cap;tip(cap)}
  if(t>13)endStory();
}
function draw(){if(room3)room3.visible=mode3;
  if(!camOK){renderer.clear();return}
  if(mode3){orbit();renderer.setClearColor(new THREE.Color(avg[0],avg[1],avg[2]),1);renderer.render(scene,cam3)}else{renderer.setClearColor(0,0);renderer.render(scene,cam)}}
function refresh(){rebuild();draw()}
function layout(){
  if(!P||!P.iw)return;var st=$("stage"),pad=step==="floor"?.16:.03,aw=st.clientWidth*(1-2*pad),ah=(st.clientHeight-56)*(1-2*pad),s=Math.min(aw/P.iw,ah/P.ih),w=Math.max(40,P.iw*s),h=Math.max(40,P.ih*s);
  $("shot").style.width=w+"px";$("shot").style.height=h+"px";renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));renderer.setSize(w,h,false);
  $("ov").setAttribute("viewBox","0 0 "+P.iw+" "+P.ih);drawHandles();draw();
}
window.addEventListener("resize",layout);if(window.ResizeObserver)new ResizeObserver(layout).observe($("stage"));
