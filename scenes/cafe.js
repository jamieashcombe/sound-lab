// Map each stem to picture time. A viewer needs no third-party footage.
function cafe(time,id) {
  const offset = { espresso:2, milk:13, voice:17 }[id] || 0
  const t = time + offset
  const layers = [
    ['店内环境',0,24,'#74e9ca','room'],
    ['咖啡机',2,13,'#fdaf79','espresso'],
    ['倒奶',13,20,'#ffdc99','milk'],
    ['两句对白',18.72,23,'#c0abff','dialogue'],
    ['配乐',0,24,'#7ecfff','cafeBed']
  ]
  const audible = {cafeFX:3,'fx-clean':3,cafeVoice:4,voice:4,'full-clean':5}[id]
  box(0,0,W,H,grad(0,H,'#161627','#271f28','#111721'))
  hud('咖啡馆    /    声音分层','时间轴示意   ·   24 秒','#ffcf9f')
  const x = 424, unit = 56
  for(let n=0;n<=24;n+=4){
    line(x+n*unit,238,x+n*unit,853,2,'#ffffff21')
    label(n+'s',x+n*unit,213,39,'#b3b6c3','center')
  }
  layers.forEach(([name,a,b,tint,k],j)=>{
    const y = 266+118*j
    const enabled = audible ? j<audible : id===k
    const active = t>=a && t<b && enabled
    g.globalAlpha = enabled?1:.24
    label(name,95,y+59,47,active?tint:white)
    box(x+unit*a,y,unit*(b-a),86,tint+'30',15)
    const peaks=library[k].wave
    const bars=Math.floor((b-a)*unit/10)
    for(let i=0;i<bars;i++){
      const at=a+(b-a)*i/bars
      const idx=Math.floor((k==='dialogue'?at/24:i/bars)*peaks.length)
      const height=5+.63*peaks[idx]
      box(x+unit*a+10*i+5,y+43-height/2,6,height,at<=t?tint:tint+'77',3)
    }
    g.globalAlpha=1
  })
  line(x+t*unit,238,x+t*unit,859,6,white)
  disk(x+t*unit,238,10,white)
  const words=t<18.7?'':t<20.74?'One latte, ready to go.':t<20.98?'':t<22.83?'Thanks! Smells great.':''
  const caption = (audible>=4 || id==='dialogue') && words
  label(caption || '00:'+t.toFixed(1).padStart(4,'0')+'   /   00:24.0',960,985,55,'#ffdc99','center')
}
