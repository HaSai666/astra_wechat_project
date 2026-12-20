// Small, local Web Audio synthesizer. No network requests or audio before a gesture.
const sound=(()=>{
  let ac, master, noise, enabled=true, lastPop=0,lastImpact=-1
  try{enabled=localStorage.getItem('fusionSound')!=='off'}catch{}
  function wake(){
    if(!enabled)return
    try{
      if(!ac){
        const Context=window.AudioContext||window.webkitAudioContext
        if(!Context)return
        ac=new Context()
        master=ac.createGain();master.gain.value=.34;master.connect(ac.destination)
        noise=ac.createBuffer(1,ac.sampleRate*.26,ac.sampleRate)
        const data=noise.getChannelData(0)
        for(let j=0;j<data.length;j++)data[j]=Math.random()*2-1
      }
      if(ac.state==='suspended')ac.resume().catch(()=>{})
    }catch{ac=null}
  }
  function tone(from,to,span,amp,wave='sine',delay=0){
    const start=ac.currentTime+delay
    const gain=ac.createGain()
    gain.gain.setValueAtTime(.0001,start)
    gain.gain.linearRampToValueAtTime(amp,start+.006)
    gain.gain.exponentialRampToValueAtTime(.0001,start+span)
    gain.connect(master)
    let src
    if(wave==='noise'){
      src=ac.createBufferSource();src.buffer=noise
      const lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.value=from
      src.connect(lp);lp.connect(gain)
    }else{
      src=ac.createOscillator();src.type=wave
      src.frequency.setValueAtTime(from,start);src.frequency.exponentialRampToValueAtTime(to,start+span)
      src.connect(gain)
    }
    src.start(start);src.stop(start+span+.01)
  }
  function play(id){
    if(!enabled||!ac)return
    if(id==='pop'){
      if(ac.currentTime-lastPop<.065)return
      lastPop=ac.currentTime;tone(520,115,.106,.25)
    }else if(id==='s'){tone(200,34,.34,.86);tone(4200,1,.21,.6,'noise');tone(640,240,.08,.13,'square',.066)}
    else if(id==='f'){tone(1480,1,.25,.32,'noise');tone(120,60,.2,.15)}
    else if(id==='r'){tone(135,670,.3,.23,'triangle');tone(850,1,.21,.24,'noise')}
    else if(id==='l'){tone(1500,85,.35,.15,'sawtooth');tone(680,65,.27,.24)}
    else if(id==='impact'){
      if(ac.currentTime-lastImpact<.1)return
      lastImpact=ac.currentTime;tone(148,32,.34,.58);tone(930,1,.19,.38,'noise')
    }
    else if(id==='rank'){
      tone(145,45,.54,.45);tone(2900,1,.23,.27,'noise')
      ;[392,494,587,784,988,1175,1568].forEach((n,i)=>tone(n,n,.54,.38,'triangle',.06*i))
    }
    else if(id==='forge'){tone(480,320,.18,.4);tone(1840,1,.15,.3,'noise');tone(712,1220,.24,.28,'triangle',.07)}
    else if(id==='loot')tone(865,1360,.14,.25)
    else if(id==='b'){tone(100,320,.45,.18,'sawtooth');tone(230,50,.32,.6);tone(3200,1,.23,.29,'noise')}
    else if(id==='e'){tone(1250,98,.23,.19,'sawtooth');tone(2100,1,.19,.2,'noise')}
    else if(id==='implode'){tone(130,40,.25,.51);tone(1650,1,.15,.39,'noise')}
    else if(id==='g'){tone(75,345,.39,.37);tone(226,48,.45,.37,'triangle',.14)}
    else if(id==='p')tone(185,720,.19,.27)
    else if(id==='swap'){tone(180,600,.15,.29,'triangle');tone(550,1020,.13,.3,'triangle',.07)}
    else if(id==='hurt'||id==='boss'){tone(164,40,.36,.39,'sawtooth');tone(700,1,.25,.41,'noise')}
    else {
      const notes={pick:[523,659,784],heal:[790,1090],won:[392,523,659,784,1047],lost:[330,294,196,128]}[id]||[490]
      notes.forEach((n,i)=>tone(n,n*.98,.31,.42,'triangle',i*.09))
    }
  }
  return {wake,play,get enabled(){return enabled},toggle(){
    enabled=!enabled
    try{localStorage.setItem('fusionSound',enabled?'on':'off')}catch{}
    if(master)master.gain.value=enabled?.34:0
    if(enabled){wake();play('heal')}
  }}
})()
