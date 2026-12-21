/* Bloq.X Shop View: iPhone AR: export the layout to USDZ and open Apple Quick Look.
   Classic script. Shares top-level names with the other app/js files; load them in number order. */
"use strict";
/* ---------- iPhone AR: Apple Quick Look with a USDZ file of this layout ---------- */
function arScene(){
  var mods=P.items.filter(function(i){return isMod(i)||T(i).drop});if(!mods.length)return null;
  var cx=0,cz=0;mods.forEach(function(i){cx+=i.x;cz+=i.z});cx/=mods.length;cz/=mods.length;
  var src=new THREE.Group();mods.forEach(function(it){var s=shelf(it,false);s.position.x-=cx;s.position.z-=cz;src.add(s)});
  var cv=covers(P.items);cv.position.set(-cx,0,-cz);src.add(cv);
  src.updateMatrixWorld(true);var out=new THREE.Group(),conv={},mx=new THREE.Matrix4(),im=new THREE.Matrix4();
  var mat=function(m){if(m.isMeshStandardMaterial)return m;if(conv[m.uuid])return conv[m.uuid];var c=new THREE.MeshStandardMaterial({color:m.color?m.color.clone():new THREE.Color(0xffffff),roughness:.5,transparent:!!m.transparent,opacity:m.opacity});if(m===M.led)c.emissive=new THREE.Color(0x19ff8c);conv[m.uuid]=c;return c};
  src.traverse(function(o){if(!o.isMesh||!o.material||o.material===M.hide||o.material===M.caster||o.material.visible===false||o.material.colorWrite===false)return;var m=mat(o.material);
    var add=function(w){var n=new THREE.Mesh(o.geometry,m);w.decompose(n.position,n.quaternion,n.scale);out.add(n)};
    if(o.isInstancedMesh){for(var i=0;i<o.count;i++){o.getMatrixAt(i,im);add(mx.clone().multiplyMatrices(o.matrixWorld,im))}}else add(o.matrixWorld.clone())});
  return out}
function usdz(){var sc3=arScene();if(!sc3)return Promise.reject(new Error("Add a shelf first."));if(!THREE.USDZExporter||!window.fflate)return Promise.reject(new Error("The 3D export tool did not load."));
  return new THREE.USDZExporter().parse(sc3).then(function(u8){return new Blob([u8],{type:"model/vnd.usdz+zip"})})}
function arName(){return (String(P.name||"shop").replace(/[^A-Za-z0-9 _-]/g,"").trim().replace(/\s+/g,"-")||"shop")+"-bloqx.usdz"}
function quickLook(msg){msg.textContent="Building the 3D file…";usdz().then(function(blob){
  var a=document.createElement("a"),ok=!!(a.relList&&a.relList.supports&&a.relList.supports("ar"));
  if(!ok){msg.textContent="The AR view opens on iPhone and iPad. Here, use Download 3D file.";return}
  a.rel="ar";a.href=URL.createObjectURL(blob)+"#allowsContentScaling=0";a.appendChild(document.createElement("img"));document.body.appendChild(a);a.click();setTimeout(function(){a.remove()},3000);
  msg.textContent="Opening AR. Point the camera at the floor. If nothing opens, use Download 3D file."},function(e){msg.textContent="Could not build the 3D file: "+(e&&e.message||e)})}
function saveUsdz(msg){msg.textContent="Building the 3D file…";usdz().then(function(blob){var name=arName(),done="Saved: "+name+". On iPhone, open it from Files to see it in your room.";
  var local=function(){try{var a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();a.remove();msg.textContent=done}catch(e){msg.textContent="Could not save the file here."}};
  if(window.claude&&window.claude.use){window.claude.use("downloads").then(function(dl){if(!dl){local();return}return dl.save({filename:name,data:blob}).then(function(){msg.textContent=done},function(e){msg.textContent=e&&e.code==="declined"?"Save cancelled.":"Could not save the file."})},local)}else local()},function(e){msg.textContent="Could not build the 3D file: "+(e&&e.message||e)})}
