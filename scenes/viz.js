const tunes={
 keys:['钢琴','PIANO','#88e6fa','独奏  /  01'],
 violin:['小提琴','VIOLIN','#ffb875','独奏  /  02'],
 guitar:['电吉他','ELECTRIC GUITAR','#ff7c84','独奏  /  03'],
 guzheng:['古筝','GUZHENG','#76e5bb','独奏  /  04'],
 erhu:['二胡','ERHU','#e6abff','独奏  /  05'],
 east:['中西合奏','EAST  /  WEST','#91e5be','钢琴   +   古筝   +   大提琴'],
 jazz:['现场爵士','JAZZ QUARTET','#ffbf5e','萨克斯   +   钢琴   +   贝斯   +   鼓']}
function icon(id,c,t){
 g.save();g.scale(1.5,1.5);let a=ink
 if(['keys','east'].includes(id)){for(let i=0;i<10;i++){box(i*22-108,-68,21,135,a,3);box(i*22-106,-66,16,128,c,3)}
 for(let i of [1,2,4,5,6,8,9])box(i*22-115,-69,14,84,a,2)}
 if(id==='violin'){
  g.rotate(.53);for(let i of [-1,1]){
   g.save();g.scale(i,1);g.beginPath();g.moveTo(0,-31);g.bezierCurveTo(27,-31,41,-25,39,3);g.bezierCurveTo(16,4,16,43,46,42);g.bezierCurveTo(64,83,45,108,0,108);g.fillStyle=a;g.fill();g.restore()}
  box(-7,-114,14,171,a,4);disk(0,-110,10,a)
  for(let y of [-91,-78])box(-18,y,36,6,a)
  for(let i of [-1,1]){line(i*3,-40,i*6,95,2,c);line(i*19,13,i*16,45,4,c)}
  line(-107,18,106,42,5,c);line(-107,13,106,37,4,a)
 }
 if(id==='guitar'){
  g.rotate(.68);poly([-42,-8,-18,12,9,13,50,-12,38,51,69,93,-57,109,-43,43],a)
  box(-8,-110,17,175,a);poly([-9,-92,-11,-121,19,-141,9,-91],a);for(let j=0;j<10;j++)box(-9,-79+10*j,19,2,c)
  for(let y of [31,52,77])box(-21,y,42,6,c);disk(31,72,5,c)
 }
 if(id==='guzheng'){g.rotate(-.38);box(-128,-53,256,106,a,9);for(let i=0;i<11;i++){let y=i*9-45;line(-118,y,118,y,1.8,c);box(-82+i*15,y-5,7,10,c)}}
 if(id==='erhu'){g.rotate(.2);box(-16,-105,10,188,a);box(-22,-119,14,26,a,7);box(-46,-87,68,6,a);box(-46,-69,68,6,a);poly([-34,50,10,50,37,67,37,99,6,112,-38,112,-53,92,-53,62],a);oval(12,81,20,28,c,3);line(-4,-86,12,79,3,a);line(-116,18,116,45,5,a);line(-114,28,116,45,2,a)}
 if(id==='jazz'){g.save();g.rotate(-.25);g.strokeStyle=a;g.lineWidth=19;g.beginPath();g.moveTo(-82,-76);g.quadraticCurveTo(-17,-136,-21,-55);g.lineTo(-33,54);g.bezierCurveTo(-33,122,59,120,59,49);g.lineTo(59,-26);g.stroke();poly([8,-37,111,-37,67,55,44,55],a);oval(60,-37,52,13,a);oval(60,-37,39,6,c);for(let i=0;i<6;i++)disk(-14-i*2,-46+18*i,5,c);g.restore()}
 g.restore()
}
function viz(d,i){
 let [name,en,c,tag]=tunes[d.id],a=d.viz[i],t=i/30,p=i/d.n
 box(0,0,W,H,grad(0,H,'#081525','#142537','#08121d'));glow(495,518,950,c+'30')
 for(let k=0;k<4200;k++){let x=rand()*W,y=rand()*H;box(x,y,1.5,1.5,'#ffffff1f')}
 let X=496,Y=521;g.save();g.translate(X,Y)
 disk(12,24,381,'#00081498');disk(0,0,381,'#060b16');oval(0,0,377,377,c+'7e',3)
 for(let j=0;j<53;j++)oval(0,0,205+j*3.2,205+j*3.2,j%5?'#233343':'#2a4557',1)
 for(let j=0;j<270;j++){let v=tau*j/270,v2=v-t*.95;let alpha=.28*Math.pow(Math.max(0,cos(v2*3)),14);g.globalAlpha=alpha;line(214*cos(v),214*sin(v),367*cos(v),367*sin(v),6,'#a3d8f6')}
 g.globalAlpha=1;disk(0,0,211,c);oval(0,0,201,201,ink,3);let spin=t*.85
 disk(187*cos(spin),187*sin(spin),7,ink);disk(187*cos(spin+PI),187*sin(spin+PI),7,ink)
 icon(d.id==='east'?(t<5?'keys':t<12?'guzheng':'violin'):d.id,c,t)
 for(let j=0;j<96;j++){let v=j*tau/96,b=390+58*a[j%48];line(cos(v)*387,sin(v)*387,cos(v)*b,sin(v)*b,4,c+'c8')}
 g.restore()
 label('SOUND    /    '+en,1000,255,40,c,'left','Avenir Next')
 label(name,986,425,132,white);label(d.id==='east'?(t<5?'钢琴':t<12?'钢琴   +   古筝':tag):tag,1000,511,44,c)
 for(let j=0;j<48;j++){let h=5+184*a[j],x=1000+16.4*j;box(x,788-h,11,h,grad(583,805,c,c+'69'),4)}
 label('硅基视野     /     乐器试听',95,84,36,white);label('Codex   ·   Sound',1822,84,35,c,'right')
 let sec=j=>String(Math.floor(j)).padStart(2,'0');label('00:'+sec(t)+'   /   00:'+sec(d.n/30),1789,871,38,white,'right','Avenir Next')
 label('实测音频频谱',1000,869,35,'#abc1ce');box(88,977,1744,6,'#355164');box(88,977,p*1744,6,c);disk(88+1744*p,980,10,c)
}
