// Idempotent finishing pass, executed through use_figma on page 03–04.
await figma.loadFontAsync({family:'Manrope'});
await figma.loadFontAsync({family:'Newsreader'});
await figma.setCurrentPageAsync(await figma.getNodeByIdAsync('2:4'));
const vars=await figma.variables.getLocalVariablesAsync();
const byId=Object.fromEntries(vars.map(v=>[v.id,v]));
const byName=Object.fromEntries(vars.map(v=>[v.name,v]));
const ids=[];
const active=await figma.getNodeByIdAsync('3:1109');
for(const face of active.children.filter(n=>n.name.includes('light'))){
  face.strokes=[figma.variables.setBoundVariableForPaint({type:'SOLID',color:{r:0,g:0,b:0}},'color',byName['light/border'])];face.strokeWeight=1;ids.push(face.id);
  for(const n of face.findAll(()=>true))for(const field of ['fills','strokes'])if(field in n&&Array.isArray(n[field])){const paints=n[field].map(p=>{const v=byId[p.boundVariables?.color?.id];const replacement=v&&byName[v.name.replace(/^dark\//,'light/')];return replacement?figma.variables.setBoundVariableForPaint(p,'color',replacement):p;});n[field]=paints;ids.push(n.id);}
}
const root=await figma.getNodeByIdAsync('3:2');root.fills=[{type:'SOLID',color:{r:0.0627,g:0.0549,b:0.0392}}];ids.push(root.id);
return {mutatedNodeIds:[...new Set(ids)]};
