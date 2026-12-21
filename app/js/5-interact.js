/* Bloq.X Shop View: Several photos, floor handles, dragging and nudging shelves.
   Classic script. Shares top-level names with the other app/js files; load them in number order. */
"use strict";
/* ---------- several photos of the same floor ---------- */
var imgs=[];
function stash(){if(!P||!P.views)return;P.views[P.v]={photo:P.photo,iw:P.iw,ih:P.ih,pts:P.pts}}
function loadView(i){var v=P.views[i];P.v=i;P.photo=v.photo;P.iw=v.iw;P.ih=v.ih;P.pts=v.pts}
function viewsUI(){var e=$("views");if(!P||!P.views||(step!=="floor"&&step!=="design")){e.innerHTML="";return}
  e.innerHTML=P.views.map(function(v,i){return '<img src="'+v.photo+'" data-v="'+i+'" class="'+(i===P.v?"on":"")+'" alt="View '+(i+1)+'">'}).join("")+(P.views.length<3?'<button id="addView">Add a photo</button>':'');
  e.querySelectorAll("[data-v]").forEach(function(im){im.onclick=function(){switchView(+im.getAttribute("data-v"))}});
  if($("addView"))$("addView").onclick=function(){$("fView").click()}}
function switchView(i,then){if(mode3)setMode3(false);stash();loadView(i);camOK=false;$("photo").onload=function(){imgs[i]=$("photo");var e=calibrate();if(then)then(e);else go(e?"floor":step)};$("photo").src=P.photo}
/* ---------- floor handles ---------- */
var NAMES=["Far left","Far right","Near right","Near left"];
function drawHandles(){
  var ov=$("ov");if(step!=="floor"||!P.pts){ov.innerHTML="";ov.style.pointerEvents="none";return}
  ov.style.pointerEvents="auto";var r=P.iw/($("shot").clientWidth||1),R=14*r,h="";
  h+='<polygon points="'+P.pts.map(function(p){return p[0]+","+p[1]}).join(" ")+'" fill="rgba(255,255,255,.12)" stroke="#fff" stroke-width="'+2*r+'"/>';
  P.pts.forEach(function(p,i){h+='<g data-h="'+i+'" style="cursor:grab"><circle cx="'+p[0]+'" cy="'+p[1]+'" r="'+R*1.9+'" fill="transparent"/><circle cx="'+p[0]+'" cy="'+p[1]+'" r="'+R+'" fill="#16171a" stroke="#fff" stroke-width="'+3*r+'"/><text x="'+p[0]+'" y="'+(p[1]+5*r)+'" text-anchor="middle" font-family="Inter,sans-serif" font-weight="600" font-size="'+14*r+'" fill="#fff">'+(i+1)+'</text></g>'});
  ov.innerHTML=h;
}
var hdrag=null;
$("ov").addEventListener("pointerdown",function(e){var g=e.target.closest("[data-h]");if(!g)return;hdrag=+g.getAttribute("data-h");$("ov").setPointerCapture(e.pointerId);e.preventDefault()});
$("ov").addEventListener("pointermove",function(e){if(hdrag===null)return;var b=$("shot").getBoundingClientRect();P.pts[hdrag]=[clamp((e.clientX-b.left)/b.width,-.6,1.6)*P.iw,clamp((e.clientY-b.top)/b.height,-.6,1.6)*P.ih];recal()});
$("ov").addEventListener("pointerup",function(){if(hdrag!==null){hdrag=null;P.fOK=true;save();fState();navUI()}});
function recal(){camOK=false;var err=renderer.off?"3D is switched off in this browser, so shelves cannot be drawn. Turn on hardware acceleration or try another browser.":calibrate();drawHandles();refresh();tip(err,true);fState();navUI();return err}
function fState(){var b=$("fNext");if(!b)return;var bad=P.bad&&Object.keys(P.bad).length,m=$("fMsg");if(m)m.textContent=bad?"Enter a size between 0.5 and 15 m.":"";b.disabled=!camOK||!!bad||!P.fOK;b.textContent=!P.fOK?"Mark the floor first":"Build my layout"}
function navUI(){document.querySelectorAll("#steps button").forEach(function(b){var g=b.getAttribute("data-go"),ok=g==="photo"||(P&&P.photo&&g==="floor")||(P&&P.photo&&camOK&&P.fOK&&(g==="design"||(g==="report"&&P.items&&P.items.length)));b.disabled=!ok})}

/* ---------- drag shelves ---------- */
var ray=new THREE.Raycaster(),gpl=new THREE.Plane(new THREE.Vector3(0,1,0),0),drag=null;
function ndc(e){var b=$("gl").getBoundingClientRect();return new THREE.Vector2((e.clientX-b.left)/b.width*2-1,-(e.clientY-b.top)/b.height*2+1)}
function gpoint(e){ray.setFromCamera(ndc(e),cam);var p=new THREE.Vector3();return ray.ray.intersectPlane(gpl,p)?p:null}
function pickAt(e){ray.setFromCamera(ndc(e),cam);var hs=ray.intersectObjects(root.children,true);for(var i=0;i<hs.length;i++)if(hs[i].object.userData.pick)return hs[i].object.userData.pick;return null}
function byId(id){return P.items.filter(function(i){return i.id===id})[0]}
function snap(it,x,z){
  var t=T(it),S=.3,d=dep(it)/2;it.x=Math.round(x/.05)*.05;it.z=Math.round(z/.05)*.05;
  var c=[[P.walls.b,Math.abs(z-d),function(){it.z=d;it.rot=0}],[P.walls.l,Math.abs(x-d),function(){it.x=d;it.rot=90}],[P.walls.r,Math.abs(P.W-d-x),function(){it.x=P.W-d;it.rot=270}],[!!t.flat,Math.abs(P.D-d-z),function(){it.z=P.D-d;it.rot=180}],[!!t.flat&&!P.walls.b,Math.abs(z-d),function(){it.z=d;it.rot=0}]].filter(function(q){return q[0]&&q[1]<S}).sort(function(a,b){return a[1]-b[1]});
  if(c.length)c[0][2]();
  var along=it.rot%180===0?"x":"z",best=null,bd=.14;
  P.items.forEach(function(o){if(o.id===it.id||o.rot!==it.rot||dep(o)!==dep(it))return;var oc=along==="x"?"z":"x";if(Math.abs(o[oc]-it[oc])>.02)return;
    [o[along]+(T(o).w+t.w)/2,o[along]-(T(o).w+t.w)/2].forEach(function(v){var dd=Math.abs(v-it[along]);if(dd<bd){bd=dd;best=v}})});
  if(best!==null){it[along]=best;var oc2=along==="x"?"z":"x";}
  var b=body(it);it.x=clamp(it.x,b.hx,P.W-b.hx);it.z=clamp(it.z,b.hz,P.D-b.hz);
}
var od=null,pin=null,ptrs={};
$("gl").addEventListener("pointerdown",function(e){if(!mode3)return;ptrs[e.pointerId]=[e.clientX,e.clientY];orb.auto=false;od={x:e.clientX,y:e.clientY,yaw:orb.yaw,pitch:orb.pitch};var k=Object.keys(ptrs);if(k.length===2){pin={d:Math.hypot(ptrs[k[0]][0]-ptrs[k[1]][0],ptrs[k[0]][1]-ptrs[k[1]][1]),z:orb.zoom}}$("gl").setPointerCapture(e.pointerId);e.preventDefault()});
$("gl").addEventListener("pointermove",function(e){if(!mode3||!ptrs[e.pointerId])return;ptrs[e.pointerId]=[e.clientX,e.clientY];var k=Object.keys(ptrs);
  if(k.length===2&&pin){var d=Math.hypot(ptrs[k[0]][0]-ptrs[k[1]][0],ptrs[k[0]][1]-ptrs[k[1]][1]);orb.zoom=clamp(pin.z*pin.d/Math.max(1,d),.55,1.4)}
  else if(od){orb.yaw=clamp(od.yaw-(e.clientX-od.x)*.005,-.6,.6);orb.pitch=clamp(od.pitch+(e.clientY-od.y)*.004,-.2,.45)}draw()});
["pointerup","pointercancel"].forEach(function(t){$("gl").addEventListener(t,function(e){delete ptrs[e.pointerId];pin=null;od=null})});
$("gl").addEventListener("wheel",function(e){if(!mode3)return;e.preventDefault();orb.auto=false;orb.zoom=clamp(orb.zoom*(e.deltaY>0?1.06:.94),.55,1.4);draw()},{passive:false});
$("m3").onclick=function(){setMode3(!mode3)};
$("st").onclick=function(){if(story)endStory();else startStory()};
$("gl").addEventListener("pointerdown",function(e){if(mode3||step!=="design"||!camOK)return;var id=pickAt(e);sel=id;if(id){var it=byId(id),p=gpoint(e);if(p&&!it.ok){drag={it:it,dx:it.x-p.x,dz:it.z-p.z,moved:false};$("gl").setPointerCapture(e.pointerId)}}selUI();refresh();e.preventDefault()});
$("gl").addEventListener("pointermove",function(e){if(!drag)return;var p=gpoint(e);if(!p)return;drag.moved=true;snap(drag.it,p.x+drag.dx,p.z+drag.dz);refresh();selUI()});
$("gl").addEventListener("pointerup",function(){if(drag){var m=drag.moved;drag=null;if(m){P.option="custom";save();panel()}}});
function selUI(){var it=sel&&byId(sel);$("selbar").style.display=it&&step==="design"?"flex":"none";if(it){var lk=!!it.ok;$("bOk").textContent=lk?"Approved. Tap to change":"OK, place it";$("bOk").classList.toggle("done",lk);["nL","nR","nB","nF","nU","nD","bRot","bSize","bDm","bDp","bDup"].forEach(function(i){$(i).disabled=lk})}var md=!!(it&&isMod(it));$("bDm").style.display=$("bDp").style.display=md?"":"none";$("bSize").style.display=it&&(md||FURN.indexOf(it.type)>=0)?"":"none";if(step!=="design")return;
  if(it&&flags[it.id])tip(flags[it.id],true);else{var n=Object.keys(flags).length;tip(n?n+(n===1?" shelf needs":" shelves need")+" a better place. Look for red.":"",true)}}
function edit(fn){var it=sel&&byId(sel);if(!it)return;fn(it);P.option="custom";save();refresh();selUI();panel()}
function nudge(dx,dz,dy){var it=sel&&byId(sel);if(!it||it.ok)return;var b=body(it);it.x=clamp(Math.round((it.x+dx)*100)/100,b.hx,P.W-b.hx);it.z=clamp(Math.round((it.z+dz)*100)/100,b.hz,P.D-b.hz);it.y=clamp(Math.round(((it.y||0)+dy)*100)/100,0,1.5);P.option="custom";save();refresh();selUI()}
[["nL",-.05,0,0],["nR",.05,0,0],["nB",0,-.05,0],["nF",0,.05,0],["nU",0,0,.05],["nD",0,0,-.05]].forEach(function(a){$(a[0]).onclick=function(){nudge(a[1],a[2],a[3])}});
$("bOk").onclick=function(){var it=sel&&byId(sel);if(!it)return;it.ok=!it.ok;save();if(it.ok){sel=null}refresh();selUI();panel()};
$("bRot").onclick=function(){edit(function(it){it.rot=(it.rot+90)%360})};
$("bSize").onclick=function(){edit(function(it){if(isMod(it)){it.type=ORDER[(ORDER.indexOf(it.type)+1)%ORDER.length];if(it.dv!=null)it.dv=Math.min(it.dv,dvMax(it))}else if(FURN.indexOf(it.type)>=0)it.type=FURN[(FURN.indexOf(it.type)+1)%FURN.length]})};
$("bDm").onclick=function(){edit(function(it){it.dv=Math.max(0,dvOf(it)-1)})};$("bDp").onclick=function(){edit(function(it){it.dv=Math.min(dvMax(it),dvOf(it)+1)})};
$("bDup").onclick=function(){edit(function(it){var f=it.rot%180===0,n=mk(it.type,it.x+(f?T(it).w:0),it.z+(f?0:T(it).w),it.rot);if(it.dv!=null)n.dv=it.dv;P.items.push(n);sel=n.id})};
$("bDel").onclick=function(){edit(function(it){P.items=P.items.filter(function(i){return i!==it});sel=null})};
