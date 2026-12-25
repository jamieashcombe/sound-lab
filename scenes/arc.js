let tones=['#ff6521','#65dfff','#b382ff','#ffcd5c'],names=['烈焰','冰棱','落雷','星爆']
function arc(t,skill,rev){
 seed=903;let c=tones[skill],dt=t-1,P=cl(t),Z=cl(dt/1.8),shake=Math.max(0,(1-cl(dt*3)))*(dt>0?13:0),q=skill===3?910:1270
 g.save();g.translate(shake*sin(t*190),shake*cos(t*190))
 box(-20,-20,1960,1120,grad(0,920,'#050719','#263069','#70609d','#120f2b'))
 glow(1190,228,435,'#8877fb99');disk(1190,232,116,'#dadaff');disk(1225,197,99,'#999bec')
 for(let j=0;j<380;j++){disk(rand()*1920,rand()*615,rand()*2.2,'#c6e8ffb5')}
 for(let j=0;j<3;j++){let a=[-30,800];for(let x=-50;x<2200;x+=70)a.push(x,480+87*j+sin(x*.009+j)*83-rand()*138);a.push(2120,900);poly(a,['#303566','#202447','#13152e'][j])}
 for(let j=0;j<12;j++){
  let x=-52+j*181,y=362+rand()*238;box(x-43,y,86,377,'#10152e');poly([x-66,y,x,y-169,x+66,y],'#10152e')
  for(let l=0;l<4;l++)box(x-17+l*10,y+16,5,26,'#958effb2')
 }
 for(let x of [32,243,1650,1852]){let h=x<100||x>1800?113:251;box(x-42,h,84,612,'#10132b');box(x-37,h,11,575,'#282e50');box(x+31,h,8,530,'#3b4169');for(let z of [h,h+28,629,685])box(x-67,z,134,23,'#24294b')
  poly([x,h-115,x-23,h-60,x,h-15,x+23,h-60],c);glow(x,h-60,119,c+'aa');box(x-2,h+95,4,205,c+'bb')}
 box(-28,708,1976,410,grad(716,1060,'#494365','#121328','#0c1024'))
 for(let i=-10;i<=10;i++)line(960+i*184,710,960+i*490,1092,3,'#131534')
 for(let v of [720,749,801,883,1020])line(-50,v,1980,v,3,'#141835')
 for(let j=0;j<8;j++)oval(960,762,760-j*19,166-j*4,'#767ac478',j%3===0?4:1)
 for(let i=0;i<75;i++){let a=i/75*tau;line(960+656*cos(a),762+143*sin(a),960+693*cos(a),762+151*sin(a),2,'#9198d8')}
 oval(420,765,140,19,'#050616c6');oval(1268,765,143,24,'#06051cb2')
 // a suspended faceted obsidian training crystal
 let rise=cos(t*3)*9-57*(dt>0?sin(cl(dt*1.8)*PI):0);
 g.save();g.translate(1270,552+rise);g.rotate(shake*.012);
 let edge=dt>0&&dt<.4?c:'#9589c1'
 for(let i=-1;i<=1;i+=2){poly([0,-147,86*i,11,0,148],i<0?'#211936':'#3f4275');poly([0,-147,i*47,5,i*86,11],i>0?'#7774ad':'#574875');poly([0,-147,86*i,11,0,148],edge,4)}
 poly([0,-56,-34,2,0,61,34,2],edge);poly([0,-31,-18,2,0,31,18,2],'#141937');glow(0,1,85,c+'77');g.restore()
 // Cloaked sentinel with articulated staff
 g.save();g.translate(430,621);g.rotate(-.09*sin(t*4));
 poly([-31,-96,-63,-32,-122,104,-174,125,-21,131,41,116,22,-59],'#070f25')
 poly([-48,-54,-77,7,-149,117,-91,94,-37,127,33,122,13,0],'#30417d');poly([-36,-45,-72,64,-140,122,-76,80,-39,118,42,129,9,-29],'#101631')
 line(-14,71,-48,141,30,'#080d20');line(0,70,38,141,31,'#080d20')
 poly([-71,-53,-43,-127,14,-144,48,-83,33,-38,-42,-26],'#373856');poly([-47,-53,-7,-120,31,-109,49,-69,18,-26],'#060921')
 line(-11,-73,24,-70,6,c);glow(14,-74,52,c);poly([-65,-27,-58,-51,61,-32,5,-1],c)
 let ax=141+35*sin(Math.min(1,t*1.1)*PI),ay=-64-45*sin(PI*P);
 line(-7,-19,ax,ay,27,'#0a132f');line(-4,-28,ax,ay-11,6,'#b1b6df')
 line(ax-50,ay+190,ax+36,ay-132,12,'#deb77d');disk(ax+36,ay-132,26,c);glow(ax+36,ay-132,123,c);g.restore()
 let power=dt<0?P:Math.max(0,1-dt*.8)
 g.save();g.globalCompositeOperation='lighter'
 if(dt<0){let u=ease(Math.max(0,t-.58)/.42),x=615+u*(q-615),y=431+u*120-112*sin(u*PI)
  for(let i=0;i<70;i++){let a=6*t+i*2.4,R=156*rand()*(1-P)+30;disk(x+cos(a)*R,y+sin(a)*R,rand()*5,c+'9f')}
  glow(x,y,105+P*192,c+'d9');disk(x,y,12+P*43,c)
  for(let i=0;i<4;i++)oval(x,y,54+i*16,20+i*12,c+'ad',3,t*(i+2))
  if(skill===0||skill===3)for(let j=0;j<50;j++){let k=ease((t-.58-rand()*.19)/.42);glow(615+(q-615)*k,431+120*k-112*sin(k*PI)+rand()*53-26,37,c+'8b')}
 }
 if(skill===2&&t>.61&&dt<.64){
  for(let j=0;j<6;j++){let p=[1241,0];for(let i=1;i<=21;i++)p.push(1270+sin(t*112+i*45+j)*(j<2?65:188)*sin(PI*i/21),i*27);poly(p,c+(j<2?'fc':'88'),j<2?9:2)}
  glow(1250,168,396,c+'77')
 }
 if(skill===1&&t>.6){for(let i=0;i<25;i++){let x=880+i*28,a=cl((t-.63-i*.013)*6)*(1-cl((dt-.68)*5)),h=(75+290*rand())*a,y=749+rand()*27,l=(x-1250)*.31
  poly([x-32,y,x+l,y-h,x+34,y],c+'94');poly([x-2,y,x+l,y-h,x+24,y-h*.14],'#bfedffbd')}}
 if(dt>=0){
 let l=1-Z;g.globalAlpha=l
 for(let j=0;j<(skill===3?6:skill===0?1:0);j++){let R=800*ease((dt-j*.054)/(skill===3?1:.632));if(R>0)oval(q,570,R,R*(skill===3?.74:.39),c+'96',Math.max(1,12*l-j))}
 for(let j=0;j<192;j++){let a=tau*rand(),v=100+rand()*785,dx=cos(a)*v,dy=sin(a)*v-240,x=q+dx*dt,y=552+dy*dt+(skill===3?35:430)*dt*dt,h=rand()*16+4
  if(y>835)continue;
  if(skill===0&&j<97)glow(q+dx*.52*dt,550+dy*.51*dt-120*dt,25+rand()*143,c+'94')
  if(skill===1)poly([x-h,y,x+h*cos(a+6*dt),y-2*h,x+2*h,y+h],j%4?c:'#c1e9ff');else line(x,y,x+dx*.04,y+dy*.04+14*dt,h*.22,j%3?c:'#ffeacd')
 }
 glow(q,551,45+430*power,c);glow(q,551,248*power,'#fff5bf');if(dt<.135)box(-20,-20,1960,1120,'#ffffff4f')
 }
 g.restore();g.restore()
 hud('星陨竞技场    /    '+names[skill],rev?(skill===3?'保留原声   ·   立体声':'调整后   ·   立体声'):'第一版   ·   立体声',c)
 for(let i=0;i<4;i++){let x=336+i*314,b=i===skill;box(x,918,291,101,b?tones[i]:'#192341',17);label((i+1)+'    '+names[i],x+145,986,47,b?'#0b1022':white,'center')}
}
