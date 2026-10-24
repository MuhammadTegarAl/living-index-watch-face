await figma.loadFontAsync({family:'Newsreader'});await figma.loadFontAsync({family:'Manrope'});
const colors={paper:'#f3efe4',ink:'#26251d',muted:'#4f5440',line:'#c9c4af',orange:'#b65325'};
const rgb=h=>({r:parseInt(h.slice(1,3),16)/255,g:parseInt(h.slice(3,5),16)/255,b:parseInt(h.slice(5,7),16)/255});
const solid=h=>[{type:'SOLID',color:rgb(h)}];
const created=[];
function frame(parent,name,w,h,x=0,y=0,fill=null){const f=figma.createFrame();parent.appendChild(f);f.name=name;f.resize(w,h);f.x=x;f.y=y;f.fills=fill?solid(fill):[];created.push(f);return f;}
function text(parent,value,x,y,w,size=20,family='Manrope',color=colors.ink){const n=figma.createText();parent.appendChild(n);n.name=value.slice(0,65);n.fontName={family,style:'Medium'};n.fontSize=size;n.lineHeight={unit:'PIXELS',value:size*1.4};n.characters=value;n.textAutoResize='HEIGHT';n.resize(w,Math.max(30,size*1.4));n.x=x;n.y=y;n.fills=solid(color);return n;}
function board(name,w,h,x,y,subtitle){const b=frame(figma.currentPage,name,w,h,x,y,colors.paper);text(b,name,48,40,w-96,40,'Newsreader');text(b,subtitle,48,110,w-96,18,'Manrope',colors.muted);return b;}
async function instance(id,parent,x,y,name){const c=await figma.getNodeByIdAsync(id);const i=c.createInstance();parent.appendChild(i);i.x=x;i.y=y;if(name)i.name=name;return i;}
async function watch(parent,key,x,y,label){const card=frame(parent,label,466,530,x,y);card.layoutMode='VERTICAL';card.itemSpacing=16;card.primaryAxisSizingMode='AUTO';card.counterAxisSizingMode='FIXED';const title=text(card,label,0,0,466,18);const face=await instance(INPUT.watchMap[key],card,0,44,label+' / 466px');return face;}
function note(parent,title,body,x,y,w=600){const card=frame(parent,title,w,1,x,y);card.layoutMode='VERTICAL';card.itemSpacing=12;card.primaryAxisSizingMode='AUTO';card.counterAxisSizingMode='FIXED';text(card,title,0,0,w,28,'Newsreader');text(card,body,0,0,w,18,'Manrope',colors.muted);return card;}
function allIds(){return created.flatMap(n=>[n.id,...n.findAll(()=>true).map(c=>c.id)]).filter((id,i,a)=>a.indexOf(id)===i);}
