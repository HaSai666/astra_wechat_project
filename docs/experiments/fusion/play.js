'use strict'
const $=id=>document.getElementById(id)
const paths={...hubIcons,
  book:'M12 6Q7 2 2 5v15q5-3 10 0 5-3 10 0V5Q17 2 12 6v14',
  target:'M12 20a8 8 0 1 1 .01 0M12 1v5m0 12v5M1 12h5m12 0h5m-11 0h.1',
  swap:'M3 8h17l-5-5M21 16H4l5 5',
  go:'M2 4l7 8-7 8M13 4l7 8-7 8',
  right:'M8 5l7 7-7 7',
  next:'M3 12h18m-6-6 6 6-6 6',
  heart:'M12 21 3 12C-2 4 7 0 12 6 17 0 26 4 21 12Z',
  info:'M12 21a9 9 0 1 1 .01 0M9 9a3 3 0 1 1 4 3l-1 1v.5M12 17v.01',
  skull:'M8 21v-3l-5-3V8l4-5h10l4 5v7l-5 3v3ZM8 10l1 2m7-2-1 2m-3 6v3',
  pause:'M8 5v14M16 5v14',
  sound:'M4 9h4l5-5v16l-5-5H4ZM17 9q3 3 0 6m3-10q6 7 0 14',
  mute:'M3 9h4l5-5v16l-5-5H3ZM16 10l5 5m-5 0 5-5',
  bolt:'M13 2 3 14h8l-1 8 11-13h-9Z',
  bomb:'M11 22a8 8 0 1 1 .1 0M16 8l3-3m2-3v1m0 4h1M6 13l2-2',
  size:'M8 3H3v5m0-5 7 7M16 3h5v5m0-5-7 7M3 16v5h5m-5 0 7-7m11 2v5h-5m5 0-7-7',
  saw:'M12 2 14 5 19 4 18 9 22 13 18 15 19 20 14 19 10 22 8 18 3 18 5 13 2 9 7 8 8 3ZM12 15a3 3 0 1 1 .01 0',
  hole:'M21 12a9 9 0 1 1-9-9 7 7 0 1 1-7 7M12 14a2 2 0 1 1 .01 0',
  cold:'M12 2v20M3 7l18 10M3 17 21 7M9 3l3 3 3-3M9 21l3-3 3 3M3 10l3-2-1-3M21 14l-3 2 1 3',
  bot:'M4 6h16v14H4ZM12 2v4m-4 6v2m8-2v2M1 11v5m22-5v5',
  triple:'M12 21V3l-3 4m3-4 3 4m-3 14-9-10v5m0-5h5m4 10 9-10v5m0-5h-5',
  close:'M5 5l14 14M5 19 19 5',
  refresh:'M20 8a9 9 0 1 0 0 8M20 3v6h-6'
}
function icon(key){
  return '<svg viewBox="0 0 24 24" aria-hidden="true" fill="'+(key==='heart'?'currentColor':'none')+'" stroke="currentColor" stroke-width="'+(['pause','go','swap'].includes(key)?3.6:2.3)+'" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[key]+'"/></svg>'
}
document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon))
const mobile=matchMedia('(pointer:coarse)').matches
const painter=arenaPainter($('arena'))
const down=new Set()
let game=null, pair=vault.pair, modal='', slot=0, joy=null, last=0, frame=0, editing=''
let waitForChoice=0, lastHUD='', resumeMenu=false, endTime=0
function refreshSound(){
  document.querySelectorAll('[data-action=sound]').forEach(btn=>btn.innerHTML=icon(sound.enabled?'sound':'mute')+(btn.closest('.funds')?'':sound.enabled?'音效开':'音效关'))
}
function gunImage(id){return '<img draggable="false" src="'+weaponArt[id]+'" alt="'+GUNS[id][0]+'">'}
function loadTitle(){
  updateLobby()
  for(const [i,id] of ['first','second'].entries()){
    const [name,col]=GUNS[pair[i]]
    $(id).style.cssText='--accent:'+col+';--bg:'+col+'4a'
    $(id).innerHTML='<label>'+(i?'副武器':'主武器')+'</label>'+gunImage(pair[i])+'<em>'+starInfo(vault.weapons[pair[i]])+'</em><b>'+name+icon('right')+'</b>'
  }
  $('recipe').innerHTML='<strong>'+COMBOS[pair][0]+'</strong><span>'+COMBOS[pair][1]+'</span>'
  refreshSound()
}
function btn(act,label,css='alt'){
  return '<button class="'+css+'" data-action="'+act+'">'+label+'</button>'
}
const closeBtn=btn('close',icon('close'),'close')
function resetInput(){joy=null; down.clear()}
function openPanel(key,title,body,closable=true){
  resetInput();modal=key;$('panel').dataset.screen=key
  $('panel').innerHTML=(closable?closeBtn:'')+'<h2>'+title+'</h2>'+body
  $('panel').setAttribute('aria-label',title)
  $('veil').hidden=false;$('panel').scrollTop=0
  $('panel').querySelector('.close')?.setAttribute('aria-label','关闭')
  refreshSound()
}
function hidePanel(){
  $('veil').hidden=true;modal='';last=performance.now();resetInput()
}
function closePanel(){
  if(['pick','end','trained'].includes(modal))return
  if(modal==='ranks'||modal==='ascend'){library();return}
  if(resumeMenu){pause();return}
  hidePanel()
}
function tips(){
  openPanel('help','怎么玩？',
    '<div class="tip"><b>01　活下来。</b> 自动瞄准最近的怪物，走位捡绿色补给。击败首领以解锁新章节。</div>'+
    '<div class="tip"><b>02　对调主副。</b> 主武器决定怎么发射，副武器决定打出什么。轻点战场随时互换，点底部枪械可以改装。</div>'+
    '<div class="tip"><b>03　接上芯片。</b> 命中时每秒最多触发一条连锁。下一级会在上一级打中的位置生效，每步最多分出三路。点底部芯片调整顺序。火力强化不占芯片槽。</div>'+
    '<div class="tip"><b>04　操作。</b> 拖动走位，轻点互换。电脑也可以用 WASD 或方向键移动，空格互换，Esc 暂停。</div>'+
    '<div class="tip"><b>05　看雷达。</b> 青点是你，红点是敌人，绿点能回血，黄方块是补给箱。靠近即可拾取。护盾挡伤害，急速加快开火，磁铁吸来散落的物资。</div>'+
    '<div class="tip"><b>06　成长。</b> 金币和合金强化两把枪的总伤害，图纸解锁主位能力。开战满 5 秒后，胜败结算或无尽撤离都会带回拾取资源。中途退出、训练和试枪没有奖励。</div>'+
    '<p>进度自动保存在当前浏览器和地址下。清除网站数据会丢失进度。</p>'+btn('close','知道了','primary'))
}
function chipLine(ids){
  return [0,1,2].map(index=>{
    const m=CHIPS[ids[index]]
    return m?'<i class="on" style="color:'+m[3]+'">'+icon(m[2])+'</i>':'<i></i>'
  }).join(icon('next'))
}
function armory(pos){
  slot=pos
  const options=Career.ids.filter(k=>game?.practice||vault.weapons[k].owned).map(k=>{
    const next=replaceGun(editing,pos,k)
    const [name,color]=GUNS[k]
    const flag=editing[pos]===k?'使用中':editing.includes(k)?'互换':vault.weapons[k].owned?starInfo(vault.weapons[k]):'试用'
    return '<button class="choice" data-gun="'+k+'" style="--hue:'+color+';--tint:'+color+'36">'+gunImage(k)+'<div><b>'+name+'</b><small>'+COMBOS[next][1]+'</small></div><em>'+flag+'</em></button>'
  }).join('')
  openPanel('guns',pos?'更换副武器':'更换主武器',
    '<p>搭配'+(pos?'主武器':'副武器')+' · '+GUNS[editing[1-pos]][0]+'</p>'+options+
    btn('other',pos?'改装主武器':'改装副武器'))
}
function replaceGun(input,pos,k){
  if(input.includes(k))return input[pos]===k?input:input[1]+input[0]
  return pos?input[0]+k:k+input[1]
}
function card(m,action,extra=''){
  const [name,desc,key,col]=CHIPS[m]||MODS[m]
  return '<button class="choice" style="--hue:'+col+';--tint:'+col+'39" '+action+'><i>'+icon(key)+'</i><div><b>'+name+'</b><small>'+desc+'</small></div>'+extra+'</button>'
}
function chips(){
  const ids=game.chips
  if(game.practice){
    const list=Object.keys(CHIPS).map(m=>{
      const [name,desc,key,color]=CHIPS[m]
      const index=ids.indexOf(m)
      const pick=index>=0?'<button class="remove" data-remove="'+index+'" aria-label="卸下'+name+'">'+icon('close')+'</button>':''
      return '<div class="part" style="--hue:'+color+'">'+
        '<button data-fit="'+m+'"><i>'+icon(key)+'</i><div><b>'+name+'</b><small>'+desc+'</small></div><em>'+(index<0?(ids.length<3?'接入':'换末位'):(index?'置顶':'起点'))+'</em></button>'+pick+'</div>'
    }).join('')
    openPanel('chips','自由装配','<div class="chipline">'+chipLine(ids)+'</div><p>最多三枚 · 点已装芯片置顶，点 × 卸下</p>'+list+
      '<div class="row">'+(ids.length>1?btn('reverseChain',icon('swap')+'反转连锁'):'')+btn('close','继续试枪')+'</div>')
    return
  }
  const hint=ids.length>1?'点任意芯片把它移到最前面，改变触发顺序':ids.length?'第 '+game.schedule[1]+' 秒可接入第二枚芯片':'第 '+game.schedule[0]+' 秒可接入第一枚芯片'
  openPanel('chips','芯片连锁','<div class="chipline">'+chipLine(ids)+'</div><p>'+hint+'</p>'+
    ids.map((m,i)=>card(m,'data-move="'+i+'"','<em>'+(i?'置顶':'起点')+'</em>')).join('')+
    '<div class="smalltext">武器命中后依次触发，每秒最多启动一次。<br>每级最多传到三个落点，没打中时在原地继续。</div>'+
    (ids.length>1?btn('reverseChain',icon('swap')+'反转整条连锁'):'')+btn('close','继续战斗','primary'))
}
function choices(){
  const chip=game.chipRound
  const title=chip?'接入第 '+(game.chips.length+1)+' 枚芯片':'火力强化'
  const note=chip?(game.chips.length?'接在「'+CHIPS[game.chips.at(-1)][0]+'」之后，战中可以换序':'第一格由武器命中触发，后两格接着生效'):'本局持续生效，不占用下方三个芯片槽'
  const reroll=game.redeals&&(!chip||game.chips.length<2)
  openPanel('pick',title,'<p>'+note+'</p>'+game.offers.map(m=>card(m,'data-pick="'+m+'"')).join('')+
    (reroll?btn('reroll',icon('refresh')+'刷新 · 本局剩 '+game.redeals+' 次'):'')+'<div class="smalltext">选定后回复 10 点生命，获得 1 秒保护</div>',false)
  waitForChoice=performance.now()+220
}
function stats(){
  return '<div class="row stat"><div>坚持<strong>'+timer(game.t)+'</strong></div><div>击败<strong>'+game.kills+'</strong></div><div>最高连击<strong>'+game.best+'</strong></div></div>'
}
function listMods(){
  return '<p>'+COMBOS[game.combo][0]+'　·　互换 '+game.swaps+' 次</p>'+
    (game.chips.length?'<p>'+game.chips.map(m=>CHIPS[m][0]).join(' → ')+'</p>':'')+
    (game.mods.size?'<p>'+[...game.mods].map(m=>MODS[m][0]).join('　')+'</p>':'')
}
function pause(){
  if(!game||game.status!=='play')return
  resumeMenu=false
  if(game.tutorial){
    openPanel('pause','训练暂停','<p>'+lessons[game.lesson][0]+'</p>'+btn('close','继续训练','primary')+btn('training','重新训练')+btn('home','返回大厅'))
    return
  }
  if(game.practice){
    const trial=trialGun?'满星试枪':'自由试枪'
    const id=game.combo[0]
    const branches=trialGun?'<div class="row routes">'+Career.paths[id].map(([label],i)=>'<button data-trial="'+i+'" class="'+(game.branch===i?'active':'')+'">'+label+'</button>').join('')+'</div><p>'+Career.paths[id][game.branch][1]+'</p>':''
    openPanel('pause',trial,stats()+listMods()+branches+
      btn('close','继续试枪','primary')+'<div class="row">'+btn('sound','')+btn('help','玩法')+'</div>'+
      '<div class="row">'+btn('home','返回大厅')+(Career.pairOK(vault,game.combo)?btn('new','开始挑战'):btn('trialLab','前往研发'))+'</div>')
    return
  }
  openPanel('pause',game.scene.name,stats()+listMods()+
    '<p>本局拾取　金币 +'+game.found.gold+'　合金 +'+game.found.metal+'</p><p>雷达　<span style="color:#ff6978">● 敌人</span>　<span style="color:#ffe751">■ 补给箱</span>　<span style="color:#85ff79">● 回复</span>　<span style="color:#64f4ff">● 自己</span></p>'+
    (game.endless&&game.t>=5?btn('bank','带回补给并撤离'):'')+btn('close','继续战斗','primary')+
    '<div class="row">'+btn('sound','')+btn('help','玩法')+'</div><div class="row">'+btn('retry','同局重试')+btn('exit','返回首页')+'</div>')
}
function timer(t){return [Math.floor(t/60),Math.floor(t%60)].map(n=>String(n).padStart(2,'0')).join(':')}
function hud(){
  const g=game, c=g.combo, boss=g.boss
  if(g.tutorial&&g.lesson===2&&g.picked)advance('arena')
  const mark=c+g.chips.join('')+(g.tutorial?g.lesson:'')
  if(lastHUD!==mark){hudParts(g);lastHUD=mark}
  $('links').querySelectorAll('i').forEach((el,i)=>el.classList.toggle('lit',g.lit[i]>0))
  $('health').classList.toggle('infinite',g.practice)
  $('hpMax').textContent=' / '+g.maxHp
  $('hp').textContent=g.practice?'无敌':g.player.hp
  $('life').style.width=(g.player.hp*100/g.maxHp)+'%'
  $('life').style.filter=g.player.hp<=30?'hue-rotate(234deg)':''
  $('kills').textContent=g.kills
  $('timer').textContent=g.tutorial?'新手训练':g.practice?(trialGun?'满星试枪':'试枪场'):boss?'首领 '+Math.max(0,Math.ceil(boss.hp/boss.max*100))+'%':timer(g.t)
  $('timer').style.color=boss?'#ff668b':''
  $('progress').style.width=(g.tutorial?(g.lesson+1)/8:g.practice?clamp(1-g.linkCd/1.02,0,1):boss?Math.max(0,boss.hp/boss.max):g.t/g.bossAt)*100+'%'
  $('progress').style.background=boss?'#ff5277':''
  $('swap').disabled=g.lock>0||(g.tutorial&&g.lesson!==1)
  $('loadout').disabled=g.lock>0||(g.tutorial&&g.lesson!==0)
  $('links').disabled=g.tutorial&&(g.lesson<3||g.lesson>6)
  $('swap').classList.toggle('charged',g.mods.has('pulse')&&g.nuke<=0)
  $('announcement').hidden=!g.toast
  if(g.toast){
    $('announcement').textContent=g.toast.text;$('announcement').style.color=g.toast.color
    $('announcement').style.opacity=Math.min(1,g.toast.time*4)
  }
  let guide=''
  if(g.tutorial)guide=''
  else if(g.t<5)guide=mobile?'按住拖动走位 · 轻点战场互换':'拖动或 WASD 走位 · 空格互换'
  else if(g.practice){if(g.t<12)guide=trialGun?'暂停可试用三星改装分支':'点下方芯片，试试反转连锁  ↓'}
  else if(g.t<9)guide='雷达 · 红点是敌人，黄格是补给箱'
  else if(g.t>g.schedule[1]&&g.t<g.schedule[1]+4)guide='点下方芯片，试着反转连锁  ↓'
  else if(!g.boss&&g.t>g.bossAt-5)guide=Career.stages[g.chamber].boss+' · '+Math.ceil(g.bossAt-g.t)+' 秒后抵达'
  $('guide').hidden=!guide;$('guide').textContent=guide
}
function tick(now){
  if(!game)return
  const dt=Math.max(0,Math.min(.065,(now-last)/1000))
  last=now
  if(!modal){
    let mx=joy?.dx||0,my=joy?.dy||0
    if(down.has('a')||down.has('arrowleft'))mx--
    if(down.has('d')||down.has('arrowright'))mx++
    if(down.has('w')||down.has('arrowup'))my--
    if(down.has('s')||down.has('arrowdown'))my++
    if(game.status==='won'||game.status==='lost'){game.effects(dt);endTime+=dt}
    const n=Math.ceil(dt*60)
    for(let i=0;i<n;i++)game.step(dt/n,mx,my)
    painter.draw(game,joy?.moved?joy:null)
    hud()
    if(game.status==='pick')choices()
    if(game.status==='won'||game.status==='lost')settleGame()
    if(endTime>.54)finishPanel()
  }
  frame=requestAnimationFrame(tick)
}
function start(combo=pair,seed=Math.floor(Math.random()*4294967296),practice=false,tutorial=false){
  clearCoach()
  if(!practice){
    trialGun=''
    if(!Career.pairOK(vault,combo))combo=vault.pair
  }
  cancelAnimationFrame(frame);hidePanel();resumeMenu=false
  $('home').hidden=true;$('play').hidden=false
  lastHUD='';endTime=0; const setup=settings(practice)
  if(tutorial)Object.assign(setup,{tutorial:true,weapons:{},talents:[0,0,0]})
  game=new Arena(seed,combo,painter.resize(setup.stage,practice),sound.play,practice,setup)
  if(!practice)game.message(game.scene.name,game.scene.color,1.6)
  else if(trialGun)game.message('满星试用 · '+GUNS[trialGun][0],GUNS[trialGun][1],1.6)
  sound.play('swap');last=performance.now();frame=requestAnimationFrame(tick)
}
function home(){
  clearCoach()
  pair=!game.practice&&Career.pairOK(vault,game.combo)?game.combo:vault.pair;trialGun=''
  cancelAnimationFrame(frame);game=null;resumeMenu=false;hidePanel()
  $('home').hidden=false;$('play').hidden=true;persistPair()
}
function action(key){
  switch(key){
    case 'training':startTraining();break
    case 'direct':vault.trained=true;save();start(pair);break
    case 'lesson':advance(lessons[game.lesson][3]);break
    case 'leaveClass':home();break
    case 'close':closePanel();break
    case 'sound':sound.toggle();refreshSound();break
    case 'help':resumeMenu=modal==='pause';tips();break
    case 'home':home();break
    case 'exit':openPanel('exit','结束本局？','<p>当前进度会清空</p>'+btn('home','结束并返回')+btn('close','继续战斗','primary'),false);break
    case 'new':start(game.combo);break
    case 'retry':vault.stage=game.stage;save();start(game.startCombo,game.seed);break
    case 'forward':start(game.combo);break
    case 'bank':game.status='banked';settleGame();finishPanel();break
    case 'collect':home();loot();break
    case 'refund':vault.talents=[0,0,0];save();updateLobby();talents();break
    case 'trialLab':home();lab();break
    case 'researchPage':lab();break
    case 'backGun':library();break
    case 'nextBox':loot();break
    case 'reroll':game.deal(true);choices();break
    case 'other':armory(1-slot);break
    case 'reverseChain':game.chips.reverse();sound.play('swap');chips();break
  }
}
document.addEventListener('pointerdown',sound.wake,{passive:true})
document.addEventListener('click',e=>{
  const b=e.target.closest('button')
  if(!b||b.disabled||modal&&!b.closest('#panel')||game&&!modal&&game.status!=='play')return
  const d=b.dataset
  if(d.action)return action(d.action)
  if(!game&&hubClick(d))return
  if(d.trial!==undefined){
    game.weapons[game.combo[0]].branch=Number(d.trial)
    game.refreshGun(game.combo);sound.play('swap');pause();return
  }
  if(d.pick){
    if(performance.now()<waitForChoice)return
    game.choose(d.pick);hidePanel();return
  }
  if(d.remove!==undefined){game.chips.splice(Number(d.remove),1);sound.play('swap');chips();return}
  if(d.fit){
    const ids=game.chips,i=ids.indexOf(d.fit)
    if(i>=0)game.moveChip(i,0)
    else{ids[Math.min(2,ids.length)]=d.fit;sound.play('swap')}
    chips();return
  }
  if(d.move!==undefined){game.moveChip(Number(d.move),0);chips();return}
  if(d.gun){
    const next=replaceGun(editing,slot,d.gun)
    if(game)game.setCombo(next)
    else {pair=next;persistPair();sound.play('swap')}
    hidePanel();return
  }
  switch(b.id){
    case 'go':if(!vault.trained&&!vault.runs)offerTraining();else start();break
    case 'practice':start(pair,undefined,true);break
    case 'first':case 'second':editing=pair;armory(b.id==='first'?0:1);break
    case 'reverse':pair=pair[1]+pair[0];persistPair();sound.play('swap');break
    case 'pause':pause();break
    case 'loadout':if(game.tutorial)return advance('loadout');editing=game.combo;armory(0);break
    case 'links':if(game.tutorial)return advance('links');chips();break
    case 'swap':swapNow();break
  }
})
document.addEventListener('keydown',e=>{
  sound.wake()
  const k=e.key.toLowerCase()
  if(k==='escape'&&!e.repeat){
    if(modal)closePanel()
    else if(game)pause()
    return
  }
  if(modal||!game)return
  if(k===' '||k.startsWith('arrow'))e.preventDefault()
  if(k===' '&&!e.repeat)swapNow()
  down.add(k)
})
document.addEventListener('keyup',e=>down.delete(e.key.toLowerCase()))
const canvas=$('arena')
function point(e){
  const box=canvas.getBoundingClientRect()
  return {x:(e.clientX-box.left)*420/box.width,y:(e.clientY-box.top)*420/box.width}
}
canvas.addEventListener('pointerdown',e=>{
  if(joy||modal||!game||game.status!=='play'||e.button!==0)return
  canvas.setPointerCapture(e.pointerId)
  joy={...point(e),id:e.pointerId,moved:false,dx:0,dy:0,start:performance.now()}
})
canvas.addEventListener('pointermove',e=>{
  if(!joy||joy.id!==e.pointerId)return
  const p=point(e),dx=p.x-joy.x,dy=p.y-joy.y
  const d=Math.hypot(dx,dy)
  if(d<5&&!joy.moved)return
  joy.moved=true; joy.dx=dx/Math.max(32,d);joy.dy=dy/Math.max(32,d)
  if(d>55){joy.x=p.x-joy.dx*55;joy.y=p.y-joy.dy*55}
})
canvas.addEventListener('pointerup',e=>{
  if(joy?.id!==e.pointerId)return
  if(!joy.moved&&performance.now()-joy.start<350)swapNow()
  joy=null
})
canvas.addEventListener('lostpointercapture',e=>{if(joy?.id===e.pointerId)joy=null})
function background(){resetInput();if(game&&!modal)pause()}
window.addEventListener('blur',background)
document.addEventListener('visibilitychange',()=>{if(document.hidden)background()})
window.addEventListener('resize',()=>{
  if(game&&canvas.clientWidth&&canvas.clientHeight){
    game.resize(painter.resize(game.stage,game.practice));painter.draw(game,null);resetInput()
  }
})
loadTitle()
if(storageError)notice('无法读取本地存档，当前进度仅在本次打开时保留')
