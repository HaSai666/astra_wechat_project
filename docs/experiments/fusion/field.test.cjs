'use strict'
const assert=require('node:assert/strict')
const C=require('./career.js')
const {Arena}=require('./rules.js')

// A pending supply box from the seven-weapon version keeps its original choices.
const old=C.fresh()
delete old.trained
for(const id of 'frl')delete old.weapons[id]
old.weapons.b.star=2;old.pair='bs'
old.boxes[0].ids=[...'sbgep']
const save=C.decode(JSON.stringify(old))
assert.equal(save.trained,false)
assert.deepEqual(save.boxes,old.boxes)
assert.equal(save.weapons.b.star,2)
assert.equal(save.pair,'bs')
for(const id of 'frl')assert.ok(save.weapons[id].owned)

const g=new Arena(199,'sb',640)
assert.equal(g.drops.length,9)
assert.ok(g.drops.every(d=>d.type==='chest'))
const p=g.player,v=g.view
assert.deepEqual([p.x-v.x,p.y-v.y],[210,320])
for(const x of [17,g.w-17])for(const y of [18,g.h-16]){
  p.x=x;p.y=y;g.follow()
  for(const h of [515,720]){
    g.resize(h)
    assert.deepEqual([p.x,p.y],[x,y])
    assert.ok(v.x>=0&&v.y>=0&&v.x+v.w<=g.w&&v.y+v.h<=g.h)
    assert.ok(x>=v.x&&x<v.x+v.w&&y>=v.y&&y<v.y+v.h)
    for(let i=0;i<4;i++){
      const e=g.flank(i)
      assert.ok(e.x>=0&&e.y>=0&&e.x<g.w&&e.y<g.h)
      assert.ok(e.x<v.x||e.x>v.x+v.w||e.y<v.y||e.y>v.y+v.h)
    }
  }
}

p.x=g.drops[0].x;p.y=g.drops[0].y
const tick=()=>g.updateDrops(1/60)
tick();tick()
assert.deepEqual(g.found,{gold:30,metal:6})
g.drop(100,200,'gold');g.drop(990,330,'metal')
g.drop(p.x,p.y,'magnet')
for(let n=0;n<60;n++)tick()
assert.deepEqual(g.found,{gold:38,metal:9})
assert.equal(g.drops.length,8)
g.drop(p.x,p.y,'guard');g.drop(p.x,p.y,'haste');tick()
assert.equal(g.guard,6);assert.equal(g.haste,8)
g.hurt(10)
assert.equal(p.hp,g.maxHp)
for(let n=0;n<490;n++)tick()
assert.equal(g.guard,0);assert.equal(g.haste,0)
const before=[save.gold,save.metal]
g.t=6;g.status='lost'
const report=C.settle(save,g)
assert.deepEqual(report.found,{gold:38,metal:9})
assert.equal(C.settle(save,g),null)
assert.deepEqual([save.gold,save.metal],[before[0]+20+38,before[1]+4+9])

const t=new Arena(7,'sb',640,undefined,true,{tutorial:true})
assert.deepEqual(t.drops,[]);assert.deepEqual(t.chips,[])
for(const [step,kind] of ['shot','blade'].entries()){
  t.lesson=step;t.shots.length=0;t.volley(0)
  assert.equal(t.shots.length,7)
  assert.ok(t.shots.every(s=>s.kind===kind))
}
t.hurt(999)
assert.equal(t.player.hp,t.maxHp)
t.status='won'
assert.equal(C.settle(save,t),null)
console.log('Legacy save, camera, spawns, loot, settlement and training OK')
