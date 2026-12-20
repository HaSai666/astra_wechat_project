'use strict'
const assert=require('node:assert/strict')
const {Arena,CHIPS,MODS,COMBOS,GUNS}=require('./rules.js')
const seed=77
function valid(g){
  for(const e of [g.player,...g.enemies,...g.shots,...g.foes,...g.pets,...g.fx,...g.nodes]){
    for(const [key,num] of Object.entries(e))if(typeof num==='number')
      assert.ok(Number.isFinite(num)||(key==='life'&&e.kind==='drone'),[g.combo,key,num].join(' '))
  }
  assert.ok(g.shots.length<=220)
}
function run(combo,mode="move",token=seed,settings={}){
  const g=new Arena(token,combo,644,undefined,false,settings), offers=[]
  for(let frame=0;frame<60*180;frame++){
    if(g.status==='pick'){
      const t=g.t
      g.step(1/60);assert.equal(g.t,t)
      assert.equal(new Set(g.offers).size,3)
      offers.push(g.offers.slice())
      g.choose(g.offers[0])
    }
    if(g.status!=='play')break
    const e=g.nearest(g.player),a=e?Math.atan2(g.player.y-e.y,g.player.x-e.x):0
    const cx=g.player.x-g.w/2,cy=g.player.y-g.h/2
    if(mode==='idle')g.step(1/60)
    else if(mode==='circle')g.step(1/60,Math.sin(frame/60*1.15),Math.cos(frame/60*1.15))
    else g.step(1/60,Math.cos(a)-.004*cx,Math.sin(a)-.004*cy)
    if(frame%180===0)valid(g)
  }
  assert.ok(['lost','won'].includes(g.status),combo+' never ended')
  assert.ok(g.kills>10)
  return {combo,status:g.status,time:g.t,offers,kills:g.kills}
}
if(require.main===module){
  const guns=Object.keys(GUNS)
  const all=guns.flatMap(a=>guns.filter(b=>a!==b).map(b=>a+b))
  assert.deepEqual(all.sort(),Object.keys(COMBOS).sort())
  const runs=all.map(c=>run(c))
  assert.deepEqual(runs.find(r=>r.combo==='sb'),run('sb'))
  assert.ok(runs.some(r=>r.status==='won'))
  assert.equal(run('sb','idle',seed,{stage:2}).status,'lost')
  const g=new Arena(seed,'sb',644)
  g.deal();const before=g.offers.slice();g.deal(true)
  assert.ok(g.offers.some(m=>!before.includes(m)))
  g.choose(g.offers[0]);g.deal();g.choose(g.offers[0])
  const old=g.chips.slice();g.moveChip(1,0)
  assert.deepEqual(g.chips,old.reverse())
  assert.ok(g.swap());assert.equal(g.combo,'bs');assert.ok(!g.swap())
  g.resize(544);valid(g)
  const ids=Object.keys(CHIPS)
  let num=0
  for(const a of ids)for(const b of ids)for(const c of ids){
    if(new Set([a,b,c]).size!==3)continue
    const lab=new Arena(seed,all[num%all.length],640,()=>{},true)
    lab.chips=[a,b,c]
    for(let i=0;i<60*6;i++)lab.step(1/60)
    valid(lab)
    assert.equal(lab.player.hp,100);assert.ok(lab.pulses>2)
    assert.equal(lab.status,'play');num++
  }
  const stacked=new Arena(seed,'sg',560,()=>{},true)
  stacked.mods=new Set(Object.keys(MODS))
  stacked.chips=['cross','ice','pull']
  for(let i=0;i<60*34;i++){
    if(!(i%63))stacked.setCombo(all[i/63%all.length])
    stacked.step(1/60);if(!(i%30))valid(stacked)
  }
  console.log('OK. Ordered gun pairs',runs.length,'wins with auto-dodge',runs.filter(r=>r.status==='won').length,'chip permutations',num)
}
module.exports={run}
