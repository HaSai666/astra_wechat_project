'use strict'
const assert=require('node:assert/strict')
const C=require('./career.js')
const {Arena,COMBOS}=require('./rules.js')
const roundTrip=p=>C.decode(JSON.stringify(p))
const config=p=>({stage:p.stage,weapons:p.weapons,talents:p.talents,allowed:C.ids.filter(k=>p.weapons[k].owned)})
const arena=(p,pair=p.pair)=>new Arena(119,pair,648,undefined,false,config(p))
const p=C.fresh()
assert.deepEqual(roundTrip(p),p)
assert.deepEqual(C.stages.map((_,i)=>C.canPlay(p,i)),[true,false,false,false])
assert.equal(C.claim(p,'x'),false)
assert.ok(C.claim(p,'b'))
assert.equal(C.claim(p,'s'),false)
assert.ok(C.upgrade(p,'b','star'))
assert.equal(C.upgrade(p,'b','star'),false)
assert.ok(C.upgrade(p,'b','level'))
assert.deepEqual([p.gold,p.metal],[75,19])
assert.equal(C.research(p,'x'),false)
const game=arena(p)
assert.equal(game.setCombo('xs'),false)
assert.equal(game.stars,0)
assert.equal(game.power,1.03)
game.swap()
assert.equal(game.stars,1)
const range=new Arena(20,'xs',640,undefined,true)
range.status='won'
assert.equal(C.settle(p,range),null)
assert.equal(C.settle(p,game),null)
const awards=(s,outcome='won',kills=216)=>{
  const g=arena(s)
  g.status=outcome;g.kills=kills;g.t=79
  const got=C.settle(s,g)
  assert.ok(got)
  assert.equal(C.settle(s,g),null)
  return got
}
assert.equal(awards(p,'lost',70).first,false)
assert.equal(p.cleared,0)
assert.equal(awards(p).first,true)
assert.equal(p.stage,1);assert.equal(C.canPlay(p,3),true)
assert.equal(p.boxes.length,4)
p.stage=0
assert.equal(awards(p).first,false)
assert.equal(p.boxes.length,5)
assert.equal(p.boxes.filter(b=>b.type==='每日实验').length,1)
assert.deepEqual(roundTrip(p),p)
p.stage=1
awards(p);awards(p)
assert.equal(p.cleared,3);assert.equal(p.stage,2)
assert.ok(C.talent(p,0))
assert.ok(C.talent(p,1))
assert.ok(C.talent(p,2))
assert.equal(arena(p).maxHp,120)
p.stage=3
const early=arena(p)
early.t=1;early.status='banked'
const empty=C.settle(p,early)
assert.deepEqual([empty.gold,empty.metal,empty.boxes],[0,0,0])
for(const k of C.ids){
  const w=p.weapons[k]
  if(!w.owned)assert.ok(C.research(p,k))
  assert.equal(C.research(p,k),false)
  w.plans=40;p.gold=p.metal=5000
  while(w.star<5)assert.ok(C.upgrade(p,k,'star'))
  while(w.level<10)assert.ok(C.upgrade(p,k,'level'))
  assert.equal(C.upgrade(p,k,'level'),false)
  assert.equal(C.upgrade(p,k,'star'),false)
  assert.equal(w.plans,0)
}
const metal=p.metal
assert.ok(C.claim(p,'s'))
assert.equal(p.metal,metal+10)
p.kills=7100
p.talents=[3,3,3]
assert.equal(C.points(p),0)
assert.equal(C.talent(p,0),false)
assert.deepEqual(roundTrip(p),p)
const g=arena(p)
g.hurt(900)
assert.equal(g.savedOnce,true)
assert.equal(g.player.hp,30)
for(let i=0;i<4;i++){
  g.t=g.bossAt;g.waves()
  assert.equal(g.boss.variant,i%3)
  g.hitMob(g.boss,100000)
  assert.equal(g.boss,null)
  assert.equal(g.status,'play')
}
g.status='banked'
assert.ok(C.settle(p,g))
assert.ok(p.record>=150)
assert.equal(g.defeated,4)
let tested=0
for(const branch of [0,1,2]){
  for(const w of Object.values(p.weapons))w.branch=branch
  for(const combo of Object.keys(COMBOS)){
    const test=arena(p,combo)
    test.mods.add('rapid');test.mods.add('twin')
    for(let i=0;i<270;i++){
      if(i===135)test.swap()
      test.step(1/60)
    }
    for(const a of [...test.shots,...test.pets,...test.enemies]){
      assert.ok(Number.isFinite(a.x)&&Number.isFinite(a.y),combo)
    }
    assert.ok(test.damage>0&&test.shots.length<=220,combo)
    tested++
  }
}
console.log('OK. Save/load, unlocks, payouts, crafting, talents, trials, endless, max-rank builds:',tested)
