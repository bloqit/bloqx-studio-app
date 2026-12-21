/* Bloq.X Shop View: Shared helpers, module facts from the Shop configurator, app state, save and load.
   Classic script. Shares top-level names with the other app/js files; load them in number order. */
"use strict";
var $=function(i){return document.getElementById(i)},KEY="bloqx-shop-view-v1";
var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})};
var clamp=function(v,a,b){return Math.max(a,Math.min(b,v))},uid=function(){return Math.random().toString(36).slice(2,9)};
/* module facts from the Shop configurator */
var DEPTH=0.356,AISLE=1.2,ENTZ=1.5;
var SHELFY={1800:[.065,.335,.605,.875,1.235,1.505,1.775],900:[.065,.335,.605,.875]};
var TYPES={"M600-1800":{w:.6,h:1.8,lv:6,cols:6,lab:"Shelf 600, tall"},"M300-1800":{w:.3,h:1.8,lv:6,cols:4,lab:"Shelf 300, tall"},"M600-900":{w:.6,h:.9,lv:3,cols:6,lab:"Shelf 600, low"},"M300-900":{w:.3,h:.9,lv:3,cols:4,lab:"Shelf 300, low"}};
var ORDER=Object.keys(TYPES);TYPES.DROP={w:.6,d:.6,h:1.1,lv:0,cols:0,lab:"Drop-off box",drop:true};
TYPES.ENTR={w:1.2,d:ENTZ,h:.01,lv:0,cols:0,lab:"Entrance",keep:true,flat:true};TYPES.COUNTER={w:2,d:.6,h:1,lv:0,cols:0,lab:"Counter",keep:true};TYPES.DISPLAY={w:1.7,d:.4,h:1.4,lv:0,cols:0,lab:"Display",keep:true};TYPES.TABLE={w:1.2,d:.8,h:.75,lv:0,cols:0,lab:"Table",keep:true};TYPES.PILLAR={w:.4,d:.4,h:2.8,lv:0,cols:0,lab:"Pillar",keep:true};
var FURN=["COUNTER","DISPLAY","TABLE"];
function isMod(it){var t=T(it);return !t.drop&&!t.keep}
function dvMax(it){return Math.floor((T(it).w*1000-36)/40)}
function dvOf(it){return it.dv==null?T(it).cols-1:it.dv}
function dep(it){return T(it).d||DEPTH}
var P=null,step="photo",sel=null,opts={},camOK=false;
function blank(){return {name:"",logo:"",photo:"",iw:0,ih:0,pts:null,W:4,D:3,walls:{b:true,l:true,r:true},option:"essential",cams:false,items:[],biz:{fill:80,dwell:2,days:25,fee:0.15,secs:30,price:125,per:10}}}
function save(){stash();try{localStorage.setItem(KEY,JSON.stringify(P))}catch(e){try{localStorage.removeItem(KEY)}catch(e2){}}}
function load(){try{var o=JSON.parse(localStorage.getItem(KEY));if(o&&o.photo&&o.pts&&o.views)return o}catch(e){}return null}
function tip(t,bad){var e=$("tip");if(!t){e.style.display="none";return}e.textContent=t;e.className=bad?"bad":"";e.style.display="block"}
