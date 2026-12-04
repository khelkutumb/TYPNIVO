import { useEffect, useState } from "react";
import { completeFunTask, getFunFontClass, getFunSentence, getFunWord, useFunRun } from "../lib/fun-run";
import { splitGraphemes } from "../engine/typing";

type TypingGame = { id:string; name:string; rule:string; transform:(text:string, level:number, index:number)=>string };
const repeat = (text:string, length:number) => Array.from({length},(_,i)=>text[i%text.length]).join("");
const mirrorKeys = (text:string) => text.replace(/[a-z]/gi,letter=>{const map:Record<string,string>={q:"p",w:"o",e:"i",r:"u",t:"y",y:"t",u:"r",i:"e",o:"w",p:"q",a:";",s:"l",d:"k",f:"j",g:"h",h:"g",j:"f",k:"d",l:"s",z:"/",x:".",c:",",v:"m",b:"n",n:"b",m:"v"};return map[letter.toLowerCase()]??letter;});
const gameModes:TypingGame[] = [
 {id:"precision",name:"Precision Copy",rule:"Copy every character exactly. One typo costs a life.",transform:t=>t},
 {id:"mirror",name:"Mirror Typing",rule:"Type the complete prompt backwards, character by character.",transform:t=>t.split("").reverse().join("")},
 {id:"caps",name:"CAPS LOCK CLASH",rule:"Convert the entire passage to uppercase before typing.",transform:t=>t.toUpperCase()},
 {id:"no-space",name:"Spacebar Outlaw",rule:"Type the prompt with every space removed.",transform:t=>t.replace(/\s/g,"")},
 {id:"alternating",name:"Alternating Case",rule:"Alternate uppercase and lowercase letters without changing punctuation.",transform:t=>{let n=0;return t.split("").map(ch=>/[a-z]/i.test(ch)?(n++%2===0?ch.toUpperCase():ch.toLowerCase()):ch).join("");}},
 {id:"word-reverse",name:"Word Order Riot",rule:"Reverse the order of the words, but keep each word spelled correctly.",transform:t=>t.split(/\s+/).reverse().join(" ")},
 {id:"double",name:"Double Vision",rule:"Every character must be typed twice in a row.",transform:t=>Array.from(t).map(ch=>ch+ch).join("")},
 {id:"vowels",name:"Vowel Extraction",rule:"Ignore everything except the vowels. Type them in their original order.",transform:t=>(t.match(/[aeiou]/gi)||[]).join("")},
 {id:"consonants",name:"Consonant Extraction",rule:"Type only consonants, in the exact order shown.",transform:t=>(t.match(/[bcdfghjklmnpqrstvwxyz]/gi)||[]).join("")},
 {id:"vowel-delete",name:"Vowel-Free Mode",rule:"Rewrite the prompt with every vowel removed.",transform:t=>t.replace(/[aeiou]/gi,"")},
 {id:"punctuation",name:"Punctuation Surgeon",rule:"Punctuation is the boss. Copy every comma, apostrophe, dash and full stop.",transform:t=>t},
 {id:"numbers",name:"Number Row Ninja",rule:"Type the number sequence exactly. Watch repeated digits.",transform:(_text,l)=>repeat("9073146285",Math.min(18+l*3,168))},
 {id:"symbols",name:"Symbol Storm",rule:"Reproduce the symbol sequence exactly, including shifted characters.",transform:(_text,l)=>repeat("!@#$%^&*()_+-={}[]:;<>?",Math.min(12+l*2,112))},
 {id:"left-hand",name:"Left-Hand Lock",rule:"Only left-hand keyboard letters. Keep the sequence exact.",transform:(_text,l)=>repeat("qwertasdfgzxcvb",Math.min(16+l*3,166))},
 {id:"right-hand",name:"Right-Hand Lock",rule:"Only right-hand keyboard letters. Keep the sequence exact.",transform:(_text,l)=>repeat("yuiophjklnm",Math.min(16+l*3,166))},
 {id:"keyboard-mirror",name:"Keyboard Mirror",rule:"The prompt has been mirrored across the keyboard. Type the mirrored result.",transform:t=>mirrorKeys(t)},
 {id:"word-sort",name:"Word Sorter",rule:"Sort the words alphabetically, then type the sorted sequence.",transform:t=>t.split(/\s+/).sort((a,b)=>a.localeCompare(b)).join(" ")},
 {id:"code",name:"Code Syntax Sprint",rule:"Copy the code exactly. Brackets, quotes and semicolons matter.",transform:(_text,l,i)=>{const n=l+i+1;return "const level"+n+" = { accuracy: 100, retries: "+(n%7+1)+", focus: true };\nif (level"+n+".accuracy === 100) { practise(); }";}},
 {id:"memory",name:"Flash Memory",rule:"Memorise the prompt. It disappears after a short flash.",transform:t=>t},
 {id:"longform",name:"Long-Form Endurance",rule:"Type a long passage without losing accuracy or rhythm.",transform:(_text,l,i)=>Array.from({length:Math.min(2+Math.ceil(l/10),7)},(_,n)=>getFunSentence(l,i+n)).join(" ")},
];

type SavedProgress = Record<string,number>;
const STORAGE_KEY="typnivo-typing-arcade-progress-v1";
function readProgress():SavedProgress { try { const value=JSON.parse(localStorage.getItem(STORAGE_KEY)||"{}"); return value&&typeof value==="object"?value as SavedProgress:{}; } catch { return {}; } }
function targetFor(game:TypingGame,level:number,index:number):string {
 const sentences=Array.from({length:Math.min(1+Math.floor((level-1)/10),5)},(_,i)=>getFunSentence(level,index+i)).join(" ");
 const base=sentences+" "+getFunWord(level,index)+" "+getFunSentence(level,index+3);
 const expanded=repeat(base,Math.min(24+Math.floor(level*2.5),150));
 return game.transform(expanded,level,index);
}
export default function TypingGameZone(){
 const run=useFunRun();
 const [selected,setSelected]=useState("precision");
 const [progress,setProgress]=useState<SavedProgress>(readProgress);
 const [level,setLevel]=useState(1);
 const [promptIndex,setPromptIndex]=useState(0);
 const [target,setTarget]=useState("");
 const [entry,setEntry]=useState("");
 const [playing,setPlaying]=useState(false);
 const [seconds,setSeconds]=useState(30);
 const [lives,setLives]=useState(3);
 const [feedback,setFeedback]=useState("");
 const [cleared,setCleared]=useState(false);
 const [flashVisible,setFlashVisible]=useState(true);
 const game=gameModes.find(item=>item.id===selected)??gameModes[0];
 const promptsToClear=Math.min(6,1+Math.floor(level/9));
 const targetCharacters=splitGraphemes(target);
 const typedCharacters=splitGraphemes(entry);
 const visibleTarget=selected==="memory"&&!flashVisible?"•".repeat(targetCharacters.length):target;
 useEffect(()=>{const saved=readProgress();setProgress(saved);setLevel(Math.min(50,Math.max(1,Number(saved[selected]||1))));},[selected]);
 useEffect(()=>{const refresh=()=>{const saved=readProgress();setProgress(saved);setLevel(Math.min(50,Math.max(1,Number(saved[selected]||1))));};window.addEventListener("typnivo:fun-run-change",refresh);return()=>window.removeEventListener("typnivo:fun-run-change",refresh);},[selected]);
 useEffect(()=>{if(!playing)return;const timer=window.setInterval(()=>setSeconds(value=>{if(value<=1){window.clearInterval(timer);setPlaying(false);setFeedback("Time expired. Retry this level.");return 0;}return value-1;}),1000);return()=>window.clearInterval(timer);},[playing]);
 useEffect(()=>{if(!playing||selected!=="memory")return;setFlashVisible(true);const timer=window.setTimeout(()=>setFlashVisible(false),Math.max(700,2600-level*35));return()=>window.clearTimeout(timer);},[playing,selected,promptIndex,level]);
 useEffect(()=>{if(!cleared)return;const next=window.setTimeout(()=>{if(level>=50){const finalProgress={...progress,[selected]:50};setProgress(finalProgress);try{localStorage.setItem(STORAGE_KEY,JSON.stringify(finalProgress));}catch{/* Keep completion visible for this session. */}setFeedback("50 LEVELS CLEARED. This game is conquered.");setCleared(false);setPlaying(false);return;}const nextLevel=level+1;const next={...progress,[selected]:nextLevel};setProgress(next);try{localStorage.setItem(STORAGE_KEY,JSON.stringify(next));}catch{/* Browser storage may be unavailable. */}setLevel(nextLevel);start(nextLevel);},1100);return()=>window.clearTimeout(next);},[cleared]);
 function start(nextLevel=level){setPromptIndex(0);setTarget(targetFor(game,nextLevel,0));setEntry("");setSeconds(Math.max(14,40-Math.floor(nextLevel*.55)));setLives(nextLevel>=40?1:nextLevel>=20?2:3);setFeedback("");setCleared(false);setFlashVisible(true);setPlaying(true);}
 function submit(){if(!playing)return;if(entry===target){const next=promptIndex+1;if(next>=promptsToClear){setPlaying(false);setCleared(true);setFeedback("LEVEL CLEARED. Loading the next level…");completeFunTask();}else{setPromptIndex(next);setTarget(targetFor(game,level,next));setEntry("");setFeedback("Clean. Next prompt.");setFlashVisible(true);}}else{const left=lives-1;setLives(left);setEntry("");setFeedback("Not exact. "+left+" retries left.");if(left<=0){setPlaying(false);setFeedback("Run failed. Retry the same level.");}}}
 function chooseGame(id:string){setPlaying(false);setCleared(false);setFeedback("");setSelected(id);}
 function selectLevel(value:number){setLevel(value);setPlaying(false);setCleared(false);setFeedback("Level selected. Start when ready.");}
 return <section className="typing-game-zone">
  <div className="typing-game-zone-heading"><div><span className="eyebrow">TYPING GAMES</span><h2>20 games, 50 levels each</h2><p>Each game focuses on a different typing skill. Levels become more challenging as you progress, and your results are saved on this device.</p></div><div className="typing-zone-total"><strong>1,000</strong><span>game levels</span></div></div>
  <div className="typing-game-catalog">{gameModes.map((item,index)=><button type="button" key={item.id} className={"typing-game-choice"+(selected===item.id?" is-selected":"")} onClick={()=>chooseGame(item.id)}><span>{String(index+1).padStart(2,"0")}</span><strong>{item.name}</strong><small>Level {Math.min(50,Number(progress[item.id]||1))}/50</small></button>)}</div>
  <div className="typing-game-challenge">
   <div className="typing-game-challenge-head"><div><span className="eyebrow">GAME {String(gameModes.findIndex(item=>item.id===selected)+1).padStart(2,"0")} · 50 LEVELS</span><h3>{game.name}</h3><p>{game.rule}</p></div><div className="typing-zone-level"><strong>{level}<small>/50</small></strong><span>LEVEL</span></div></div>
   <div className="typing-zone-progress"><span style={{width:(level/50*100)+"%"}}/></div>
   <div className="typing-zone-controls"><label className="field"><span>Choose a level</span><select value={level} onChange={event=>selectLevel(Number(event.target.value))}>{Array.from({length:Math.max(1,Math.min(50,Number(progress[selected]||1)))},(_,i)=><option key={i+1} value={i+1}>Level {i+1}</option>)}</select></label><div className="typing-zone-stats"><span>Prompts <strong>{Math.min(promptIndex+1,promptsToClear)}/{promptsToClear}</strong></span><span>Time <strong>{seconds}s</strong></span><span>Retries <strong>{lives}</strong></span></div></div>
   <div className="typing-zone-prompt"><span>{selected==="memory"?(flashVisible?"MEMORISE THIS":"MEMORY RECALL"): "TYPE THIS EXACTLY"}</span><strong className={getFunFontClass(Math.max(run.level,level))} aria-label={selected==="memory"&&!flashVisible?"Memorised prompt hidden":target}>{splitGraphemes(visibleTarget).map((character,index)=>{const typed=index<typedCharacters.length;const correct=typed&&typedCharacters[index]===targetCharacters[index];const className=!typed?(index===typedCharacters.length?"target-current":""):correct?"target-correct":"target-incorrect";return <span className={className} key={index}>{character}</span>;})}</strong></div>
   {playing?<div className="typing-zone-entry"><label className="field"><span>Your response</span><textarea autoFocus rows={3} value={entry} onChange={event=>setEntry(splitGraphemes(event.target.value).slice(0,targetCharacters.length).join(""))} onKeyDown={event=>{if(event.key==="Enter"&&!event.shiftKey){event.preventDefault();submit();}}} placeholder="Type the challenge exactly…"/></label><button className="button button-primary" type="button" onClick={submit}>Submit answer</button></div>:<div className="typing-zone-result"><p role="status">{feedback||"Start the game when you're ready. Complete the rounds to clear the level."}</p><button className="button button-primary" type="button" onClick={()=>start()}>{cleared?"Loading next level…":feedback.includes("50 LEVELS")?"Replay level 50":feedback.includes("failed")||feedback.includes("expired")?"Retry level "+level:"Start level "+level}</button></div>}
   <p className="typing-zone-footnote">Levels 1 to 19 build control. Levels 20 to 39 increase length and reduce time. Levels 40 to 50 allow one retry and demand near-perfect accuracy.</p>
  </div>
 </section>;
}
