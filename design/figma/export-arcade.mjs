import {createArcade} from '../../prototype/src/arcade-engine.js';
import {mkdirSync,writeFileSync} from 'node:fs';
const palette={line:'#382d21',primary:'#d49a3a',secondary:'#8aac55',accent:'#e76f22',surface:'#19150f',text:'#f0e7d9'};
const output={};
mkdirSync('design/figma/ambient',{recursive:true});
for(const game of ['snake','pong','tetris','spaceInvaders','miniPacman']) for(const extra of [0,60,120]) {
 let elements=[],path='',seed=42;
 const c={globalAlpha:1,lineWidth:1,fillStyle:'#000',strokeStyle:'#000',fillRect(x,y,w,h){elements.push(`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${this.fillStyle}" opacity="${this.globalAlpha}"/>`)},beginPath(){path=''},moveTo(x,y){path+=`M${x} ${y} `},lineTo(x,y){path+=`L${x} ${y} `},closePath(){path+='Z '},arc(x,y,r,a,b){for(let i=0;i<=32;i++){const t=a+(b-a)*i/32;path+=`${i===0&&!path?'M':'L'}${x+Math.cos(t)*r} ${y+Math.sin(t)*r} `}},fill(){elements.push(`<path d="${path}" fill="${this.fillStyle}" opacity="${this.globalAlpha}"/>`)},stroke(){elements.push(`<path d="${path}" fill="none" stroke="${this.strokeStyle}" stroke-width="${this.lineWidth}" opacity="${this.globalAlpha}"/>`)}};
 const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
 const engine=createArcade(c,game,random);const warm={snake:12,pong:0,tetris:1600,spaceInvaders:90,miniPacman:0}[game];
 for(let i=0;i<warm+extra;i++)engine.update();engine.draw(466,466,palette);
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="466" height="466" viewBox="0 0 466 466">${elements.join('')}</svg>`;output[`${game}-${extra}`]=svg;writeFileSync(`design/figma/ambient/${game}-${extra}.svg`,svg);
}
writeFileSync('design/figma/ambient.json',JSON.stringify(output));
