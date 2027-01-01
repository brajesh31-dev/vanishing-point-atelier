export const presets={
  center:{vx:240,h:70,f:150,depth:8},
  left:{vx:200,h:55,f:120,depth:6},
  right:{vx:280,h:85,f:180,depth:10},
  shallow:{vx:240,h:85,f:120,depth:6}
};
export function project(x,z,{vx,h,f}){
  return [vx+f*x/z,h+2*f/z];
}
export function layout(settings){
  const {vx,h,f,depth}=settings;
  if(![200,240,280].includes(vx)||![55,70,85].includes(h)||
     ![120,150,180].includes(f)||![6,8,10].includes(depth))return null;
  const rows=[];
  for(let z=2;z<=depth;z++)rows.push({z,points:[-2,-1,0,1,2].map(x=>project(x,z,settings))});
  const tiles=[];
  for(let i=rows.length-2;i>=0;i--)for(let j=0;j<4;j++){
    tiles.push({z:rows[i].z,lane:j,points:[
      rows[i].points[j],rows[i].points[j+1],rows[i+1].points[j+1],rows[i+1].points[j]
    ]});
  }
  return {rows,tiles,nearWidth:rows[0].points[4][0]-rows[0].points[0][0],
    farWidth:rows.at(-1).points[4][0]-rows.at(-1).points[0][0]};
}
