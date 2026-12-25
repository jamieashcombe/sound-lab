const cyan='#3afaff',pink='#ff3690',night='#100a2a'
function city(t){
 seed=569;
 box(0,0,W,H,grad(0,630,'#080922','#3e2870','#fb6482'))
 glow(531,340,508,'#ff695387');disk(531,340,139,'#ffde96')
 for(let i=0;i<11;i++)box(385,340+i*14,299,2+i*.6,'#e76183')
 for(let l=0;l<3;l++){
 let x=-418-(t*[15,72,190][l])%245
 for(let k=0;k<19;k++){
 let h=110+rand()*410,y=655-h,w=100+rand()*198,col=['#362757','#1a1c46','#0d1231'][l]
 if(l===2&&k%2===1){x+=w;continue}
 box(x,y,w,h,col);box(x+w*.3,y-35,w*.34,36,col);line(x+40,y-85,x+40,y,5,col);disk(x+40,y-85,4,pink)
 for(let v=10;v<w-18;v+=26)for(let a=22;a<h-32;a+=31){if(rand()>.49)box(x+v,y+a,17,10,rand()>.28?'#70def48a':'#ffc197b2')}
 let hi=rand()>.5?cyan:pink
 if(l>0){box(x+w-9,y,5,h,hi);glow(x+w,y+36,137,hi+'44');box(x,y+44,w,3,hi+'98')}
 if(l===2){box(x+15,y-19,91,236,night,7);g.strokeStyle=hi;g.lineWidth=4;g.strokeRect(x+17,y-17,87,232)
 let s=['夜港','電光','极速','流星'][k%4];for(let j=0;j<2;j++)label(s[j],x+62,y+67+j*81,63,hi,'center');glow(x+58,y+99,176,hi+'44')}
 x+=w+rand()*58}
 }
 box(0,629,W,H-629,grad(626,1080,'#536888','#1f2143','#050a22'))
 for(let j=0;j<1400;j++){let h=rand(),x=rand()*W,y=631+449*h,co=sin(x/125+t*.94)>0?cyan:pink
  box(x,y,14+110*h,2+h*3,co+'45')}
 for(let k=-1;k<11;k++){let x=k*242-t*850%242;box(x,523,9,117,night);box(x,567,191,10,cyan)}
 box(0,531,W,18,night);box(0,538,W,4,pink)
 for(let y of [712,925])for(let j=-1;j<8;j++)box(j*471-(1510*t)%471,y,265,12,'#fff3da97')
}
function wheel(x,t){
 disk(x,0,110,'#06081a');disk(x,0,84,'#3c4a63');disk(x,0,77,'#071023')
 for(let a=0;a<10;a++){let v=t*17+tau*a/10;line(x,0,x+cos(v)*75,sin(v)*75,11,'#71829e')}
 disk(x,0,24,'#172640');disk(x,0,13,pink);oval(x,0,88,88,cyan,3)
}
function coupe(t,x,y,z){
 g.save();g.translate(x,y);g.scale(z,z)
 oval(0,112,602,34,'#000411de')
 for(let s of [0,1]){
 g.save()
 if(s){g.translate(0,225);g.scale(1,-.59);g.globalAlpha=.18}
 poly([-550,24,-536,-135,-330,-164,-172,-255,97,-255,326,-138,522,-90,566,-3,558,55,-529,62],grad(-270,60,'#fc3783','#7b2579','#191837','#1b2e47'))
 poly([-301,-162,-155,-241,83,-241,281,-148,-150,-161],grad(-250,-150,'#00d6ec','#2c2350','#071a33'))
 line(-105,-240,-140,-154,20,night);line(-162,-252,90,-252,6,cyan);line(90,-252,320,-137,8,cyan)
 poly([-525,-120,-248,-138,308,-123,510,-79,170,-94,-252,-85],pink)
 poly([-222,-85,183,-65,74,17,-131,41],night);line(-221,36,215,36,10,cyan)
 box(-519,-208,14,95,night);box(-575,-222,245,21,night);box(-575,-222,242,4,pink)
 box(-541,-101,128,23,'#ff4e50');glow(-535,-89,135,'#ff3167')
 for(let a=0;a<9;a++){let h=rand()*70;line(-520,-100+h,-1200-rand()*400,-90+h,rand()*6,pink+'73')}
 poly([375,-97,520,-76,542,-42,434,-52],white);glow(526,-68,149,cyan+'eb');poly([524,-70,1390,-115,1390,157,529,-40],'#93f4ff35')
 wheel(-349,t);wheel(340,t)
 g.restore()}
 for(let j=0;j<180;j++){let v=rand()*571,u=rand()*v*.46;line(-363-v,102-u,-424-v,99-u,rand()*5,'#b9e8ff92')}
 g.restore()
}
function chase(t){
 let u=t-3.65,x0=960+sin(u*1.1)*100,vp=464,inside=t>=6&&t<9
 if(!inside)city(t*.36);else box(0,0,W,H,grad(0,760,'#04071d','#1f2754','#071027'))
 box(0,vp,W,H-vp,grad(vp,1070,'#263555','#161737','#10172b'))
 // Cross the tunnel portals at relative 6 and 9 seconds
 for(let n=50;n>=0;n--){
  let d=(n+1-((t*11)%1)),r=1/(.18+d*.071),w=313*r,h=196*r,y=vp+86*r,x=x0+sin(u+d*.035)*12*d
  let c=n%2?cyan:pink
  let entering=t+d/11>=6 && t+d/11<9
  if(entering){
   let a=[x-w,y,x-w,vp-h*.62,x-w*.74,vp-h,x+w*.74,vp-h,x+w,vp-h*.62,x+w,y]
   poly(a,'#12132c',96*r);poly(a,'#3f4c78',8*r)
   if(n%3===0){poly(a,c+'ba',4*r);line(x-109*r,vp-h,x+109*r,vp-h,11*r,'#effcff')}
  }
  for(let s of [-1,1]){
   let X=x+s*w*.84
   line(X,y-36*r,X,y+21*r,13*r,night)
   if(!entering&&n%3===0){line(X,y-25*r,X,y-291*r,9*r,night);line(X,y-291*r,X-s*75*r,y-291*r,9*r,c);glow(X,y-291*r,72*r,c+'ac')}
   if(n===0||n%4===0)line(x+s*w*.31,y,x+s*w*.34,y+9*r,6*r,'#eee8ef9f')
   line(X,y-19*r,X+s*52*r,y-9*r,6*r,s>0?pink:cyan)
  }
 }
 if(t>8.42&&inside){glow(x0,vp,63+690*pow((t-8.42)/.58,2),'#ccfbffff')}
 if(t>=9&&t<9.64){g.save();g.globalAlpha=1-(t-9)/.64;box(0,0,W,H,'#bcf4ffba');g.restore()}
 for(let j=0;j<370;j++){let t1=rand(),x=rand()*1990;line(x,546+562*t1,x+(x-x0)*.11,546+624*t1,rand()*6,(x>960?pink:cyan)+'31')}
 let s=t<5.5?1.22-.24*ease(u/2):1-cl((t-9.28)/2.66)*.87,
 x=960+466*Math.exp(-.48*u)*sin(u*1.8)+121*sin(t*2.3)*s,y=481+288*s
 g.save();g.translate(x,y);g.scale(s,s);g.rotate(.045*sin(t*4));g.transform(1,0,-.49*sin(u*2)*Math.exp(-u*.41),1,0,0)
 glow(0,0,431,'#ff098034');oval(0,60,317,37,'#02071b')
 for(let side of [-1,1]){box(side*228-47,-62,94,132,'#030519',14);box(side*146-10,-184,20,76,night)}
 box(-296,-202,592,23,'#0b1132',7);box(-296,-202,592,6,pink)
 poly([-271,11,-288,-93,-216,-133,-147,-236,147,-236,216,-133,288,-93,271,11],grad(-245,0,'#bf49c9','#412988','#161636','#09152b'))
 poly([-200,-135,-135,-222,135,-222,200,-135],grad(-223,-135,'#66dbe2','#141736','#011429'))
 for(let j=0;j<4;j++)box(-157-j*5,-198+j*17,314+j*10,8,'#13162e')
 box(-268,-92,536,29,'#ff103f',6);box(-255,-88,510,7,'#ffe2de')
 box(-62,-59,124,52,'#10172c');label('SV • 05',0,-21,31,ice,'center','Avenir Next')
 for(let side of [-1,1]){
  glow(side*207,-87,193,'#ff054d');glow(side*138,18,49,cyan);disk(side*138,14,14,white)
  for(let j=0;j<88;j++){let z=rand(),h=rand()*90,zx=side*(238+260*z)
   line(zx,43-h,zx+side*80*z,38-h,3*rand(),'#bef4ff70');line(side*(136+rand()*120),84+z*216,side*(148+rand()*120),84+z*216,rand()*5,'#ff144e63')}
 }
 g.restore()
}
function race(t,v){
 seed=3123+Math.floor(t*9)
 if(t<3.65){city(t);let k=t-3,x=960+Math.atan(2.85*k)*661;let z=.11+1.38*Math.exp(-1.55*Math.abs(k));coupe(t,x,673+z*101,z)}
 else chase(t)
 for(let i=0;i<414;i++){let x=rand()*W,y=rand()*H;line(x,y,x-11,y+39,1.2,'#dcfaff44')}
 hud('霓虹夜驰   /   '+(t<3?'驶近':t<5.88?'漂移过弯':t<9?'穿过隧道':'驶离'),v?'Codex 后期  ·  声像与混响':'第一版  ·  掠过与漂移',cyan)
}
