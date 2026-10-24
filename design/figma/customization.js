await figma.setCurrentPageAsync(await figma.getNodeByIdAsync('2:5'));
const b=board('05 — Customization',2150,1730,80,80,'Native-editor flow model · editable UI · illustrative host surfaces, not a replacement Wear OS settings application');
const refs={},rows={};
function screen(name,x,y,items){const s=frame(b,name,466,466,x,y,'#000000');s.cornerRadius=233;s.clipsContent=true;text(s,name,64,66,338,28,'Manrope','#f0e7d9');rows[name]=[];items.forEach((v,j)=>{const r=frame(s,v,338,60,64,122+j*68,'#19150f');r.cornerRadius=30;text(r,v,22,15,294,20,'Manrope','#f0e7d9');rows[name].push(r);});refs[name]=s.id;return s;}
const preview=await watch(b,'Active/dark/24h/4',48,192,'1 · Preview → Customize');
screen('Time format',568,238,['24-hour   ✓','12-hour']);
screen('Accent color',1088,238,['Orange   ✓','Olive','Amber']);
screen('Ambient',1608,238,['On   ✓','Off']);
screen('Complications',48,854,['Slot 0  ·  Battery','Slot 1  ·  Steps','Slot 2  ·  Heart rate','Slot 3  ·  Weather']);
screen('Choose provider',568,854,['Battery','Steps','Prayer time','None / disable']);
screen('Theme',1088,854,['Dark   ✓','Light']);
const light=await watch(b,'Active/light/24h/4',1608,810,'Preview / light selected');
note(b,'Independent choices','Each slot opens the system provider picker. Compatible third-party providers supply their own data and icon. “None” disables only that slot; remaining slots preserve their original order. The device picker contains the full installed-provider list, not just these examples.',48,1390,980);
note(b,'Configuration boundary','Format / accent / theme / ambient map to WFF user configurations. Slot selection belongs to the system editor. These Figma screens show the intended journey; exact editor rendering is owned by Wear OS. The web prototype remains the complete working customization demo.',1120,1390,960);
return {createdNodeIds:allIds(),board:b.id,screens:refs,rows:Object.fromEntries(Object.entries(rows).map(([k,v])=>[k,v.map(n=>n.id)])),preview:preview.id,light:light.id};
