import { useEffect, useMemo, useState } from "react";

type Mode = "rush" | "precision" | "chaos";
type Difficulty = "easy" | "normal" | "hard" | "insane";
const settings: Record<Difficulty,{size:number;seconds:number;life:number;moveMs:number}> = {
  easy:{size:54,seconds:45,life:5,moveMs:1900},
  normal:{size:42,seconds:35,life:4,moveMs:1450},
  hard:{size:32,seconds:30,life:3,moveMs:1050},
  insane:{size:24,seconds:25,life:2,moveMs:700}
};
const modes: {id:Mode;name:string;detail:string}[]=[
  {id:"rush",name:"Target Rush",detail:"Hit as many targets as possible before the clock runs out."},
  {id:"precision",name:"Pixel Precision",detail:"Small targets, limited misses. Every click counts."},
  {id:"chaos",name:"Good vs. Evil",detail:"Hit teal targets. Avoid amber decoys or lose a life."}
];
function randomPoint(){return {x:8+Math.random()*82,y:12+Math.random()*72};}
export default function MouseArcade(){
  const [mode,setMode]=useState<Mode>("rush");
  const [difficulty,setDifficulty]=useState<Difficulty>("normal");
  const [level,setLevel]=useState(1);
  const [playing,setPlaying]=useState(false);
  const [position,setPosition]=useState(randomPoint);
  const [targetKind,setTargetKind]=useState<"good"|"bad">("good");
  const [score,setScore]=useState(0);
  const [misses,setMisses]=useState(0);
  const [lives,setLives]=useState(4);
  const [seconds,setSeconds]=useState(35);
  const config=settings[difficulty];
  const targetCount=useMemo(()=>10+level*5,[level]);
  const completed=!playing&&(score>=targetCount||seconds===0||lives<=0);
  useEffect(()=>{
    if(!playing)return;
    const timer=window.setInterval(()=>setSeconds(v=>Math.max(0,v-1)),1000);
    return ()=>window.clearInterval(timer);
  },[playing]);
  useEffect(()=>{
    if(!playing)return;
    const mover=window.setInterval(()=>{setPosition(randomPoint());setTargetKind(mode==="chaos"&&Math.random()<.34?"bad":"good");},Math.max(360,config.moveMs-(level-1)*90));
    return ()=>window.clearInterval(mover);
  },[playing,mode,config.moveMs,level]);
  useEffect(()=>{if(playing&&(seconds===0||lives<=0||score>=targetCount))setPlaying(false);},[playing,seconds,lives,score,targetCount]);
  function start(nextLevel=level){setScore(0);setMisses(0);setLives(config.life);setSeconds(Math.max(15,config.seconds-(nextLevel-1)*2));setPosition(randomPoint());setTargetKind("good");setPlaying(true);}
  function clickTarget(){if(!playing)return;if(targetKind==="bad"){setLives(v=>Math.max(0,v-1));setMisses(v=>v+1);}else{setScore(v=>v+1);}setPosition(randomPoint());setTargetKind(mode==="chaos"&&Math.random()<.34?"bad":"good");}
  function miss(){if(!playing)return;setMisses(v=>v+1);if(mode!=="rush")setLives(v=>Math.max(0,v-1));}
  return <section className="mouse-arcade mouse-game-card">
    <div className="mouse-arcade-head"><div><span className="eyebrow">POINTER ARCADE · LEVELS 01–10</span><h2>Mouse control: arcade mode</h2><p>Train speed, precision and decision-making. Works with a mouse, trackpad or touchscreen.</p></div><div className="mouse-score"><strong>{score}/{targetCount}</strong><span>hits</span></div></div>
    <div className="arcade-controls">
      <label>GAME MODE<select value={mode} onChange={e=>{setMode(e.target.value as Mode);setPlaying(false);}}>{modes.map(m=><option key={m.id} value={m.id}>{m.name}</option>)}</select></label>
      <label>DIFFICULTY<select value={difficulty} onChange={e=>{setDifficulty(e.target.value as Difficulty);setPlaying(false);}}><option value="easy">Easy · relaxed</option><option value="normal">Normal · balanced</option><option value="hard">Hard · fast</option><option value="insane">Insane · tiny + rapid</option></select></label>
      <label>LEVEL<select value={level} onChange={e=>{setLevel(Number(e.target.value));setPlaying(false);}}>{Array.from({length:10},(_,i)=><option key={i+1} value={i+1}>Level {i+1}</option>)}</select></label>
    </div>
    <p className="arcade-mode-detail">{modes.find(m=>m.id===mode)?.detail} Level {level} requires {targetCount} hits.</p>
    <div className={"mouse-arcade-board mode-"+mode} onClick={miss} role="group" aria-label="Mouse arcade game board">
      {playing?<button type="button" className={"arcade-target "+(targetKind==="bad"?"is-decoy":"")} style={{left:position.x+"%",top:position.y+"%",width:config.size+"px",height:config.size+"px"}} onClick={e=>{e.stopPropagation();clickTarget();}} aria-label={targetKind==="bad"?"Avoid this decoy":"Hit target"} />:<div className="arcade-board-message"><strong>{completed?(score>=targetCount?"LEVEL CLEARED!":"ROUND OVER"):"READY PLAYER ONE?"}</strong><span>{completed?"Run it back, change difficulty or unlock the next level.":"Choose your mode, difficulty and level, then start."}</span></div>}
      <div className="arcade-hud"><span>TIME {seconds}s</span><span>MISS {misses}</span><span>LIVES {"♥".repeat(Math.max(0,lives))}</span></div>
    </div>
    <div className="mouse-game-footer"><span>Best next move: {mode==="chaos"?"watch the target colour before clicking":mode==="precision"?"slow down and aim for the centre":"keep your pointer moving"}.</span><div className="arcade-actions"><button className="button button-secondary" type="button" onClick={()=>setLevel(v=>Math.max(1,v-1))} disabled={level===1}>Previous level</button><button className="button button-primary" type="button" onClick={()=>{if(completed&&score>=targetCount){const nextLevel=Math.min(10,level+1);setLevel(nextLevel);start(nextLevel);}else start();}}>{playing?"Restart round":completed&&score>=targetCount?"Next level":"Start game"}</button></div></div>
  </section>;
}
