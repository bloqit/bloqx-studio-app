/* Bloq.X Shop View: Result page and PDF report.
   Classic script. Shares top-level names with the other app/js files; load them in number order. */
"use strict";
/* ---------- report ---------- */
function snapshots(done){
  stash();var out=[],keep=P.v,i=0,bef="";clean=true;before=false;
  (function next(){
    if(i>=P.views.length){clean=false;loadView(keep);camOK=false;calibrate();done(out,bef);return}
    var v=P.views[i],im=new Image();im.onload=function(){loadView(i);camOK=false;
      if(!calibrate()){var w=Math.min(1280,P.iw),h=Math.round(w*P.ih/P.iw);renderer.setPixelRatio(1);renderer.setSize(w,h,false);var shot=function(){renderer.setClearColor(0,0);renderer.render(scene,cam);var c=document.createElement("canvas");c.width=w;c.height=h;var x=c.getContext("2d");x.drawImage(im,0,0,w,h);x.drawImage($("gl"),0,0,w,h);try{return c.toDataURL("image/jpeg",.9)}catch(e){return ""}};
        if(i===0&&!P.hideBefore){before=true;rebuild();bef=shot();before=false}rebuild();var u=shot();if(u)out.push(u)}
      i++;next()};im.src=v.photo})();
}
function report(){
  var k=kpi(P.items),b=P.biz,nb=Object.keys(flags).length,cnt={};P.items.forEach(function(i){cnt[i.type]=(cnt[i.type]||0)+1});
  var est=' <span class="tag">estimate</span>';
  var h='<div class="repHead">'+(P.logo?'<img src="'+esc(P.logo)+'" alt="">':'')+'<div><h1>'+esc(P.name||"Your shop")+'</h1><p class="muted">'+(P.cams?"Smart shelves with cameras":"Smart shelves")+' on a '+P.W.toFixed(1)+' × '+P.D.toFixed(1)+' m floor.</p></div></div>'+
  '<div class="row"><button class="pri" id="rStory" style="flex:1">Play the story</button><button id="rCopy" style="min-height:48px">Share quote</button><button id="rPdf" style="min-height:48px">PDF</button></div><p class="small muted" id="rPdfMsg" role="status"></p>'+
  '<div class="card"><b>See it in your room</b><p class="small muted" style="margin:4px 0 12px">iPhone and iPad: the shelves open in AR on your floor. Other devices: download the 3D file.</p><div class="row"><button class="pri" id="rAR" style="flex:1">View in your room</button><button id="rUsdz" style="min-height:48px">Download 3D file</button></div><p class="small muted" id="rArMsg" role="status" style="margin-top:8px"></p></div>'+
  '<div class="shots n2"><figure><img src="'+(P._before||P.views[0].photo)+'" alt="Before"><figcaption>Before'+(P.hideBefore?'':' · illustration')+'</figcaption></figure><figure><img src="'+((P._snaps||[])[0]||"")+'" alt="Your shop with smart shelves"><figcaption>After</figcaption></figure></div>'+
  ((P._snaps||[]).length>1?'<div class="shots n'+((P._snaps||[]).length-1)+'">'+(P._snaps||[]).slice(1).map(function(u){return '<img src="'+u+'" alt="Another view with smart shelves">'}).join("")+'</div>':'')+
    '<div class="tiles"><div class="tile hi"><em>Capacity</em><b>'+fmt(k.slots)+'</b><span>parcels on the shelves at once</span></div><div class="tile"><em>Throughput</em><b>'+fmt(k.day)+'</b><span>parcels a day'+est+'</span></div><div class="tile"><em>Income</em><b>€'+fmt(k.income)+'</b><span>a month · €'+fmt(k.income*12)+' a year'+est+'</span></div><div class="tile"><em>Labour saved</em><b>'+fmt(k.hours)+' h</b><span>staff time a month'+est+'</span></div></div>'+
  '<div class="tiles"><div class="tile"><b>Every slot</b><span>has its own guide light</span></div><div class="tile"><b>'+(k.drops?"Included":"Not included")+'</b><span>drop-off box</span></div><div class="tile"><b>50 in 5 min</b><span>parcels put away <span class="tag">demo value</span></span></div><div class="tile"><b>To measure</b><span>share of handovers automated</span></div></div>'+
  '<div class="card"><h2>Three layouts to compare</h2><div class="bars">'+[["essential","Back wall"],["balanced","All walls"],["maximum","Most shelves"]].map(function(o){var mx=Math.max(opts.maximum||1,k.slots);return '<div class="bar'+(P.option===o[0]?" on":"")+'"><span>'+o[1]+'</span><i style="width:'+Math.max(4,Math.round(opts[o[0]]/mx*100))+'%"></i><b>'+fmt(opts[o[0]])+'</b></div>'}).join("")+(P.option==="custom"?'<div class="bar on"><span>Your design</span><i style="width:'+Math.max(4,Math.round(k.slots/Math.max(opts.maximum||1,k.slots)*100))+'%"></i><b>'+fmt(k.slots)+'</b></div>':'')+'</div><p class="cap">Parcel spaces per layout.</p></div>'+
  (nb?'<p class="small" style="color:var(--bad)">'+nb+' shelf position'+(nb===1?"":"s")+' still marked red. Fix in Design.</p>':'')+
  (function(){var c2={};P.items.filter(isMod).forEach(function(i){c2[i.type]=(c2[i.type]||0)+1});var row=function(a,b){return '<tr><td>'+a+'</td><td>'+b+'</td></tr>'},rs=runs(P.items),c18=0,c9=0,t18=0,t9=0;
    rs.forEach(function(r){[r[0],r[r.length-1]].forEach(function(e){if(T(e).h>=1.8)c18++;else c9++});for(var i=0;i<r.length-1;i++){if(Math.max(T(r[i]).h,T(r[i+1]).h)>=1.8)t18++;else t9++}});
    return '<details class="card"><summary><b>Parts list</b> <span class="small muted">for the team</span></summary><table>'+ORDER.filter(function(t){return c2[t]}).map(function(t){return row('Module '+Math.round(TYPES[t].w*1000)+' · '+Math.round(TYPES[t].w*1000)+' × 356 × '+Math.round(TYPES[t].h*1000)+' mm · '+TYPES[t].lv+' shelves',c2[t])}).join("")+
    (c18?row('Side cover · 7 × 356 × 1800 mm',c18):'')+(c9?row('Side cover · 7 × 356 × 900 mm',c9):'')+(t18?row('Front cover (joint) · 68 × 7 × 1800 mm',t18):'')+(t9?row('Front cover (joint) · 68 × 7 × 900 mm',t9):'')+
    row('Light dividers',fmt(k.dividers))+(k.drops?row('Drop-off box · 600 × 600 × 1100 mm',k.drops):'')+(P.cams?row('Cameras · 1 per bundle',k.cams):'')+
    row('Parcel spaces',fmt(k.slots))+row('Shelves',k.levels)+row('Shelf width in total',k.front.toFixed(1)+' m')+row('Shelf length in total',k.shelfM.toFixed(1)+' m')+row('Walking space in front',AISLE.toFixed(1)+' m')+row('Price','Bloq.it will confirm')+'</table></details>'})()+
  '<details id="howDet"><summary>How we got these numbers</summary><div class="grp" style="margin-top:12px"><div class="row"><label class="f">Slots in use %<input type="number" data-biz="fill" value="'+b.fill+'" step="5" min="1"></label><label class="f">Days a parcel waits<input type="number" data-biz="dwell" value="'+b.dwell+'" step="0.5" min="0.1"></label><label class="f">Open days a month<input type="number" data-biz="days" value="'+b.days+'" min="1"></label></div>'+
    '<div class="row"><label class="f">Income per parcel €<input type="number" data-biz="fee" value="'+b.fee+'" step="0.01" min="0"></label><label class="f">Seconds saved per parcel<input type="number" data-biz="secs" value="'+b.secs+'" step="5" min="0"></label></div>'+
        '<p class="small muted">Estimates to test, not measured. Parcels a day = slots × share in use ÷ days a parcel waits.</p></div></details>'+
  '<div class="row"><button id="rQuote" style="min-height:48px;flex:1">Order online</button><button id="rBack" style="min-height:48px">Change the design</button></div><p class="small muted" id="rMsg"></p>'+
  '<p class="cap">Concept view. Shelf sizes are the current Shop modules. Final layout is confirmed on site.</p>';
  $("rep").innerHTML=h;
  $("rep").querySelectorAll("[data-biz]").forEach(function(i){i.onchange=function(){var v=parseFloat(i.value);if(!isFinite(v)||v<0)return;if(i.getAttribute("data-biz")==="per"&&v<1)return;P.biz[i.getAttribute("data-biz")]=v;save();P._snaps=P._snapsKeep;report();$("howDet").open=true}});
  $("rBack").onclick=function(){go("design")};
  $("rAR").onclick=function(){quickLook($("rArMsg"))};$("rUsdz").onclick=function(){saveUsdz($("rArMsg"))};
  $("rPdf").onclick=function(){makePdf(k,P._snapsKeep||[])};
  $("rStory").onclick=function(){fromReport=true;go("design");startStory()};
  $("stBack").onclick=function(){if(story)endStory();go("report")};
  $("rQuote").onclick=function(){$("rMsg").textContent="Demo. No order was sent. Ordering comes with the full app."};
  $("rCopy").onclick=function(){var t=(P.name||"Shop")+": "+(P.cams?"smart shelves with cameras":"smart shelves")+"\nFloor "+P.W.toFixed(1)+" x "+P.D.toFixed(1)+" m\n"+k.mods+" shelf modules, "+fmt(k.slots)+" parcel slots\nEstimates: "+fmt(k.day)+" parcels a day, EUR "+fmt(k.income)+" income a month, "+fmt(k.hours)+" h saved a month";
    var d=function(ok){$("rMsg").textContent=ok?"Copied.":"Copy did not work here."};try{navigator.clipboard.writeText(t).then(function(){d(true)},function(){d(false)})}catch(e){d(false)}};
}

/* ---------- PDF report ---------- */
function makePdf(k,snaps){
  var msg=$("rPdfMsg"),J=window.jspdf&&window.jspdf.jsPDF;if(!J){msg.textContent="The PDF tool did not load. Check the connection and reload.";return}
  try{
    var d=new J({orientation:"landscape",unit:"mm",format:"a4"}),M=14,W=297,H=210,O=[234,88,12],G=[98,99,102],K=[22,23,26],L=[214,215,218],n=function(v){return Math.round(v).toLocaleString("en-GB")};
    var F=function(st,sz,c){d.setFont("helvetica",st);d.setFontSize(sz);d.setTextColor(c[0],c[1],c[2])},icon=document.querySelector(".brand img"),today=new Date().toISOString().slice(0,10);
    var band=function(pg){d.setFillColor(K[0],K[1],K[2]);d.rect(0,0,W,24,"F");d.setFillColor(O[0],O[1],O[2]);d.rect(0,24,W,1.2,"F");try{d.addImage(icon.src,"PNG",M,6,12,12)}catch(e){}
      F("bold",14,[255,255,255]);d.text("Bloq.X",M+16,13);F("normal",9,[188,190,193]);d.text("Shop View  |  Proposal",M+16,18.5);
      F("normal",9,[188,190,193]);d.text(today,W-M,13,{align:"right"});d.text("Page "+pg+" of 2",W-M,18.5,{align:"right"});
      if(P.logo){try{d.setFillColor(255,255,255);d.roundedRect(W-M-62,5,28,14,2,2,"F");d.addImage(P.logo,"PNG",W-M-60,6.5,24,11,undefined,"FAST")}catch(e){}}
      d.setDrawColor(L[0],L[1],L[2]);d.setLineWidth(.2);d.line(M,H-11,W-M,H-11);F("normal",7.5,G);d.text("Bloq.X by Bloq.it  |  Concept proposal. Estimates are not measured. Layout is confirmed on site.",M,H-6.5)};
    /* ---------- page 1: the picture and the four numbers ---------- */
    band(1);F("bold",22,K);d.text(String(P.name||"Your shop").slice(0,60),M,38);F("normal",10.5,G);d.text((P.cams?"Smart shelves with cameras":"Smart shelves")+"  |  "+P.W.toFixed(1)+" x "+P.D.toFixed(1)+" m floor  |  "+k.mods+" shelf modules",M,44.5);
    var v=P.views[0],gap=10,iw=(W-2*M-gap)/2,ih=Math.min(86,iw*v.ih/v.iw),w2=ih*v.iw/v.ih,y=50;
    var pic=function(src,x,tag,line){var ox=x+(iw-w2)/2;d.setFillColor(243,243,245);d.roundedRect(x,y,iw,ih,3,3,"F");try{d.addImage(src,"JPEG",ox,y,w2,ih,undefined,"FAST")}catch(e){}
      d.setDrawColor(L[0],L[1],L[2]);d.setLineWidth(.3);d.roundedRect(x,y,iw,ih,3,3,"S");F("bold",8,O);d.text(tag,x,y+ih+5.5);F("normal",9.5,K);d.text(line,x+d.getTextWidth(tag)+8,y+ih+5.5)};
    pic(P._before||v.photo,M,"BEFORE","Parcels on the floor (illustration)");pic(snaps[0]||v.photo,M+iw+gap,"AFTER","Every parcel in its own lit slot");
    var cx=W/2,cy=y+ih/2;d.setFillColor(O[0],O[1],O[2]);d.circle(cx,cy,6.5,"F");d.setDrawColor(255,255,255);d.setLineWidth(1);d.line(cx-3,cy,cx+2.6,cy);d.line(cx+.4,cy-2.4,cx+2.8,cy);d.line(cx+.4,cy+2.4,cx+2.8,cy);
    y+=ih+12;var bw=(W-2*M-18)/4,bh=H-11-6-y,cards=[["CAPACITY",n(k.slots),"parcels on the shelves at once",1],["THROUGHPUT",n(k.day),"parcels a day (estimate)"],["INCOME","EUR "+n(k.income),"a month. EUR "+n(k.income*12)+" a year (estimate)"],["LABOUR SAVED",n(k.hours)+" h","staff time a month (estimate)"]];
    cards.forEach(function(c,i){var x=M+i*(bw+6);if(c[3]){d.setFillColor(O[0],O[1],O[2]);d.roundedRect(x,y,bw,bh,3,3,"F")}else{d.setFillColor(255,255,255);d.setDrawColor(L[0],L[1],L[2]);d.setLineWidth(.3);d.roundedRect(x,y,bw,bh,3,3,"FD");d.setFillColor(O[0],O[1],O[2]);d.rect(x+5,y+5,8,1,"F")}
      F("bold",7.5,c[3]?[255,255,255]:O);d.text(c[0],x+5,y+(c[3]?8.5:11));F("bold",20,c[3]?[255,255,255]:K);d.text(c[1],x+5,y+bh/2+5);F("normal",8,c[3]?[255,237,213]:G);d.text(c[2],x+5,y+bh-5)});
    /* ---------- page 2: the quote ---------- */
    d.addPage();band(2);F("bold",22,K);d.text("Your quote",M,38);F("normal",10.5,G);d.text(String(P.name||"Your shop").slice(0,60)+"  |  "+today,M,44.5);
    var cnt={};P.items.filter(isMod).forEach(function(i){cnt[i.type]=(cnt[i.type]||0)+1});
    var rows=ORDER.filter(function(t){return cnt[t]}).map(function(t){return ["Shelf module "+Math.round(TYPES[t].w*1000),Math.round(TYPES[t].w*1000)+" x 356 x "+Math.round(TYPES[t].h*1000)+" mm, "+TYPES[t].lv+" shelves",cnt[t]]});
    rows.push(["Light dividers","with guide light",n(k.dividers)],["Side cover","row ends, 7 mm",k.covers],["Front cover","joints, 68 mm",k.trims]);if(k.drops)rows.push(["Drop-off box","600 x 600 x 1100 mm",k.drops]);if(P.cams)rows.push(["Camera","1 per bundle",k.cams]);
    var tx=M,tw=168,ty=52,rh=8;d.setFillColor(K[0],K[1],K[2]);d.roundedRect(tx,ty,tw,rh+1,2,2,"F");F("bold",8.5,[255,255,255]);d.text("ITEM",tx+5,ty+6);d.text("DETAIL",tx+62,ty+6);d.text("QTY",tx+tw-5,ty+6,{align:"right"});ty+=rh+1;
    rows.forEach(function(r,i){if(i%2===0){d.setFillColor(247,247,248);d.rect(tx,ty,tw,rh,"F")}F("bold",9.5,K);d.text(String(r[0]),tx+5,ty+5.5);F("normal",9,G);d.text(String(r[1]),tx+62,ty+5.5);F("bold",10,K);d.text(String(r[2]),tx+tw-5,ty+5.5,{align:"right"});ty+=rh});
    d.setDrawColor(L[0],L[1],L[2]);d.setLineWidth(.3);d.line(tx,ty,tx+tw,ty);F("normal",9,G);d.text("Parcel spaces "+n(k.slots)+"   |   Shelves "+k.levels+"   |   Shelf width in total "+k.front.toFixed(1)+" m   |   Walking space in front "+(AISLE).toFixed(1)+" m",tx+5,ty+6.5);
    var px=tx+tw+10,pw=W-M-px,py=52;d.setFillColor(O[0],O[1],O[2]);d.roundedRect(px,py,pw,52,3,3,"F");F("bold",8,[255,237,213]);d.text("PRICE",px+7,py+10);F("bold",20,[255,255,255]);d.text("To be confirmed",px+7,py+25);
    F("normal",9,[255,255,255]);d.text("Bloq.it will confirm the price",px+7,py+36);d.text("for this layout.",px+7,py+41.5);
    py+=58;d.setFillColor(255,247,237);d.roundedRect(px,py,pw,58,3,3,"F");F("bold",8,O);d.text("WHAT YOU GET",px+7,py+9);
    [["Capacity",n(k.slots)+" parcels"],["Throughput",n(k.day)+" parcels a day"],["Income","EUR "+n(k.income)+" a month"],["Labour saved",n(k.hours)+" h a month"]].forEach(function(r,i){var yy=py+18+i*9.5;F("normal",9,G);d.text(r[0],px+7,yy);F("bold",10.5,K);d.text(r[1],px+pw-7,yy,{align:"right"});if(i<3){d.setDrawColor(254,215,170);d.setLineWidth(.2);d.line(px+7,yy+3,px+pw-7,yy+3)}});
    F("normal",7.5,G);d.text("Throughput, income and labour saved are estimates.",px+7,py+54);
    var ay=Math.max(ty+18,150);F("bold",8,O);d.text("HOW WE ESTIMATED",M,ay);F("normal",9,G);
    ["Throughput = slots x "+P.biz.fill+"% in use / "+P.biz.dwell+" days a parcel waits.","Income = parcels a month ("+P.biz.days+" open days) x EUR "+P.biz.fee+" per parcel.","Labour saved = parcels a month x "+P.biz.secs+" seconds per parcel."].forEach(function(t,i){d.text(t,M,ay+6.5+i*5.5)});
    var name=(String(P.name||"shop").replace(/[^A-Za-z0-9 _-]/g,"").trim().replace(/\s+/g,"-")||"shop")+"-bloqx-proposal.pdf";window.__pdf=d;
    msg.textContent="Building the report…";
    var local=function(){try{d.save(name);msg.textContent="Report saved: "+name}catch(e){msg.textContent="Could not save the report here."}};
    if(window.claude&&window.claude.use){window.claude.use("downloads").then(function(dl){if(!dl){local();return}return dl.save({filename:name,data:d.output("blob")}).then(function(){msg.textContent="Report saved: "+name},function(e){msg.textContent=e&&e.code==="declined"?"Save cancelled.":"Could not save the report."})},local)}else local();
  }catch(e){msg.textContent="Could not build the report: "+(e&&e.message||e)}
}
