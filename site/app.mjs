import {layout,presets} from "./model.mjs";
const $=id=>document.getElementById(id),initial=presets.center;
let applied={...initial},history=[];
const ns="http://www.w3.org/2000/svg";
function add(tag,attrs){
  const e=document.createElementNS(ns,tag);
  for(const [k,v] of Object.entries(attrs))e.setAttribute(k,v);
  $("drawing").append(e);return e;
}
function render(){
  const {vx,h,f,depth}=applied,r=layout(applied);
  $("drawing").replaceChildren();
  add("line",{x1:0,y1:h,x2:480,y2:h,stroke:"#e9c887","stroke-dasharray":"4 6"});
  for(const t of r.tiles)add("polygon",{
    points:t.points.map(p=>p.join(",")).join(" "),
    fill:(t.z+t.lane)%2?"#e2b668":"#9a683d",stroke:"#322c32",
    "stroke-width":1,"data-depth":t.z,"data-lane":t.lane
  });
  for(const [i,p] of r.rows[0].points.entries()){
    add("line",{x1:vx,y1:h,x2:p[0],y2:p[1],stroke:"#f8e2bb","stroke-opacity":".7",
      "data-ray":i});
  }
  add("circle",{cx:vx,cy:h,r:5,fill:"#f8e2bb",id:"point"});
  $("pointReceipt").textContent=vx+", "+h;
  $("near").textContent=r.nearWidth.toFixed(2)+" graphic units";
  $("far").textContent=r.farWidth.toFixed(2)+" graphic units";
  $("count").textContent=r.tiles.length+" tiles / "+(depth-1)+" vertex rows";
  $("factor").textContent=(2/depth).toFixed(3);
  $("state").textContent="f "+f+" / depth "+depth;
  $("undo").disabled=!history.length;
}
function sync(){
  for(const k of ["vx","h","f","depth"])$(k).value=applied[k];
  $("status").textContent="Applied settings";render();
}
for(const k of ["vx","h","f","depth"])$(k).addEventListener("input",()=>{
  $("status").textContent="Draft not applied";
});
$("apply").addEventListener("click",()=>{
  const next=Object.fromEntries(["vx","h","f","depth"].map(k=>[k,Number($(k).value)]));
  if(!layout(next))return;
  if(JSON.stringify(next)!==JSON.stringify(applied)){history.push(applied);
    if(history.length>20)history.shift();applied=next}
  sync();
});
$("undo").addEventListener("click",()=>{if(history.length){applied=history.pop();sync()}});
$("reset").addEventListener("click",()=>{history=[];applied={...initial};sync()});
const study=new URLSearchParams(location.search).get("study");
if(Object.hasOwn(presets,study))applied={...presets[study]};
sync();
