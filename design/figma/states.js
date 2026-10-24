await figma.setCurrentPageAsync(await figma.getNodeByIdAsync(INPUT.pages[2]));
const b=board('04 — Active & AOD States',2630,2980,3160,80,'Approved revision 05 · native instances · all data simulated · 466 × 466 logical pixels');
const definitions=[['Active — 24-hour / four complications','Active/dark/24h/4'],['Active — 12-hour','Active/dark/12h/4'],['AOD — 24-hour','AOD/dark/24h/4'],['AOD — 12-hour','AOD/dark/12h/4'],['Active — Light','Active/light/24h/4'],['Zero complications','Active/dark/24h/0'],['One complication','Active/dark/24h/1'],['Two complications','Active/dark/24h/2'],['One complication disabled / three','Active/dark/24h/3'],['Light — 12-hour','Active/light/12h/4'],['Alternate — prayer & night rain','Active/dark/24h/4'],['Unavailable data','Active/dark/24h/4'],['Accent — Olive','Active/dark/24h/4'],['Accent — Amber','Active/dark/24h/4'],['Charging','Active/dark/24h/4'],['Low battery · 14%','Active/dark/24h/4'],['Critical battery · 4%','Active/dark/24h/4'],['Long & stale data','Active/dark/24h/4'],['AOD — no complications','AOD/dark/24h/0'],['Light — three complications','Active/light/24h/3']];
const refs={};
for(let j=0;j<definitions.length;j++){const [label,key]=definitions[j];const face=await watch(b,key,48+j%5*510,180+Math.floor(j/5)*570,label);refs[label]=face.id;
const slots=face.children.filter(n=>n.name.startsWith('Slot '));
async function change(i,value,icon){const slot=slots[i];const t=slot.findOne(n=>n.type==='TEXT');t.characters=value;if(icon){const n=slot.findOne(n=>n.type==='INSTANCE');n.swapComponent(await figma.getNodeByIdAsync(INPUT.components[icon]));}}
if(j===10){await change(0,'15:20','Icon/mosque');await change(1,'42m','Icon/mosque');await change(3,'28°','Icon/cloud-moon-rain');}
if(j===11)for(let i=0;i<4;i++)await change(i,'—');
if(j===12||j===13){const v=await figma.variables.getVariableByIdAsync(INPUT.variables['dark/'+(j===12?'olive':'amber')]);for(const n of face.findAll(()=>true))for(const field of ['fills','strokes'])if(field in n&&Array.isArray(n[field]))n[field]=n[field].map(p=>p.boundVariables?.color?.id===INPUT.variables['dark/orange']?figma.variables.setBoundVariableForPaint(p,'color',v):p);}
if(j===14)await change(0,'42%','Battery/Charging');if(j===15)await change(0,'14%','Battery/Low');if(j===16)await change(0,'4%','Battery/Critical');
if(j===17){await change(1,'123,456');const slot=slots[1];slot.findOne(n=>n.type==='INSTANCE').visible=false;slot.findOne(n=>n.type==='TEXT').fontSize=24;await change(2,'188');}
}
note(b,'Reading this board','Blank disables a slot and repacks remaining slots. Missing or stale data never changes layout. AOD retains all enabled content with a dark background and no motion. The exact Newsreader optical-size axis is unavailable in Figma; source browser remains the rendering reference.',48,2500,2460);
return {createdNodeIds:allIds(),board:b.id,frames:refs};
