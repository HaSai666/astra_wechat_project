// Everything in the arena uses the same ink outlines and the cover's limited palette.
const ink='#100c21', gold='#ffdb26', white='#fffcee', aqua='#5cfbff'
function drawKit(c){
  c.lineCap='round';c.lineJoin='round'
  function shape(fill,stroke,lw=2){
    if(fill){c.fillStyle=fill;c.fill()}
    if(stroke){c.strokeStyle=stroke;c.lineWidth=lw;c.stroke()}
  }
  function rect(x,y,w,h,f,s,r=0,lw=2){
    c.beginPath()
    if(r&&c.roundRect)c.roundRect(x,y,w,h,r);else c.rect(x,y,w,h)
    shape(f,s,lw)
  }
  function circle(x,y,r,f,s,lw,ry=r){
    c.beginPath();c.ellipse(x,y,r,ry,0,0,TAU);shape(f,s,lw)
  }
  function poly(v,f,s,lw){
    c.beginPath();c.moveTo(v[0],v[1])
    for(let i=2;i<v.length;i+=2)c.lineTo(v[i],v[i+1])
    if(f)c.closePath();shape(f,s,lw)
  }
  function line(x,y,X,Y,s,lw=1){poly([x,y,X,Y],null,s,lw)}
  function txt(t,x,y,size,col=white,outline=ink,italic=true){
    c.textAlign='center';c.textBaseline='middle'
    c.font=(italic?'italic ':'')+'1000 '+size+'px Arial, "PingFang SC", "Microsoft Yahei", sans-serif'
    if(outline){c.lineWidth=size*.22;c.strokeStyle=outline;c.strokeText(t,x,y)}
    c.fillStyle=col;c.fillText(t,x,y)
  }
  function saw(x,y,r,rot,color=aqua){
    c.save();c.translate(x,y);c.rotate(rot);c.scale(r/14,r/14)
    const points=[]
    for(let i=0;i<12;i++){
      const a=i*Math.PI/6
      points.push(Math.cos(a)*11,Math.sin(a)*11,Math.cos(a+.39)*15,Math.sin(a+.39)*15)
    }
    poly(points,'#eaf7ff',ink,1.45)
    circle(0,0,9,'#8887ac',ink,1)
    circle(0,0,7,color,ink,1.2);circle(0,0,3.7,ink)
    for(let i=0;i<3;i++){c.rotate(TAU/3);rect(-1.3,5,2.6,5,ink)}
    c.restore()
  }
  function gun(id,x,y,scale,dir){
    c.save();c.translate(x,y);c.rotate(dir);c.scale(scale,scale)
    const col=GUNS[id][1]
    poly([-23,1,-6,2,-11,19,-25,19,-21,9,-29,9,-29,-4], '#575575',ink,3)
    line(-20,15,-13,15,col,2)
    rect(-14,0,21,12,'#36304b',ink,2,3);rect(-10,4,12,4,ink)
    rect(-24,-12,34,21,col,ink,4,3);rect(-22,-9,27,4,white,null,2)
    poly([-22,-1,4,-1,6,7,-22,7],'#26203677')
    rect(-27,-9,6,14,'#777b95',ink,1)
    for(let i=0;i<3;i++)line(-17+i*5,-3,-19+i*5,3,ink,2.4)
    if(id==='f'){
      rect(-12,-20,16,12,'#fb6031',ink,4);rect(-8,-22,7,4,'#8d8daa',ink,1)
      rect(3,-8,27,14,'#635068',ink,2,3)
      for(let i=0;i<3;i++)rect(7+i*5,-10,3,18,'#ffb63e',ink,1,1.3)
      poly([21,-9,30,-14,30,11,21,6],col,ink,2)
      poly([31,0,38,-14,38,-6,42,-8,41,1,36,6],'#ff682a',ink,1.3)
      poly([32,0,36,-5,38,2,34,4],gold)
    }else if(id==='r'){
      rect(-12,-17,18,7,'#827f92',ink,3)
      for(let i=0;i<2;i++){
        const y=i*12-14
        rect(-2,y,27,12,'#434662',ink,3,2)
        line(2,y+3,21,y+3,'#bbb5d0',1.6)
        rect(12,y,7,12,col,ink,1,1.6)
        poly([24,y+1,31,y+1,39,y+6,31,y+11,24,y+11],col,ink,1.6)
        line(28,y+3,32,y+4,white,2)
      }
    }else if(id==='l'){
      rect(1,-10,16,18,'#6054ab',ink,4)
      for(const i of [-1,1])poly([-4,-1,7,18*i,26,15*i,37,8*i,12,10*i,8,1],col,ink,2)
      poly([4,0,21,-11,35,0,21,11],aqua,ink,2)
      poly([8,0,21,-6,31,0,21,7],'#df59ff')
      line(15,-1,26,-1,white,3)
    }else if(id==='x'){
      rect(-3,-12,30,21,'#aa5fe3',ink,5,3)
      saw(14,-3,18,.1,col)
      circle(14,-3,10,ink,'#ff84ec',2)
      circle(14,-3,6,'#380646',white,1.5)
      poly([-2,-2,6,6,17,10,35,4,26,14,5,13],col,ink)
    }else if(id==='z'){
      rect(-4,-11,34,20,'#514277',ink,5,3)
      for(const i of [-1,1])poly([0,-2,16,i*18-1,35,i*15,23,i*10,8,0],col,ink)
      circle(10,-2,10,'#a0ff82',ink,2);circle(12,-2,6,ink);circle(15,-3,2,white)
      poly([31,-11,22,1,28,1,23,11,39,-3,32,-3],aqua,ink,1.5)
    }else if(id==='s'){
      rect(-6,-16,15,6,'#fd6c38',ink,1)
      rect(3,-11,30,18,'#6b708d',ink,2,3)
      line(6,-8,30,-8,'#c8c9d8',3);line(5,-2,31,-2,ink,2)
      rect(3,1,20,9,'#ff9434',ink,2)
      for(let j=7;j<22;j+=4)line(j,4,j,8,'#a44432',2)
      for(const y0 of [-7,3])circle(33,y0,4.5,ink,'#dde1ee',2,5)
      line(15,-10,12,-4,white,2);line(19,-10,16,-4,white,2)
    }else if(id==='b'){
      rect(0,-11,32,17,'#425c89',ink,3,3)
      saw(18,-3,17,.2)
      poly([-1,-2,8,-9,18,-6,23,5,11,10,0,8],col,ink,2)
      circle(11,1,4,'#635675',ink)
    }else if(id==='g'){
      circle(14,-3,16,'#7c4ab0',ink,3)
      circle(14,-3,11,ink,'#ffb7fa',3)
      circle(14,-3,6,null,col,2);circle(16,-4,2,white)
      poly([-3,-8,3,-19,22,-20,35,-10,19,-14,9,-13,3,1],'#c9c4ff',ink)
      poly([-4,4,8,13,24,13,34,5,19,8,8,6,6,3],col,ink)
    }else if(id==='e'){
      rect(1,-9,25,16,'#414665',ink,3)
      for(let i=0;i<3;i++)rect(5+i*6,-12,5,21,aqua,ink,2)
      for(const j of [-12,3])rect(21,j,14,6,col,ink,2)
      poly([35,-16,24,-1,30,-1,26,13,40,-4,34,-4],white,ink,1.5)
    }else{
      rect(-3,-17,19,29,'#599645',ink,7,3)
      circle(7,-5,9,col,ink);circle(10,-7,3,white)
      rect(16,-11,16,18,'#5e647a',ink,2,3)
      rect(23,-13,6,22,'#c1ff72',ink,2)
      circle(34,-2,6,'#74d765',ink);circle(35,-4,1.8,white)
      circle(32,-14,3,'#aaff88',ink,1)
    }
    c.restore()
  }
  function hero(x,y,dir,t,walk,flash,gunId){
    c.save();c.translate(x,y)
    const side=Math.cos(dir)>0?1:-1
    c.scale(side,1)
    circle(0,14,18,'#08041d88',null,0,5.5)
    poly([-7,1,-18,-1,-27,-5+Math.sin(t*12)*3,-24,2,-29,7,-10,8],'#ff3d4e',ink)
    for(const i of [-1,1])rect(i*8-4,7+i*2.5*Math.sin(walk),9,9,'#70677b',ink,3)
    rect(-11,-2,22,15,'#ffac0f',ink,4)
    rect(-13,-1,24,7,'#ff4e50',ink,3)
    c.translate(0,Math.sin(t*7)*.9)
    rect(-16,-22,32,26,'#ffa620',ink,11,2.6)
    rect(-15,-20,30,19,gold,null,10)
    line(-11,-15,-6,-18,white,2.5)
    line(-2,-20,4,-15,ink,2);line(4,-20,-2,-15,ink,2)
    rect(-10,-13,26,14,ink,'#412734',6)
    poly([-6,-10,1,-7,0,-3,-4,-4],aqua)
    poly([6,-7,12,-10,11,-4,7,-3],aqua)
    circle(-14,-6,5,'#887b8c',ink);circle(-14,-6,2.7,aqua)
    c.restore()
    const recoil=flash>0?flash*22:0, ax=Math.cos(dir),ay=Math.sin(dir)
    gun(gunId,x+ax*(16-recoil),y+4+ay*(14-recoil),.455,dir)
    if(flash>.04){
      c.save();c.translate(x+ax*31,y+4+ay*29);c.rotate(dir)
      poly([0,-2,12,-10,8,-3,21,1,9,3,13,11,0,3],gold,'#ff9325',1)
      circle(4,0,5,white);c.restore()
    }
  }
  function monster(type,flash=false,variant=0){
    if(type===4&&variant){
      const ice=variant===1, col=flash?white:ice?'#68eaff':'#ff7b27',shade=ice?'#3672d6':'#c33140'
      if(ice){
        for(let j=0;j<8;j++){
          c.rotate(TAU/8)
          poly([-4,-8,0,-19,4,-8],col,ink,1.3)
          poly([0,-9,0,-16,3,-9],white)
        }
        circle(0,0,13,shade,ink)
        circle(0,0,10,col,ink,1)
        circle(0,0,7,ink)
        poly([-5,0,0,-5,5,0,0,5],white);circle(0,0,2,'#e455a3')
      }else{
        for(const dir of [-1,1]){
          poly([dir*3,-6,dir*14,-9,dir*16,-17,dir*18,-3,dir*9,2],col,ink,1.4)
          rect(dir*12-5,0,10,13,shade,ink,2)
          rect(dir*12-3,5,6,6,gold,ink,2,1)
        }
        rect(-11,-14,22,28,'#49334f',ink,5)
        poly([-8,-10,0,-5,8,-10,6,-3,0,-1,-6,-3],col,ink,1.4)
        rect(-6,1,12,10,shade,ink,2)
        for(let i=-1;i<=1;i++)line(i*3,4,i*3,8,gold,1.6)
      }
      return
    }
    const boss=type===4, brute=type===2, fly=type===3, swift=type===1
    const dark=boss?'#9d174c':brute?'#a1264f':swift?'#b62e9a':fly?'#245a9d':'#8134b2'
    const col=flash?'#ffffee':boss?'#ff3369':brute?'#fc655b':swift?'#ff70d2':fly?'#74c8ff':'#c071fb'
    if(boss||brute){
      for(let i of [-1,1]){
        poly([i*6,-7,i*14,-15,i*13,-5,i*10,0],white,ink,1.4)
        rect(i*12-4,0,8,10,dark,ink,3,1.5)
      }
    }
    if(fly||swift){
      for(let i of [-1,1])poly([i*6,-3,i*18,-11,i*14,4,i*8,7],col,ink,1.8)
    }
    for(const i of [-1,1])circle(i*6,9,4,dark,ink,1.5,3.6)
    circle(0,0,12,dark,ink,1.8,11)
    circle(0,-2,10.8,col,null,0,8.4)
    circle(-5,-6,2.2,'#ffffff8a',null,0,1.2)
    if(boss||brute){
      poly([-10,-6,-7,-11,7,-11,10,-6,9,0,0,3,-9,0],'#3b304e',ink,1.5)
      if(boss)poly([-9,-10,-8,-16,-3,-12,0,-18,3,-12,8,-16,9,-10],gold,ink,1.35)
      for(const i of [-1,1])poly([i,-3,i*8,-6,i*6,-1,i,0],gold)
    }else{
      circle(0,-1,6.7,white,ink,1.5,5.6)
      circle(1,0,4.3,ink);circle(2,-1,2.6,'#ff416f');circle(2,-2,1.4,white)
    }
    if(!fly){
      circle(0,6,6,ink,null,0,2.9)
      for(const i of [-1,1])poly([i,4,i*4,4,i*3,7],white)
    }else circle(0,7,2.3,'#ff4050',ink,1)
  }
  return {rect,circle,poly,line,txt,saw,gun,hero,monster}
}
const weaponArt={}
for(const id of Object.keys(GUNS)){
  const sheet=document.createElement('canvas')
  sheet.width=592;sheet.height=352
  sheet.getContext("2d").scale(2,2)
  drawKit(sheet.getContext('2d')).gun(id,140,94,3.57,-.19)
  weaponArt[id]=sheet.toDataURL()
}
const mobs=Array.from({length:10},(_,k)=>{
  const canvas=document.createElement('canvas'), r=k%5===4?176:70
  canvas.width=canvas.height=r*2
  const c=canvas.getContext('2d')
  c.translate(r,r);c.scale(r/20,r/20)
  drawKit(c).monster(k%5,k>=5)
  return canvas
})
const chiefs=Array.from({length:3},(_,variant)=>[false,true].map(flash=>{
  const plate=document.createElement('canvas')
  plate.width=plate.height=240
  const ctx=plate.getContext('2d')
  ctx.translate(120,120);ctx.scale(6,6)
  drawKit(ctx).monster(4,flash,variant)
  return plate
}))
function floorArt(w,h,k,stage,border){
  const floor=document.createElement('canvas')
  floor.width=w*k;floor.height=h*k
  const c=floor.getContext('2d'),{circle,line,poly,rect,txt}=drawKit(c)
  c.scale(k,k)
  const rnd=pickRng(33)
  rect(0,0,w,h,'#201833')
  for(let i=0;i<w;i+=60)for(let j=0;j<h;j+=60){
    rect(i+1,j+1,58,58,rnd()>.4?'#352952':'#31274b',null,4)
    line(i+5,j+2,i+55,j+2,'#463660')
    for(const dx of [6,54])circle(i+dx,j+6,1.15,'#231934')
    if(rnd()<.09){
      rect(i+8,j+18,44,28,'#261e3b','#433756',3)
      for(let s=0;s<5;s++)line(i+14,j+22+s*5,i+45,j+22+s*5,'#382c51',2)
    }
    for(let r=0;r<10;r++)circle(i+rnd()*60,j+rnd()*60,rnd()*1.6,'#a392e511')
  }
  c.save();c.translate(w/2,h/2);c.rotate(-.24);c.globalAlpha=.15
  circle(0,0,87,null,'#a78eff',3)
  circle(0,0,77,null,'#a78eff',1)
  for(let i=0;i<24;i++){line(0,80,0,86,'#a78eff',4);c.rotate(Math.PI/12)}
  rect(-47,-37,94,61,'#b6a6fa',null,19)
  for(const i of [-1,1]){
    line(i*21-7,-18,i*21+7,-4,'#19122d',7)
    line(i*21-7,-4,i*21+7,-18,'#19122d',7)
  }
  for(const i of [-1,0,1])rect(i*17-6,15,12,21,'#b6a6fa',null,3)
  c.restore()
  if(border)for(let i=0;i<2;i++){
    c.save()
    if(i){c.translate(w,h);c.rotate(Math.PI)}
    rect(0,0,w,6,'#181129')
    for(let x=0;x<w;x+=18)poly([x,0,x+9,0,x+4,6,x-5,6],'#a98242')
    rect(0,0,7,h,'#18132a')
    for(let y=8;y<h;y+=74){
      rect(1,y,5,51,'#43355c')
      rect(2,y+5,3,20,'#8155bd')
      line(7,y,7,y+51,'#6c5394',1.6)
    }
    c.restore()
  }
  const light=c.createRadialGradient(w/2,h/2,55,w/2,h/2,h*.66)
  light.addColorStop(0,'#ac80ff12');light.addColorStop(1,'#10072c99')
  rect(0,0,w,h,light)
  if(stage){
    c.globalCompositeOperation='color'
    rect(0,0,w,h,['','#266d8a','#8e3b22','#553087'][stage])
    c.globalCompositeOperation='source-over'
  }
  return floor
}
function arenaPainter(canvas){
  const c=canvas.getContext('2d'),{rect,circle,poly,line,txt,saw,hero}=drawKit(c)
  const field=fieldPainter(c)
  let floor
  function resize(stage=0,practice=false){
    const k=Math.min(2.35,devicePixelRatio*canvas.clientWidth/420)
    const h=Math.round(420*canvas.clientHeight/canvas.clientWidth)
    canvas.width=420*k;canvas.height=h*k
    c.setTransform(k,0,0,k,0,0);c.lineJoin='round';c.lineCap='round'
    floor=floorArt(420,practice?h:540,k,stage,practice)
    return h
  }
  function voidField(x,y,r,t){
    c.save();c.translate(x,y);c.rotate(t*3)
    circle(0,0,r,'#7a44ff38','#c492ff99',1.6)
    circle(0,0,r*.47,'#231049af','#c16dfc',3)
    c.beginPath();c.ellipse(0,0,r*.84,r*.26,-.36,0,TAU);c.strokeStyle='#ffbafab5';c.lineWidth=1.5;c.stroke()
    for(let i=0;i<3;i++){
      c.rotate(TAU/3)
      c.strokeStyle=['#c285fa','#fff0fe','#9657ff'][i];c.lineWidth=2
      c.beginPath();c.arc(r*.24,0,r*.55,-1.25,1.16);c.stroke()
    }
    circle(0,0,r*.29,'#120925','#efaaff',2)
    c.restore()
  }
  function showFx(f,age){
    const {kind,x,y,r,color}=f
    const k=age/f.life
    c.globalAlpha=1-k*k
    if(kind==='beam'||kind==='flame')field.effect(f,k)
    else if(kind==='ring'||kind==='burst'||kind==='ice'){
      circle(x,y,r*(.42+.58*k),kind==='ring'?null:color+'40',color,(1-k)*4)
      if(kind==='burst'){
        const v=[]
        for(let i=0;i<26;i++){
          const d=r*(i%2?.4:.85)*(1-k),a=i*TAU/26
          v.push(x+Math.cos(a)*d,y+Math.sin(a)*d)
        }
        poly(v,white+'a0',color,2)
      }
      if(kind==='burst'||kind==='ice'){
        for(let j=0;j<9;j++){
          const a=j*TAU/9,dx=Math.cos(a)*r,dy=Math.sin(a)*r
          line(x+dx*k*.95,y+dy*k*.95,x+dx*.95,y+dy*.95,color,2)
        }
      }
    }else if(kind==='laser'){
      for(const [X,Y] of [[1400,0],[0,1750]]){
        line(x-X,y-Y,x+X,y+Y,color,(1-k)*17)
        line(x-X,y-Y,x+X,y+Y,white,(1-k)*7)
      }
    }else if(kind==='text'){
      txt(f.text,x+Math.sin(x)*k*11,y-k*30,r,color)
    }else if(kind==='spark'){
      line(x+f.vx*age*.62,y+f.vy*age*.62,x+f.vx*age,y+f.vy*age,color,r*(1-k))
    }else if(kind==='arc'){
      const v=[x,y]
      for(let j=1;j<7;j++)v.push(x+(f.x2-x)*j/7+Math.sin(j*12+x*4+k)*8,y+(f.y2-y)*j/7+Math.sin(j*4+y)*7)
      v.push(f.x2,f.y2)
      poly(v,null,color+'61',r*3);poly(v,null,color,r*1.5);poly(v,null,white,r*.58)
    }
    c.globalAlpha=1
  }
  function draw(g,joy){
    const {player:p,t,view:v}=g
    const {w,h}=v
    c.save()
    if(g.shake>0)c.translate((Math.random()-.5)*g.shake,(Math.random()-.5)*g.shake)
    c.translate(-v.x,-v.y)
    field.terrain(g,floor)
    for(const f of g.fields)field.pool(f,t)
    for(const f of g.fx)if(f.kind==='splat'){
      c.globalAlpha=.5*f.ttl/f.life;circle(f.x,f.y,f.r,f.color,null,0,f.r*.62)
      circle(f.x+f.r,f.y-6,3,f.color);c.globalAlpha=1
    }
    for(const b of g.shots)if(b.kind==='well'||b.payload==='g'||b.growing)voidField(b.x,b.y,b.kind==='well'?b.r:b.r*3.3,t)
    for(const m of g.mines){
      circle(m.x,m.y,m.r,'#ff431b44','#ff6c49',2)
      circle(m.x,m.y,m.r*m.warn/1.3,null,'#ffedaa',2)
      txt('!',m.x,m.y,21,gold)
    }
    for(const e of g.enemies)if(e.charge>0){
      c.save();c.translate(e.x,e.y);c.rotate(e.dir)
      rect(0,-e.r,220,e.r*2,'#ff415549','#ff4762')
      line(0,0,220,0,'#ff8888',2)
      for(let x=45;x<220;x+=40)poly([x,-6,x+7,0,x,6],null,'#fff3d3',2)
      c.restore()
    }
    for(const d of g.drops)if(Math.abs(d.x-v.x-210)<255&&Math.abs(d.y-v.y-h/2)<h/2+66)field.loot(d,t)
    for(const e of g.enemies){
      const r=e.r*1.67,bob=2*Math.sin(t*7+e.phase)
      circle(e.x,e.y+e.r*.77,e.r,'#09091d80',null,0,e.r*.45)
      c.drawImage(e.type===4?chiefs[e.variant][Number(e.flash>.03)]:mobs[e.type+(e.flash>.03?5:0)],e.x-r,e.y-r+bob,r*2,r*2)
      if(e.infected)circle(e.x,e.y,e.r+1,'#90ff674e','#9aff76',1.8)
      if(g.freeze>0||e.chill>t)circle(e.x,e.y,e.r+2,'#77e2ff7d',aqua,1.6)
      if(e.type>1&&e.type!==4&&e.hp<e.max){
        rect(e.x-e.r,e.y-e.r-7,e.r*2,3,ink)
        rect(e.x-e.r,e.y-e.r-7,e.r*2*e.hp/e.max,3,'#ff5279')
      }
    }
    for(const b of g.shots){
      const {x,y,r,kind}=b
      if(kind==='well'){
        if(b.payload==='b')for(let i=0;i<3;i++){
          const a=t*6+i*TAU/3
          saw(x+r*.61*Math.cos(a),y+r*.61*Math.sin(a),15,t*11)
        }
        continue
      }
      if(kind==='rocket'){field.rocket(b);continue}
      const color={ember:'#ff7835',blade:aqua,saw:'#fff165',shot:'#ffbe38',zap:aqua,seed:'#d28bff',spore:'#a4ff68',bug:'#8afc91'}[kind]
      line(x,y,x-b.vx*.063,y-b.vy*.063,color+'77',r*1.25)
      if(b.hits){
        c.beginPath();c.arc(x,y,r+2,b.age*15,b.age*15+4.2)
        c.strokeStyle=color;c.lineWidth=1.5;c.stroke()
        if(kind==='saw')circle(x,y,r+4,'#ffee4440',gold,2)
        saw(x,y,r,b.age*13,color)
      }else{
        circle(x,y,r,color,ink,1);circle(x,y,r*.55,white)
      }
    }
    if(g.mods.has('orbit')){
      circle(p.x,p.y,55,null,'#99eeff66',1)
      for(let i=0;i<3;i++){
        const a=g.orbit+i*TAU/3
        saw(p.x+55*Math.cos(a),p.y+55*Math.sin(a),15,t*13)
      }
    }
    for(const f of g.pets){
      const {x,y}=f
      circle(x,y,9,f.kind==='drone'?gold:'#86f573',ink,2)
      rect(x-7,y-4,14,8,ink,null,3);circle(x+1,y,3,aqua)
      if(GUNS[f.kind])line(x,y+4,x+11*Math.cos(f.a),y+4+11*Math.sin(f.a),GUNS[f.kind][1],4)
    }
    for(const f of g.fx)if(f.kind!=='splat')showFx(f,f.life-f.ttl)
    for(const f of g.foes){
      circle(f.x,f.y,f.r+5,'#ff355755')
      circle(f.x,f.y,f.r,'#ff235b',white,1.8)
    }
    if(g.guard>0){
      circle(p.x,p.y,32,'#46efff29','#8bfcff',2.5)
      circle(p.x,p.y,36+Math.sin(t*7),null,'#66e9ff66',1.5)
    }
    if(g.haste>0)circle(p.x,p.y,27,'#ff9d1833',gold,2)
    if(p.iframes>0)circle(p.x,p.y,24,'#64eaff44',aqua,2)
    circle(p.x,p.y,22,null,'#fff457a6',1.4)
    hero(p.x,p.y,p.a,t,p.run,g.gunFlash,g.combo[0])
    c.restore()
    c.save()
    field.radar(g)
    if(g.hit>0)rect(0,0,w,h,'#ff2f6318','#ff526790',0,19)
    if(!g.tutorial&&g.chainTime>0&&g.chain>=6&&!(p.x-v.x<111&&p.y-v.y<138)){
      txt(g.chain+' 连击',w-56,33,Math.min(23,15+g.chain*.24),gold)
    }
    if(joy){
      circle(joy.x,joy.y,37,'#ffffff17','#ffffff66')
      circle(joy.x+joy.dx*31,joy.y+joy.dy*31,15,'#fff14890','#fff8ac')
    }
    c.restore()
  }
  return {draw,resize}
}
