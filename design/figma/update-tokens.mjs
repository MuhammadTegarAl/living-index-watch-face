import fs from 'node:fs';
const path=new URL('../tokens.json',import.meta.url);
const t=JSON.parse(fs.readFileSync(path,'utf8'));
t.revision='Approved prototype revision 05 / Phase 3';
t.handoffDate='2026-10-24';
t.figma={url:'https://www.figma.com/design/UYyc0jsNrEaMNSluWORfxm',pages:3,sections:7,variableModes:1,themeStrategy:'separate dark and light variable namespaces'};
t.typography.aodTime.weight=500;t.typography.value.weight=500;
t.typography.timeExpanded={family:'Newsreader',weight:500,size:124,lineHeight:132};
t.typography.timePair={family:'Newsreader',weight:500,size:116,lineHeight:120};
t.typography.ampm={family:'Manrope',weight:500,size:20,lineHeight:28};
t.typography.caption={family:'Manrope',weight:500,size:10,lineHeight:14,letterSpacing:.5};
t.typography.valueTrio={family:'Manrope',weight:500,size:25,lineHeight:36};
t.typography.longValue={family:'Manrope',weight:500,size:24,trioSize:20,lineHeight:36};
t.spacing=[6,8,12,16];t.stroke={icon:1.8,criticalBattery:2.5,batterySymbol:2.2,divider:1};
t.icons={size:28,trioSize:24,gap:8,trioGap:6};
t.layout={clock24:{x:28,width:410,height:120},clock12:{x:34,width:352,height:120},date:{x:58,width:350,height:32},ampm:{x:380,width:40,height:28},counts:{
0:{clockY:164,timeSize24:124,timeSize12:112,lineHeight:132,dateY:294,ampmY:243,slots:[]},
1:{clockY:139,timeSize24:116,timeSize12:112,lineHeight:120,dateY:257,ampmY:212,slots:[[167,309,132,64]]},
2:{clockY:139,timeSize24:116,timeSize12:112,lineHeight:120,dateY:257,ampmY:212,slots:[[97,309,132,64],[237,309,132,64]]},
3:{clockY:128,timeSize24:112,timeSize12:112,lineHeight:120,dateY:246,ampmY:201,slots:[[60,300,110,64],[178,300,110,64],[296,300,110,64]]},
4:{clockY:112,timeSize24:112,timeSize12:112,lineHeight:120,dateY:226,ampmY:185,slots:[[97,268,132,64],[237,268,132,64],[97,332,132,64],[237,332,132,64]]}},slotOrder:[0,1,2,3],defaultProviders:['Battery','Steps','Heart rate','Weather'],captionTop:45,captionRowOffset:-6,longValueThreshold:5,truncationThreshold:8,truncatedLength:7};
t.motion.opacity={dark:.65,light:.48};t.motion.logicStepMs={snake:190,pong:22,tetris:22,spaceInvaders:24,miniPacman:180};t.motion.warmupSteps={snake:12,pong:0,tetris:1600,spaceInvaders:90,miniPacman:0};t.motion.textShadowBlur=[3,6,9];t.motion.centralMask=false;t.motion.fixedLoopDuration=null;
t.motion.heartbeat={durationMs:1000,easing:'ease-in-out',peakScale:1.13,glowPx:4,requires:'fresh explicit provider alert'};
t.motion.walking={durationMs:900,easing:'ease-in-out',rotationDegrees:[-7,7],translateYPx:[1,-2],requires:'fresh explicit walking flag'};
t.battery={lowBelowPercent:15,criticalAtOrBelowPercent:5,chargingPriority:true,chargingFillOpacity:.25};
t.aod.animationsEnabled=false;t.aod.shadowsEnabled=false;t.aod.layout='same as active for enabled count';t.aod.pixelBudgetVerified=false;
fs.writeFileSync(path,JSON.stringify(t,null,2)+'\n');
