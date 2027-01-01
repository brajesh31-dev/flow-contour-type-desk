export const profiles={rectangle:[96,96,96,96,96,96],steps:[96,96,64,64,32,32],
  slim:[64,64,48,48,16,16]};
export const presets={
  steps:{shape:"steps",side:"left",w:224,n:64},
  rectangle:{shape:"rectangle",side:"left",w:256,n:64},
  right:{shape:"steps",side:"right",w:224,n:96},
  slim:{shape:"slim",side:"left",w:256,n:40}
};
export function layout(s){
  if(!Object.hasOwn(profiles,s.shape)||!["left","right"].includes(s.side)||
    ![224,256].includes(s.w)||![40,64,96].includes(s.n))return null;
  const rows=[],points=[];
  let remaining=s.n,row=0;
  while(remaining>0){
    const exclusion=profiles[s.shape][row]??0;
    const take=Math.min(remaining,(s.w-exclusion)/16);
    const x=s.side==="left"?exclusion:0;
    rows.push(take);
    for(let i=0;i<take;i++)points.push([x+i*16,row*20]);
    remaining-=take;row++;
  }
  return {rows,points};
}
