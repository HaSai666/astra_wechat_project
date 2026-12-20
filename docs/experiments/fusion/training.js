'use strict'
const chipLabels={arc:'电弧',pull:'引力',boom:'爆破',cross:'激光',ice:'冰霜'}
const lessons=[
  ['主武器决定怎么发射','看霰弹枪，一次朝前扇形打出七发。现在试着给它装上副武器。','装入飞锯炮','loadout'],
  ['副武器决定打出什么','霰弹枪还在散射，但七发子弹都变成了飞锯。互换后会怎样？','互换主副','swap'],
  ['现在由飞锯发射霰弹','看大飞锯边飞边喷射。拖动角色靠近金色补给箱，走近就能拾取。','拖动走位，靠近金箱','arena'],
  ['第一格 · 命中时启动','下方三格是连锁芯片。先装引力井，命中后会在怪群中生成黑洞。','装入 ① 引力井','links'],
  ['第二格 · 接着触发','引力井聚拢怪物，电弧接着从黑洞中心跳向最多三只怪。','装入 ② 跳跃电弧','links'],
  ['第三格 · 追加一次效果','装上高爆弹头，电弧跳到哪里，爆炸就跟到哪里。留意底部芯片依次发亮。','装入 ③ 高爆弹头','links'],
  ['试试反转顺序','现在是先聚怪、再放电、最后爆炸。反过来会先炸开，再由电弧把黑洞送到远处。','反转芯片顺序','links'],
  ['爆破 → 电弧 → 引力','正式战斗中，点枪能换装备，点芯片能换序。升级时选的火力强化独立生效，不占这三格。','完成训练','finish']
]
function offerTraining(){
  openPanel('invite','第一次出击','<div class="pairDemo">'+gunImage('s')+icon('swap')+gunImage('b')+'</div>'+
    '<p>先亲手把霰弹换成飞锯，再串起三枚芯片。<br>训练不会掉血，随时可以退出。</p>'+
    btn('training','进入新手训练','primary')+btn('direct','直接开战'))
}
function startTraining(){
  trialGun=''
  start('sb',undefined,true,true)
  showStep(0)
}
function showStep(n){
  const g=game
  g.lesson=n;g.toast=null;g.stepStart=g.t
  const [title,body,label,focus]=lessons[n]
  $('coach').hidden=false
  $('coach').innerHTML=`<div class="lessonNum">训练 ${n+1} / ${lessons.length}<button data-action="leaveClass">退出训练 ${icon('close')}</button></div>
    <h3>${title}</h3><div>${body}</div>
    ${focus==='arena'?'<strong>'+label+'</strong>':btn('lesson',label,'advance')}`
  for(const id of ['links','swap','loadout'])$(id).classList.toggle('focus',focus===id)
  if(n===2){
    const p=g.player
    g.drop(p.x>210?p.x-124:p.x+124,clamp(p.y,160,g.h-54),'chest',Infinity)
  }
  if(n===7){vault.trained=true;save()}
}
function advance(id){
  const g=game,n=g.lesson
  if(!g.tutorial||modal||id!==lessons[n][3])return
  if(n===7){
    sound.play('won')
    openPanel('trained','训练完成','<div class="takeaway"><p>主武器　<b>怎么发射</b></p><p>副武器　<b>打出什么</b></p><p>三枚芯片　<b>按顺序触发</b></p></div>'+
      '<p>左上角雷达显示红色敌人、黄色补给箱和青色的自己。正式挑战中的战利品在结算时入库。</p>'+
      btn('direct','用我的装备出战','primary')+btn('home','返回大厅'),false)
    return
  }
  if(n===1)g.swap()
  if(n>=3&&n<=5)g.chips.push(['pull','arc','boom'][n-3])
  if(n===6)g.chips.reverse()
  g.nodes.length=0;g.lit.fill(0);g.linkCd=0;g.fire=0
  if(n<2)g.shots.length=0
  sound.play('swap');showStep(n+1)
}
function clearCoach(){
  $('coach').hidden=true
  for(const id of ['links','swap','loadout'])$(id).classList.remove('focus')
}
function swapNow(){
  if(game.tutorial)advance('swap')
  else game.swap()
}
function hudParts(g){
  const [main,sub]=g.combo,empty=g.tutorial&&g.lesson===0
  const gun=(id,primary)=>{
    const [name,col]=GUNS[id]
    return `<span class="gunSlot ${name.length>3?'wide':''}" style="--tone:${col}"><em>${primary?'主':'副'}</em>${gunImage(id)}<b>${name}</b></span>`
  }
  $('loadout').innerHTML=gun(main,true)+icon('next')+(empty?'<span class="gunSlot blank">＋ 装副武器</span>':gun(sub,false))
  $('links').innerHTML=[0,1,2].map(i=>{
    const key=g.chips[i], info=CHIPS[key]
    return `<span class="chipSpot"><i class="${info?'on':''}" style="color:${info?info[3]:'#a391bf'}">${info?icon(info[2]):i+1}</i>${info?chipLabels[key]:'空槽'}</span>`
  }).join(icon('next'))
  $('comboLabel').innerHTML='<span>'+icon('tool')+(empty?'普通散射':COMBOS[g.combo][0])+'</span><span>'+ (g.tutorial?'跟随高亮提示操作':'点枪改装 · 点芯片换序')+'</span>'
}
