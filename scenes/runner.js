function runner(t,mode){
 let seed=9432;function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 const sp=540,hit=[1.5,3.5,5.5],floor=811,px=560;
 box(0,0,W,H,grad(0,780,'#101932','#3989a6'));glow(1170,351,475,'#73e4fd88');disk(1170,351,124,'#c6eeee');
 for(let row=0;row<3;row++){
   let x=-t*[26,62,117][row]-100;
   while(x< W){let w=90+Math.floor(rand()*180),y=193+rand()*253+row*99;
    box(x,y,w,860-y,['#327095','#1f4568','#0c2745'][row]);
    box(x+w*.33,y-22,w*.42,23,['#327095','#1f4568','#0c2745'][row]);
    line(x+32,y,x+32,y-44,4,'#204563');disk(x+32,y-44,4,'#fc987a');
    for(let j=12;j<w-22;j+=32)for(let k=y+20;k<802;k+=38){let u=rand();if(u<.43)box(x+j,k,19,10,u<.09?'#efa474ac':'#83f6ff45')}
    x+=w+8;
   }
 }
 for(let j=0;j<6;j++){let x=j*838-300-(t*265)%838;
   box(x,310,14,509,ink);line(x+7,310,x+250,310,16,ink);line(x+6,410,x+119,310,10,ink);
   box(x+147,309,102,8,'#ffdc8f'); glow(x+201,331,203,'#ffb04b89');
   box(x+7,456,84,172,'#197778',7);box(x+15,463,68,157,'#10354a',6);label('雨',x+49,525,48,ice,'center');label('港',x+49,590,48,ice,'center')
 }
 for(let j=0;j<10;j++)box(285*j-(t*sp)%285,694,9,119,ink);
 box(0,679,W,17,ink);box(0,680,W,3,'#93f2f4');box(0,745,W,7,ink);
 box(0,floor,W,269,grad(floor,1080,'#155071','#071121'));box(0,floor,W,5,ice);
 for(let j=0;j<220;j++){let y=floor+rand()*220;box(((rand()*2600-t*sp)%2600+2600)%2600-300,y,rand()*130,rand()*4,rand()<.8?'#73e2ff46':'#ffd88761')}
 if(mode>1)for(let j=0;j<520;j++){let x=(rand()*2200+2200-t*218)%2200,y=(rand()*1200+t*1080)%1200;line(x,y,x-5,y+26,2,'#bbebff45')}
 if(mode>1 && t>3.84&&t<4.14){let l=1-(t-3.84)/.3;g.save();g.globalAlpha=l;box(0,0,1920,810,'#acdcff50');poly([1420,0,1250,162,1310,164,1210,296,1264,298,1100,498],'#c4fcff',8);g.restore()}
 let jt=(t+1)%2, jump=jt<.8?4*(jt/.8)*(1-jt/.8):0, bob=sin(t*17)*4,py=720+bob-208*jump;g.save();g.translate(px,py);
 glow(-90,12,120,'#20d9ef88');for(let j=0;j<4;j++)box(-110+rand()*49-j*29,1+j*8,68,4,ice,2);
 box(-71,-20,131,71,ink,34);box(-59,-17,110,58,'#d3e0ec',25);box(-34,33,70,11,'#3ae5ec',5);
 line(-22,-73,-50,-119,8,ink);disk(-50,-119,12,'#fe8b4e');
 box(-75,-101,158,111,ink,40);box(-68,-95,145,98,'#ff704d',35);box(-51,-90,101,6,'#ffb899',3);
 box(-34,-78,113,69,ink,26);for(let x of [10,53])box(x,-62,12,34,ice,6);disk(-58,-43,20,ink);disk(-58,-43,11,'#ffbf51');
 for(let d of [-1,1]){let dx=d*42*cos(t*17),dy=jump?26:21+Math.max(0,d*26*sin(t*17));line(16*d,48,dx,49+dy,19,ink);box(dx-17,44+dy,51,24,ink,10);box(dx-14,45+dy,45,14,ice,7)}g.restore();box(px-47,815,105,8,'#6bfffe',4);
 for(let time of hit){let d=t-time,x=px+84-d*sp,y=490;
   if(d<0){glow(x,y,119,'#ffab2799');disk(x,y,50,'#ab581d');disk(x,y-5,47,gold);disk(x,y-5,36,'#e59728');disk(x,y-5,29,gold);box(x-6,y-23,12,36,'#fff6b4',5)}
   else if(d<.56){g.save();g.globalAlpha=1-d/.56;let X=px+84;glow(X,y,149,'#ffdc57');for(let k=0;k<13;k++){let a=k*tau/13,R=40+260*d;line(X+R*Math.cos(a),y+R*Math.sin(a),X+(R+31)*Math.cos(a),y+(R+31)*Math.sin(a),8,gold)}label('+1',X+90,y-70-180*d,78,gold);g.restore()}
 }

 hud('雨夜拾金   /   0'+mode,['静音原画','跑跳  +  拾取','再加雨声和远雷','完整混音'][mode]);
 for(let j=0;j<3;j++){disk(1524+86*j,708,32,'#071725');disk(1524+86*j,708,24,j<hit.filter(h=>h<=t).length?gold:'#41627b')}
 label(hit.filter(h=>h<=t).length+' / 3',1861,727,52,white,'right','Avenir Next');
 for(let j=0;j<3;j++){let x=301+j*446;box(x,912,414,86,j<mode?'#10435ddf':'#10182fdd',18);disk(x+54,956,9,j<mode?ice:'#566580');label(['跑跳和金币','雨声和雷声','背景音乐'][j],x+235,972,40,j<mode?white:'#8392a7','center')}
}
