// A gun supplies either the firing pattern or its payload. Keys are ordered.
const Meta=typeof module!=='undefined'?require('./career.js'):Career
const GUNS = {
  f: ['熔火喷枪','#ff8350','持续喷出扇形火焰，定期在火舌处释放副武器'],
  r: ['蜂群导弹','#ff6f99','分散锁定敌人，命中爆炸并引爆副弹'],
  l: ['棱镜光枪','#e49aff','贯穿敌人的激光能折射，在命中处释放副弹'],
  x: ['奇点切割者','#ff8bd6',Meta.projects.x.detail],
  z: ['机械瘟疫','#fad15b',Meta.projects.z.detail],
  s: ['霰弹枪','#ffb437','一次打出七发，近身时多发能命中同一目标'],
  b: ['飞锯炮','#71edff','弹墙的大飞锯，边切割边发射副武器'],
  g: ['引力炮','#cc95ff','在怪群里制造黑洞，把附近的敌人吸到中心'],
  e: ['电弧枪','#fff44b','电流跳向多个目标，沿途触发副武器'],
  p: ['寄生枪','#93f56d','孢子寄生敌人，击杀后孵化携带副武器的友军']
}
const COMBOS = {
  sb: ['七刃散射','一次打出七枚穿透怪群的弹墙飞锯'],
  sg: ['群星坍缩','七颗引力弹散开，形成一排微型黑洞'],
  se: ['雷霆弹幕','七枚电弹命中后各自放出连锁闪电'],
  sp: ['孢子风暴','一枪撒出七枚孢子，被寄生的敌人死后变成友军'],
  bs: ['移动炮台','巨型飞锯一路弹墙，向四周喷射霰弹'],
  bg: ['碎星绞肉机','巨型飞锯自带引力场，边走边吸怪'],
  be: ['带电锯片','巨型飞锯边切割边向附近的敌人放电'],
  bp: ['母巢飞锯','飞锯沿途散播追踪孢子，寄生敌人'],
  gs: ['喷发奇点','黑洞持续吸怪，再从中心喷出密集霰弹'],
  gb: ['行星锯阵','黑洞把怪物拖进三枚绕行的高速锯片'],
  ge: ['雷暴之眼','黑洞聚拢敌人，向怪群反复释放连锁闪电'],
  gp: ['孵化深渊','黑洞中的敌人被寄生，死亡后孵化友军'],
  es: ['爆裂电网','闪电连锁跳跃，每个落点都炸出一圈霰弹'],
  eb: ['闪电锯雨','电流每命中一个目标就放出旋转飞锯'],
  eg: ['串联奇点','连锁闪电把每个命中点变成小黑洞'],
  ep: ['病毒闪电','闪电在怪群中传播寄生孢子，击杀后召唤友军'],
  ps: ['霰弹小队','被寄生的怪物倒下后，变成友方霰弹枪手'],
  pb: ['锯齿军团','孢子追踪敌人，击杀后孵化飞锯射手'],
  pg: ['引力虫群','寄生敌人，击杀后孵化会发射引力弹的友军'],
  pe: ['电击虫群','寄生敌人，让孵化出的友军帮你放连锁闪电']
}
// Research guns inherit a launch pattern while adding a second effect.
const coreType=k=>k==='x'?'b':k==='z'?'e':k
const ammoType=k=>k==='x'?'b':k==='z'?'p':k
for(const a of Meta.ids)for(const b of Meta.ids){
  if(a===b||COMBOS[a+b])continue
  const title=({f:'烈焰',r:'蜂群',l:'棱镜',x:'奇点',z:'虫电',b:'锯轮',e:'雷暴',g:'深渊',s:'散射',p:'母巢'})[a]+
    ({f:'燃烧',r:'追猎',l:'光束',x:'裂隙',z:'虫潮',b:'飞刃',e:'雷网',g:'涡流',s:'霰雨',p:'孵化'})[b]
  const mode={f:'近距离扇形喷火',r:'追踪导弹炸开',l:'光束穿透再折射',s:'扇形散射',b:'巨锯弹墙',g:'黑洞聚怪',e:'多段电击',p:'虫兵射击',x:'引力锯片越切越大',z:'电流在怪群中传播寄生'}
  const payload={f:'在落点点燃火池',r:'追加自动寻敌的导弹',l:'射出贯穿光束',s:'向外喷射霰弹',b:'释放小飞锯',g:'触发引力场',e:'追加连锁雷击',p:'寄生并孵化虫兵',x:'命中时周期性生成引力井',z:'孵化放电虫兵'}
  COMBOS[a+b]=[title,mode[a]+'，'+payload[b]]
}
const MODS = {
  rapid: ['无限火力','开火间隔减半，所有武器生效','bolt','#fff24c'],
  twin: ['背后长枪','每次射击，背后同步反向开火','swap','#71edff'],
  heavy: ['越大越好','武器体积和攻击范围增大 50%，伤害提高 25%','size','#ffa349'],
  pulse: ['换枪核爆','对调主副时炸飞附近敌人，每 3 秒充能一次','bomb','#ff7c93'],
  orbit: ['近身免谈','三片锯刃环绕护体，持续切割靠近的敌人','saw','#71edff'],
  nova: ['连环爆破','每击杀 4 只怪物，引爆一次范围爆炸','bomb','#ff9859'],
  split: ['三倍快乐','每隔两次开火，同时向三个方向发射','triple','#fff24c'],
  harvest: ['吸血鬼','每消灭 10 只怪物就回复 4 点生命，立刻回血 25 点','heart','#ff7798'],
  storm: ['天降神罚','每隔 2 秒，一道闪电劈向最厚血的敌人并连锁','bolt','#b78cff'],
  buddy: ['僚机出动','召唤两架永久浮游炮，持续向敌人发射追踪弹','bot','#93f56d'],
  cold: ['冰封时刻','每隔 5 秒冻结全场敌人和敌弹 2 秒','cold','#71edff'],
  well: ['黑洞葬礼','每击杀 6 只怪物，就在原地留下一处黑洞','hole','#cc95ff']
}
const CHIPS={
  arc: ['跳跃电弧','电击附近最多 3 个目标，每次落点触发下一级','bolt','#70f6ff'],
  boom: ['高爆弹头','炸伤周围的怪物，在炸中的敌人身上接着触发','bomb','#ff9956'],
  pull: ['引力井','吸拢敌人，半秒后在黑洞中心触发下一级','hole','#cc95ff'],
  ice: ['冰霜脉冲','冻结周围怪物 1.3 秒，在冻住的敌人身上接着触发','cold','#95c1ff'],
  cross: ['十字激光','向四方发射贯穿激光，沿途命中可触发下一级','size','#ff75bb']
}
const ROUNDS = Meta.stages[0].rounds
const BOSS_TIME = Meta.stages[0].at
const TAU = Math.PI*2
const clamp = (x,min,max)=>Math.max(min,Math.min(x,max))
const dist = (a,b)=>Math.hypot(a.x-b.x,a.y-b.y)
const angle = (a,b)=>Math.atan2(b.y-a.y,b.x-a.x)
const pickRng = seed=>()=>{
  seed = (Math.imul(seed,1664525)+1013904223)>>>0
  return seed / 4294967296
}

class Arena {
  constructor(seed,combo,height,play=()=>{},practice=false,settings={}) {
    this.stage=settings.stage??0
    this.scene=Meta.stages[this.stage]
    this.endless=this.stage===3
    this.defeated=0;this.mines=[];this.chamber=this.stage%3
    this.bossAt=this.scene.at
    this.schedule=this.scene.rounds
    this.weapons=settings.weapons||{}
    this.allowed=settings.allowed||Meta.ids
    this.talents=settings.talents||[0,0,0]
    this.maxHp=this.talents[2]?120:100
    this.savedOnce=false;this.riftCd=0
    this.refreshGun(combo)
    this.tutorial=!!settings.tutorial;this.lesson=0
    this.practice=practice;this.pulses=0;this.linkHits={}
    this.initField(height); this.seed=seed; this.combo=combo; this.startCombo=combo
    this.rand=pickRng(seed); this.play=play
    this.t=0; this.kills=0; this.swaps=0; this.fire=0; this.volleys=0; this.lock=0
    this.gunFlash=0; this.shake=0; this.hit=0; this.freeze=0; this.chain=0; this.chainTime=0; this.best=0
    this.player={x:this.w/2,y:this.h*(practice?.57:.5),hp:this.maxHp,iframes:0,a:-Math.PI/2,run:0}
    this.fields=[];this.enemies=[]; this.shots=[]; this.foes=[]; this.pets=[]; this.fx=[]; this.drops=[]
    this.mods=new Set(); this.round=0; this.status='play'; this.boss=null; this.next=1
    this.orbitTick=0; this.nuke=0; this.frost=0; this.thunder=0; this.damage=0; this.toast=null
    this.chips=practice&&!this.tutorial?['arc','boom']:[];this.nodes=[];this.lit=[0,0,0];this.linkCd=0;this.weaponHit=false
    this.offers=[]; this.redeals=this.talents[1]?2:1;this.rerolls=0; this.orbit=0
    this.follow();this.placeCaches()
    // Stagger the opening crowd so the first shot already has a target.
    for(let j=0;j<11;j++){
      const a=j*TAU/11-Math.PI/2
      this.spawn(0,this.player.x+Math.cos(a)*(155+this.rand()*42),this.player.y+Math.sin(a)*(145+this.rand()*52))
    }
  }
  // The camera has its own viewport. World positions never change on phone rotation.
  initField(height){
    this.view={x:0,y:0,w:420,h:height}
    this.w=this.practice?420:1260
    this.h=this.practice?height:1620
    this.found={gold:0,metal:0};this.haste=0;this.guard=0;this.picked=0
    this.collectText='';this.collectUntil=0
  }
  follow(){
    const v=this.view
    v.x=clamp(this.player.x-v.w/2,0,this.w-v.w)
    v.y=clamp(this.player.y-v.h/2,0,Math.max(0,this.h-v.h))
  }
  resize(h){
    if(this.practice){
      for(const e of [this.player,...this.shots,...this.foes,...this.mines,...this.fields,...this.drops,...this.pets,...this.enemies])e.y*=h/this.h
      this.h=h
    }
    this.view.h=h
    this.follow()
  }
  placeCaches(){
    if(this.practice)return
    const spots=[[770,720],[180,200],[645,258],[1110,195],[198,790],[1070,1010],[180,1410],[690,1360],[1080,1470]]
    for(const [x,y] of spots)this.drop(x,y,'chest',Infinity)
  }
  drop(x,y,type,life=17){
    if(this.drops.length>47)return
    this.drops.push({x:clamp(x,22,this.w-22),y:clamp(y,22,this.h-22),type,life})
  }
  pickUp(d){
    const p=this.player
    let label
    if(d.type==='heal'){
      this.heal(this.talents[2]>=2?28:18);this.play('heal')
    }else if(d.type==='guard'){
      this.guard=6;label='护盾 6 秒'
    }else if(d.type==='haste'){
      this.haste=8;label='急速 8 秒'
    }else if(d.type==='magnet'){
      for(const other of this.drops)if(other.type!=='chest')other.attract=true
      this.ring(p,248,'#b993ff');label='全场吸附'
    }else if(d.type==='chest'){
      this.found.gold+=30;this.found.metal+=6
      label='金币 +30   合金 +6'
      this.ring(p,116,'#ffe862');this.burst(p,'#ffee62',16);this.play('pick')
    }else{
      const coin=d.type==='gold'
      this.found[coin?'gold':'metal']+=coin?8:3
      label=coin?'金币 +8':'合金 +3'
    }
    if(label){
      this.collectText=label;this.collectUntil=this.t+1.38
      this.fxAdd('text',p.x,p.y-30,.83,16,'#fff17e',{text:label})
      if(d.type!=='chest')this.play('loot')
    }
    this.picked++;d.life=0
  }
  updateDrops(dt){
    this.haste=Math.max(0,this.haste-dt);this.guard=Math.max(0,this.guard-dt)
    for(const d of this.drops){
      d.life-=dt
      if(d.life<=0||d.type==='heal'&&this.player.hp>=this.maxHp)continue
      const r=dist(d,this.player)
      if(r<(d.type==='chest'?38:24))this.pickUp(d)
      else if(d.type!=='chest'&&(r<80||d.attract)){
        const k=Math.min(1,dt*(d.attract?10:6))
        d.x+=(this.player.x-d.x)*k;d.y+=(this.player.y-d.y)*k
        if(d.attract)d.life=Math.max(1,d.life)
      }
    }
    this.drops=this.drops.filter(d=>d.life>0)
  }
  flank(side){
    const v=this.view,p=this.player
    const u=this.rand()-.5
    // Choose any available side beyond the viewport, including at world corners.
    for(let j=0;j<4;j++){
      const s=(side+j)%4
      const x=s<2?(s?v.x+v.w+18:v.x-18):clamp(p.x+u*398,15,this.w-15)
      const y=s>=2?(s===2?v.y-18:v.y+v.h+18):clamp(p.y+u*490,15,this.h-15)
      if(x>0&&x<this.w&&y>0&&y<this.h)return {x,y}
    }
    return {x:this.w-p.x,y:this.h-p.y}
  }
  get scale(){return this.mods.has('heavy')?1.5:1}
  refreshGun(combo){
    const main=this.weapons[combo[0]],sub=this.weapons[combo[1]]
    this.stars=main?.star||0
    this.branch=this.stars>=3?main.branch:-1
    this.damageBonus=1+.03*((main?.level||1)+(sub?.level||1)-2)+(this.talents[0]? .06:0)
    this.pattern=coreType(combo[0])
    this.vsBoss=1+(this.talents[0]>=3?.20:0)+(this.pattern==='s'&&this.stars>=4?.3:0)+(this.pattern==='p'&&this.branch===2?.5:0)
  }
  get power(){return this.damageBonus*(this.mods.has('heavy')?1.25:1)}
  setCombo(c) {
    if(!COMBOS[c] || !this.allowed.includes(c[0]) || !this.allowed.includes(c[1]) || c===this.combo || this.status!=='play'||this.lock>0) return false
    const p=this.player
    this.combo=c; this.refreshGun(c);this.fire=0; this.lock=.75; this.swaps++; this.play('swap')
    this.message(COMBOS[c][0],GUNS[c[0]][1],1.05)
    this.ring(p,55,'#fff459');p.iframes=Math.max(p.iframes,.25)
    if(this.mods.has('pulse')&&this.nuke<=0){
      this.blast(p,155,130,'#ff7a55'); this.nuke=3; this.shake=7
      this.foes=this.foes.filter(f=>dist(f,p)>155)
    }
    return true
  }
  swap(){return this.setCombo(this.combo[1]+this.combo[0])}
  get chipRound(){return [0,1,3].includes(this.round)}
  deal(reroll=false){
    if(reroll && (!this.redeals||this.status!=='pick'))return
    if(reroll){this.redeals--;this.rerolls++}else this.rerolls=0
    // A separate seed keeps the same offers on a rematch, even when kills differ.
    const rnd=pickRng(this.seed+this.round*7919+this.rerolls*35023)
    const pool=Object.keys(this.chipRound?CHIPS:MODS).filter(m=>!this.mods.has(m)&&!this.chips.includes(m))
    if(reroll)pool.sort((a,b)=>Number(this.offers.includes(a))-Number(this.offers.includes(b)))
    this.offers=Array.from({length:3},()=>pool.splice(Math.floor(rnd()*(reroll?Math.max(1,pool.filter(v=>!this.offers.includes(v)).length):pool.length)),1)[0])
    this.status='pick'; this.play('pick')
  }
  choose(m){
    if(this.status!=='pick'||!this.offers.includes(m))return
    if(this.chipRound)this.chips.push(m);else this.mods.add(m)
    this.round++; this.status='play'
    if(m==='buddy'){this.summon(this.player,'drone'); this.summon(this.player,'drone')}
    this.heal(m==='harvest'?35:10)
    this.player.iframes=1; this.play('swap'); const item=CHIPS[m]||MODS[m]; this.message(item[0],item[3])
  }
  message(text,color='#fff256',time=1.4){this.toast={text,color,time}}
  fxAdd(kind,x,y,ttl,r,color,extra={}){
    if(this.fx.length>185&&kind==='spark')return
    this.fx.push({kind,x,y,ttl,life:ttl,r,color,...extra})
  }
  ring(p,r,color){this.fxAdd('ring',p.x,p.y,.3,r,color)}
  burst(p,color,n=5) {
    for(let i=0;i<n;i++){
      const a=Math.random()*TAU,v=30+Math.random()*160
      this.fxAdd('spark',p.x,p.y,.14+Math.random()*.19,2+Math.random()*3,color,{vx:Math.cos(a)*v,vy:Math.sin(a)*v})
    }
  }
  heal(amount) {
    const p=this.player, gain=Math.min(amount,this.maxHp-p.hp)
    if(gain<=0)return
    p.hp+=gain; this.fxAdd('text',p.x,p.y-14,.68,17,'#8bff64',{text:'+'+gain})
  }
  nearest(p,range=Infinity,excluded=null,heading=null) {
    let target=null, min=range*range
    for(const e of this.enemies){
      if(e.hp<=0||excluded?.has(e))continue
      const dx=e.x-p.x,dy=e.y-p.y,d=dx*dx+dy*dy
      if(d>=min || (heading!==null && dx*Math.cos(heading)+dy*Math.sin(heading)<0))continue
      min=d; target=e
    }
    return target
  }
  hitMob(e,hp,dir=0,force=0,infect=''){
    if(e.hp<=0)return
    if(this.weaponHit&&this.chips.length&&this.linkCd<=0){
      this.nodes.push({x:e.x,y:e.y,chain:this.chips.slice(),index:0,wait:0})
      this.pulses++;this.linkCd=this.tutorial?1.8:this.talents[1]>=3?.765:1.02
    }
    if(this.weaponHit&&this.combo[1]==='x'&&this.riftCd<=0){
      this.well(e.x,e.y,54,.88,8);this.riftCd=.67
    }
    if(this.weaponHit&&this.combo[1]==='z')infect='e'
    if(this.weaponHit&&this.combo[0]==='z')infect='swarm'
    const amount=hp*this.power*(e.type===4?this.vsBoss:1)
    this.damage+=Math.min(e.hp,amount)
    e.hp-=amount; e.flash=.07
    if(infect)e.infected=infect
    if(force&&e.type!==4){
      e.dx+=Math.cos(dir)*force; e.dy+=Math.sin(dir)*force
    }
    if(e.hp<=0){
      this.kills++; this.chain=this.chainTime>0?this.chain+1:1; this.chainTime=1.12; this.best=Math.max(this.chain,this.best)
      this.burst(e,e.infected?'#93f56d':'#e279ff',8); this.play('pop')
      this.fxAdd('splat',e.x,e.y,2.5,e.r*1.24,'#9440bb')
      if(e.infected)this.summon(e,e.infected)
      if(!this.practice){
        if(this.kills%31===0)this.drop(e.x,e.y,'heal')
        if(this.kills%11===0){
          const table=['magnet','gold','metal','haste','gold','guard','metal','gold']
          this.drop(e.x,e.y,table[(this.kills/11)%table.length])
        }
      }
      if(this.mods.has('harvest')&&this.kills%10===0)this.heal(4)
      if(this.mods.has('well')&&this.kills%6===0)this.well(e.x,e.y,46,1.2,6)
      if(this.mods.has('nova')&&this.kills%4===0)this.blast(e,64,37,'#ff9565')
      if(e.type===4)this.bossDown(e)
    }else if(e.textCd<=0){
      e.textCd=e.type===4?.16:.26
      this.fxAdd('text',e.x,e.y-e.r*.7,.44,amount>=25?15:12,amount>=25?'#ffee5f':'#fff',{text:Math.round(amount)})
    }
  }
  hurt(hp){
    const p=this.player
    if(p.iframes>0||this.status!=='play')return
    if(this.practice||this.guard>0)return
    p.hp=Math.max(0,p.hp-hp);p.iframes=.84;this.hit=.24;this.shake=6;this.play('hurt')
    this.burst(p,'#ff5769',10);this.ring(p,54,'#ff5566')
    for(const e of this.enemies)if(e.type!==4&&dist(e,p)<56){
      const d=angle(p,e);e.dx=Math.cos(d)*280;e.dy=Math.sin(d)*280
    }
    if(!p.hp&&this.talents[2]>=3&&!this.savedOnce){
      this.savedOnce=true;p.hp=30;p.iframes=1.5;this.message('紧急修复 +30','#8bff64')
    }
    if(!p.hp){this.status='lost';this.play('lost')}
  }
  summon(source,kind){
    const breeder=this.pattern==='p'?this.stars:0
    if(this.pets.filter(p=>p.kind!=='drone').length>=(breeder>=1?10:7) && kind!=='drone')
      this.pets.splice(this.pets.findIndex(p=>p.kind!=='drone'),1)
    const charged=kind==='swarm'||this.combo[1]==='z'
    if(kind==='swarm')kind=ammoType(this.combo[1])
    this.pets.push({kind,charged,x:source.x,y:source.y,life:kind==='drone'?Infinity:breeder>=2?9:6,cd:.1,a:0})
    this.ring(source,20,'#aaff6a')
  }
  bolt(x,y,a,v,r,hp,ttl,kind,extra={}){
    if(this.shots.length>=220)return
    this.shots.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,r:r*this.scale,hp,ttl,kind,age:0,
      cd:0,hits:kind==='blade'||kind==='saw'?new Map():null,...extra})
  }
  well(x,y,r,ttl,hp,payload=''){
    if(this.shots.length>=220)return
    this.shots.push({kind:'well',x,y,r:r*this.scale,ttl,hp,payload,age:0,cd:0,pulse:0,
      burstBoost:this.pattern==='g'&&this.branch===1,rank:this.pattern==='g'?this.stars:0})
    this.ring({x,y},r,'#cc95ff')
  }
  blast(p,r,hp,color){
    this.fxAdd('burst',p.x,p.y,.28,r,color); this.burst(p,color)
    for(const e of this.enemies)if(e.hp>0&&dist(p,e)<r+e.r)this.hitMob(e,hp,angle(p,e),105)
  }
  shock(p,first,count,hp,r,sub=''){
    const seen=new Set()
    let e=first
    for(let i=0;i<count&&e;i++){
      seen.add(e)
      this.fxAdd('arc',p.x,p.y,.21,3,'#60f5ff',{x2:e.x,y2:e.y})
      this.hitMob(e,hp,angle(p,e),12,sub==='p'?'minion':'')
      if('frl'.includes(sub)&&sub)this.payload(sub,e,angle(p,e),.72)
      if(sub==='s')this.pellets(e,7,10)
      if(sub==='b')this.bolt(e.x,e.y,this.t*6+i*2,264,10,22,1.14,'blade')
      if(sub==='g')this.well(e.x,e.y,42,.85,7)
      p=e;e=this.nearest(p,r*this.scale,seen)
    }
  }
  pellets(p,n,hp){
    for(let i=0;i<n;i++)this.bolt(p.x,p.y,i*TAU/n+this.t*3,274,3.6,hp,.58,'shot')
  }
  // Special payloads can be fired from a gun, a moving saw, a pet or a chain hit.
  payload(k,p,a,strength=1){
    const hp=n=>n*strength
    if(k==='s')this.pellets(p,8,hp(12))
    if(k==='b')this.bolt(p.x,p.y,a,250,11,hp(17),1.15,'blade')
    if(k==='g')this.well(p.x,p.y,48,.94,hp(7))
    if(k==='e')this.shock(p,this.nearest(p,173),4,hp(17),103)
    if(k==='p')this.bolt(p.x,p.y,a,260,6,hp(20),1.4,'spore',{infect:'minion',home:true})
    if(k==='f')this.pool(p.x,p.y,54,1.3,hp(10))
    if(k==='r')this.missile(p,a,hp(37),false)
    if(k==='l')this.ray(p,a,260,hp(22),6)
  }
  pool(x,y,r,time,hp){
    if(this.fields.length>=32)this.fields.shift()
    this.fields.push({x,y,r:r*this.scale,ttl:time,hp,cd:0})
  }
  flame(p,a){
    const half=this.branch===0?.97:this.branch===1?.32:.58
    const range=(this.stars>=2?240:192)*this.scale
    const blue=this.branch===1
    this.fxAdd('flame',p.x,p.y,.24,range,blue?'#5beeff':'#ff7736',{a,half})
    let last=null
    for(const e of this.enemies){
      if(e.hp<=0||dist(p,e)>range+e.r)continue
      if(Math.cos(angle(p,e)-a)<Math.cos(half)&&dist(e,p)>32)continue
      this.hitMob(e,blue?42:29,a,12)
      if(!last||dist(e,p)<dist(last,p))last=e
    }
    if(this.stars&&this.volleys%4===1){
      this.pool(p.x+Math.cos(a)*range*.66,p.y+Math.sin(a)*range*.66,48,1.35,9)
    }
    if((this.volleys-1)%(this.stars>=4?2:3)===0){
      this.payload(ammoType(this.combo[1]),last||p,a)
    }
  }
  missile(p,a,hp,main,target){
    this.bolt(p.x,p.y,a,235,7,hp,1.65,'rocket',{target:target||this.nearest(p),thrust:a,
      stage:main?this.stars:0,napalm:main&&this.branch===2,
      warhead:main?ammoType(this.combo[1]):''})
  }
  rocketMove(b,dt){
    if(!b.target||b.target.hp<=0)b.target=this.nearest(b)
    if(b.age>.12&&b.target){
      const d=angle(b,b.target)-b.thrust
      b.thrust+=clamp(Math.atan2(Math.sin(d),Math.cos(d)),-dt*13,dt*13)
    }
    const v=Math.min(465,180+b.age*580)
    b.vx=Math.cos(b.thrust)*v;b.vy=Math.sin(b.thrust)*v
  }
  explodeRocket(b){
    this.blast(b,(b.stage>=4?72:55)*this.scale,b.hp,'#ff7046')
    if(b.warhead)this.payload(b.warhead,b,b.thrust)
    if(b.stage>=2)this.pellets(b,5,10)
    if(b.napalm)this.pool(b.x,b.y,58,1.4,12)
    this.play('impact')
    this.shake=Math.max(this.shake,2)
  }
  ray(p,a,len,hp,width){
    const dx=Math.cos(a),dy=Math.sin(a)
    const arm=width*this.scale
    this.fxAdd('beam',p.x,p.y,.25,arm,'#ef73ff',{x2:p.x+dx*len,y2:p.y+dy*len})
    let first=null,nearest=Infinity
    for(const e of this.enemies){
      if(e.hp<=0)continue
      const u=e.x-p.x,v=e.y-p.y,d=dx*u+dy*v
      if(d<0||d>len+e.r||Math.abs(dy*u-dx*v)>arm+e.r)continue
      if(d<nearest){first=e;nearest=d}
      this.hitMob(e,hp,a,8)
    }
    return first
  }
  laser(p,a){
    const width=this.stars>=2?12:6
    let spot=this.ray(p,a,535,this.stars>=4?85:60,width)
    const seen=new Set([spot])
    for(let j=0;spot&&j<=Number(this.stars>0)+(this.branch===1?2:0);j++){
      this.payload(ammoType(this.combo[1]),spot,a,.88)
      const next=this.nearest(spot,210,seen)
      if(!next)break
      a=angle(spot,next)
      this.ray(spot,a,dist(spot,next),29,width*.65)
      seen.add(next);spot=next
    }
  }
  volley(a){
    const main=this.pattern,sub=ammoType(this.combo[1]),p=this.player,stars=this.stars,arm=this.branch
    const x=p.x+Math.cos(a)*15,y=p.y+Math.sin(a)*15
    const target=this.nearest(p,Infinity,null,a)
    if(main==='f'){
      this.flame({x,y},a)
      if(arm===2)this.flame(p,a+Math.PI)
    }else if(main==='r'){
      const n=3+Number(stars>0)+(arm===1?2:0),seen=new Set()
      for(let j=0;j<n;j++){
        const mob=arm===0?target:this.nearest(p,580,seen)||target
        if(mob)seen.add(mob)
        this.missile({x,y},a+(j-(n-1)*.5)*.68,53,true,mob)
      }
    }else if(main==='l'){
      this.laser(p,a)
      if(arm===0)this.laser(p,a+Math.PI)
    }else if(main==='s'){
      const spread=3+(stars>=1?1:0)+(arm===1?1:0)
      for(let i=-spread;i<=spread;i++){
        const d=a+i*(arm===0?.102:.193)
        if(this.tutorial&&this.lesson===0){
          this.bolt(x,y,d,350,4,22,.86,'shot');continue
        }
        if(sub==='f')this.bolt(x,y,d,360,5,18,.52,'ember')
        if(sub==='r')this.missile({x,y},d,26,false,this.nearest(p,480,null,d))
        if(sub==='l')this.ray({x,y},d,328,28,4)
        if(sub==='b')this.bolt(x,y,d,350,9,22,1.02,'blade')
        if(sub==='g')this.bolt(x,y,d,370,6,15,.39,'seed')
        if(sub==='e')this.bolt(x,y,d,520,5,22,.84,'zap')
        if(sub==='p')this.bolt(x,y,d,335,6,24,.94,'spore',{infect:'minion'})
      }
    }else if(main==='b'){
      for(const offset of arm===0?[-.42,.42]:[0]){
        const size=arm===1?39:arm===0?18:24
        this.bolt(x,y,a+offset,arm===1?128:189,size,31,2.35,'saw',{
          payload:sub,cd:.14,stars,orbital:arm===2,phase:a+offset,growing:this.combo[0]==='x'
        })
      }
    }else if(main==='g'){
      const reach=arm===2?0:target?Math.min(dist(p,target),240):160
      const cx=clamp(p.x+Math.cos(a)*reach,22,this.w-22)
      const cy=clamp(p.y+Math.sin(a)*reach,22,this.h-22)
      this.fxAdd('arc',x,y,.19,4,'#cc95ff',{x2:cx,y2:cy})
      this.well(cx,cy,stars?113:98,arm===0?2.94:1.94,sub==='p'?15:13,sub)
      if(stars>=5)this.well(clamp(2*p.x-cx,20,this.w-20),clamp(2*p.y-cy,20,this.h-20),68,1.65,9,'mini')
    }else if(main==='e'){
      if(target){
        this.shock(p,target,6+(stars?2:0)+(arm===1?4:0),sub==='p'?39:26,stars>=4?210:150,sub)
        if(stars>=2)this.hitMob(target,arm===0?65:26)
        if(arm===2)this.blast(p,88,28,'#5fedff')
      }
      else this.fxAdd('arc',x,y,.18,3,'#71edff',{x2:x+Math.cos(a)*140,y2:y+Math.sin(a)*140})
    }else{
      for(const side of arm===0?[-1,0,1]:[-1,1])this.bolt(x,y,a+side*.33,305,7,23,1.6,'spore',{infect:sub,home:true})
    }
  }
  shoot(dt){
    const p=this.player, e=this.nearest(p,Math.max(390,this.view.h*.66))
    if(!e)return
    const a=angle(p,e); p.a=a
    this.fire-=dt
    if(this.fire>0)return
    this.volleys++
    const m=this.pattern
    this.fire={f:.16,r:.87,l:.58,s:.63,b:.96,g:1.03,e:.73,p:.36}[m]*(this.mods.has('rapid')?.5:1)*(this.talents[0]>=2?.92:1)*(this.haste>0?.62:1)
    this.volley(a)
    if(this.stars>=5){
      if(m==='r'&&this.volleys%3===0){
        for(let i=-1;i<=1;i++)this.missile({x:e.x+i*56,y:Math.max(0,e.y-170)},Math.PI/2,60,true,e)
      }
      if(m==='l'&&this.volleys%4===0)for(let i=0;i<8;i++)this.ray(p,a+i*TAU/8,365,45,6)
      if(m==='f'&&this.volleys%4===0)this.blast(p,155,36,'#ff642e')
    }
    if(m==='s'&&this.stars>=2)this.pellets(p,8,12)
    if(m==='s'&&this.branch===2)this.volley(a+Math.PI)
    if(this.stars>=5&&this.volleys%3===0){
      if(m==='b'){this.volley(a+2.1);this.volley(a-2.1)}
      if(m==='s'){this.volley(a+Math.PI);this.volley(a+Math.PI/2);this.volley(a-Math.PI/2)}
      if(m==='p')this.summon(p,ammoType(this.combo[1]))
      if(m==='e')for(const enemy of this.enemies){
        this.fxAdd('arc',enemy.x-8,enemy.y-94,.22,3,'#80fbff',{x2:enemy.x,y2:enemy.y})
        this.hitMob(enemy,65)
      }
    }
    if(this.mods.has('twin'))this.volley(a+Math.PI)
    if(this.mods.has('split')&&this.volleys%3===0){this.volley(a-1.2);this.volley(a+1.2)}
    this.gunFlash=.12;this.play(m)
    if(m==='s'||m==='b')this.shake=Math.max(this.shake,1.8)
    this.burst({x:p.x+Math.cos(a)*27,y:p.y+Math.sin(a)*27},GUNS[m][1],4)
  }
  gravity(b,dt,r){
    for(const e of this.enemies){
      if(e.hp<=0||e.type===4)continue
      const d=dist(b,e)
      if(d<r*1.48&&d>2){
        const speed=Math.min(d*.23,dt*(d>r?100:174))
        e.x+=(b.x-e.x)*speed/d;e.y+=(b.y-e.y)*speed/d
      }
    }
  }
  moveChip(i,j){
    if(!this.chips[i]||!this.chips[j]||i===j)return
    const [c]=this.chips.splice(i,1);this.chips.splice(j,0,c)
    this.play('swap')
  }
  // Each emission records the actual impact positions for the next module.
  // A single pulse owns a snapshot of its chips, so rearranging a gun mid-pulse is safe.
  links(dt){
    this.linkCd-=dt
    for(const node of this.nodes)node.wait-=dt
    const ready=this.nodes.filter(n=>n.wait<=0)
    this.nodes=this.nodes.filter(n=>n.wait>0)
    for(const {x,y,chain,index} of ready){
      const key=chain[index], color=CHIPS[key][3], source={x,y}
      const hits=[], power=[1,.8,.65][index]
      if(this.tutorial&&this.lit[index]<=0)this.fxAdd('text',x,y-20,.68,15,color,{text:(index+1)+' '+CHIPS[key][0]})
      this.lit[index]=this.tutorial?.38:.24
      const strike=(e,dmg)=>{
        this.linkHits[key]=(this.linkHits[key]||0)+1
        this.hitMob(e,dmg*power*(this.talents[1]>=2?1.25:1))
        if(hits.length<3)hits.push({x:e.x,y:e.y})
      }
      let wait=this.tutorial?.37:.2
      if(key==='arc'){
        let from=source
        const seen=new Set()
        for(let j=0;j<3;j++){
          const e=this.nearest(from,154,seen)
          if(!e)break
          this.fxAdd('arc',from.x,from.y,.18,3,color,{x2:e.x,y2:e.y})
          strike(e,23);seen.add(e);from=e
        }
        if(!hits.length)this.ring(source,26,color)
      }else if(key==='boom'){
        this.fxAdd('burst',x,y,.29,66,color);this.burst(source,color,6)
        for(const e of this.enemies)if(e.hp>0&&dist(source,e)<66+e.r)strike(e,39)
      }else if(key==='pull'){
        this.well(x,y,72,1.1,6,"chip");wait=.52
      }else if(key==='ice'){
        this.fxAdd('ice',x,y,.4,91,color)
        for(const e of this.enemies)if(e.hp>0&&dist(source,e)<91+e.r){
          e.chill=this.t+(e.type===4?.33:1.3);strike(e,17)
        }
      }else if(key==='cross'){
        this.fxAdd('laser',x,y,.24,10,color)
        for(const e of this.enemies)if(e.hp>0&&Math.min(Math.abs(x-e.x),Math.abs(y-e.y))<e.r+10)strike(e,32)
      }
      if(index+1===chain.length)continue
      if(!hits.length)hits.push(source)
      for(const p of hits)this.nodes.push({...p,chain,index:index+1,wait})
    }
  }
  updateWell(b,dt){
    this.gravity(b,dt,b.r)
    if(b.ttl<=0&&b.payload&&b.payload!=='chip'){
      const mini=b.payload==='mini'
      this.blast(b,b.r*(b.burstBoost?1.65:1.21),mini?14:b.burstBoost?90:52,'#cb99ff')
      if(!mini&&b.rank>=2)this.blast(b,b.r*1.42,28,'#fff08f')
      if(!mini)this.play('implode')
    }
    b.pulse-=dt
    if(b.pulse<=0){
      b.pulse=b.rank>=4?.26:.4
      if(['f','r','l'].includes(b.payload)){
        const target=this.nearest(b)
        this.payload(b.payload,b,target?angle(b,target):this.t*4)
      }
      if(b.payload==='s')this.pellets(b,13,15)
      if(b.payload==='e')this.shock(b,this.nearest(b,165),6,19,132)
    }
    if(b.cd>0)return
    b.cd=.19
    for(const e of this.enemies){
      const d=dist(b,e)
      if(e.hp>0&&d<b.r+e.r){
        let hp=b.hp
        if(b.payload==='b'&&d<b.r*.84+e.r)hp+=19
        this.hitMob(e,hp,0,0,b.payload==='p'?'minion':'')
      }
    }
  }
  updateBlade(b,dt){
    if(b.orbital){
      const a=b.phase+b.age*5
      b.x=this.player.x+Math.cos(a)*73;b.y=this.player.y+Math.sin(a)*73
    }else if(b.stars&&b.ttl<.78){
      const dir=angle(b,this.player),v=Math.min(dist(b,this.player)*12,590)
      b.vx=Math.cos(dir)*v;b.vy=Math.sin(dir)*v
    }else{
      const vx=b.vx,vy=b.vy
      if((b.x<b.r&&vx<0)||(b.x>this.w-b.r&&vx>0))b.vx*=-1
      if((b.y<b.r&&vy<0)||(b.y>this.h-b.r&&vy>0))b.vy*=-1
      if(b.stars>=4&&(vx!==b.vx||vy!==b.vy))b.cd=0
    }
    if(b.growing)this.gravity(b,dt,b.r*2.7)
    if(b.payload==='g')this.gravity(b,dt,b.r*3.7)
    if(b.payload&&b.cd<=0){
      b.cd=.39
      if(['f','r','l'].includes(b.payload)){
        const target=this.nearest(b)
        this.payload(b.payload,b,target?angle(b,target):this.t*4)
      }
      if(b.payload==='s')this.pellets(b,12,19)
      if(b.payload==='b')for(let j=0;j<3;j++)this.bolt(b.x,b.y,this.t+j*2.09,226,9,19,.85,'blade')
      if(b.payload==='g'&&b.stars>=4)this.ring(b,b.r*3.3,'#d293ff')
      if(b.payload==='e')this.shock(b,this.nearest(b,170),5,21,106)
      if(b.payload==='p'){
        for(let i=0;i<3;i++)this.bolt(b.x,b.y,this.t+i*2.1,275,6,24,1,'spore',{infect:'minion',home:true})
      }
    }
    for(const e of this.enemies){
      if(e.hp<=0||(b.hits.get(e)||0)>this.t)continue
      const d=dist(b,e)
      if(d<b.r+e.r||(b.payload==='g'&&d<b.r*3.3)){
        this.hitMob(e,d<b.r+e.r?b.hp:21,angle(b,e),b.payload==='g'?0:17,b.payload==='p'?'minion':'')
        if(b.growing)b.r=Math.min(56*this.scale,b.r+2)
        if(e.hp<=0&&b.stars>=2)this.bolt(e.x,e.y,this.t*3,270,8,16,.82,'blade')
        b.hits.set(e,this.t+.14)
      }
    }
  }
  projectiles(dt){
    for(const f of this.fields){
      f.ttl-=dt;f.cd-=dt
      if(f.cd>0)continue
      f.cd=.26
      for(const e of this.enemies)if(e.hp>0&&dist(e,f)<f.r+e.r)this.hitMob(e,f.hp)
    }
    this.fields=this.fields.filter(f=>f.ttl>0)
    const count=this.shots.length
    for(let i=0;i<count;i++){
      const b=this.shots[i]
      b.age+=dt;b.ttl-=dt;b.cd-=dt
      if(b.kind==='well'){this.weaponHit=b.payload!=='chip';this.updateWell(b,dt);this.weaponHit=true;continue}
      if(b.kind==='rocket')this.rocketMove(b,dt)
      if(b.home&&b.age>.07){
        const e=this.nearest(b,256)
        if(e){
          const d=angle(b,e), k=Math.min(1,dt*14)
          b.vx+=(Math.cos(d)*310-b.vx)*k;b.vy+=(Math.sin(d)*310-b.vy)*k
        }
      }
      b.x+=b.vx*dt;b.y+=b.vy*dt
      if(b.hits){this.updateBlade(b,dt);continue}
      if(b.x<0||b.x>this.w||b.y<0||b.y>this.h)b.ttl=0
      for(const e of this.enemies){
        if(e.hp<=0||Math.abs(e.x-b.x)>e.r+b.r||dist(e,b)>e.r+b.r)continue
        if(b.kind==='rocket'){b.ttl=0;break}
        if(b.kind==='zap')this.shock(b,e,3,b.hp,87)
        else this.hitMob(e,b.hp,angle(b,e),23,b.infect||'')
        this.burst(b,b.infect?'#aaff76':'#ffdf75',2); b.ttl=0;break
      }
      if(b.ttl<=0&&b.kind==='rocket')this.explodeRocket(b)
      if(b.ttl<=0&&b.kind==='ember')this.pool(b.x,b.y,39,.92,8)
      if(b.ttl<=0&&b.kind==='seed')this.well(b.x,b.y,41,.82,10,'mini')
    }
    this.shots=this.shots.filter(b=>b.ttl>0)
  }
  friends(dt){
    const p=this.player
    for(let i=0;i<this.pets.length;i++){
      const f=this.pets[i], a=i*TAU/this.pets.length+this.t*1.8
      f.life-=dt;f.cd-=dt
      const radius=this.pattern==='p'&&this.branch===1?22:48
      f.x+=(p.x+Math.cos(a)*radius-f.x)*dt*4;f.y+=(p.y+Math.sin(a)*radius-f.y)*dt*4
      const enemy=this.nearest(f)
      if(!enemy||f.cd>0)continue
      f.cd=f.kind==='drone'?.37:this.pattern==='p'&&this.stars>=4?.504:.72
      if(f.charged&&f.kind!=='e')this.shock(f,enemy,2,9,94)
      const dir=angle(f,enemy); f.a=dir
      if(f.kind==='p')this.bolt(f.x,f.y,dir,300,5,13,1,'spore',{infect:'minion',home:true})
      else if(['f','r','l'].includes(f.kind)){
        if(f.kind==='f')this.bolt(f.x,f.y,dir,358,5,12,.75,'ember')
        else this.payload(f.kind,f,dir,.75)
      }else if(f.kind==='b')this.bolt(f.x,f.y,dir,268,9,15,.85,'blade')
      else if(f.kind==='g')this.bolt(f.x,f.y,dir,340,5,15,.6,'seed')
      else if(f.kind==='e')this.shock(f,enemy,3,15,100)
      else if(f.kind==='s'){
        for(let i=-1;i<=1;i++)this.bolt(f.x,f.y,dir+i*.26,324,4,12,1,'shot')
      }else this.bolt(f.x,f.y,dir,376,5,16,1.1,'bug',{home:true})
    }
    this.pets=this.pets.filter(f=>f.life>0)
    if(this.mods.has('orbit')){
      this.orbit=this.t*4
      this.orbitTick-=dt
      if(this.orbitTick<0){
        this.orbitTick=.13
        for(let i=0;i<3;i++){
          const a=this.orbit+i*TAU/3
          const saw={x:p.x+Math.cos(a)*55,y:p.y+Math.sin(a)*55}
          for(const e of this.enemies)if(dist(e,saw)<17+e.r)this.hitMob(e,31,angle(p,e),75)
        }
      }
    }
    if(this.mods.has('storm') && (this.thunder-=dt)<=0){
      this.thunder=2
      const target=this.enemies.reduce((a,b)=>!a||a.hp<b.hp?b:a,null)
      if(target)this.shock({x:target.x-40,y:-40},target,10,72,150)
    }
    if(this.mods.has('cold') && (this.frost-=dt)<=0){
      this.frost=5; this.freeze=2;this.ring(p,365,'#71edff')
    }
  }
  bossDown(e){
    this.shake=10;this.defeated++
    this.fxAdd('burst',e.x,e.y,.51,168,'#ffaf39');this.burst(e,'#fff349',24)
    this.play('won')
    if(!this.endless){ this.status='won';return }
    this.boss=null;this.bossAt=this.t+32;this.chamber=this.defeated%3
    this.foes=[];this.mines=[];this.heal(35)
    this.message('第 '+this.defeated+' 波突破！','#ffe941')
  }
  barrage(enemy){
    // A stationary ice turret sweeps the arena, the forge tags future impact sites.
    const ice=enemy.variant===1, p=this.player
    if(enemy.cd<=0){
      if(ice){
        const n=enemy.hp<enemy.max*.5?7:5
        enemy.phase+=.33
        for(let j=0;j<n;j++)this.fireEnemy(enemy,enemy.phase+TAU*j/n,95)
        this.ring(enemy,64,'#73f5ff');enemy.cd=.63
      }else{
        const direction=angle(enemy,p)
        for(let j=-2;j<=2;j++)this.fireEnemy(enemy,direction+j*.32,126)
        this.mines.push({x:p.x,y:p.y,warn:1.3,r:56})
        for(let j=0;j<3;j++){
          const a=enemy.phase+TAU*j/3
          this.mines.push({x:clamp(p.x+Math.cos(a)*123,15,this.w-15),y:clamp(p.y+Math.sin(a)*123,15,this.h-15),warn:1.3,r:44})
        }
        enemy.phase+=.8;enemy.cd=enemy.hp<enemy.max*.5?2.1:2.85
      }
    }
  }
  spawn(type,x,y){
    const r=[12,9,19,14,43][type]
    const difficulty=this.endless?1+Math.min(this.t,360)*.0035:this.scene.scale
    const factor=this.practice?1.6:(1+Math.min(this.t,120)/60)*difficulty
    const hp=type===4?this.scene.hp*(1+.46*this.defeated):[20,13,72,31][type]*factor
    const e={type,x,y,hp,max:hp,variant:type===4?this.chamber:0,r,dx:0,dy:0,flash:0,textCd:0,phase:this.rand()*TAU,
      speed:[33,68,33,29,23][type]*(.9+.25*this.rand()+Math.min(120,this.t)*.0035),
      cd:type===4?2:1+this.rand()*2,charge:0,dash:0,dir:0}
    this.enemies.push(e);return e
  }
  waves(){
    if(this.practice){
      if(this.t<this.next||this.enemies.length>42)return
      const count=this.tutorial?7:this.enemies.length<9?9:6
      this.next=this.t+(this.tutorial?1.15:.94)
      const dir=this.rand()*TAU
      for(let j=0;j<count;j++){
        const a=dir+(j-count/2)*.16
        this.spawn(j===0?2:j%3===0?1:0,210+Math.cos(a)*199,this.h/2+Math.sin(a)*(this.h/2-20))
      }
      return
    }
    if(!this.boss&&this.t>=this.bossAt){
      const p=this.player, offset=Math.min(250,this.view.h*.37)
      const y=p.y>offset+72?p.y-offset:p.y+offset
      this.boss=this.spawn(4,clamp(p.x,66,this.w-66),y);this.ring(this.boss,160,'#ff5566')
      this.message(Meta.stages[this.chamber].boss+'来袭！',Meta.stages[this.chamber].color,1.35);this.play('boss');this.shake=6;this.next=this.t+4
    }
    if(this.t<this.next||this.enemies.length>70)return
    const wave=Math.min(7,Math.floor(this.t/16)), edge=Math.floor(this.rand()*4)
    const n=this.boss?5:3+wave
    this.next=this.t+(this.boss?2.5:1.19-wave*.067)
    for(let i=0;i<n;i++){
      const k=this.rand(),side=wave%2?edge:Math.floor(this.rand()*4)
      const cold=this.chamber===1
      const type=this.t>(cold?15:40)&&k<(cold?.22:.11)?3:this.t>21&&k<(this.chamber===2?.34:.26)?2:this.t>9&&k<.52?1:0
      const {x,y}=this.flank(side)
      this.spawn(type,x,y)
    }
  }
  fireEnemy(e,dir,v){
    this.foes.push({x:e.x,y:e.y,vx:Math.cos(dir)*v,vy:Math.sin(dir)*v,r:e.type===4?7:5})
  }
  moveEnemies(dt){
    const p=this.player
    for(let i=0;i<this.enemies.length;i++){
      const e=this.enemies[i]
      e.textCd-=dt;e.flash-=dt
      if(e.hp<=0||this.freeze>0||e.chill>this.t)continue
      const dir=angle(e,p),d=dist(e,p)
      e.cd-=dt
      if(e.type!==4&&d>Math.max(680,this.view.h*.98)){
        Object.assign(e,this.flank(Math.floor(this.rand()*4)),{charge:0,dash:0,dx:0,dy:0})
        continue
      }
      let v=e.speed,a=dir
      if(e.type===3){
        if(d<193)v=0
        if(e.cd<=0){this.fireEnemy(e,dir,118);e.cd=2.4}
      }
      if(e.type===4&&e.variant){
        v=e.variant===1?0:18
        this.barrage(e)
      }else if(e.type===4||e.type===2){
        const boss=e.type===4
        if(e.charge>0){
          e.charge-=dt;v=0
          if(e.charge<=0){
            e.dash=boss?.46:.34
            if(boss){
              const n=e.hp<e.max*.5?15:10
              for(let j=0;j<n;j++)this.fireEnemy(e,e.dir+TAU*j/n,99)
              this.shake=4;this.play('boss')
            }
          }
        }else if(e.dash>0){
          e.dash-=dt;a=e.dir;v=boss?452:385
          if(boss&&e.dash<=0){
            this.mines.push({x:e.x,y:e.y,warn:.85,r:86,echo:2})
            this.ring(e,86,'#ff7654')
          }
        }
        else if(e.cd<=0&&d<(boss?460:210)){
          e.charge=boss?.95:.66;e.dir=dir;e.cd=boss?(e.hp<e.max*.5?2.5:3.65):3
        }
      }
      if(e.type===4&&d>265&&e.dash<=0&&e.charge<=0)v=Math.min(225,90+(d-265)*.6)
      e.x+=(Math.cos(a)*v+e.dx)*dt;e.y+=(Math.sin(a)*v+e.dy)*dt
      e.dx*=Math.exp(-dt*8);e.dy*=Math.exp(-dt*8)
      if(!this.practice||e.type===4||e.dash>0){
        e.x=clamp(e.x,e.r,this.w-e.r);e.y=clamp(e.y,e.r,this.h-e.r)
      }
      for(let j=0;j<i;j++){
        const other=this.enemies[j],pad=(e.r+other.r)*.84,dx=e.x-other.x,dy=e.y-other.y
        if(Math.abs(dx)>=pad||Math.abs(dy)>=pad)continue
        const size=Math.hypot(dx,dy)||.01
        if(size>=pad)continue
        const adjust=(pad-size)*.25/size
        if(e.type!==4){e.x+=dx*adjust;e.y+=dy*adjust}
        if(other.type!==4){other.x-=dx*adjust;other.y-=dy*adjust}
      }
      if(dist(e,p)<e.r+9)this.hurt([10,8,15,9,20][e.type])
    }
    if(this.freeze<=0)for(const m of this.mines){
      m.warn-=dt
      if(m.warn<=0){
        this.fxAdd('burst',m.x,m.y,.32,m.r,'#ff6935')
        if(dist(p,m)<m.r+6)this.hurt(17)
        if(m.echo>0){m.echo--;m.warn=.96}
      }
    }
    this.mines=this.mines.filter(m=>m.warn>0)
    if(this.freeze<=0)for(const f of this.foes){
      f.x+=f.vx*dt;f.y+=f.vy*dt
      if(dist(f,p)<f.r+10){this.hurt(11);f.dead=true}
    }
    this.foes=this.foes.filter(f=>!f.dead&&dist(f,p)<680&&f.x>-8&&f.y>-8&&f.x<this.w+8&&f.y<this.h+8)
    this.enemies=this.enemies.filter(e=>e.hp>0)
  }
  effects(dt){
    this.gunFlash-=dt;this.hit-=dt;this.shake=Math.max(0,this.shake-dt*29)
    if(this.toast&&(this.toast.time-=dt)<0)this.toast=null
    for(const f of this.fx)f.ttl-=dt
    this.fx=this.fx.filter(f=>f.ttl>0)
  }
  step(dt,mx=0,my=0){
    if(this.status!=='play')return
    const p=this.player
    this.t+=dt;this.lock-=dt;this.chainTime-=dt;this.nuke-=dt;this.freeze-=dt;this.riftCd-=dt
    this.effects(dt)
    const v=Math.min(1,Math.hypot(mx,my))
    p.iframes-=dt;p.run+=v*dt*16
    const k=179*dt/Math.max(1,Math.hypot(mx,my))
    p.x=clamp(p.x+k*mx,17,this.w-17);p.y=clamp(p.y+k*my,this.tutorial?this.h*.47:18,this.h-16)
    this.follow();this.updateDrops(dt)
    for(let i=0;i<3;i++)this.lit[i]-=dt
    this.waves()
    this.weaponHit=true
    this.shoot(dt);this.friends(dt);this.projectiles(dt)
    this.weaponHit=false
    this.links(dt);this.moveEnemies(dt)
    if(!this.practice&&this.t>=this.schedule[this.round]&&this.status==='play')this.deal()
  }
}
if(typeof module!=='undefined')module.exports={Arena,MODS,CHIPS,COMBOS,GUNS,ROUNDS,BOSS_TIME}
