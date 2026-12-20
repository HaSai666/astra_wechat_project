'use strict'
// Campaign data is independent of the canvas, audio and DOM. All spending, drops
// and unlocks go through these operations, including rewards waiting after a reload.
const Career=(()=>{
  const base='sbgepfrl'
  const projects={
    x:{need:'bg',name:'奇点切割者',detail:'巨锯自带引力场，切中越多体积越大。副位时命中会留下引力井。'},
    z:{need:'ep',name:'机械瘟疫',detail:'电流寄生怪物，击杀后孵化会放电的机械虫。副位让寄生虫获得电击。'}
  }
  const ids=[...base,...Object.keys(projects)]
  const stages=[
    {name:'废铁街区',boss:'撞角大王',desc:'避开红色冲锋线，冲锋后离开电圈。',at:60,hp:3650,scale:.89,color:'#ffad43',rounds:[6,15,26,37,49]},
    {name:'极光冷库',boss:'冰晶哨兵',desc:'哨兵会发射旋转弹幕，沿着空隙绕行。',at:78,hp:5350,scale:1.12,color:'#63edff',rounds:[7,18,31,46,62]},
    {name:'熔核深井',boss:'熔炉暴君',desc:'走出地上的红圈，躲开落下的熔岩炮。',at:94,hp:8400,scale:1.34,color:'#ff7574',rounds:[8,21,37,56,78]},
    {name:'无尽暴走',boss:'轮番来袭',desc:'首领轮流出战。击败后继续作战，倒下或主动撤离时结算。',at:60,hp:4000,scale:1,color:'#c796ff',rounds:[6,15,26,37,49,76,108,140,172,204]}
  ]
  const quality={f:'精良',r:'稀有',l:'史诗',s:'普通',b:'精良',g:'稀有',e:'稀有',p:'史诗',x:'传说',z:'传说'}
  const ranks={
    f:['余烬 · 火焰留下持续灼烧的火池','鼓风 · 火焰射程增加 25%','燃烧改装 · 自选焰流形态','烈风 · 加快副弹喷发','炼狱 · 每四次喷射向四周放出火环'],
    r:['双联发射 · 每轮追加一枚导弹','破片 · 引爆时弹出五枚榴霰','弹头改装 · 自选锁敌方式','重装弹头 · 爆炸范围增加 30%','轨道轰炸 · 每三轮召唤追加空袭'],
    l:['折光 · 命中后再折射一次','扩束 · 光束判定范围翻倍','光学改装 · 自选光路','聚能 · 主光束伤害增加 40%','万花筒 · 每四轮全方位散射光束'],
    s:['双翼枪管 · 每轮多发两枚弹体','灼热弹壳 · 额外向身后喷射弹丸','精密改装 · 自选射击方式','穿甲装药 · 对首领伤害提高 30%','狂暴弹幕 · 每三轮环射一圈副弹'],
    b:['回旋 · 巨锯消失前飞回身边','裂解 · 巨锯击杀会放出小锯片','锯齿改装 · 自选飞锯轨迹','撞针 · 撞墙时立即触发副武器','死亡风暴 · 每三轮多射出两枚巨锯'],
    g:['扩容 · 黑洞半径增加 15%','坍缩 · 黑洞消散引发二次爆破','引力改装 · 自选黑洞特性','点火 · 黑洞内副武器脉冲加快','双子星 · 额外生成一座小黑洞'],
    e:['超导 · 电流额外跳跃两次','回击 · 首个目标再受到一次雷击','电容改装 · 自选导电方式','过载 · 连锁射程增加 40%','落雷 · 每三轮雷击全场敌人'],
    p:['增殖 · 同时存活的虫群上限加三','延寿 · 召唤物额外存活三秒','虫群改装 · 自选寄生方式','激素 · 虫群攻击间隔缩短三成','蜂王 · 每三轮直接孵化一只虫兵']
  }
  ranks.x=ranks.b;ranks.z=ranks.e
  const paths={
    f:[['广角','扩大喷射角度'],['蓝焰','缩窄喷射角度，提升伤害'],['双喷','同时朝身后喷火']],
    r:[['集束','齐射紧盯最近目标'],['巡猎','每轮再追加两枚导弹'],['爆燃','爆炸点留下火池']],
    l:[['镜像','向背后同时开火'],['连锁','多折射两次'],['狙击','对首领伤害提高 60%']],
    s:[['聚焦','收窄弹道，适合贴脸'],['横扫','弹道加宽，多两发'],['背刺','前后同时射击']],
    b:[['分裂','同时发射两枚小型巨锯'],['巨型','直径增大六成，减速穿行'],['环绕','巨锯绕身公转']],
    g:[['永夜','黑洞多存在一秒'],['引爆','终爆半径和伤害增加'],['守卫','以自身位置开黑洞']],
    e:[['聚能','首个目标伤害翻倍'],['传导','多跳跃四次'],['雷环','开火时电击周围敌人']],
    p:[['繁殖','同时多发一个孢子'],['护卫','虫群紧贴身边射击'],['重甲','首领受伤增加 50%']]
  }
  paths.x=paths.b;paths.z=paths.e
  const perks=[
    ['火力','bolt','#ffac55',['伤害提高 6%','开火间隔缩短 8%','对首领伤害提高 20%']],
    ['科技','hole','#82f3ff',['额外一次强化刷新','芯片伤害提高 25%','连锁冷却缩短 25%']],
    ['生存','heart','#ff83ac',['初始生命增加 20','拾取补给多回 10 点','每局一次致命伤保留 30 生命']]
  ]
  const costs=[2,3,5,8,12]
  const key='fusion.career.v1'
  function fresh(){
    return {ver:1,trained:false,gold:120,metal:25,stage:0,cleared:0,pair:'sb',wins:0,runs:0,kills:0,record:0,top:0,
      weapons:Object.fromEntries(ids.map(k=>[k,{level:1,star:0,plans:0,branch:0,owned:base.includes(k)}])),
      talents:[0,0,0],boxes:[{type:'入库礼',ids:[...base],count:2}],lastDaily:''}
  }
  function pairOK(p,c){
    return typeof c==='string'&&c.length===2&&c[0]!==c[1]&&[...c].every(k=>p.weapons[k]?.owned)
  }
  function canPlay(p,n){
    return Number.isInteger(n)&&!!stages[n]&&(n===3?p.cleared>=1:n<=p.cleared)
  }
  function cost(w){
    return w.level>=10?null:{gold:30+w.level*15,metal:4+w.level*2}
  }
  function ready(p,id){
    const w=p.weapons[id]
    return w?.owned&&w.star<5&&w.plans>=costs[w.star]
  }
  function upgrade(p,id,what){
    const w=p.weapons[id]
    if(!w?.owned)return false
    if(what==='star'&&ready(p,id)){
      w.plans-=costs[w.star];w.star++
      if(w.star===5){p.metal+=w.plans*5;w.plans=0}
      return true
    }
    const price=cost(w)
    if(what==='level'&&price&&p.gold>=price.gold&&p.metal>=price.metal){
      p.gold-=price.gold;p.metal-=price.metal;w.level++;return true
    }
    return false
  }
  function researchable(p,id){
    return !!projects[id]&&!p.weapons[id].owned&&[...projects[id].need].every(k=>p.weapons[k].star>=3)
  }
  function research(p,id){
    if(!researchable(p,id))return false
    p.weapons[id].owned=true
    return true
  }
  function earned(p){
    return Math.min(9,p.cleared+Math.floor(p.kills/400))
  }
  function points(p){return earned(p)-p.talents.reduce((n,x)=>n+x,0)}
  function talent(p,index){
    if(points(p)<=0||!(p.talents[index]<3))return false
    p.talents[index]++;return true
  }
  function claim(p,id){
    const box=p.boxes[0]
    if(!box||!box.ids.includes(id)||!p.weapons[id]?.owned)return false
    const w=p.weapons[id]
    if(w.star===5)p.metal+=5*box.count
    else w.plans+=box.count
    p.boxes.shift();return true
  }
  function today(date=new Date()){
    return date.getFullYear()+'-'+(date.getMonth()+1)+'-'+date.getDate()
  }
  function settle(p,g){
    if(g.settled||g.practice||!['won','lost','banked'].includes(g.status))return null
    const n=g.stage, won=g.status==='won',endless=n===3
    if(!canPlay(p,n)||!pairOK(p,g.combo))return null
    g.settled=true
    const first=won&&!endless&&n===p.cleared
    const score=earned(p)
    const beat=won?1:g.defeated||0
    const found=g.t<5?{gold:0,metal:0}:g.found||{gold:0,metal:0}
    const gold=g.t<5?0:found.gold+20+Math.floor(g.kills*.32)+beat*70+(first?100:0)
    const metal=g.t<5?0:found.metal+4+Math.floor(g.kills/18)+beat*13+(first?20:0)
    const unlocked=ids.filter(id=>p.weapons[id].owned)
    const pool=unlocked.filter(id=>!g.combo.includes(id))
    const third=pool[g.seed%pool.length]
    const boxes=[]
    if(g.t>=5){
      boxes.push({type:beat?'精密补给':'普通补给',ids:[...g.combo,third],count:beat?4+Math.min(2,n):2})
      if(first)boxes.push({type:'首通自选',ids:unlocked,count:3})
      if(g.kills>=200&&p.lastDaily!==today()){
        boxes.push({type:'每日实验',ids:unlocked,count:2});p.lastDaily=today()
      }
    }
    p.boxes.push(...boxes);p.gold+=gold;p.metal+=metal;p.runs++;p.kills+=g.kills
    if(won)p.wins++
    if(first)p.cleared++
    p.pair=g.combo
    p.stage=first&&n<2?n+1:n
    p.top=Math.max(g.best,p.top)
    if(endless)p.record=Math.max(p.record,Math.floor(g.t))
    return {first,gold,metal,found,boxes:boxes.length,points:earned(p)-score}
  }
  // Only accept known fields. A failed read or a quota error must not stop a run.
  function decode(raw){
    const p=fresh()
    if(!raw)return p
    const d=JSON.parse(raw)
    if(d.ver!==1||!d.weapons||!Array.isArray(d.boxes))throw Error('存档格式不兼容')
    const int=(x,limit=1e9)=>Number.isSafeInteger(x)&&x>=0&&x<=limit
    for(const k of ['gold','metal','kills','wins','runs','top','record'])if(int(d[k]))p[k]=d[k]
    if(int(d.cleared,3))p.cleared=d.cleared
    if(canPlay(p,d.stage))p.stage=d.stage
    for(const k of ids){
      const w=d.weapons[k],v=p.weapons[k]
      if(!w)continue
      v.owned=v.owned||w.owned===true
      if(int(w.level,10)&&w.level>0)v.level=w.level
      if(int(w.star,5))v.star=w.star
      if(int(w.plans))v.plans=w.plans
      if(int(w.branch,2))v.branch=w.branch
    }
    if(pairOK(p,d.pair))p.pair=d.pair
    if(Array.isArray(d.talents)&&d.talents.length===3&&d.talents.every(v=>int(v,3))&&d.talents.reduce((a,b)=>a+b,0)<=earned(p))p.talents=d.talents
    p.boxes=d.boxes.filter(b=>b&&['入库礼','精密补给','普通补给','首通自选','每日实验'].includes(b.type)&&Array.isArray(b.ids)&&b.ids.length&&b.ids.every(k=>ids.includes(k)&&p.weapons[k].owned)&&int(b.count,10))
    p.trained=d.trained===true
    if(d.lastDaily===today())p.lastDaily=d.lastDaily
    return p
  }
  return {ids,base,projects,stages,quality,ranks,paths,perks,costs,key,fresh,pairOK,canPlay,cost,ready,upgrade,researchable,research,points,talent,claim,settle,today,decode}
})()
if(typeof module!=='undefined')module.exports=Career
