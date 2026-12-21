/* Bloq.X Shop View: Geometry rules: footprints, conflicts, walking space, auto layouts, KPIs.
   Classic script. Shares top-level names with the other app/js files; load them in number order. */
"use strict";
/* ---------- geometry rules ---------- */
function T(it){return TYPES[it.type]}
function fdir(it){var r=it.rot*Math.PI/180;return [Math.round(Math.sin(r)),Math.round(Math.cos(r))]}
function body(it){var t=T(it),a=it.rot%180===0,d=dep(it);return {x:it.x,z:it.z,hx:a?t.w/2:d/2,hz:a?d/2:t.w/2}}
function zone(it){var t=T(it),f=fdir(it),o=dep(it)/2+AISLE/2;return {x:it.x+f[0]*o,z:it.z+f[1]*o,hx:f[0]?AISLE/2:t.w/2,hz:f[1]?AISLE/2:t.w/2}}
function hit(a,b){var e=.006;return Math.abs(a.x-b.x)<a.hx+b.hx-e&&Math.abs(a.z-b.z)<a.hz+b.hz-e}
function conflict(it,all){
  var b=body(it),z=zone(it),e=.012;
  if(b.x-b.hx<-e||b.x+b.hx>P.W+e||b.z-b.hz<-e||b.z+b.hz>P.D+e)return "Outside the marked floor";
  if(T(it).keep)return null;
  for(var i=0;i<all.length;i++){var o=all[i];if(o.id===it.id)continue;
    if(T(o).flat){if(hit(b,body(o)))return "Keep the entrance clear";continue}
    if(T(o).keep){if(hit(b,body(o)))return "Something is already here";if(hit(z,body(o)))return "Blocked. No room to reach the parcels";continue}
    if(hit(b,body(o)))return "Shelves overlap";
    if(hit(b,zone(o))||hit(z,body(o)))return "Too close. No room to reach the parcels"}
  if((P.walls.l&&z.x-z.hx<-e)||(P.walls.r&&z.x+z.hx>P.W+e)||(P.walls.b&&z.z-z.hz<-e))return "No room to stand in front";
  return null;
}
function mk(type,x,z,rot){return {id:uid(),type:type,x:x,z:z,rot:rot}}
function fillLine(items,L,h,place){
  var s=0,g=0;while(s<L-.29&&g++<2000){var done=false;
    for(var k=0;k<2;k++){var ty=(k?"M300-":"M600-")+h,w=TYPES[ty].w;if(s+w>L+.001)continue;var it=place(s+w/2,ty);if(!conflict(it,items)){items.push(it);s+=w;done=true;break}}
    if(!done)s+=.05}
}
function autoLayout(option,h){
  var keep=P.items.filter(function(i){return T(i).keep}),items=keep.slice(),W=P.W,D=P.D,d=DEPTH;h=h||"1800";
  fillLine(items,W,h,function(t,ty){return mk(ty,t,d/2,0)});
  if(option!=="essential"){
    fillLine(items,D,h,function(t,ty){return mk(ty,d/2,t,90)});
    fillLine(items,D,h,function(t,ty){return mk(ty,W-d/2,t,270)});
  }
  if(option==="maximum"){
    for(var zc=d+AISLE+d;zc+d<=D+.001;zc+=2*d+AISLE){
      fillLine(items,W,h,function(t,ty){return mk(ty,t,zc-d/2,180)});
      fillLine(items,W,h,function(t,ty){return mk(ty,t,zc+d/2,0)});
    }
  }
  return items.filter(function(i){return !T(i).keep});
}
function slots(items){return items.reduce(function(s,i){return s+(isMod(i)?T(i).lv*(dvOf(i)+1):0)},0)}
function runs(items){var m=items.filter(isMod),par={},f=function(x){while(par[x]!==x)x=par[x];return x};m.forEach(function(i){par[i.id]=i.id});
  m.forEach(function(a){m.forEach(function(b){if(a.id>=b.id||a.rot!==b.rot)return;var al=a.rot%180===0?"x":"z",ac=al==="x"?"z":"x";if(Math.abs(a[ac]-b[ac])>.005)return;if(Math.abs(Math.abs(a[al]-b[al])-(T(a).w+T(b).w)/2)<.004)par[f(a.id)]=f(b.id)})});
  var g={};m.forEach(function(i){(g[f(i.id)]=g[f(i.id)]||[]).push(i)});return Object.keys(g).map(function(k){var r=g[k],al=r[0].rot%180===0?"x":"z";return r.sort(function(p,q){return p[al]-q[al]})})}
function kpi(items){var n=slots(items),b=P.biz,day=n*b.fill/100/Math.max(.1,b.dwell),month=day*b.days;
  var sh=items.filter(isMod),rs=runs(items),joints=rs.reduce(function(s,r){return s+r.length-1},0);
  return {slots:n,mods:sh.length,drops:items.filter(function(i){return T(i).drop}).length,covers:rs.length*2,trims:joints,levels:sh.reduce(function(s,i){return s+T(i).lv},0),shelfM:sh.reduce(function(s,i){return s+T(i).w*T(i).lv},0),day:day,month:month,income:month*b.fee,hours:month*b.secs/3600,front:sh.reduce(function(s,i){return s+T(i).w},0),
    dividers:sh.reduce(function(s,i){return s+T(i).lv*dvOf(i)},0),cams:P.cams?camSpots(items).length:0,bundles:Math.ceil(sh.length/perB())}}
function perB(){return Math.max(1,Math.round((P.biz&&P.biz.per)||10))}
function camSpots(items){var out=[],n=0,per=perB();items.forEach(function(it){if(!isMod(it))return;if(n++%per===0)out.push(it)});return out}
