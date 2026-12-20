'use strict'
const hubIcons={
  tool:'M21 4a6 6 0 0 1-7 8L6 21a2.5 2.5 0 1 1-3-4l9-8a6 6 0 0 1 7-7l-4 4 2 2Z',
  tree:'M12 2l4 4-4 4-4-4ZM12 10v4H5v3m7-3h7v3M2 17h6v5H2Zm14 0h6v5h-6Z',
  flask:'M8 2h8m-6 1v7L3 20q0 2 2 2h14q2 0 2-2L14 10V3M7 15h10m-6 3h.5',
  chest:'M2 10V6l3-3h14l3 3v14H2zm0 0h8m4 0h8m-12-1h4v5h-4Zm-4-6v7m12-7v7M6 14v5m12-5v5',
  lock:'M4 10h16v11H4ZM7 10V7a5 5 0 1 1 10 0v3M12 14v3',
  check:'M3 12l6 6L21 5',
  star:'M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z',
  plan:'M5 4h14v16H5ZM8 8h8m-8 4h5m-5 4h3',
  coin:'M12 22a10 10 0 1 1 .01 0M12 6l5 6-5 6-5-6Z',
  metal:'M2 15l4-8 12-4 4 10-13 6-7-4ZM6 7l6 3 6-7M9 19l3-9'
}
let vault=Career.fresh(),storageError=false, noticeTimeout, selectedGun='s',trialGun=''
try{vault=Career.decode(localStorage.getItem(Career.key))}catch{storageError=true}
const bossArt=chiefs.map(x=>x[0].toDataURL())
function save(){
  if(!storageError)try{localStorage.setItem(Career.key,JSON.stringify(vault))}catch{storageError=true}
  if(storageError)notice('本地存档不可用，进度仅在本次打开时保留')
}
function notice(text){
  clearTimeout(noticeTimeout)
  $('notice').textContent=text;$('notice').hidden=false
  noticeTimeout=setTimeout(()=>$('notice').hidden=true,2100)
}
function funds(){
  return '<span class="money">'+icon('coin')+vault.gold+'</span><span class="alloy">'+icon('metal')+vault.metal+'</span>'
}
function bossIcon(i){
  return '<img class="chief" src="'+bossArt[i%3]+'" alt="">'
}
function chapterName(i){
  return i===3?'∞ 无尽模式':'第 '+['一','二','三'][i]+' 章'
}
function badge(id,n){
  const b=document.querySelector('[data-hub="'+id+'"]')
  if(n)b.dataset.count=n
  else delete b.dataset.count
}
function updateLobby(){
  const i=vault.stage, s=Career.stages[i]
  $('wallet').innerHTML=funds()
  $('chapter').style.setProperty('--tone',s.color)
  $('chapter').innerHTML=bossIcon(i)+'<div><small>'+chapterName(i)+(i<vault.cleared?' · 已通关':'')+'</small><strong>'+s.name+'</strong></div><span>选择章节 '+icon('right')+'</span>'
  badge('library',Career.ids.filter(k=>Career.ready(vault,k)).length)
  badge('talent',Career.points(vault))
  badge('lab',Career.ids.filter(k=>Career.researchable(vault,k)).length)
  badge('loot',vault.boxes.length)
}
function starInfo(w){
  return 'Lv.'+w.level+' <span class="stars">★'+w.star+'</span>'
}
function stages(){
  const items=Career.stages.map((s,i)=>{
    const ok=Career.canPlay(vault,i)
    const status=ok?(i===vault.stage?'出战中':i<vault.cleared?'已通关':'选择'):icon('lock')
    const note=ok?s.desc:'通关'+chapterName(i===3?0:i-1)+'后解锁'
    return '<button class="choice mission '+(vault.stage===i?'selected':'')+'" data-stage="'+i+'" '+(ok?'':'disabled')+' style="--hue:'+s.color+';--tint:'+s.color+'3b">'+bossIcon(i)+
      '<div><b>'+chapterName(i)+' · '+s.name+'</b><small>'+s.boss+' · '+s.at+' 秒<br>'+note+'</small></div><em>'+status+'</em></button>'
  }).join('')
  openPanel('stages','作战地图',items+'<div class="smalltext">首通获得自选图纸和天赋点 · 无尽纪录 '+timer(vault.record)+'</div>')
}
function sparks(){
  return Array.from({length:24},(_,i)=>`<u style="--angle:${i*15}deg;--distance:${60+(i*37)%112}px;--delay:${i%5*.036}s"></u>`).join('')
}
function stars(n){
  return '<div class="starRow" aria-label="'+n+' 星">'+Array.from({length:5},(_,i)=>
    `<i class="${i<n?'filled ':''}${i===n-1?'newStar':''}">${icon('star')}</i>`).join('')+'</div>'
}
function forgeArt(id){
  const w=vault.weapons[id],[name,col]=GUNS[id]
  const slot=pair.indexOf(id)
  const status=w.owned?(slot===-1?'已入库':slot?'副武器':'主武器'):'待研发'
  return `<div class="forgeArt" style="--tone:${col}">
    <div class="reactor"></div><div class="sun"></div>
    <div class="rackTitle"><strong>${name}</strong><span>${Career.quality[id]} · ${status}</span></div>
    <div class="rackGun">${gunImage(id)}</div>
    <div class="rackStats"><b>Lv.${w.level}</b>${stars(w.star)}<b>伤害 +${(w.level-1)*3}%</b></div></div>`
}
function library(id=selectedGun){
  selectedGun=id
  const w=vault.weapons[id],desc=GUNS[id][2]
  const guns=Career.ids.map(k=>{
    const v=vault.weapons[k]
    return `<button class="gunTile ${k===id?'active':''}" aria-label="${GUNS[k][0]}" style="--tone:${GUNS[k][1]}" data-view="${k}">
      ${gunImage(k)}${v.owned?'<span>★'+v.star+'</span>':icon('lock')}${Career.ready(vault,k)?'<u></u>':''}</button>`
  }).join('')
  const cost=Career.cost(w), pending=Career.costs[w.star]
  const level=cost?`<button data-buy="level" ${vault.gold<cost.gold||vault.metal<cost.metal?'disabled':''}>
    <b>强化　Lv.${w.level} → ${w.level+1}</b>
    <small>${icon('coin')}${cost.gold}　${icon('metal')}${cost.metal}</small></button>`:'<button disabled>等级已满</button>'
  const star=pending?`<button data-buy="star" ${Career.ready(vault,id)?'':'disabled'}>
    <b>升星　★${w.star} → ${w.star+1}</b><small>${icon('plan')}图纸 ${w.plans} / ${pending}</small></button>`:'<button disabled>已满星</button>'
  const arms=Career.paths[id].map(([label],i)=>'<button data-branch="'+i+'" class="'+(w.branch===i?'active':'')+'">'+label+'</button>').join('')
  const slot=pair.indexOf(id)
  const milestone=Career.ranks[id][Math.min(w.star,4)].split(' · ')
  const unlocked=`
    <button class="milestone" data-hub="ranks">
      <div class="stamp">${icon('star')}</div>
      <div><b>${w.star===5?'终极能力':'下一星'} · ${milestone[0]}</b>
      <small>${milestone[1]}</small></div>${icon('right')}
    </button>
    ${w.star>=3?'<div class="row routes">'+arms+'</div><p class="spec">'+Career.paths[id][w.branch][1]+' · 可自由切换</p>':''}
    <div class="row buy">${level}${star}</div>
    <div class="row gearActions">
      <button data-equip="0" ${slot===0?'disabled':''}>${slot===0?'已装主位':'装为主位'}</button>
      <button data-equip="1" ${slot===1?'disabled':''}>${slot===1?'已装副位':'装为副位'}</button>
      <button data-preview="${id}">${icon('target')}满星试枪</button>
    </div>`
  openPanel('library','武器工坊',`<div class="funds mini">${funds()}</div>
    ${forgeArt(id)}<p class="spec">${desc}</p><div class="tiles">${guns}</div>
    ${w.owned?unlocked:btn('researchPage','查看研发条件','primary')}
    <button class="backLobby" data-action="close">返回大厅</button>`)
}
function upgradeAnimation(id,star){
  const w=vault.weapons[id]
  if(!star){
    sound.play('forge')
    const art=$('panel').querySelector('.forgeArt')
    art.classList.add('forged')
    art.insertAdjacentHTML('beforeend',`<div class="sparks">${sparks()}</div><b class="levelGain">强化成功　伤害 +3%</b>`)
    return
  }
  sound.play('rank')
  const [name,desc]=Career.ranks[id][w.star-1].split(' · ')
  const title=w.star===5?'终极觉醒！':w.star===3?'改装解锁！':'升星成功！'
  openPanel('ascend',title,`<div class="celebrate" style="--tone:${GUNS[id][1]}">
    <div class="sun"></div><div class="reactor"></div>
    <div class="sparks">${sparks()}</div><div class="prizeGun">${gunImage(id)}</div>
    ${stars(w.star)}</div>
    <div class="rewardName">${GUNS[id][0]} · ★${w.star}</div>
    <div class="rewardSkill"><span>主位新能力</span><b>${name}</b><p>${desc}</p></div>
    ${btn('backGun',w.star===3?'选择改装分支':'继续改装','primary')}
    <div class="row"><button data-testgun="${id}">${icon('target')}试试新能力</button>${btn('close','返回大厅')}</div>`,false)
}
function starPage(){
  const id=selectedGun,w=vault.weapons[id]
  const list=Career.ranks[id].map((label,i)=>'<div class="rank '+(i<w.star?'learned':'')+'"><b>'+(i+1)+' ★</b><div>'+label+'</div>'+(i<w.star?icon('check'):'<em>'+Career.costs[i]+' 图纸</em>')+'</div>').join('')
  openPanel('ranks',GUNS[id][0],'<p>星级能力在主位生效，双枪强化伤害叠加。</p>'+list+'<p>三星后可切换分支 · 满星多余图纸每张换 5 合金</p>'+btn('backGun','返回武器库','primary'))
}
function lab(){
  const list=Object.entries(Career.projects).map(([id,v])=>{
    const needs=[...v.need].map(k=>'<button data-view="'+k+'">'+GUNS[k][0]+' ★'+vault.weapons[k].star+'/3 '+icon('right')+'</button>').join('')
    const owned=vault.weapons[id].owned
    return '<section class="project" style="--tone:'+GUNS[id][1]+'"><div class="display">'+gunImage(id)+'<div><small>传说 · '+(owned?'已研发':'研发目标')+'</small><strong>'+v.name+'</strong></div></div>'+
      '<p>'+v.detail+'</p><div class="row needs">'+needs+'</div><div class="row"><button data-preview="'+id+'">'+icon('target')+'满星试枪</button>'+
      (owned?'<button data-view="'+id+'">查看武器</button>':'<button class="unlock" data-build="'+id+'" '+(Career.researchable(vault,id)?'':'disabled')+'>研发</button>')+'</div></section>'
  }).join('')
  openPanel('lab','武器研发','<p>两把指定武器各升至三星即可研发，保留原武器。</p>'+list)
}
function talents(){
  const avail=Career.points(vault)
  const rows=Career.perks.map(([name,glyph,col,lines],i)=>{
    const n=vault.talents[i]
    const effects=lines.map((t,j)=>'<li class="'+(n>j?'learnt':n===j?'up':'')+'">'+(n>j?'✓':j+1)+'　'+t+'</li>').join('')
    return '<div class="skill" style="--tone:'+col+'"><strong>'+icon(glyph)+name+' '+n+'/3</strong><ul>'+effects+'</ul><button data-perk="'+i+'" '+(n===3||!avail?'disabled':'')+'>'+(n===3?'满级':'+')+'</button></div>'
  }).join('')
  const kills=vault.kills
  openPanel('talent','天赋','<p>可用天赋点 <b class="stars">'+avail+'</b>　·　首通每章或累计每击败 400 只怪物获得 1 点，上限 9 点。</p>'+rows+
    '<div class="smalltext">累计击败 '+kills+' 只 · 已通关 '+vault.cleared+' 章</div><div class="row">'+btn('refund','免费重置')+btn('close','完成')+'</div>')
}
function loot(){
  const box=vault.boxes[0]
  const hint='<div class="smalltext">'+(vault.lastDaily===Career.today()?'今日实验补给已领取或已入库':'每日实验 · 单局击败 200 只怪物可获自选图纸')+'</div>'
  if(!box){
    openPanel('loot','补给仓','<div class="crate">'+icon('chest')+'</div><b>补给已领完</b><p>挑战满 5 秒后正常结算即可带回补给。<br>通关还能拿到更多图纸。</p>'+hint+btn('close','返回大厅','primary'));return
  }
  const rows=box.ids.map(k=>{
    const w=vault.weapons[k],col=GUNS[k][1],n=Career.costs[w.star]
    return '<button class="choice gift" style="--hue:'+col+';--tint:'+col+'33" data-reward="'+k+'">'+gunImage(k)+'<div><b>'+GUNS[k][0]+'图纸 × '+box.count+'</b><small>'+
      (n?'已有 '+w.plans+' / '+n+'　'+(w.plans+box.count>=n?'领取后可升星':'★'+w.star+' → ★'+(w.star+1)):'已满星 · 转为 '+box.count*5+' 合金')+'</small></div>'+icon('right')+'</button>'
  }).join('')
  openPanel('loot',box.type,'<p>选一份带走　·　库存 '+vault.boxes.length+' 箱</p>'+rows+hint)
}
function accept(k){
  const n=vault.boxes[0]?.count
  if(!Career.claim(vault,k))return
  selectedGun=k;save();sound.play('heal');updateLobby()
  const w=vault.weapons[k],ready=Career.ready(vault,k)
  openPanel('received','补给已入库','<div class="crate" style="color:'+GUNS[k][1]+'">'+gunImage(k)+'</div><b>'+
    (w.star===5?'合金 +'+5*n:GUNS[k][0]+'图纸 +'+n)+'</b><p>'+(ready?'图纸齐了，去武器库解锁新能力！':w.star===5?'满星图纸已回收':'再收集 '+(Career.costs[w.star]-w.plans)+' 张图纸可升星')+'</p>'+
    btn('backGun',ready?'去升星':'查看武器','primary')+
    (vault.boxes.length?btn('nextBox','继续领取 · '+vault.boxes.length+' 箱'):btn('close','返回大厅')))
}
function hubClick(d){
  if(d.hub){
    const pages={library,stages,talent:talents,lab,loot,ranks:starPage}
    sound.play('click');pages[d.hub]();return true
  }
  if(d.stage!==undefined){
    const n=Number(d.stage)
    if(Career.canPlay(vault,n)){
      vault.stage=n;save();hidePanel();updateLobby();sound.play('swap')
    }
  }else if(d.view)library(d.view)
  else if(d.buy){
    if(Career.upgrade(vault,selectedGun,d.buy)){
      save();loadTitle();library()
      upgradeAnimation(selectedGun,d.buy==='star')
    }
  }else if(d.testgun){
    trialGun=''
    start(replaceGun(pair,0,d.testgun),undefined,true)
  }else if(d.equip!==undefined){
    if(!vault.weapons[selectedGun]?.owned)return true
    pair=replaceGun(pair,Number(d.equip),selectedGun)
    persistPair();library();sound.play('swap')
  }else if(d.branch!==undefined){
    const w=vault.weapons[selectedGun]
    if(w.star>=3&&Career.paths[selectedGun][d.branch]){
      w.branch=Number(d.branch);save();library();sound.play('swap')
    }
  }else if(d.perk!==undefined){
    if(Career.talent(vault,Number(d.perk))){save();updateLobby();talents();sound.play('heal')}
  }else if(d.reward)accept(d.reward)
  else if(d.build){
    if(Career.research(vault,d.build)){
      save();updateLobby();sound.play('won');library(d.build);notice('研发完成　'+GUNS[d.build][0])
    }
  }else if(d.preview){
    trialGun=d.preview
    start(replaceGun(pair,0,d.preview),undefined,true)
  }else return false
  return true
}
function persistPair(){
  if(Career.pairOK(vault,pair)){vault.pair=pair;save()}
  loadTitle()
}
function settings(practice){
  const maxed=practice&&!!trialGun
  const weapons=Object.fromEntries(Career.ids.map(k=>{
    const w=vault.weapons[k]
    return [k,maxed?{...w,level:10,star:5}:{...w}]
  }))
  return {stage:practice?0:vault.stage,weapons,allowed:Career.ids.filter(k=>practice||weapons[k].owned),talents:[...vault.talents]}
}
function settleGame(){
  if(game.practice||game.settled)return
  game.loot=Career.settle(vault,game)
  if(game.loot)save()
}
function finishPanel(){
  const won=game.status==='won',n=game.stage,endless=game.endless
  const {gold,metal,boxes,points,first,found}=game.loot
  const status=first?'首次通关！':won?'首领已击破！':endless?'无尽战报':'装甲破损！'
  const report=endless?'共击败 '+game.defeated+' 位首领 · 最佳 '+timer(vault.record):
    won?(first&&n<2?'已解锁 '+Career.stages[n+1].name:'已攻克 '+game.scene.name):
    game.boss?'首领还剩 '+Math.ceil(game.boss.hp/game.boss.max*100)+'% 生命':'离首领出现还差 '+Math.ceil(game.bossAt-game.t)+' 秒'
  openPanel('end',status,stats()+'<p>'+report+'</p>'+
    '<div class="earned"><b>'+icon('coin')+' +'+gold+'</b><b>'+icon('metal')+' +'+metal+'</b>'+(points?'<b>'+icon('tree')+' +'+points+'</b>':'')+'</div>'+
    (found.gold||found.metal?'<p>含沿途拾取的 '+found.gold+' 金币 · '+found.metal+' 合金</p>':'')+listMods()+(boxes?btn('collect',icon('chest')+' 领取补给 × '+vault.boxes.length,'primary'):'')+
    (first&&n<2?btn('forward','挑战下一章　'+Career.stages[n+1].name):'')+
    '<div class="row">'+btn('retry','同局重试')+btn('home','返回大厅')+'</div>'+
    '<div class="smalltext">奖励已入库 · 同局重试保留开局武器和种子</div>',false)
}
