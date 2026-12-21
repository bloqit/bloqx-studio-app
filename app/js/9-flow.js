/* Bloq.X Shop View: Step navigation, photo and video intake, boot, test hooks.
   Classic script. Shares top-level names with the other app/js files; load them in number order. */
"use strict";
/* ---------- flow ---------- */
var fromReport=false;
function go(s){
  if(P&&P.aisle)AISLE=P.aisle;
  if(s!=="photo"&&(!P||!P.photo))s="photo";
  if((s==="design"||s==="report")&&!camOK)s="floor";
  if(s==="report"){flags={};P.items.forEach(function(it){var c=conflict(it,P.items);if(c)flags[it.id]=c});}
  step=s;sel=null;
  document.querySelectorAll("#steps button").forEach(function(b){b.classList.toggle("on",b.getAttribute("data-go")===s)});
  $("sSign").classList.remove("on");$("sWelcome").classList.toggle("on",s==="photo");$("sWork").classList.toggle("on",s==="floor"||s==="design");$("sReport").classList.toggle("on",s==="report");
  tip("");$("selbar").style.display="none";
  if(s==="floor"||s==="design"){layout();if(s==="floor")recal();else{computeOpts();refresh();selUI()}panel();layout()}
  if(mode3){mode3=false;$("m3").textContent="Walk around";$("m3").classList.remove("on")}viewsUI();story=null;$("st").textContent="Play the story";$("st").classList.remove("on");$("m3").style.display=s==="design"?"block":"none";$("st").style.display=s==="design"&&fromReport?"block":"none";$("stBack").style.display=s==="design"&&fromReport?"block":"none";if(s!=="design")fromReport=false;$("ba").style.display=s==="design"?"block":"none";before=false;$("ba").textContent="Before / After";
  navUI();
  if(s==="report"){computeOpts();$("rep").innerHTML='<p class="muted">Building your result…</p>';snapshots(function(u,bf){P._snaps=u;P._snapsKeep=u;P._before=bf||P.views[0].photo;report()})}
}
document.querySelectorAll("#steps button").forEach(function(b){b.onclick=function(){if(!signed)return;go(b.getAttribute("data-go"))}});
if("serviceWorker" in navigator&&location.protocol!=="file:"){navigator.serviceWorker.register("sw.js").catch(function(){})}
window.addEventListener("error",function(e){say("Something went wrong: "+(e.message||"unknown error"),true)});
var signed=true;$("signIn").onclick=function(){say("Demo. No account is checked and nothing is sent. Sign-in comes with the full app.")};
$("ba").onclick=function(){if(story)endStory();before=!before;$("ba").setAttribute("aria-pressed",before?"true":"false");$("ba").classList.toggle("on",before);sel=null;$("selbar").style.display="none";refresh()};
function start(url,w,h,pts,W,D){
  AISLE=1.2;var keep=P||blank();P=blank();P.name=$("wName").value.trim();P.logo=keep.logo||"";P.photo=url;P.iw=w;P.ih=h;if(W){P.W=W;P.D=D}
  P.fOK=!!pts;P.hideBefore=!pts;P.pts=pts||[[w*.3,h*.55],[w*.7,h*.55],[w*.95,h*.92],[w*.05,h*.92]];P.v=0;P.views=[{photo:url,iw:w,ih:h,pts:P.pts}];
  $("photo").onerror=function(){say("The photo could not be shown. Try another file.",true)};$("photo").onload=function(){try{save();go("floor")}catch(e){say("Something went wrong: "+(e&&e.message||e),true)}};$("photo").src=url;
}
function say(t,bad){var e=$("wMsg");if(!e)return;e.textContent=t||"";e.style.color=bad?"var(--bad)":"var(--muted)";e.style.display=t?"block":"none"}
function readImg(file,max,cb){
  var name=(file.name||"photo"),heic=/\.(heic|heif)$/i.test(name)||/hei[cf]/i.test(file.type||"");
  var fail=function(){say(heic?"This photo is in HEIC format, which this browser cannot open. Use a JPG or PNG. On a Mac: open the photo, File, Export, JPEG.":"Could not open \u201c"+name+"\u201d. Use a JPG or PNG photo.",true)};
  say("Opening "+name+"\u2026");
  var done=function(src,w,h){try{var s=Math.min(1,max/Math.max(w,h)),c=document.createElement("canvas");c.width=Math.max(1,Math.round(w*s));c.height=Math.max(1,Math.round(h*s));c.getContext("2d").drawImage(src,0,0,c.width,c.height);var u=c.toDataURL(max>600?"image/jpeg":"image/png",.85);if(!u||u.length<100)throw 0;say("");cb(u,c.width,c.height)}catch(e){fail()}};
  var viaReader=function(){var r=new FileReader();r.onerror=fail;r.onload=function(){var im=new Image();im.onerror=fail;im.onload=function(){done(im,im.naturalWidth||im.width,im.naturalHeight||im.height)};im.src=r.result};try{r.readAsDataURL(file)}catch(e){fail()}};
  if(window.createImageBitmap){createImageBitmap(file).then(function(b){done(b,b.width,b.height)},viaReader)}else viaReader();
}
function openMedia(f,cb){
  if(!(f.type&&/^video\//.test(f.type))&&!/\.(mp4|mov|m4v|webm)$/i.test(f.name||"")){readImg(f,1600,cb);return}
  var m=$("vid"),v=$("vidEl"),sk=$("vidSeek"),msg=$("vidMsg"),url=URL.createObjectURL(f);
  var close=function(){m.style.display="none";v.pause();v.removeAttribute("src");v.load();URL.revokeObjectURL(url)};
  msg.textContent="Opening the video\u2026";sk.value=0;m.style.display="block";
  v.onerror=function(){msg.textContent="This browser cannot open that video. Use an MP4 (H.264) file, or add a photo."};
  v.onloadedmetadata=function(){msg.textContent="";v.currentTime=Math.min(.1,(v.duration||1)/2)};
  sk.oninput=function(){if(v.duration)v.currentTime=v.duration*sk.value/1000};
  $("vidNo").onclick=close;
  $("vidUse").onclick=function(){var w=v.videoWidth,h=v.videoHeight;if(!w||!h){msg.textContent="The video is not ready yet.";return}
    try{var k=Math.min(1,1600/Math.max(w,h)),c=document.createElement("canvas");c.width=Math.round(w*k);c.height=Math.round(h*k);c.getContext("2d").drawImage(v,0,0,c.width,c.height);var u=c.toDataURL("image/jpeg",.85);if(u.length<100)throw 0;close();cb(u,c.width,c.height)}catch(e){msg.textContent="Could not take that frame. Try another."}};
  v.src=url;v.load();
}
var dz=$("wPhoto");["dragenter","dragover"].forEach(function(t){dz.addEventListener(t,function(e){e.preventDefault();dz.classList.add("over")})});["dragleave","drop"].forEach(function(t){dz.addEventListener(t,function(e){e.preventDefault();dz.classList.remove("over")})});
dz.addEventListener("drop",function(e){var f=e.dataTransfer&&e.dataTransfer.files[0];if(f&&/^(image|video)\//.test(f.type))openMedia(f,function(u,w,h){start(u,w,h)})});
[dz,$("wLogo")].forEach(function(l){l.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();$(l.getAttribute("for")).click()}})});
$("fView").onchange=function(e){var f=e.target.files[0];e.target.value="";if(f)openMedia(f,function(u,w,h){stash();P.views.push({photo:u,iw:w,ih:h,pts:[[w*.3,h*.55],[w*.7,h*.55],[w*.95,h*.92],[w*.05,h*.92]]});switchView(P.views.length-1,function(){save();go("floor")})})};
$("fPhoto").onchange=function(e){var f=e.target.files[0];e.target.value="";if(f)openMedia(f,function(u,w,h){start(u,w,h)})};

$("fLogo").onchange=function(e){var f=e.target.files[0];e.target.value="";if(f)readImg(f,400,function(u){P=P||blank();P.logo=u;$("wLogoImg").src=u;$("wLogoImg").style.display="block";$("wLogo").textContent="Change logo"})};
$("wDemo").onclick=function(){var d=demoRoom([2.2,1.55,6.6],[1.9,.9,0]),e=demoRoom([.7,1.7,6.3],[2.7,.8,.6]);start(d.url,d.w,d.h,d.pts,4,3.5);P.views.push({photo:e.url,iw:e.w,ih:e.h,pts:e.pts})};
function demoRoom(cp,lk){
  var w=1280,h=960,r=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});r.setSize(w,h,false);r.outputEncoding=THREE.sRGBEncoding;
  var s=new THREE.Scene();s.background=new THREE.Color(0xe9e7e2);s.add(new THREE.HemisphereLight(0xffffff,0xb0a595,.95));var l=new THREE.DirectionalLight(0xffffff,.35);l.position.set(2,5,6);s.add(l);
  var W=4,D=7,H=2.8,m=function(c){return new THREE.MeshStandardMaterial({color:c,roughness:.9,side:THREE.DoubleSide})},pl=function(a,b,mat,x,y,z,rx,ry){var o=new THREE.Mesh(new THREE.PlaneGeometry(a,b),mat);o.position.set(x,y,z);o.rotation.set(rx||0,ry||0,0);s.add(o)};
  pl(W,D,m(0xb89b78),W/2,0,D/2,-Math.PI/2);pl(W,D,m(0xf6f5f2),W/2,H,D/2,Math.PI/2);pl(W,H,m(0xe4e1db),W/2,H/2,0);pl(D,H,m(0xd9d6cf),0,H/2,D/2,0,Math.PI/2);pl(D,H,m(0xdedbd4),W,H/2,D/2,0,-Math.PI/2);
  for(var i=0;i<4;i++)pl(W,.012,m(0x9c8363),W/2,.002,.9+i*.9,-Math.PI/2);
  var c=new THREE.PerspectiveCamera(62,w/h,.1,50);c.position.set(cp[0],cp[1],cp[2]);c.lookAt(lk[0],lk[1],lk[2]);c.updateMatrixWorld(true);r.render(s,c);
  var pts=[[0,0],[4,0],[4,3.5],[0,3.5]].map(function(p){var v=new THREE.Vector3(p[0],0,p[1]).project(c);return [(v.x+1)/2*w,(1-v.y)/2*h]});
  var url=r.domElement.toDataURL("image/jpeg",.9);r.dispose();return {url:url,w:w,h:h,pts:pts};
}
var old=load();if(old){$("wResume").style.display="";$("wResume").onclick=function(){P=old;P.fOK=true;$("wName").value=P.name||"";$("photo").onload=function(){camOK=false;var e=calibrate();go(e?"floor":(P.items.length?"design":"floor"))};$("photo").src=P.photo}}
loadModels();go("photo");
window.__sv={usdz:usdz,select:function(id){sel=id;selUI();refresh()},startStory:startStory,story:function(){return story},setT:function(sec){if(story)story.t0=performance.now()-sec*1000},mode3:function(){return mode3},orb:orb,setMode3:setMode3,draw:function(){draw()},models:function(){return [Object.keys(models),!!divModel]},P:function(){return P},cam:cam,flags:function(){return flags},go:go,camOK:function(){return camOK}};
