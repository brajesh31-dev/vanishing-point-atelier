import {test} from "node:test";
import assert from "node:assert/strict";
import {layout,presets} from "../site/model.mjs";
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-9);
test("all 81 settings, independent homogeneous coordinate oracle",()=>{
  let settings=0,points=0,tiles=0;
  for(const vx of [200,240,280])for(const h of [55,70,85])
    for(const f of [120,150,180])for(const depth of [6,8,10]){
      const result=layout({vx,h,f,depth});settings++;
      assert.equal(result.rows.length,depth-1);assert.equal(result.tiles.length,4*(depth-2));
      for(const [i,row] of result.rows.entries()){
        const z=i+2;assert.equal(row.z,z);
        for(const [j,p] of row.points.entries()){
          const x=j-2;near(p[0]*z,vx*z+f*x);near(p[1]*z,h*z+2*f);
          near((p[0]-vx)*2,(p[1]-h)*x);
          assert.ok(p[0]>=0&&p[0]<=480&&p[1]>=0&&p[1]<=300);points++;
        }
        near((row.points[4][0]-row.points[0][0])*z,4*f);
      }
      for(const tile of result.tiles){
        const z=tile.z,x=tile.lane-2;
        const coords=[[x,z],[x+1,z],[x+1,z+1],[x,z+1]];
        for(const [i,p] of tile.points.entries()){
          near(p[0]*coords[i][1],vx*coords[i][1]+f*coords[i][0]);
          near(p[1]*coords[i][1],h*coords[i][1]+2*f);
        }
        tiles++;
      }
      near(result.nearWidth,2*f);near(result.farWidth*depth,4*f);
      near(result.farWidth/result.nearWidth,2/depth);
    }
  assert.equal(settings,81);assert.equal(points,2835);assert.equal(tiles,1944);
});
test("presets and invalid settings",()=>{
  const r=layout(presets.center);near(r.nearWidth,300);near(r.farWidth,75);
  assert.equal(r.tiles.length,24);assert.deepEqual(r.rows[0].points[0],[90,220]);
  assert.equal(layout({...presets.center,depth:0}),null);
  assert.equal(layout({...presets.center,f:Infinity}),null);
  assert.equal(layout({...presets.center,vx:"240"}),null);
});
