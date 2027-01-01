import {layout,presets} from "./model.mjs";
const $=id=>document.getElementById(id),board=$("board"),shape=$("float"),initial=presets.steps;
let applied={...initial},history=[];
function measured(){
  const r=board.getBoundingClientRect(),points=Array.from(board.querySelectorAll(".chip"),e=>{
    const p=e.getBoundingClientRect();return [p.x-r.x,p.y-r.y];
  });
  const expected=layout(applied),groups=new Map();
  for(const p of points){const y=Math.round(p[1]);groups.set(y,(groups.get(y)??0)+1)}
  $("actual").textContent=[...groups.values()].join(", ");
  $("expected").textContent=expected.rows.join(", ");
  $("count").textContent=points.length+" chips / "+groups.size+" lines";
  const ok=points.length===expected.points.length&&points.every((p,i)=>
    Math.abs(p[0]-expected.points[i][0])<0.5&&Math.abs(p[1]-expected.points[i][1])<0.5);
  $("match").textContent=ok?"Native flow matches":"Check native flow";
}
function render(){
  board.style.width=applied.w+"px";
  shape.dataset.shape=applied.shape;shape.dataset.side=applied.side;
  board.replaceChildren(shape);
  for(let i=0;i<applied.n;i++){
    const chip=document.createElement("span");chip.className="chip";chip.textContent=String(i+1);
    board.append(chip,document.createElement("wbr"));
  }
  $("undo").disabled=!history.length;measured();
}
function sync(){
  for(const k of ["shape","side","w","n"])$(k).value=applied[k];
  $("status").textContent="Applied flow";render();
}
for(const k of ["shape","side","w","n"])$(k).addEventListener("input",()=>{
  $("status").textContent="Draft not applied";
});
$("apply").addEventListener("click",()=>{
  const next={shape:$("shape").value,side:$("side").value,w:Number($("w").value),n:Number($("n").value)};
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
