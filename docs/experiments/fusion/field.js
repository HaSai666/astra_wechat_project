'use strict'
// Render only the visible tiles. World dimensions stay independent of the canvas.
function fieldPainter(c){
  const {line,rect,txt,circle,poly}=drawKit(c)
  const hues={chest:'#ffe751',metal:'#73ddff',gold:'#ffcc28',heal:'#85ff79',guard:'#58eeff',haste:'#ff8a49',magnet:'#e89dff'}
  function terrain(g,tile){
    const {w,h,view:v}=g
    if(g.practice){c.drawImage(tile,0,0,w,h);return}
    for(let i=0;i<3;i++)for(let j=0;j<3;j++){
      const x=i*420,y=j*540
      if(x>v.x+v.w||x+420<v.x||y>v.y+v.h||y+540<v.y)continue
      c.drawImage(tile,x,y,420.6,540.6)
      const col=g.scene.color
      c.save();c.globalAlpha=.23
      txt('ABC'[i]+'0'+(j+1),x+210,y+382,32,'#dcc9ff',null)
      for(const sign of [-1,1]){
        const mid=x+210+sign*165
        for(const d of [0,18,36])poly([mid-12,y+154+d,mid,y+146+d,mid+12,y+154+d],null,col,4)
        rect(mid-7,y+323,14,112,'#0c061e',null,5)
        for(let n=0;n<5;n++)rect(mid-3,y+330+20*n,6,15,col)
      }
      c.restore()
    }
    rect(0,0,w,h,null,ink,0,22)
    rect(12,12,w-24,h-24,null,'#b16cf6',0,3)
    for(const x of [1,w-11])for(let i=0;i<h;i+=22)poly([x,i,x+9,i+5,x+9,i+16,x,i+11],gold)
    for(const y of [1,h-11])for(let i=0;i<w;i+=22)poly([i,y,i+5,y+9,i+16,y+9,i+11,y],gold)
  }
  function radar(g){
    const p=g.player,v=g.view, boss=g.boss
    if(g.practice&&!g.tutorial)return
    const k=.056,w=g.w*k,h=g.h*k
    if(!g.practice){
      const left=p.x-v.x<111&&p.y-v.y<138?v.w-w-14:14
      c.save();c.translate(left,16)
      rect(-5,-5,w+10,h+10,'#0c0926d9','#a89cd899',9,1.5)
      for(let i=1;i<3;i++){
        line(i*w/3,0,i*w/3,h,'#c8a8ff33')
        line(0,i*h/3,w,i*h/3,'#c8a8ff33')
      }
      const sweep=g.t%2.9*h/2.9
      line(0,sweep,w,sweep,'#77e8eb55')
      rect(v.x*k,v.y*k,v.w*k,v.h*k,'#6af5ff16','#aeeaff9e',1,1)
      for(const e of g.enemies)circle(e.x*k,e.y*k,e.type===2?2:1.45,'#ff5065')
      for(const d of g.drops){
        if(d.type==='chest')rect(d.x*k-2,d.y*k-2,4,4,gold,'#fffca5',.6,1)
        if(d.type==='heal')circle(d.x*k,d.y*k,1.5,hues.heal)
      }
      if(boss)circle(boss.x*k,boss.y*k,4+Math.sin(g.t*8)*.8,'#ff2250',white,1)
      circle(p.x*k,p.y*k,3.5,aqua,ink,1)
      circle(p.x*k,p.y*k,1.7,white)
      c.restore()
      const px=p.x-v.x
      let effects=[]
      if(g.haste)effects.push('急速 '+Math.ceil(g.haste)+'s')
      if(g.guard)effects.push('护盾 '+Math.ceil(g.guard)+'s')
      if(effects.length)txt(effects.join('  '),clamp(px,80,340),clamp(p.y-v.y+41,18,v.h-10),13,'#fff296')
      if(g.collectUntil>g.t)txt(g.collectText,210,26,15,gold)
    }
    if(boss){
      const dx=boss.x-v.x-v.w/2,dy=boss.y-v.y-v.h/2
      const r=Math.max(Math.abs(dx)/(v.w/2-26),Math.abs(dy)/(v.h/2-32))
      if(r>1){
        c.save();c.translate(v.w/2+dx/r,v.h/2+dy/r);c.rotate(Math.atan2(dy,dx))
        poly([12,0,-7,-11,-4,0,-7,11],'#ff4568',white,1.7);c.restore()
      }
    }
  }
  function loot(d,t){
    const a=t*4+d.x, color=hues[d.type]
    c.save();c.translate(d.x,d.y+Math.sin(a)*2.3)
    if(d.life<2)c.globalAlpha=.64+.33*Math.sin(16*t)
    const size=d.type==='chest'?24:12
    circle(0,0,size+3+Math.sin(a),color+'25',color+'65',1)
    if(d.type==='chest'){
      const beam=c.createLinearGradient(0,4,0,-68)
      beam.addColorStop(0,'#fff04594');beam.addColorStop(1,'#ffec4000')
      poly([-11,0,-21,-65,21,-65,11,0],beam)
      circle(0,12,19,'#08061e88',null,0,6)
      rect(-16,-9,32,21,'#fa9026',ink,4,2.5)
      rect(-16,-10,32,10,'#ffda48',ink,3,2.5)
      line(-11,-7,11,-7,'#fff9b7',2)
      for(const dir of [-1,1])line(10*dir,-9,10*dir,11,ink,3)
      rect(-5,-3,10,9,'#fff575',ink,2)
      poly([0,-2,3,1,0,4,-3,1],ink)
      poly([-6,-28,0,-23,6,-28],null,gold,3)
    }else if(d.type==='gold'){
      circle(0,0,8,color,ink,1.8);circle(0,0,5,null,'#cf7827',1.5)
      line(0,-3,0,3,white,2)
    }else if(d.type==='metal'){
      poly([-10,4,-5,-5,6,-8,10,1,-3,8],color,ink,1.8)
      poly([-5,-5,1,-2,6,-8],white)
      poly([1,-2,-3,8,10,1,6,-8],'#5196ec')
    }else{
      rect(-9,-9,18,18,color,ink,5)
      if(d.type==='heal'){line(-5,0,5,0,ink,3);line(0,-5,0,5,ink,3)}
      if(d.type==='haste')poly([0,-7,-5,2,0,2,-2,7,6,-2,1,-2,4,-7],ink)
      if(d.type==='guard')poly([0,-6,6,-4,4,3,0,7,-4,3,-6,-4],ink)
      if(d.type==='magnet')poly([-5,-6,-5,2,0,6,5,2,5,-6],null,ink,3)
    }
    c.restore()
  }
  function pool(f,t){
    const {x,y,r}=f
    circle(x,y,r,'#ff621635','#ff883385',1.4)
    for(let j=0;j<12;j++){
      const a=2.4*j+x,px=x+Math.cos(a)*r*(.7+.23*Math.cos(j)),py=y+Math.sin(a)*r*.75
      const l=(Math.sin(t*18+j)*.3+.7)*r*.55
      poly([px-6,py+3,px+Math.sin(j+t*6)*6,py-l,px+7,py+1],'#ff6d3990')
      line(px,py,px+1,py-l*.55,'#ffe464ca',2)
    }
  }
  function effect(f,k){
    const {kind,x,y,r,color}=f
    if(kind==='beam'){
      const {x2,y2}=f
      for(const [factor,col] of [[3.6,'#e340ff2b'],[2,'#d45af68a'],[1,color],[.44,white]])
        line(x,y,x2,y2,col,r*factor*(1-k*.85))
      for(let i=0;i<7;i++){
        const u=(i+k)/7
        circle(x+(x2-x)*u,y+(y2-y)*u,1.8,white)
      }
    }else if(kind==='flame'){
      c.save();c.translate(x,y);c.rotate(f.a)
      const hot=color==='#ff7736',grad=c.createRadialGradient(0,0,6,0,0,r)
      grad.addColorStop(0,'#fff9ba');grad.addColorStop(.43,color+'95');grad.addColorStop(1,color+'00')
      c.beginPath();c.moveTo(0,0);c.arc(0,0,r,-f.half,f.half);c.fillStyle=grad;c.fill()
      for(let i=-4;i<=4;i++){
        const a=f.half*i/4
        c.save();c.rotate(a)
        const length=r*(.6+.23*Math.cos(i*11+x)+.16*k)
        const dy=10*Math.sin(i*7+k*14)
        poly([0,0,length*.5,-9,length,dy,length*.7,6,length*.46,11],color+'a0')
        poly([0,0,length*.55,-5,length*.9,dy,length*.43,6],hot?'#ffda5d':'#88deff')
        circle(r*k,dy,3,white)
        c.restore()
      }
      c.restore()
    }
  }
  function rocket(b){
    c.save();c.translate(b.x,b.y);c.rotate(b.thrust)
    poly([-6,-4,-34,0,-6,4],'#ff8047')
    poly([-6,-2,-23,0,-6,2],white)
    poly([-9,-6,-3,-4,5,-4,11,0,5,4,-3,4,-9,6],white,ink,1.7)
    poly([3,4,11,0,3,-4],'#ff3f6c')
    rect(-6,-4,4,8,'#ed3269')
    c.restore()
  }
  return {radar,terrain,loot,pool,effect,rocket}
}
