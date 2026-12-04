import { useEffect, useMemo, useState, type FormEvent } from "react";
import { Link, useParams } from "react-router-dom";
import { PageIntro } from "../app/shared";
import TypingGameModes from "../components/TypingGameModes";
import TypingGameZone from "../components/TypingGameZone";
import ArcadeChallenge from "../components/ArcadeChallenge";
import { splitGraphemes } from "../engine/typing";

type GameInfo = { id: string; title: string; genre: string; description: string; controls: string; };
const games: GameInfo[] = [
  { id:"word-racer", title:"Word Racer", genre:"ARCADE RACING", description:"Race through a three-lane highway, dodge traffic and collect boosts.", controls:"Type LEFT, STAY or RIGHT, then press Enter." },
  { id:"meteor-defense", title:"Meteor Defense", genre:"WORD SHOOTER", description:"Destroy incoming meteors by typing their codes.", controls:"Type the meteor word and press Enter to fire." },
  { id:"memory-grid", title:"Memory Grid", genre:"MEMORY + SEQUENCE", description:"Memorise the flashing sequence and replay it.", controls:"Watch the tiles, then enter the sequence." },
  { id:"word-maze", title:"Word Maze", genre:"PUZZLE + NAVIGATION", description:"Guide your explorer through a blocked grid.", controls:"Type UP, DOWN, LEFT or RIGHT." },
  { id:"typing-duel", title:"Typing Duel", genre:"RACE + REFLEX", description:"Beat an adaptive rival in a live typing race.", controls:"Type the passage before your rival finishes." },
  { id:"typing-lab", title:"Typing Lab", genre:"SKILL ARCADE", description:"Build keyboard mastery through focused drills.", controls:"Choose a drill and follow its instructions." },
  { id:"spell-forge", title:"Spell Forge", genre:"WORD CRAFT", description:"Rebuild scrambled spells from letter runes.", controls:"Unscramble the letters and submit the word." },
  { id:"letter-blitz", title:"Letter Blitz", genre:"REACTION", description:"Find the called target among decoys.", controls:"Choose the correct target." },
  { id:"code-breaker", title:"Code Breaker", genre:"LOGIC", description:"Crack a four-digit vault code using clues.", controls:"Enter the code that satisfies the clues." },
  { id:"word-sniper", title:"Word Sniper", genre:"TARGETING", description:"Lock onto the exact target word.", controls:"Select the exact target and ignore decoys." },
  { id:"rhythm-keys", title:"Rhythm Keys", genre:"MUSIC + TIMING", description:"Repeat a growing beat sequence.", controls:"Tap the symbols in the displayed order." },
  { id:"comet-catcher", title:"Comet Catcher", genre:"CATCH + DODGE", description:"Catch bonus objects and avoid hazards.", controls:"Choose safe bonus targets." },
  { id:"word-chef", title:"Word Chef", genre:"WORD PUZZLE", description:"Combine letter ingredients to cook the word.", controls:"Unscramble the requested dish." },
  { id:"quick-draw", title:"Quick Draw", genre:"REACTION DUEL", description:"Wait for the signal, then draw.", controls:"Click only when GO appears." },
  { id:"keyboard-quest", title:"Keyboard Quest", genre:"ADVENTURE", description:"Choose commands to cross each obstacle.", controls:"Pick the safe route through each mission." },
  { id:"syntax-surge", title:"Syntax Surge", genre:"CODE RUNNER", description:"Fill missing code tokens while racing.", controls:"Choose the correct token." },
  { id:"anagram-arena", title:"Anagram Arena", genre:"WORD BATTLE", description:"Unscramble words before the timer expires.", controls:"Rearrange the letters." },
  { id:"laser-lanes", title:"Laser Lanes", genre:"DODGE RUNNER", description:"Choose safe lanes through laser gates.", controls:"Avoid the marked danger lane." },
  { id:"treasure-type", title:"Treasure Type", genre:"TREASURE HUNT", description:"Decode clues to unlock treasure chests.", controls:"Solve the word clue." },
  { id:"pattern-pilot", title:"Pattern Pilot", genre:"PATTERN LOGIC", description:"Predict the next symbol in a sequence.", controls:"Repeat the pattern." },
  { id:"word-volcano", title:"Word Volcano", genre:"SURVIVAL", description:"Defuse rising lava with rescue words.", controls:"Select the correct rescue target." },
  { id:"pixel-painter", title:"Pixel Painter", genre:"CREATIVE", description:"Recreate a pixel path tile by tile.", controls:"Select the safe tiles in order." },
  { id:"signal-hacker", title:"Signal Hacker", genre:"CODE + MEMORY", description:"Decode signal bursts before transmission ends.", controls:"Memorise and repeat the signal." },
  { id:"shadow-match", title:"Shadow Match", genre:"VISUAL PUZZLE", description:"Match silhouettes to the right object.", controls:"Choose the matching object." },
  { id:"dragon-tamer", title:"Dragon Tamer", genre:"FANTASY", description:"Master command combos to tame a dragon.", controls:"Repeat the command sequence." },
  { id:"portal-panic", title:"Portal Panic", genre:"SPATIAL PUZZLE", description:"Find safe portals and avoid traps.", controls:"Reveal safe tiles to reach the portal." },
  { id:"word-fishing", title:"Word Fishing", genre:"CASUAL", description:"Catch only words from the target category.", controls:"Choose only fish words." },
  { id:"neon-survivor", title:"Neon Survivor", genre:"ENDLESS SURVIVAL", description:"Survive increasingly fast signal waves.", controls:"React when the signal is ready." },
  { id:"treasure-grid", title:"Treasure Grid", genre:"MOUSE + LOGIC", description:"Reveal treasure while avoiding hidden traps.", controls:"Find all safe treasure tiles." },
  { id:"boss-battle", title:"Boss Battle", genre:"FINAL SHOWDOWN", description:"Break a boss shield with mixed challenges.", controls:"Master the pattern rounds." }
];
const wordSets = ["HELLO","GOODBYE","TYPING","NIMBLE","FOCUS","TURBO","RHYTHM","QUICK","STEADY","LASER","BOOST","DRIVER"];
const lanes = ["LEFT","CENTER","RIGHT"] as const;
type Lane = typeof lanes[number];
const randomLane = (avoid?: Lane): Lane => { const choices = lanes.filter(item => item !== avoid); return choices[Math.floor(Math.random()*choices.length)]; };
const passages = [
  "Quick hands make steady progress.",
  "A clear mind can find a faster route.",
  "Accuracy keeps every good run alive.",
  "Practice turns small steps into skill.",
  "Stay calm and keep moving forward."
];

function WordRacer() {
  const [playing,setPlaying]=useState(false),[lane,setLane]=useState<Lane>("CENTER"),[obstacle,setObstacle]=useState<Lane>("LEFT");
  const [command,setCommand]=useState(""),[score,setScore]=useState(0),[lives,setLives]=useState(3),[seconds,setSeconds]=useState(60),[message,setMessage]=useState("Start the engine. Traffic will move towards your car.");
  const [boost,setBoost]=useState(0),[obstacleProgress,setObstacleProgress]=useState(0);
  const laneRef=useMemo(()=>({current:lane}),[]),obstacleRef=useMemo(()=>({current:obstacle}),[]);
  laneRef.current=lane;obstacleRef.current=obstacle;
  useEffect(()=>{if(!playing)return;const t=window.setInterval(()=>setSeconds(v=>Math.max(0,v-1)),1000);return()=>window.clearInterval(t);},[playing]);
  useEffect(()=>{if(!playing)return;const t=window.setInterval(()=>setObstacleProgress(v=>{const next=v+1.35;if(next<100)return next;const crashed=laneRef.current===obstacleRef.current;if(crashed){setLives(x=>Math.max(0,x-1));setMessage("CRASH! Traffic reached your lane. Change lanes before the next car arrives.");}else{setScore(x=>x+25);setMessage("Traffic cleared! +25 distance points.");}setObstacle(randomLane());return 0;}),50);return()=>window.clearInterval(t);},[playing]);
  useEffect(()=>{if(playing&&(seconds===0||lives===0)){setPlaying(false);setMessage(seconds===0?"Time is up. Race complete.":"Race over. Your car took three hits.");}},[playing,seconds,lives]);
  function start(){setPlaying(true);setLane("CENTER");setObstacle("LEFT");setObstacleProgress(0);setScore(0);setLives(3);setSeconds(60);setBoost(0);setCommand("");setMessage("GO! Traffic is approaching. Switch lanes to avoid collisions.");}
  function move(e:FormEvent){e.preventDefault();if(!playing)return;const v=command.trim().toUpperCase();const next:Lane|null=v==="HELLO"||v==="LEFT"||v==="L"?"LEFT":v==="GOODBYE"||v==="RIGHT"||v==="R"?"RIGHT":v==="WAIT"||v==="STAY"||v==="CENTER"||v==="C"?"CENTER":null;if(!next){setMessage("Type HELLO / LEFT, WAIT / CENTER or GOODBYE / RIGHT.");return;}setLane(next);setBoost(x=>Math.min(3,x+1));setMessage("Steering "+next+". Watch the approaching traffic!");setCommand("");}
  return <section className="arcade-game-shell">
    <div className="racer-hud"><span>DISTANCE <b>{score} m</b></span><span>TIME <b>{seconds}s</b></span><span>HEARTS <b>{"♥".repeat(lives)}{"♡".repeat(3-lives)}</b></span><span>STREAK <b>{boost}/3</b></span></div>
    <div className="racer-track"><div className="racer-lane-labels"><span>LEFT</span><span>CENTRE</span><span>RIGHT</span></div><div className="racer-road">
      {lanes.map(item=><div className={"racer-road-lane"+(lane===item?" is-player-lane":"")} key={item}><div className="racer-dash"/>{obstacle===item&&playing?<span className="racer-obstacle" style={{top:obstacleProgress+"%"}} aria-label="Approaching traffic">🚧</span>:null}{lane===item?<span className="racer-car" aria-label="Your moving car">🏎️</span>:null}</div>)}
    </div><div className="racer-caption">Traffic moves down the road automatically. Your car changes lanes when you steer.</div></div>
    <div className="racer-command-key"><span><b>HELLO</b> / LEFT ←</span><span><b>WAIT</b> / CENTER ↑</span><span><b>GOODBYE</b> / RIGHT →</span></div>
    <p className="arcade-feedback" role="status">{message}</p>
    {playing?<form className="arcade-input-row" onSubmit={move}><label className="field"><span>STEERING COMMAND</span><input autoFocus value={command} onChange={e=>setCommand(e.target.value)} onKeyDown={e=>{if(e.key==="ArrowLeft"){e.preventDefault();setLane("LEFT");setMessage("Steered left.");}else if(e.key==="ArrowRight"){e.preventDefault();setLane("RIGHT");setMessage("Steered right.");}else if(e.key==="ArrowUp"){e.preventDefault();setLane("CENTER");setMessage("Steered to centre.");}}} placeholder="HELLO / WAIT / GOODBYE"/></label><button className="button button-primary">Steer car ↗</button></form>:<button className="button button-primary" onClick={start}>{seconds===0||lives===0?"Race again":"Start race"}</button>}
    <p className="arcade-tip">The traffic keeps approaching even while you type. Change lanes with the command field or ← ↑ → arrow keys. A collision costs one life; safely passing traffic earns distance.</p>
  </section>;
}
function MeteorDefense(){
  const [playing,setPlaying]=useState(false),[target,setTarget]=useState("COMET"),[entry,setEntry]=useState(""),[score,setScore]=useState(0),[lives,setLives]=useState(3),[seconds,setSeconds]=useState(45),[fall,setFall]=useState(0),[message,setMessage]=useState("Protect your base. Destroy each meteor by typing its word.");
  useEffect(()=>{if(!playing)return;const t=window.setInterval(()=>setSeconds(v=>Math.max(0,v-1)),1000);return()=>window.clearInterval(t);},[playing]);
  useEffect(()=>{if(!playing)return;const t=window.setInterval(()=>setFall(v=>Math.min(100,v+2.5)),100);return()=>window.clearInterval(t);},[playing]);
  useEffect(()=>{if(!playing||fall<100)return;setLives(v=>Math.max(0,v-1));setTarget(wordSets[Math.floor(Math.random()*wordSets.length)]);setFall(0);setMessage("Impact! A meteor reached your base.");},[playing,fall]);
  useEffect(()=>{if(playing&&(seconds===0||lives===0)){setPlaying(false);setMessage("Defence round ended. Your base needs repairs.");}},[playing,seconds,lives]);
  const targetCharacters=splitGraphemes(target);
  const entryCharacters=splitGraphemes(entry);
  const nextWord=()=>wordSets[Math.floor(Math.random()*wordSets.length)];
  function fire(e:FormEvent){e.preventDefault();if(!playing)return;if(entry.trim().toUpperCase()===target){setScore(v=>v+10);setTarget(nextWord());setFall(0);setMessage("Direct hit! Meteor destroyed.");}else{setLives(v=>Math.max(0,v-1));setTarget(nextWord());setFall(0);setMessage("Missed shot. The meteor got closer.");}setEntry("");}
  function start(){setPlaying(true);setScore(0);setLives(3);setSeconds(45);setTarget(nextWord());setFall(0);setEntry("");setMessage("Weapons online. Type the meteor word.");}
  return <section className="arcade-game-shell"><div className="arcade-stat-row"><span> SCORE <b>{score}</b></span><span>BASE <b>{"♥".repeat(lives)}{"♡".repeat(3-lives)}</b></span><span>TIME <b>{seconds}s</b></span></div><div className="meteor-sky"><span className="meteor-stars">✦ · ✧ · ✦</span><div className="meteor-rock" style={{transform:"translateY("+fall+"px)"}}>☄️</div><strong>{playing?targetCharacters.map((character,index)=>{const typed=index<entryCharacters.length;const correct=typed&&entryCharacters[index]?.toUpperCase()===character;const className=!typed?(index===entryCharacters.length?"target-current":""):correct?"target-correct":"target-incorrect";return <span className={className} key={index}>{character}</span>;}):"READY"}</strong><div className="meteor-base">⌂ YOUR BASE ⌂</div></div><p className="arcade-feedback" role="status">{message}</p>{playing?<form className="arcade-input-row" onSubmit={fire}><label className="field"><span>METEOR CODE</span><input autoFocus value={entry} onChange={e=>setEntry(splitGraphemes(e.target.value).slice(0,targetCharacters.length).join(""))} placeholder="Type the displayed word" /></label><button className="button button-primary">FIRE</button></form>:<button className="button button-primary" onClick={start}>Launch defence</button>}<p className="arcade-tip">Each correct word destroys a meteor. Incorrect codes cost one base shield.</p></section>;
}

function MemoryGrid(){
  const [sequence,setSequence]=useState<number[]>([]),[entry,setEntry]=useState(""),[phase,setPhase]=useState<"ready"|"watch"|"recall"|"result">("ready"),[level,setLevel]=useState(1),[score,setScore]=useState(0),[message,setMessage]=useState("Remember the tile order. The sequence gets longer each level.");
  const [lit,setLit]=useState(-1);
  useEffect(()=>{if(phase!=="watch")return;let i=0;const timer=window.setInterval(()=>{if(i>=sequence.length){setLit(-1);setPhase("recall");window.clearInterval(timer);return;}setLit(sequence[i]);i++;},650);return()=>window.clearInterval(timer);},[phase,sequence]);
  function start(){const seq=Array.from({length:Math.min(3+level,9)},()=>Math.floor(Math.random()*9));setSequence(seq);setEntry("");setLit(-1);setPhase("watch");setMessage("Watch the highlighted tiles in order.");}
  function check(e:FormEvent){e.preventDefault();const answer=entry.replace(/[^1-9]/g,"").split("").map(Number).map(n=>n-1);if(answer.length===sequence.length&&answer.every((n,i)=>n===sequence[i])){setScore(v=>v+level*10);setLevel(v=>v+1);setPhase("result");setMessage("Perfect recall! Sequence cleared.");}else{setPhase("result");setMessage("Not quite. The sequence was "+sequence.map(n=>n+1).join(" → ")+". Try again.");}}
  return <section className="arcade-game-shell"><div className="arcade-stat-row"><span>LEVEL <b>{level}</b></span><span>SCORE <b>{score}</b></span><span>SEQUENCE <b>{sequence.length||"Not set"}</b></span></div><div className="memory-grid">{Array.from({length:9},(_,i)=><div key={i} className={"memory-tile"+(lit===i?" is-lit":"")}>{lit===i?i+1:""}</div>)}</div><p className="arcade-feedback" role="status">{message}</p>{phase==="recall"?<form className="arcade-input-row" onSubmit={check}><label className="field"><span>ENTER THE TILE NUMBERS IN ORDER</span><input autoFocus inputMode="numeric" value={entry} onChange={e=>setEntry(e.target.value.replace(/[^1-9]/g,""))} placeholder="Example: 2514" /></label><button className="button button-primary">Check sequence</button></form>:<button className="button button-primary" disabled={phase==="watch"} onClick={start}>{phase==="ready"?"Start memory round":phase==="watch"?"Watch carefully":"Next sequence"}</button>}<p className="arcade-tip">Tiles are numbered 1 to 9 from left to right, top to bottom. Enter the full sequence without spaces.</p></section>;
}

function WordMaze(){
  const [position,setPosition]=useState({x:0,y:0}),[step,setStep]=useState(0),[moves,setMoves]=useState(""),[message,setMessage]=useState("Find the exit. The maze is a 5 × 5 grid with blocked cells."),[playing,setPlaying]=useState(false),[level,setLevel]=useState(1);
  const walls=useMemo(()=>new Set(["1,0","1,1","3,1","3,2","0,3","2,3"]),[]);
  const goal={x:4,y:4};
  function start(){setPosition({x:0,y:0});setStep(0);setMoves("");setPlaying(true);setMessage("Route active. Type a direction to move one tile.");}
  function move(e:FormEvent){e.preventDefault();if(!playing)return;const d=moves.trim().toUpperCase();const delta=d==="UP"?[0,-1]:d==="DOWN"?[0,1]:d==="LEFT"?[-1,0]:d==="RIGHT"?[1,0]:null;if(!delta){setMessage("Enter UP, DOWN, LEFT or RIGHT.");return;}const nx=position.x+delta[0],ny=position.y+delta[1];if(nx<0||ny<0||nx>4||ny>4||walls.has(nx+","+ny)){setMessage("Blocked! Choose another route.");}else{setPosition({x:nx,y:ny});setStep(v=>v+1);if(nx===goal.x&&ny===goal.y){setPlaying(false);setLevel(v=>v+1);setMessage("Maze solved in "+(step+1)+" moves! New level unlocked.");}else setMessage("Moved "+d+". Keep finding the route.");}setMoves("");}
  return <section className="arcade-game-shell"><div className="arcade-stat-row"><span>LEVEL <b>{level}</b></span><span>MOVES <b>{step}</b></span><span>GOAL <b>4, 4</b></span></div><div className="maze-board">{Array.from({length:25},(_,i)=>{const x=i%5,y=Math.floor(i/5),wall=walls.has(x+","+y);return <div key={i} className={"maze-cell"+(wall?" is-wall":"")+(position.x===x&&position.y===y?" is-player":"")+(x===4&&y===4?" is-goal":"")}>{position.x===x&&position.y===y?"🧭":x===4&&y===4?"🏁":wall?"":""}</div>;})}</div><p className="arcade-feedback" role="status">{message}</p>{playing?<form className="arcade-input-row" onSubmit={move}><label className="field"><span>DIRECTION</span><input autoFocus value={moves} onChange={e=>setMoves(e.target.value)} placeholder="UP / DOWN / LEFT / RIGHT" /></label><button className="button button-primary">Move explorer</button></form>:<button className="button button-primary" onClick={start}>{level===1&&step===0?"Enter the maze":"Play next maze"}</button>}<p className="arcade-tip">Dark tiles are blocked. Reach the chequered flag at the bottom-right corner.</p></section>;
}

function TypingDuel(){
  const [round,setRound]=useState(1),[passage,setPassage]=useState(passages[0]),[entry,setEntry]=useState(""),[playing,setPlaying]=useState(false),[progress,setProgress]=useState(0),[rival,setRival]=useState(0),[wins,setWins]=useState(0),[message,setMessage]=useState("Challenge the rival across three short typing rounds.");
  const targetCharacters=splitGraphemes(passage);
  const entryCharacters=splitGraphemes(entry);
  const accuracy=entryCharacters.length?Math.round(entryCharacters.filter((character,index)=>character===targetCharacters[index]).length/entryCharacters.length*100):100;
  function start(){setPassage(passages[(round-1)%passages.length]);setEntry("");setProgress(0);setRival(0);setPlaying(true);setMessage("Go! Finish the passage before your rival.");}
  useEffect(()=>{if(!playing)return;const timer=window.setInterval(()=>setRival(v=>Math.min(100,v+4+round*2)),700);return()=>window.clearInterval(timer);},[playing,round]);
  useEffect(()=>{if(playing&&rival>=100){setPlaying(false);setMessage("Your rival finished first. Reset and try a cleaner run.");}},[playing,rival]);
  function change(value:string){const nextEntry=splitGraphemes(value).slice(0,targetCharacters.length).join("");setEntry(nextEntry);const next=Math.min(100,Math.round(splitGraphemes(nextEntry).length/targetCharacters.length*100));setProgress(next);if(next>=100){setPlaying(false);if(rival<100){setWins(v=>v+1);setMessage("You won the round!");}else setMessage("Finish recorded.");}}
  function next(){setRound(v=>v===3?1:v+1);setPlaying(false);setEntry("");setProgress(0);setRival(0);setMessage("Ready for the next round.");}
  return <section className="arcade-game-shell"><div className="arcade-stat-row"><span>ROUND <b>{round}/3</b></span><span>WINS <b>{wins}</b></span><span>ACCURACY <b>{accuracy}%</b></span></div><div className="duel-track"><label>You <b>{progress}%</b></label><div><span style={{width:progress+"%"}}/></div><label>Rival <b>{rival}%</b></label><div className="duel-rival"><span style={{width:rival+"%"}}/></div></div><div className="duel-passage">{targetCharacters.map((character,index)=>{const typed=index<entryCharacters.length;const correct=typed&&entryCharacters[index]===character;const className=!typed?(index===entryCharacters.length?"target-current":""):correct?"target-correct":"target-incorrect";return <span className={className} key={index}>{character}</span>;})}</div><label className="field"><span>TYPE THE PASSAGE</span><textarea rows={3} disabled={!playing} value={entry} onChange={e=>change(e.target.value)} placeholder="Start the round to begin typing…" /></label><p className="arcade-feedback" role="status">{message}</p><div className="arcade-button-row">{!playing?<button className="button button-primary" onClick={start}>Start duel</button>:<button className="button button-secondary" onClick={()=>setPlaying(false)}>Forfeit round</button>}<button className="button button-secondary" onClick={next}>Next round ↗</button></div><p className="arcade-tip">The rival speeds up in later rounds. Clean typing is more valuable than random key presses.</p></section>;
}

export default function GameDetailPage(){
  const params = useParams();
  const gameId = params.gameId ?? "";
  const game=games.find(item=>item.id===gameId);
  if(!game)return <main className="page-shell"><PageIntro eyebrow="ARCADE" title="Game not found" description="Choose a game from the arcade."/><Link className="button button-primary" to="/games">Back to Game Zone</Link></main>;
  return <main className="page-shell game-detail-page"><div className="game-back-row"><Link to="/games">← All games</Link><span>TYPNIVO ARCADE / {game.genre}</span></div><PageIntro eyebrow={game.genre+" · LEVEL-BASED ARCADE"} title={game.title} description={game.description}/><div className="game-instructions"><strong>HOW TO PLAY</strong><span>{game.controls}</span></div>{gameId==="word-racer"?<WordRacer/>:gameId==="meteor-defense"?<MeteorDefense/>:gameId==="memory-grid"?<MemoryGrid/>:gameId==="word-maze"?<WordMaze/>:gameId==="typing-duel"?<TypingDuel/>:gameId==="typing-lab"?<div className="typing-lab-page"><TypingGameModes/><TypingGameZone/></div>:<ArcadeChallenge gameId={gameId}/>}</main>;
}
