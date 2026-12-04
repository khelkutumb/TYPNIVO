import { useEffect, useMemo, useState, type FormEvent } from "react";

type Config={title:string;genre:string;how:string;kind:"scramble"|"pick"|"sequence"|"grid"|"code"|"reaction"|"lane"|"category";icon:string};
const configs:Record<string,Config>={
"spell-forge":{title:"Spell Forge",genre:"WORD CRAFT",how:"Unscramble the runes to rebuild each spell.",kind:"scramble",icon:"🪄"},
"letter-blitz":{title:"Letter Blitz",genre:"REACTION",how:"Tap the exact called letter. Decoys change every round.",kind:"pick",icon:"💥"},
"code-breaker":{title:"Code Breaker",genre:"LOGIC",how:"Crack the four-digit code. Clues tell you how close each guess is.",kind:"code",icon:"🔐"},
"word-sniper":{title:"Word Sniper",genre:"TARGETING",how:"Choose the one exact target word. Similar-looking decoys are traps.",kind:"pick",icon:"🎯"},
"rhythm-keys":{title:"Rhythm Keys",genre:"MUSIC + TIMING",how:"Repeat the growing beat sequence in the right order.",kind:"sequence",icon:"🎹"},
"comet-catcher":{title:"Comet Catcher",genre:"CATCH + DODGE",how:"Choose the falling bonus symbols. Avoid the hazard symbols.",kind:"pick",icon:"☄️"},
"word-chef":{title:"Word Chef",genre:"WORD PUZZLE",how:"Use the letter ingredients to spell the requested dish.",kind:"scramble",icon:"👨‍🍳"},
"quick-draw":{title:"Quick Draw",genre:"REACTION DUEL",how:"Wait for the GO signal. Click too early and lose the duel.",kind:"reaction",icon:"🤠"},
"keyboard-quest":{title:"Keyboard Quest",genre:"ADVENTURE",how:"Choose the correct command to cross each adventure obstacle.",kind:"lane",icon:"🗺️"},
"syntax-surge":{title:"Syntax Surge",genre:"CODE RUNNER",how:"Fill the missing code token before the timer expires.",kind:"pick",icon:"💻"},
"anagram-arena":{title:"Anagram Arena",genre:"WORD BATTLE",how:"Rearrange the letters to reveal the arena word.",kind:"scramble",icon:"🔤"},
"laser-lanes":{title:"Laser Lanes",genre:"DODGE RUNNER",how:"Pick the safe lane as the laser wall approaches.",kind:"lane",icon:"🚦"},
"treasure-type":{title:"Treasure Type",genre:"TREASURE HUNT",how:"Solve the clue and enter the password to open the chest.",kind:"scramble",icon:"💎"},
"pattern-pilot":{title:"Pattern Pilot",genre:"PATTERN LOGIC",how:"Work out the rule and choose the next symbol.",kind:"sequence",icon:"🧩"},
"word-volcano":{title:"Word Volcano",genre:"SURVIVAL",how:"Select the rescue word before the lava meter fills.",kind:"pick",icon:"🌋"},
"pixel-painter":{title:"Pixel Painter",genre:"CREATIVE",how:"Recreate the displayed pixel path in the correct tile order.",kind:"grid",icon:"🎨"},
"signal-hacker":{title:"Signal Hacker",genre:"CODE + MEMORY",how:"Memorise the signal burst, then reproduce its code.",kind:"sequence",icon:"📡"},
"shadow-match":{title:"Shadow Match",genre:"VISUAL PUZZLE",how:"Match the shadow clue to its correct object.",kind:"pick",icon:"🌒"},
"dragon-tamer":{title:"Dragon Tamer",genre:"FANTASY",how:"Choose the correct command combo to calm the dragon.",kind:"sequence",icon:"🐉"},
"portal-panic":{title:"Portal Panic",genre:"SPATIAL PUZZLE",how:"Find the portal that leads safely to the next room.",kind:"grid",icon:"🌀"},
"word-fishing":{title:"Word Fishing",genre:"CASUAL",how:"Catch only words that belong to the requested category.",kind:"category",icon:"🎣"},
"neon-survivor":{title:"Neon Survivor",genre:"ENDLESS",how:"React to the changing signal and survive each wave.",kind:"reaction",icon:"🌌"},
"treasure-grid":{title:"Treasure Grid",genre:"MOUSE + LOGIC",how:"Reveal treasure tiles while avoiding hidden traps.",kind:"grid",icon:"🪙"},
"boss-battle":{title:"Boss Battle",genre:"SHOWDOWN",how:"Break the boss shield through rotating word, choice and memory challenges.",kind:"sequence",icon:"👾"}
};
const words=["PLANET","ROCKET","CASTLE","PUZZLE","DRAGON","GALAXY","ORANGE","TURBO","BRIDGE","SILVER","JUNGLE","PIRATE"];
const shuffle=(s:string)=>{const characters=s.split("");for(let i=characters.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[characters[i],characters[j]]=[characters[j],characters[i]];}const shuffled=characters.join("");return shuffled===s&&characters.length>1?characters.slice(1).concat(characters[0]).join(""):shuffled;};
const choices=(answer:string)=>[answer,...words.filter(w=>w!==answer).sort(()=>Math.random()-.5).slice(0,3)].sort(()=>Math.random()-.5);
export default function ArcadeChallenge({gameId}:{gameId:string}){
 const game=configs[gameId];const [level,setLevel]=useState(1),[score,setScore]=useState(0),[lives,setLives]=useState(3),[seconds,setSeconds]=useState(45),[playing,setPlaying]=useState(false),[done,setDone]=useState(false),[message,setMessage]=useState("Ready when you are.");
 const [answer,setAnswer]=useState(""),[target,setTarget]=useState("PLANET"),[options,setOptions]=useState<string[]>([]),[sequence,setSequence]=useState<number[]>([]),[sequenceEntry,setSequenceEntry]=useState<number[]>([]),[gridTarget,setGridTarget]=useState<number[]>([]),[gridEntry,setGridEntry]=useState<number[]>([]),[signal,setSignal]=useState(false),[lane,setLane]=useState(1),[round,setRound]=useState(0),[sequenceVisible,setSequenceVisible]=useState(true);
 const kind=gameId==="boss-battle"?(round%3===1?"scramble":round%3===2?"pick":"sequence"):game?.kind??"pick";
 const scramble=useMemo(()=>shuffle(target),[target,round]);
 useEffect(()=>{if(!playing)return;const t=window.setInterval(()=>setSeconds(v=>{if(v<=1){setPlaying(false);setDone(true);setMessage("Time's up. Start another run to beat your score.");return 0;}return v-1;}),1000);return()=>window.clearInterval(t);},[playing]);
 useEffect(()=>{if(!playing||kind!=="reaction")return;setSignal(false);const t=window.setTimeout(()=>setSignal(true),900+Math.random()*1800);return()=>window.clearTimeout(t);},[playing,round,kind]);
 useEffect(()=>{if(!playing||gameId!=="signal-hacker")return;setSequenceVisible(true);const t=window.setTimeout(()=>setSequenceVisible(false),1400);return()=>window.clearTimeout(t);},[playing,round,gameId]);
 function newRound(){
  const word=words[Math.floor(Math.random()*words.length)];
  let nextTarget=word;
  let nextOptions=choices(word);
  if(gameId==="letter-blitz"){
    const letters="ABCDEFGHJKLMNPQRSTUVWXYZ".split("");
    nextTarget=letters[Math.floor(Math.random()*letters.length)];
    nextOptions=[nextTarget,...letters.filter(x=>x!==nextTarget).sort(()=>Math.random()-.5).slice(0,3)].sort(()=>Math.random()-.5);
  }else if(gameId==="word-sniper"){
    nextTarget=word;
    nextOptions=[nextTarget,...[word.slice(0,-1)+"X",word[0]+"X"+word.slice(2),word.slice(1)+"Z"]].sort(()=>Math.random()-.5);
  }else if(gameId==="comet-catcher"){
    nextTarget="☄️";
    nextOptions=["☄️","⚡","🪨","💎"].sort(()=>Math.random()-.5);
  }else if(gameId==="syntax-surge"){
    const tokens=["const","return","=>","===","function","{}",";","[]"];
    nextTarget=tokens[Math.floor(Math.random()*tokens.length)];
    nextOptions=[nextTarget,...tokens.filter(x=>x!==nextTarget).sort(()=>Math.random()-.5).slice(0,3)].sort(()=>Math.random()-.5);
  }else if(gameId==="word-volcano"){
    nextTarget=["WATER","RESCUE","COOL","SAFE","ESCAPE"][Math.floor(Math.random()*5)];
    nextOptions=[nextTarget,...["LAVA","FIRE","HEAT","ASH"].filter(x=>x!==nextTarget).slice(0,3)].sort(()=>Math.random()-.5);
  }else if(gameId==="shadow-match"){
    const pairs=[["CAT","🐈"],["KEY","🔑"],["TREE","🌳"],["CROWN","👑"],["FISH","🐟"],["HOUSE","🏠"]];
    const pair=pairs[Math.floor(Math.random()*pairs.length)];
    nextTarget=pair[0];
    nextOptions=[pair[1],"🚗","⚽","🍎"].sort(()=>Math.random()-.5);
  }
  setTarget(nextTarget);setAnswer("");setOptions(nextOptions);
  setSequence(Array.from({length:Math.min(3+Math.floor(level/3),8)},()=>Math.floor(Math.random()*4)));
  setSequenceEntry([]);setSequenceVisible(true);setGridTarget(Array.from(new Set(Array.from({length:Math.min(2+Math.floor(level/5),6)},()=>Math.floor(Math.random()*16)))));
  setGridEntry([]);setLane(Math.floor(Math.random()*3));setRound(v=>v+1);
}
 function start(){setScore(0);setLives(3);setSeconds(45);setDone(false);setPlaying(true);setMessage("Go! Clear the challenge.");newRound();}
 function success(){const next=score+1;setScore(next);setMessage("Nice! Challenge cleared.");if(next>=5){setPlaying(false);setDone(true);setLevel(v=>v+1);setMessage("LEVEL CLEARED! You unlocked the next level.");}else newRound();}
 function miss(note="Wrong move. One life lost."){const n=lives-1;setLives(n);setMessage(note);if(n<=0){setPlaying(false);setDone(true);setMessage("Run over. Try again and beat your score.");}}
 function submit(e:FormEvent){e.preventDefault();if(answer.trim().toUpperCase()===target)success();else miss("That wasn't it. Try another answer.");setAnswer("");}
 function pick(v:string){
  if(kind==="category"){const good=["TROUT","SALMON","TUNA","COD"].includes(v);if(good)success();else miss("Wrong catch. Look for a fish.");return;}
  if(gameId==="comet-catcher"){if(v==="☄️")success();else miss("Hazard! Catch the comet bonus.");return;}
  if(gameId==="shadow-match"){const pairs:Record<string,string>={CAT:"🐈",KEY:"🔑",TREE:"🌳",CROWN:"👑",FISH:"🐟",HOUSE:"🏠"};if(v===pairs[target])success();else miss("That object does not match the shadow clue.");return;}
  if(v===target||v==="GO")success();else miss();
}
 function sequenceTap(n:number){const next=[...sequenceEntry,n];setSequenceEntry(next);if(sequence[next.length-1]!==n){setSequenceEntry([]);miss("Combo broken. Memorise the pattern.");return;}if(next.length===sequence.length)success();}
 function gridTap(n:number){if(gridEntry.includes(n))return;const next=[...gridEntry,n];setGridEntry(next);if(!gridTarget.includes(n)){setGridEntry([]);miss("Trap tile! Try a different route.");return;}if(gridTarget.every(x=>next.includes(x)))success();}
 if(!game)return null;
 return <section className="arcade-game-shell arcade-new-game">
  <div className="arcade-stat-row"><span>LEVEL <b>{level}</b></span><span>SCORE <b>{score}/5</b></span><span>LIVES <b>{"♥".repeat(lives)}{"♡".repeat(3-lives)}</b></span><span>TIME <b>{seconds}s</b></span></div>
  <div className="arcade-new-stage"><div className="arcade-new-icon">{game.icon}</div><span className="eyebrow">{game.genre} · LEVEL {level}</span><h2>{game.title}</h2><p>{game.how}</p>
   {!playing?<button className="button button-primary" onClick={start}>{done?"Play again":"Start game"}</button>:null}
   {playing&&kind==="scramble"?<><div className="arcade-scramble">{scramble.split("").join("  ")}</div><form className="arcade-input-row" onSubmit={submit}><label className="field"><span>YOUR ANSWER</span><input autoFocus value={answer} onChange={e=>setAnswer(e.target.value)} placeholder="Unscramble the letters"/></label><button className="button button-primary">Submit</button></form></>:null}
   {playing&&(kind==="pick"||kind==="category")?<><div className="arcade-pick-prompt">{kind==="category"?"Catch a fish!":gameId==="letter-blitz"?"Find this letter":gameId==="word-sniper"?"Lock onto this exact word":gameId==="syntax-surge"?"Choose the missing syntax token":gameId==="comet-catcher"?"Catch the bonus comet":gameId==="word-volcano"?"Choose the rescue command":gameId==="shadow-match"?"Match the object to its shadow": "TARGET"}<strong>{kind==="category"?"FISH":gameId==="shadow-match"?"Silhouette: "+target:target}</strong></div><div className="arcade-pick-options">{(kind==="category"?["TROUT","ROCK","SALMON","BOOT"]:options).map((v,i)=><button key={v+i} onClick={()=>pick(v)}>{v}</button>)}</div></>:null}
   {playing&&kind==="sequence"?<><div className="arcade-sequence-display">{(gameId==="signal-hacker"&&!sequenceVisible?Array.from({length:sequence.length},(_,i)=><span key={i}>?</span>):sequence.map((v,i)=><span key={i}>{["▲","●","◆","■"][v]}</span>))}</div><p>Repeat the pattern in order</p><div className="arcade-pick-options">{["▲","●","◆","■"].map((v,i)=><button key={v} onClick={()=>sequenceTap(i)}>{v}</button>)}</div><small>{sequenceEntry.length}/{sequence.length} matched</small></>:null}
   {playing&&kind==="grid"?<><div className="arcade-treasure-grid">{Array.from({length:16},(_,i)=><button key={i} onClick={()=>gridTap(i)} className={gridEntry.includes(i)?"is-found":""}>{gridEntry.includes(i)?"💎":"?"}</button>)}</div><small>Find all safe treasure tiles. Avoid traps.</small></>:null}
   {playing&&kind==="code"?<><div className="arcade-code-clue">4 unique digits · first digit 4 · second digit 8 · third digit 2<br/>All four digits add up to 20.</div><form className="arcade-input-row" onSubmit={e=>{e.preventDefault();if(answer==="4826")success();else miss("Incorrect code. Hint: digits add up to 20.");setAnswer("");}}><label className="field"><span>4-DIGIT CODE</span><input inputMode="numeric" maxLength={4} value={answer} onChange={e=>setAnswer(e.target.value.replace(/\D/g,""))}/></label><button className="button button-primary">Unlock</button></form></>:null}
   {playing&&kind==="reaction"?<button className={"arcade-reaction-button"+(signal?" is-ready":"")} onClick={()=>{if(signal)success();else miss("Too early! You drew before the signal. One life lost.");}}>{signal?"GO! CLICK NOW":"WAIT FOR THE SIGNAL…"}</button>:null}
   {playing&&kind==="lane"?<><div className="arcade-lane-track">{[0,1,2].map(n=><button key={n} className={lane===n?"is-danger":""} onClick={()=>n!==lane?success():miss("That lane is blocked. Choose either of the other two lanes.")}>{["LEFT","CENTRE","RIGHT"][n]}<strong>{n===lane?"⚠️":"✓"}</strong></button>)}</div><small>Avoid the warning marker. Either of the other two lanes is safe.</small></>:null}
  </div>
  <p className="arcade-feedback" role="status">{message}</p>
  <p className="arcade-tip">Clear five rounds to advance. Every run gets a fresh challenge; keep your lives and time under control.</p>
 </section>;
}
