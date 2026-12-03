import { useEffect, useState } from "react";
import { completeFunTask } from "../lib/fun-run";

type Mode={id:string;name:string;rule:string;kind:"click"|"decoy"|"sequence"|"hover"|"drag"|"reaction"|"corner"|"precision"|"memory"|"tracking"};
const modes:Mode[]=[
 {id:"target-hunt",name:"Target Hunt",rule:"Hit each target before the timer runs out.",kind:"click"},
 {id:"decoy-dodge",name:"Decoy Dodge",rule:"Find the one real target. The decoys cost a life.",kind:"decoy"},
 {id:"sequence-memory",name:"Sequence Memory",rule:"Memorise the numbered sequence, then repeat it in order.",kind:"sequence"},
 {id:"hover-control",name:"Hover Control",rule:"Move onto the highlighted tile without clicking. Tap works on touchscreens.",kind:"hover"},
 {id:"drag-drop",name:"Drag Precision",rule:"Drag the small token into the shrinking target zone.",kind:"drag"},
 {id:"reaction-snap",name:"Reaction Snap",rule:"Wait for the target to appear. Clicking too early costs a life.",kind:"reaction"},
 {id:"corner-chase",name:"Corner Chase",rule:"Targets jump between corners. Follow the sequence quickly.",kind:"corner"},
 {id:"pixel-perfect",name:"Pixel Perfect",rule:"Hit a tiny target that shrinks every level.",kind:"precision"},
 {id:"memory-grid",name:"Grid Recall",rule:"Watch a path flash across the grid, then repeat it.",kind:"memory"},
 {id:"moving-target",name:"Moving Target",rule:"Track a moving target and click it before it relocates.",kind:"tracking"}
];
type Progress=Record<string,number>;
const KEY="typnivo-mouse-zone-progress-v1";
const read=():Progress=>{try{const x=JSON.parse(localStorage.getItem(KEY)||"{}");return x&&typeof x==="object"?x as Progress:{};}catch{return{};}};
const randomCell=()=>Math.floor(Math.random()*20);
const randomPoint=()=>({x:8+Math.random()*82,y:10+Math.random()*76});
export default function MouseGameZone(){
 const [selected,setSelected]=useState(modes[0].id);
 const [progress,setProgress]=useState<Progress>(read);
 const [level,setLevel]=useState(1);
 const [playing,setPlaying]=useState(false);
 const [seconds,setSeconds]=useState(35);
 const [lives,setLives]=useState(3);
 const [score,setScore]=useState(0);
 const [feedback,setFeedback]=useState("");
 const [targetCell,setTargetCell]=useState(randomCell);
 const [sequence,setSequence]=useState<number[]>([]);
 const [sequenceIndex,setSequenceIndex]=useState(0);
 const [showSequence,setShowSequence]=useState(false);
 const [targetPoint,setTargetPoint]=useState(randomPoint);
 const [decoys,setDecoys]=useState<number[]>([]);
 const [reactionReady,setReactionReady]=useState(false);
 const [dragging,setDragging]=useState(false);
 const [cleared,setCleared]=useState(false);
 const mode=modes.find(item=>item.id===selected)??modes[0];
 const needed=mode.kind==="sequence"||mode.kind==="memory"?3+Math.floor(level*.24):8+Math.floor(level*1.05);
 const targetSize=Math.max(9,42-level*.62);
 const difficultyLabel=level<10?"Warm-up":level<20?"Focused":level<30?"Advanced":level<40?"Expert":"Nightmare";
 useEffect(()=>{const saved=read();setProgress(saved);setLevel(Math.min(50,Math.max(1,Number(saved[selected]||1))));},[selected]);
 useEffect(()=>{const refresh=()=>{const saved=read();setProgress(saved);setLevel(Math.min(50,Math.max(1,Number(saved[selected]||1))));};window.addEventListener("typnivo:fun-run-change",refresh);return()=>window.removeEventListener("typnivo:fun-run-change",refresh);},[selected]);
 useEffect(()=>{if(!playing)return;const timer=window.setInterval(()=>setSeconds(v=>{if(v<=1){window.clearInterval(timer);setPlaying(false);setFeedback("Time expired. Retry this level.");return 0;}return v-1;}),1000);return()=>window.clearInterval(timer);},[playing]);
 useEffect(()=>{if(!playing||mode.kind!=="reaction")return;setReactionReady(false);const timer=window.setTimeout(()=>setReactionReady(true),Math.max(180,1100-level*17));return()=>window.clearTimeout(timer);},[playing,score,mode.kind,level]);
 useEffect(()=>{if(!playing||mode.kind!=="tracking")return;const mover=window.setInterval(()=>setTargetPoint(randomPoint()),Math.max(320,1500-level*22));return()=>window.clearInterval(mover);},[playing,mode.kind,level]);
 useEffect(()=>{if(!playing||mode.kind!=="memory"&&mode.kind!=="sequence")return;setShowSequence(true);const timer=window.setTimeout(()=>setShowSequence(false),Math.max(550,1900-level*24));return()=>window.clearTimeout(timer);},[playing,score,mode.kind,level]);
 useEffect(()=>{if(!cleared)return;const timer=window.setTimeout(()=>{if(level>=50){const finalProgress={...progress,[selected]:50};setProgress(finalProgress);try{localStorage.setItem(KEY,JSON.stringify(finalProgress));}catch{/* Keep completion visible for this session. */}setFeedback("All 50 levels conquered. Mouse mastery unlocked.");setCleared(false);return;}const nextLevel=level+1;const next={...progress,[selected]:nextLevel};setProgress(next);try{localStorage.setItem(KEY,JSON.stringify(next));}catch{/* Browser storage may be unavailable. */}setLevel(nextLevel);start(nextLevel);},1100);return()=>window.clearTimeout(timer);},[cleared]);
 function makeSequence(nextLevel:number){const count=Math.min(12,2+Math.floor(nextLevel/5));const cells:number[]=[];while(cells.length<count){const next=randomCell();if(!cells.includes(next))cells.push(next);}return cells;}
 function start(nextLevel=level){setScore(0);setLives(nextLevel>=40?1:nextLevel>=20?2:3);setSeconds(Math.max(16,42-Math.floor(nextLevel*.5)));setTargetCell(randomCell());setTargetPoint(randomPoint());setDecoys(Array.from({length:Math.min(7,3+Math.floor(nextLevel/8))},()=>randomCell()));setSequence(makeSequence(nextLevel));setSequenceIndex(0);setShowSequence(true);setReactionReady(false);setDragging(false);setFeedback("");setCleared(false);setPlaying(true);}
 function miss(message="Miss. Try to be more precise."){if(!playing)return;const left=lives-1;setLives(left);setFeedback(message);if(left<=0){setPlaying(false);setFeedback("Run failed. Retry the same level.");}}
 function hit(){if(!playing)return;const next=score+1;if(next>=needed){setScore(next);setPlaying(false);setCleared(true);setFeedback("Level cleared. Loading the next challenge…");completeFunTask();return;}setScore(next);setTargetCell(randomCell());setTargetPoint(randomPoint());setDecoys(Array.from({length:Math.min(7,3+Math.floor(level/8))},()=>randomCell()));setSequence(makeSequence(level));setSequenceIndex(0);setFeedback("Good control. Keep going.");}
 function chooseCell(index:number){if(!playing)return;if(mode.kind==="sequence"||mode.kind==="memory"){if(showSequence)return;if(index!==sequence[sequenceIndex]){miss("Wrong sequence. You lost a life.");setSequenceIndex(0);return;}if(sequenceIndex+1>=sequence.length){setSequenceIndex(0);hit();}else setSequenceIndex(v=>v+1);return;}if(mode.kind==="decoy"){if(index===targetCell)hit();else miss("Decoy hit. Find the real target.");return;}if(mode.kind==="hover"){if(index===targetCell)hit();else miss("Wrong tile. Follow the highlight.");return;}if(mode.kind==="corner"){const corners=[0,4,15,19];if(index===corners[score%4])hit();else miss("Wrong corner. Follow the moving sequence.");return;}if(index===targetCell)hit();else miss();}
 function clickTarget(){if(mode.kind==="reaction"&&!reactionReady){miss("Too early! Wait for the target.");return;}hit();}
 function drop(){if(!playing)return;if(!dragging){miss("Drag the token into the target zone first.");return;}setDragging(false);hit();}
 const isSequence=mode.kind==="sequence"||mode.kind==="memory";
 const sequenceCurrent=sequence[sequenceIndex];
 return <section className="mouse-game-zone">
  <div className="mouse-zone-heading"><div><span className="eyebrow">THE POINTER GAUNTLET</span><h2>10 mouse games · 50 levels each</h2><p>Ten different pointer skills, from reaction speed to memory, drag control and pixel precision. Every game has its own saved 50-level campaign.</p></div><div className="mouse-zone-total"><strong>500</strong><span>mouse levels</span></div></div>
  <div className="mouse-game-catalog">{modes.map((item,index)=><button type="button" key={item.id} className={"mouse-game-choice"+(selected===item.id?" is-selected":"")} onClick={()=>{setPlaying(false);setCleared(false);setFeedback("");setSelected(item.id);}}><span>{String(index+1).padStart(2,"0")}</span><strong>{item.name}</strong><small>Level {Math.min(50,Number(progress[item.id]||1))}/50</small></button>)}</div>
  <div className="mouse-zone-challenge">
   <div className="mouse-zone-challenge-head"><div><span className="eyebrow">GAME {String(modes.findIndex(item=>item.id===selected)+1).padStart(2,"0")} · 50 LEVELS</span><h3>{mode.name}</h3><p>{mode.rule}</p></div><div className="mouse-zone-level"><strong>{level}<small>/50</small></strong><span>{difficultyLabel}</span></div></div>
   <div className="mouse-zone-progress"><span style={{width:level/50*100+"%"}}/></div>
   <div className="mouse-zone-stats"><span>Score <strong>{score}/{needed}</strong></span><span>Time <strong>{seconds}s</strong></span><span>Lives <strong>{lives}</strong></span><span>Target <strong>{Math.round(targetSize)}px</strong></span></div>
   <div className={"mouse-zone-board kind-"+mode.kind} onClick={()=>{if(mode.kind==="reaction"&&playing&&!reactionReady)miss("Too early! Wait for the target.");else if(mode.kind==="click"||mode.kind==="precision"||mode.kind==="tracking")miss();}} role="group" aria-label={mode.name+" game board"}>
    {isSequence?<div className="mouse-zone-grid">{Array.from({length:20},(_,i)=>{const n=sequence.indexOf(i);const isTarget=sequenceCurrent===i;return <button type="button" key={i} className={"mouse-zone-cell"+(showSequence&&n>=0?" is-flashing":"")+(isTarget&&!showSequence?" is-next":"")} onClick={()=>chooseCell(i)} aria-label={"Grid cell "+(i+1)}>{showSequence&&n>=0?(mode.kind==="sequence"?n+1:""):""}</button>;})}</div>:null}
    {mode.kind==="decoy"||mode.kind==="hover"||mode.kind==="corner"?<div className="mouse-zone-grid">{Array.from({length:20},(_,i)=>{const correct=mode.kind==="decoy"?i===targetCell:mode.kind==="corner"?i===[0,4,15,19][score%4]:i===targetCell;return <button type="button" key={i} className={"mouse-zone-cell"+(correct?" is-next":"")+(mode.kind==="decoy"&&decoys.includes(i)&&!correct?" is-decoy":"")} onMouseEnter={mode.kind==="hover"&&correct?()=>chooseCell(i):undefined} onClick={()=>chooseCell(i)} aria-label={correct?"Target cell":"Grid cell"}>{mode.kind==="decoy"&&correct?"●":""}</button>;})}</div>:null}
    {mode.kind==="drag"?<><div className="mouse-zone-drop" style={{width:Math.max(42,112-level*1.3)+"px",height:Math.max(42,92-level)+"px"}} onDragOver={event=>event.preventDefault()} onDrop={event=>{event.preventDefault();drop();}} onClick={event=>{event.stopPropagation();drop();}}>DROP ZONE</div><button type="button" draggable onDragStart={()=>setDragging(true)} onDragEnd={()=>setDragging(false)} onClick={()=>setDragging(v=>!v)} className={"mouse-zone-token"+(dragging?" is-dragging":"")}>DRAG</button></>:null}
    {mode.kind==="reaction"?(reactionReady?<button type="button" className="mouse-zone-target" style={{left:targetPoint.x+"%",top:targetPoint.y+"%",width:targetSize+"px",height:targetSize+"px"}} onClick={event=>{event.stopPropagation();clickTarget();}} aria-label="Click now"/>:<div className="mouse-zone-wait">WAIT…</div>):null}
    {mode.kind==="click"||mode.kind==="precision"||mode.kind==="tracking"?<button type="button" className="mouse-zone-target" style={{left:targetPoint.x+"%",top:targetPoint.y+"%",width:targetSize+"px",height:targetSize+"px"}} onClick={event=>{event.stopPropagation();clickTarget();if(mode.kind==="tracking")setTargetPoint(randomPoint());}} aria-label="Click target"/>:null}
    {!playing?<div className="mouse-zone-overlay"><strong>{cleared?"LEVEL CLEARED":feedback.includes("All 50")?"CAMPAIGN COMPLETE":feedback.includes("failed")||feedback.includes("expired")?"TRY AGAIN":"READY?"}</strong><span>{feedback||"Start the level and beat the target score."}</span></div>:null}
    <div className="mouse-zone-board-foot"><span>{mode.kind==="sequence"||mode.kind==="memory"?"Sequence "+(sequenceIndex+1)+" of "+sequence.length:mode.kind==="reaction"?(reactionReady?"NOW!":"Wait for the signal"):"Stay accurate. Every miss matters."}</span><span>{seconds}s</span></div>
   </div>
   {mode.kind==="drag"?<p className="mouse-zone-hint">On a touchscreen, tap the token and then tap the drop zone.</p>:null}
   <div className="mouse-zone-actions"><button className="button button-secondary" type="button" onClick={()=>{setPlaying(false);setLevel(1);const next={...progress,[selected]:1};setProgress(next);try{localStorage.setItem(KEY,JSON.stringify(next));}catch{/* Browser storage may be unavailable. */}setFeedback("This game's campaign reset to Level 1.");}}>Reset this game</button><button className="button button-primary" type="button" onClick={()=>start()}>{cleared?"Loading next level…":feedback.includes("failed")||feedback.includes("expired")?"Retry level "+level:"Start level "+level}</button></div>
   <p className="mouse-zone-footnote">Levels 40 to 50: one life, tiny targets, longer sequences and short timers. Progress is saved separately for each game.</p>
  </div>
 </section>;
}
