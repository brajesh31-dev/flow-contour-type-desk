import {test} from "node:test";
import assert from "node:assert/strict";
import {layout,presets} from "../site/model.mjs";
// Independent scan of virtual cell occupancy rather than quotient-based row allocation.
function oracle(s){
  const points=[],rows=[];
  const widths={rectangle:[6,6,6],steps:[6,4,2],slim:[4,3,1]};
  const cols=s.w/16;
  for(let row=0;points.length<s.n;row++){
    const blocked=row<6?widths[s.shape][Math.floor(row/2)]:0;
    let used=0;
    for(let col=0;col<cols&&points.length<s.n;col++){
      if(s.side==="left"?col<blocked:col>=cols-blocked)continue;
      points.push([col*16,row*20]);used++;
    }
    rows.push(used);
  }
  return {points,rows};
}
test("all 36 finite flow configurations",()=>{
  let states=0,points=0;
  for(const shape of ["rectangle","steps","slim"])for(const side of ["left","right"])
    for(const w of [224,256])for(const n of [40,64,96]){
      const s={shape,side,w,n},actual=layout(s);
      assert.deepEqual(actual,oracle(s));states++;points+=actual.points.length;
    }
  assert.equal(states,36);assert.equal(points,2400);
});
test("presets and invalid state",()=>{
  assert.deepEqual(layout(presets.steps).rows,[8,8,10,10,12,12,4]);
  assert.equal(layout(presets.right).points[0][0],0);
  assert.equal(layout({...presets.steps,w:0}),null);
  assert.equal(layout({...presets.steps,shape:"unknown"}),null);
  assert.equal(layout({...presets.steps,n:Infinity}),null);
});
