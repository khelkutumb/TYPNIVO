import { useEffect, useState, type KeyboardEvent } from "react";
import { Link } from "react-router-dom";
import { HISTORY_KEY, PageIntro, type SavedMistake } from "../app/shared";
import TypingGameModes from "../components/TypingGameModes";
import TypingGameZone from "../components/TypingGameZone";
import { completeFunTask, getFunFontClass, getFunWord, useFunRun } from "../lib/fun-run";

type MistakeItem=SavedMistake & { route:string; count:number };

function FallingWordsGame() {
  const run=useFunRun();
  const [playing,setPlaying]=useState(false);
  const [index,setIndex]=useState(0);
  const [score,setScore]=useState(0);
  const [lives,setLives]=useState(3);
  const [seconds,setSeconds]=useState(7);
  const [entry,setEntry]=useState("");
  const word=getFunWord(run.level,index);
  useEffect(()=>{
    if(!playing)return;
    if(lives<=0||score>=10){setPlaying(false);return;}
    const timer=window.setTimeout(()=>{
      if(seconds<=1){setLives(value=>Math.max(0,value-1));setIndex(value=>value+1);setEntry("");setSeconds(7);}
      else setSeconds(value=>value-1);
    },1000);
    return ()=>window.clearTimeout(timer);
  },[playing,seconds,lives,score]);
  useEffect(()=>{if(playing||score<10)return;completeFunTask();const next=window.setTimeout(start,900);return()=>window.clearTimeout(next);},[playing,score]);
  function start(){setIndex(0);setScore(0);setLives(3);setSeconds(7);setEntry("");setPlaying(true);}
  function submit(){if(!playing)return;if(entry.trim().toLocaleLowerCase()===word){setScore(value=>value+1);setIndex(value=>value+1);setSeconds(7);}else{setLives(value=>Math.max(0,value-1));setIndex(value=>value+1);setSeconds(7);}setEntry("");}
  function onKey(event:KeyboardEvent<HTMLInputElement>){if(event.key==="Enter")submit();}
  return (
    <section className="game-panel falling-game">
      <div className="game-panel-heading"><div><p className="eyebrow">GAME 01 · ACCURACY</p><h2>Falling words</h2><p>Type each falling word exactly before it reaches the bottom. Ten correct words complete a round.</p></div><div className="game-score"><strong>{score}/10</strong><span>score</span></div></div>
      <div className={"falling-stage"+(playing?" is-playing":"")}><span className={"falling-word "+getFunFontClass(run.level)} key={index}>{word}</span><span className="falling-ground" /><div className="falling-hud"><span>Time: {seconds}s</span><span>Lives: {"♥".repeat(lives)}{"♡".repeat(3-lives)}</span></div></div>
      {playing?<div className="game-entry"><label className="field"><span>Type the word</span><input autoFocus value={entry} onChange={e=>setEntry(e.target.value)} onKeyDown={onKey} placeholder="Type the word above…" /></label><button className="button button-primary" type="button" onClick={submit}>Submit word</button></div>:<div className="game-result-row"><p>{score>=10?"Round complete — excellent accuracy.":lives===0?"Round over. Focus on accuracy and try again.":"Start a short accuracy round. You have three lives."}</p><button className="button button-primary" type="button" onClick={start}>{score>=10||lives===0?"Play again":"Start game"}</button></div>}
    </section>
  );
}

function ErrorDrillGame() {
  const [mistakes,setMistakes]=useState<MistakeItem[]>([]);
  const [index,setIndex]=useState(0);
  const [entry,setEntry]=useState("");
  const [feedback,setFeedback]=useState("");
  const [completed,setCompleted]=useState(0);
  useEffect(()=>{
    try{
      const stored:unknown=JSON.parse(localStorage.getItem(HISTORY_KEY)||"[]");
      if(!Array.isArray(stored))return;
      const counts=new Map<string,MistakeItem>();
      for(const session of stored){
        if(!session||typeof session!=="object"||!Array.isArray((session as {mistakes?:unknown}).mistakes))continue;
        for(const item of (session as {mistakes:SavedMistake[]}).mistakes){
          if(!item||typeof item.expected!=="string"||typeof item.actual!=="string")continue;
          const key=item.expected+"|"+item.actual;
          const existing=counts.get(key);
          if(existing)existing.count+=1;
          else counts.set(key,{...item,route:String((session as {route?:string}).route||"Typing test"),count:1});
        }
      }
      setMistakes([...counts.values()].sort((a,b)=>b.count-a.count).slice(0,50));
    }catch{/* Keep the drill empty if browser storage is unavailable. */}
  },[]);
  const active=mistakes.length?mistakes[index%mistakes.length]:undefined;
  function check(){if(!active)return;if(entry===active.expected){setFeedback("Correct. Keep that movement consistent.");setCompleted(value=>value+1);completeFunTask();setIndex(value=>value+1);}else{setFeedback("Try again. The target character is shown above.");}setEntry("");}
  return (
    <section className="game-panel error-drill">
      <div className="game-panel-heading"><div><p className="eyebrow">GAME 02 · PERSONALIZED</p><h2>Your error drill</h2><p>Practise characters that you missed in completed typing tests. Only new sessions that include mistake details appear here.</p></div><div className="game-score"><strong>{completed}</strong><span>correct</span></div></div>
      {active?<><div className="drill-character-row"><div><span>TYPE THIS</span><strong>{active.expected===" "?"Space":active.expected}</strong></div><div><span>YOU TYPED</span><strong>{active.actual===" "?"Space":active.actual}</strong></div><div><span>SEEN</span><strong>{active.count}×</strong></div></div><div className="game-entry"><label className="field"><span>Repeat the target character</span><input value={entry} maxLength={8} onChange={e=>setEntry(e.target.value)} onKeyDown={e=>{if(e.key==="Enter")check();}} placeholder="Type the target…" /></label><button className="button button-primary" type="button" onClick={check}>Check character</button></div><p className="form-status" role="status">{feedback||"Use the same key or input method you used during the test."}</p><p className="small-note">Showing mistake {index%mistakes.length+1} of {mistakes.length}. Source: {active.route}</p></>:<div className="recent-session-empty"><p>{mistakes.length===0?"No saved character-level mistakes yet. Complete a typing test after this update to build your personal drill.":"No drills are available."}</p><Link className="text-link" to="/typing-test">Start a typing test →</Link></div>}
    </section>
  );
}

export default function GamesPage(){
  return <><PageIntro eyebrow="Play with a purpose" title="Typing games" description="Short challenges that improve real typing skills. No leaderboard, accounts or artificial scores."/><div className="games-layout"><FallingWordsGame/><ErrorDrillGame/></div><TypingGameModes/><TypingGameZone/></>;
}
