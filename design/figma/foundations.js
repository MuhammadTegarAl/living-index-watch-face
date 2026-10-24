await figma.setCurrentPageAsync(await figma.getNodeByIdAsync('0:1'));
const b=board('01 — Brand & Design Foundations',1760,1580,80,80,'Built by Tegar · Living Index · approved prototype revision 05 · 24 October 2026');
text(b,'A calm, functional interface\nwith a living technical soul.',48,192,1100,64,'Newsreader');
text(b,'Editorial time. Practical information. Playful systems in the margins.',48,390,1400,24);
const palettes={Dark:['#000000','#f0e7d9','#b7ac9d','#382d21','#e76f22','#8aac55','#d49a3a'],Light:['#f3efe4','#26251d','#4f5440','#c9c4af','#b65325','#59672f','#6b7137']};
for(const [row,[theme,values]] of Object.entries(Object.entries(palettes))){const y=490+Number(row)*190;text(b,theme,48,y,160,28,'Newsreader');for(let j=0;j<values.length;j++){const x=240+j*208;const sw=frame(b,theme+' / '+values[j],176,72,x,y,values[j]);sw.cornerRadius=8;const key=['background','text','secondary','border','orange','olive','amber'][j];const v=await figma.variables.getVariableByIdAsync(INPUT.variables[theme.toLowerCase()+'/'+key]);sw.fills=[figma.variables.setBoundVariableForPaint(sw.fills[0],'color',v)];text(b,key+'\n'+values[j],x,y+84,180,16);}}
note(b,'Typography','Newsreader Medium 500 · time 112/120\nExpanded clock 124/132; pair 116/120\nManrope Medium 500 · date 24/32\nComplication 28/36; trio 25/36; long 24/36\nAM/PM 20/28 · captions 10/14',48,900,720);
note(b,'Geometry & tokens','466 × 466 · radius 233 · round clipping\nIcon 28px; trio 24px · stroke 1.8px\nRow gap 8px; trio 6px · divider 1px\nNo central overlay. Text-glyph shadows: 3 / 6 / 9px\nAmbient opacity: dark .65 / light .48\nAOD: dark palette × .66; no moving layers',900,900,770);
note(b,'Source and editing','Primary reference: builtbytegar.com/id and approved Phase 2 source. Tokens use separate dark/light namespaces because this Figma plan permits one variable mode. All watch typography stays editable; Newsreader optical-size rendering differs slightly from the browser.',48,1250,1580);
const d=board('02 — Concept & Final Direction',1760,1710,1940,80,'Living Index selected · earlier alternatives retained as rationale, not redesigned');
await watch(d,'Active/dark/24h/4',48,190,'Living Index / dark');await watch(d,'Active/light/24h/4',630,190,'Living Index / light');
note(d,'Why this direction','The single-line clock stays dominant. Utilities occupy a predictable lower region, then pack into one row or disappear as slots are disabled. Serif time and the homepage arcade carry the personal brand.',1200,205,490);
note(d,'Margin Notes','Stacked time + peripheral complications. More expressive, but splits the time scan and places more information near the curved edge.',48,790,500);
note(d,'Field Notes','Utility rails above and below time. Balanced, but competes with the clock. Preserved in Phase 1 explorations.png.',630,790,500);
note(d,'Living Index','Best combination of brand identity, readable time and four independent complications. Runtime adaptive layout still needs WFF validation.',1200,790,490);
const mock=frame(d,'Final Xiaomi Watch 2 / schematic device mockup',760,600,48,1030,'#e7e0d2');mock.cornerRadius=24;
const strap=frame(mock,'Charcoal strap',220,600,270,0,'#252522');strap.cornerRadius=38;
const caseNode=frame(mock,'Round aluminium case',414,414,173,93,'#4f514c');caseNode.cornerRadius=207;
const bezel=frame(mock,'Black bezel',394,394,183,103,'#171816');bezel.cornerRadius=197;
const wf=await instance(INPUT.watchMap['Active/dark/24h/4'],mock,197,117,'Editable Living Index face');wf.rescale(366/466);
for(const yy of [180,325]){const button=frame(mock,'Side button',14,48,581,yy,'#555752');button.cornerRadius=6;}
note(d,'Xiaomi Watch 2','Schematic front-view device presentation. The watch UI is a native component instance; case and strap are editable vectors. Hardware proportions are illustrative, not an industrial-design model. Native face remains 466 × 466 in the library.',900,1120,760);
return {createdNodeIds:allIds(),boards:{foundations:b.id,direction:d.id},mockup:mock.id};
