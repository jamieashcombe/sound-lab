const $ = id => document.getElementById(id)
const sections = [
  ['雨夜拾金','runner','点击画面下方的三个音层，比较脚步、雨声和配乐。第 4 秒有一声远雷。'],
  ['星陨竞技场','arc','按 1–4 触发技能，V 切换原版和调整版。星爆保留原声。'],
  ['乐器独奏','viz','听辨五件乐器。名称是提示词指定的目标，二胡听起来像什么？'],
  ['乐器合奏','viz','第 5 秒和第 12 秒是指定的换奏点。频谱取自整段混音，不是分轨。'],
  ['霓虹夜驰','race','戴上耳机听赛车从左向右掠过。第二版在第 6–9 秒增加隧道混响。'],
  ['咖啡馆','cafe','对白在第 18.7 秒进入。点选对白干声可拖动进度条，或直接试听片中对白选段。']
]
const audio = new Audio()
const pad = n => String(n).padStart(2,'0')
const duration = s => Math.floor(s/60)+':'+pad(Math.floor(s%60))
const pathFor = id => 'audio/'+id+'.wav'
const playerIcon = name => '<svg aria-hidden="true"><use href="#'+name+'"/></svg>'
const keys = Object.keys(library)
let section = 0, selected = '', frame = 0, rev = false
function display(t) {
  const id = selected
  seed = 7239
  g.save()
  switch(section) {
    case 0: {
      const mode = {play1:1,play2:2,play3:3}[id]
      runner(id==='coin'?1.5+t:t,mode||0)
      if(!mode){
        box(0,0,1920,145,'#071725')
        label('雨夜拾金   /   单听 · '+library[id].title,80,94,48)
        box(0,871,1920,209,'#071725')
        label('点击画面回到完整混音',960,988,51,ice,'center')
      }
      break
    }
    case 1: arc(t,Number(id.slice(-1)),id.startsWith('mod'));break
    case 2: case 3: {
      const data = spectra[id]
      viz({id,viz:data,n:data.length},Math.min(data.length-1,Math.floor(t*30)))
      break
    }
    case 4: race(t,id==='drive1');break
    case 5: cafe(t,id);break
  }
  g.restore()
}
function progress() {
  const length = library[selected].seconds
  const time = Math.min(audio.currentTime || 0,length)
  $('position').value = time/length*1000
  $('position').setAttribute('aria-valuetext',duration(time)+' / '+duration(length))
  $('clock').textContent = duration(time)+' / '+duration(length)
  $('fill').setAttribute('width',time/length*560)
  display(time)
}
function animate() {
  cancelAnimationFrame(frame)
  progress()
  if(!audio.paused && !audio.ended) frame = requestAnimationFrame(animate)
}
function reflect() {
  const playing = !audio.paused && !audio.ended
  $('start').innerHTML = playerIcon(playing?'pause':'play')
  $('start').setAttribute('aria-label',playing?'暂停':'播放')
  document.querySelectorAll('.row').forEach(row=>{
    const active = row.dataset.id===selected
    row.classList.toggle('selected',active)
    row.querySelector('button').setAttribute('aria-pressed',String(active))
    row.querySelector('.num').innerHTML = active && playing ? playerIcon('pause') : row.dataset.num
  })
}
function play() {
  $('problem').textContent=''
  audio.play().catch(e=>{
    if(e.name!=='AbortError') $('problem').textContent='无法播放，请检查网络或下载 WAV 后试听。'
  })
}
function toggle() {
  if(!audio.paused){audio.pause();return}
  if(audio.ended) audio.currentTime=0
  play()
}
function select(id, start=true) {
  if(!keys.includes(id)) return
  cancelAnimationFrame(frame)
  audio.pause()
  selected=id
  if(section===1&&id!=='cast3') rev=id.startsWith('mod')
  const item=library[id]
  audio.preload='metadata'
  audio.src=pathFor(id)
  $('save').href=pathFor(id)
  $('save').download=id+'.wav'
  $('track').textContent=item.title
  $('problem').textContent=''
  const bars=item.wave.map((v,i)=>{
    const height=Math.max(4,v*.64)
    return '<rect x="'+4*i+'" y="'+(32-height/2)+'" width="2.5" height="'+height+'" rx="1.25"/>'
  }).join('')
  $('wave').innerHTML='<defs><clipPath id="elapsed"><rect id="fill" height="64" width="0"/></clipPath><g id="bars">'+bars+'</g></defs><use href="#bars" fill="#52616f"/><use href="#bars" fill="#7cf1cd" clip-path="url(#elapsed)"/>'
  if(location.hash!=='#'+id) history.replaceState(null,'','#'+id)
  reflect()
  progress()
  if(!start){
    const preview=[1.24,1.13,1.5,3,3.05,0][section]
    if(preview<item.seconds) display(preview)
  } else play()
}
function choose(n,id=groups[n][0]){
  section=n
  const [name,file,hint]=sections[n]
  $('section').textContent=name
  $('total').textContent=pad(groups[n].length)+' 条音频'
  $('tip').textContent=hint
  $('sceneLink').href='https://github.com/jamieashcombe/sound-lab/blob/main/scenes/'+file+'.js'
  Array.from($('tabs').children).forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)))
  $('list').replaceChildren()
  groups[n].forEach((key,i)=>{
    const entry=library[key],row=document.createElement('div')
    row.className='row'
    row.dataset.id=key
    row.dataset.num=pad(i+1)
    row.innerHTML='<button><span class="num"></span><strong>'+entry.title+'</strong><time>'+duration(entry.seconds)+'</time></button><a href="'+pathFor(key)+'" download aria-label="下载'+entry.title+' WAV" title="下载 WAV · '+(entry.bytes/1048576).toFixed(2)+' MB">'+playerIcon('down')+'</a>'
    row.firstChild.onclick=()=>key===selected?toggle():select(key)
    $('list').append(row)
  })
  select(id,false)
}
sections.forEach(([name],n)=>{
  const button=document.createElement('button')
  button.innerHTML='<b>'+pad(n+1)+'</b>'+name
  button.onclick=()=>choose(n)
  $('tabs').append(button)
})
$('start').onclick=toggle
$('position').oninput=()=>{
  if(audio.readyState<1)return
  audio.currentTime=library[selected].seconds*Number($('position').value)/1000
  progress()
}
audio.onplaying=()=>{reflect();animate()}
audio.onpause=()=>{cancelAnimationFrame(frame);reflect()}
audio.onended=()=>{reflect();progress()}
audio.onerror=()=>{$('problem').textContent='音频加载失败，请重试或下载完整资源包。';reflect()}
function skill(i) {select((rev && i!==3?'mod':'cast')+i)}
canvas.onclick=e=>{
  const x=e.offsetX/canvas.clientWidth*1920, y=e.offsetY/canvas.clientHeight*1080
  if(section===0 && !selected.startsWith('play')) select('play3')
  else if(section===0 && y>=884 && x>=300 && x<1636) select('play'+(1+Math.floor((x-300)/446)))
  else if(section===1 && y>=900 && x>=336 && x<1592) skill(Math.floor((x-336)/314))
  else if(section===1 && y<155 && x>1320 && selected!=='cast3'){rev=!rev;skill(Number(selected.at(-1)))}
  else toggle()
}
document.addEventListener('keydown',e=>{
  if(e.repeat||e.altKey||e.ctrlKey||e.metaKey||e.target.matches('input'))return
  if(e.code==='Space' && !e.target.matches('button,a')){e.preventDefault();toggle()}
  if(section===1){
    if(/^[1-4]$/.test(e.key))skill(+e.key-1)
    if(e.key.toLowerCase()==='v' && selected!=='cast3'){rev=!rev;skill(Number(selected.at(-1)))}
  }
})
function openAnchor(){
  const id=location.hash.slice(1)
  const group=groups.findIndex(s=>s.includes(id))
  group===-1 ? choose(0):choose(group,id)
}
window.onhashchange=openAnchor
openAnchor()
