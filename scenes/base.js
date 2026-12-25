const W=1920,H=1080,g=canvas.getContext('2d'),tau=Math.PI*2;
const ink='#061728',ice='#a0fffa',gold='#ffca54',white='#f5f8f3',sans='Source Han Sans SC',sm='Smiley Sans';
function box(x,y,w,h,c,r=0){g.fillStyle=c;if(!r)return g.fillRect(x,y,w,h);g.beginPath();g.roundRect(x,y,w,h,r);g.fill()}
function disk(x,y,r,c){g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,tau);g.fill()}
function oval(x,y,a,b,c,l=0,angle=0){g.beginPath();g.ellipse(x,y,Math.max(0,a),Math.max(0,b),angle,0,tau);paint(c,l)}
function paint(c,l){if(l){g.strokeStyle=c;g.lineWidth=l;g.stroke()}else{g.fillStyle=c;g.fill()}}
function poly(p,c,l=0){g.beginPath();g.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);if(!l)g.closePath();paint(c,l)}
function line(x,y,X,Y,w,c){poly([x,y,X,Y],c,w)}
function glow(x,y,r,c){if(r<1)return;let a=g.createRadialGradient(x,y,0,x,y,r);a.addColorStop(0,c);a.addColorStop(1,'transparent');disk(x,y,r,a)}
function label(s,x,y,z,c=white,align='left',font=sans,max=1776){g.fillStyle=c;g.textAlign=align;g.font='bold '+z+'px "'+font+'", "'+sans+'"';g.fillText(s,x,y,max)}
function sub(s){g.save();g.font='69px "'+sm+'","'+sans+'"';g.textAlign='center';g.lineJoin='round';g.lineWidth=10;g.strokeStyle='#0b1a30';g.fillStyle='#fff9e9';g.shadowColor='#0a1627';g.shadowBlur=4;g.shadowOffsetY=4;g.strokeText(s,960,990,1710);g.shadowBlur=g.shadowOffsetY=0;g.fillText(s,960,990,1710);g.restore()}
function grad(y,Y,...a){let c=g.createLinearGradient(0,y,0,Y);a.forEach((v,i)=>c.addColorStop(i/(a.length-1),v));return c}
let seed;function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
const {cos,sin,pow,abs,PI}=Math,cl=x=>Math.min(1,Math.max(0,x)),ease=x=>1-(1-cl(x))**3,lerp=(a,b,v)=>a+(b-a)*v
function hud(name,tag,c=ice){box(0,0,W,156,grad(0,156,'#010716d9','#00000000'));box(72,55,9,47,c);label(name,101,98,45);label(tag,1844,96,35,c,'right')}
