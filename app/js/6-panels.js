/* Bloq.X Shop View: Side panels for the Floor and Design steps.
   Classic script. Shares top-level names with the other app/js files; load them in number order. */
"use strict";
/* ---------- panels ---------- */
function fmt(v){return Math.round(v).toLocaleString("en-GB")}
var lopen=false;
function panel(){
  var el=$("panel"),h="";
  if(step==="floor"){
    h='<div><h2>Mark the floor</h2><p class="small" style="margin-top:4px">Touch the four corners of the floor. Dots can sit outside the photo.</p></div>'+
    '<div class="grp"><span class="lab">Order</span><p class="small">1 far left · 2 far right · 3 near right · 4 near left</p></div>'+
    '<div class="grp"><span class="lab">How big is this floor?</span><div class="row"><label class="f">Width m<input type="number" id="fW" step="0.1" min="0.5" max="15" value="'+P.W+'"></label><label class="f">Depth m<input type="number" id="fD" step="0.1" min="0.5" max="15" value="'+P.D+'"></label></div><span class="cap">Not sure? Take a step as 0.75 m.</span><p class="small" id="fMsg" role="alert" style="color:var(--bad)"></p></div>'+
    '<p class="small muted">Can you see the floor and the back wall? If not, take the photo again from the door.</p><div class="row"><button id="fRetake" style="flex:1">Take another photo</button></div>'+
    '<details id="fMore"><summary>More settings</summary><div class="grp" style="margin-top:12px"><span class="lab">Where are the walls?</span><div class="chips"><button data-wall="l" class="'+(P.walls.l?"on":"")+'">Left</button><button data-wall="b" class="'+(P.walls.b?"on":"")+'">Back</button><button data-wall="r" class="'+(P.walls.r?"on":"")+'">Right</button></div></div>'+
    '<div class="grp" style="margin-top:12px"><span class="lab">Ceiling height, for the 3D view</span><div class="row"><label class="f">Height m<input type="number" id="fH" step="0.1" min="2" value="'+(P.H||2.8)+'"></label><span style="flex:1"></span></div></div></details>'+
    '<p class="small muted">Check: the white grid should lie flat on the floor. The ghost figure is 1.75 m tall.</p>'+
    '<button class="pri" id="fNext">Mark the floor first</button>';
  }else if(step==="design"){
    var k=kpi(P.items),nb=Object.keys(flags).length;
    var ok=P.items.filter(function(i){return isMod(i)&&i.ok}).length,tot=P.items.filter(isMod).length;
    h='<div><h2>Place your shelves</h2><p class="small muted" style="margin-top:4px">Drag a shelf, or tap it and use the arrows. Each shelf stands on the marked floor. Press OK when it sits right.</p></div>'+
    '<div class="grp"><span class="lab">Your shelves</span><div class="chips">'+P.items.filter(isMod).map(function(i,n){return '<button data-pick="'+i.id+'" class="'+(sel===i.id?"on":"")+'" aria-label="Select shelf '+(n+1)+'">'+(n+1)+(i.ok?" ✓":"")+'</button>'}).join("")+'</div></div>'+
    '<div class="grp"><span class="lab">Add a shelf</span><div class="chips">'+ORDER.concat(['DROP']).map(function(t){return '<button data-add="'+t+'">'+TYPES[t].lab+'</button>'}).join("")+'</div></div>'+
    '<div class="tiles"><div class="tile hi"><b>'+fmt(k.slots)+'</b><span>parcel spaces</span></div><div class="tile"><b>'+ok+' / '+tot+'</b><span>shelves approved</span></div></div>'+
    '<p class="small" style="color:'+(nb?"var(--bad)":"var(--ok)")+'">'+(nb?nb+(nb===1?" shelf is":" shelves are")+" in a bad place. Red shows where.":"Every shelf can be reached. Green is the walking space.")+'</p>'+
    '<div id="dWarnBox"></div><button class="pri" id="dNext">See my result</button>'+
    '<details id="layOpt"'+(lopen?' open':'')+'><summary>More options for the layout</summary>'+
    '<div class="grp"><span class="lab">Layouts to compare</span><div class="opt">'+[["essential","Back wall","Back wall only"],["balanced","All walls","Walls on all sides"],["maximum","Most shelves","Walls and a middle row"]].map(function(o){return '<button data-opt="'+o[0]+'" class="'+(P.option===o[0]?"on":"")+'"><span>'+o[1]+'<small>'+o[2]+'</small></span><b>'+fmt(opts[o[0]])+'</b></button>'}).join("")+'</div><span class="cap">Number = parcel spaces.'+(P.option==="custom"?" You changed the layout by hand.":"")+' Choosing an idea replaces your hand-made layout.</span></div>'+
    '<div class="grp"><span class="lab">Before picture</span><div class="chips"><button data-hidep="0" class="'+(P.hideBefore?"":"on")+'">Show parcels</button><button data-hidep="1" class="'+(P.hideBefore?"on":"")+'">Hide parcels</button></div><span class="cap">The parcels in the Before picture are drawn, not real.</span></div>'+
    '<div class="grp"><span class="lab">Solution</span><div class="chips"><button data-cams="0" class="'+(P.cams?"":"on")+'">Smart shelf</button><button data-cams="1" class="'+(P.cams?"on":"")+'">Smart shelf with cameras</button></div>'+(P.cams?'<span class="cap">Camera positions are illustrative.</span>':'')+'</div>'+
    '<div class="grp"><span class="lab">Walking space in front, mm</span><div class="chips">'+[900,1000,1200,1500].map(function(a){return '<button data-aisle="'+a+'" class="'+(Math.round(AISLE*1000)===a?"on":"")+'">'+a+'</button>'}).join("")+'</div></div>'+
    '<div class="grp"><span class="lab">Already in your shop</span><div class="chips">'+["ENTR","COUNTER","PILLAR"].map(function(t){return '<button data-add="'+t+'">'+(t==="COUNTER"?"Furniture":TYPES[t].lab)+'</button>'}).join("")+'</div><span class="cap">Shelves keep clear of these.</span></div></details>';
  }
  var sbar=$("selbar");el.innerHTML=h;el.insertBefore(sbar,el.firstChild);
  el.querySelectorAll("[data-wall]").forEach(function(b){b.onclick=function(){var k=b.getAttribute("data-wall");P.walls[k]=!P.walls[k];save();panel()}});
  ["fW","fD"].forEach(function(id){var i=$(id);if(i)i.oninput=function(){var v=parseFloat(i.value),k2=id==="fW"?"W":"D";if(!isFinite(v)||v<0.5||v>15){P.bad=P.bad||{};P.bad[k2]=1;fState();return}if(P.bad)delete P.bad[k2];P[k2]=v;P.fOK=true;recal();save()}});
  if($("fRetake"))$("fRetake").onclick=function(){go("photo")};
  if($("fNext"))fState();
  if($("fH"))$("fH").oninput=function(){var v=parseFloat(this.value);if(isFinite(v)&&v>=2){P.H=v;save()}};
  if($("fNext")){$("fNext").onclick=function(){if(recal())return;computeOpts();if(!P.items.length||P.option!=="custom"){if(P.option==="custom")P.option="essential";var kp0=P.items.filter(function(i){return T(i).keep});P.items=kp0.concat(autoLayout(P.option))}save();go("design")}}
  el.querySelectorAll("[data-opt]").forEach(function(b){b.onclick=function(){P.option=b.getAttribute("data-opt");var kp=P.items.filter(function(i){return T(i).keep}),dr=P.items.filter(function(i){return T(i).drop});P.items=kp.concat(autoLayout(P.option));dr.forEach(function(d){if(!conflict(d,P.items))P.items.push(d)});sel=null;save();refresh();selUI();panel()}});
  el.querySelectorAll("[data-aisle]").forEach(function(b){b.onclick=function(){P.aisle=+b.getAttribute("data-aisle")/1000;AISLE=P.aisle;computeOpts();if(P.option!=="custom"){var dr=P.items.filter(function(i){return T(i).drop||T(i).keep});P.items=autoLayout(P.option).concat(dr)}save();refresh();selUI();panel()}});
  el.querySelectorAll("[data-hidep]").forEach(function(b){b.onclick=function(){P.hideBefore=b.getAttribute("data-hidep")==="1";save();refresh();panel()}});
  el.querySelectorAll("[data-pick]").forEach(function(b){b.onclick=function(){sel=b.getAttribute("data-pick");selUI();refresh()}});
  el.querySelectorAll("[data-cams]").forEach(function(b){b.onclick=function(){P.cams=b.getAttribute("data-cams")==="1";save();refresh();panel()}});
  el.querySelectorAll("[data-add]").forEach(function(b){b.onclick=function(){var ty=b.getAttribute("data-add"),n=ty==="ENTR"?mk(ty,P.W/2,P.D-ENTZ/2,180):mk(ty,P.W/2,P.D/2,0);P.items.push(n);sel=n.id;P.option="custom";save();refresh();selUI();panel()}});
  if($("layOpt"))$("layOpt").ontoggle=function(){lopen=this.open};
  if($("dNext"))$("dNext").onclick=function(){var bad=P.items.filter(function(i){return conflict(i,P.items)}).length,box=$("dWarnBox");
    if(bad&&box&&!box.firstChild){box.innerHTML='<p class="small" style="color:var(--bad)">'+bad+(bad===1?" shelf overlaps.":" shelves overlap.")+' Fix them or approve anyway.</p><div class="row"><button id="dShow">Show me</button><button id="dAny">Approve anyway</button></div>';
      $("dShow").onclick=function(){refresh();tip("Red marks the shelves that overlap.",true)};$("dAny").onclick=function(){P.items.forEach(function(i){if(isMod(i))i.ok=true});save();go("report")};return}
    P.items.forEach(function(i){if(isMod(i))i.ok=true});save();go("report")};
}
function computeOpts(){["essential","balanced","maximum"].forEach(function(o){opts[o]=slots(autoLayout(o))})}
