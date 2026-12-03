import { Link } from "react-router-dom";
import { PageIntro } from "../app/shared";
import TypingGameZone from "../components/TypingGameZone";
import MouseGameZone from "../components/MouseGameZone";

const bonusGames = [
  { id:"word-racer", title:"Word Racer", genre:"LIVE RACING", description:"Drive a three-lane highway, move your car and dodge approaching traffic.", icon:"🏎️" },
  { id:"meteor-defense", title:"Meteor Defense", genre:"ACTION", description:"Type meteor codes to fire before they hit your base.", icon:"☄️" },
  { id:"memory-grid", title:"Memory Grid", genre:"MEMORY", description:"Watch the tile sequence and reproduce it from memory.", icon:"▦" },
  { id:"word-maze", title:"Word Maze", genre:"PUZZLE", description:"Navigate a blocked maze and find the exit.", icon:"🧭" },
  { id:"typing-duel", title:"Typing Duel", genre:"RACE", description:"Race an adaptive rival through three typing rounds.", icon:"⚡" },
  { id:"typing-lab", title:"Typing Lab", genre:"DRILLS", description:"Explore classic keyboard campaigns and focused drills.", icon:"⌨️" }
];

export default function GamesPage(){
  return <main className="page-shell arcade-hub-page">
    <PageIntro eyebrow="Game zone" title="Games for typing and mouse skills" description="Choose from 20 typing games and 10 mouse games. Each has 50 levels, with six additional arcade games to explore."/>
    <section className="arcade-overview">
      <div className="arcade-overview-copy"><span className="eyebrow">GAME LIBRARY</span><h2>Choose a game.</h2><p>Select an unlocked level and start playing. Your progress is saved on this device for each game.</p><nav className="arcade-jump-links" aria-label="Game categories"><a href="#typing-games">20 typing games <span>↓</span></a><a href="#mouse-games">10 mouse games <span>↓</span></a><a href="#bonus-games">Bonus games <span>↓</span></a></nav></div>
      <div className="arcade-overview-stats"><div><strong>20</strong><span>KEYBOARD GAMES</span></div><div><strong>10</strong><span>MOUSE GAMES</span></div><div><strong>50</strong><span>LEVELS EACH</span></div></div>
    </section>
    <div id="typing-games" className="arcade-category-heading"><div><span className="eyebrow">TYPING</span><h2>20 typing games</h2><p>Precision, memory, speed, symbols, code, patterns and more.</p></div><strong>1,000 <small>LEVELS</small></strong></div>
    <TypingGameZone/>
    <div id="mouse-games" className="arcade-category-heading arcade-mouse-category"><div><span className="eyebrow">MOUSE</span><h2>10 mouse games</h2><p>Click accuracy, reaction, tracking, drag control, sequence memory and precision.</p></div><strong>500 <small>LEVELS</small></strong></div>
    <MouseGameZone/>
    <div id="bonus-games" className="arcade-category-heading arcade-bonus-category"><div><span className="eyebrow">MORE GAMES</span><h2>Six bonus games</h2><p>Standalone game experiences beyond the 30 level-based campaigns.</p></div></div>
    <div className="arcade-game-catalog">{bonusGames.map((game,index)=><Link key={game.id} to={"/games/"+game.id} className="arcade-game-card">
      <div className="arcade-card-top"><span>{String(index+1).padStart(2,"0")} / {game.genre}</span><span className="arcade-game-icon" aria-hidden="true">{game.icon}</span></div>
      <h3>{game.title}</h3><p>{game.description}</p><div className="arcade-card-bottom"><strong>Open game <span aria-hidden="true">↗</span></strong></div>
    </Link>)}</div>
  </main>;
}
