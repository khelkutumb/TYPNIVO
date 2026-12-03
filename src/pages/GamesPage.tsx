import { Link } from "react-router-dom";
import { PageIntro } from "../app/shared";

const arcadeGames = [
  { id:"word-racer", number:"01", title:"Word Racer", category:"RACING", description:"Switch between three traffic lanes by typing commands. Dodge barriers, build distance and keep your car alive.", icon:"🏎️", meta:"60-second race · 3 lives" },
  { id:"meteor-defense", number:"02", title:"Meteor Defense", category:"ACTION SHOOTER", description:"Incoming meteors carry secret codes. Type each word to fire a laser before the rocks reach your base.", icon:"☄️", meta:"45-second defence · 3 shields" },
  { id:"memory-grid", number:"03", title:"Memory Grid", category:"MEMORY PUZZLE", description:"Watch a sequence of illuminated tiles, remember their order and reproduce it as the pattern grows.", icon:"▦", meta:"Progressive sequence · Endless levels" },
  { id:"word-maze", number:"04", title:"Word Maze", category:"NAVIGATION PUZZLE", description:"Guide an explorer across a blocked grid using directional commands. Plan a route and find the exit.", icon:"🧭", meta:"Grid navigation · Move counter" },
  { id:"typing-duel", number:"05", title:"Typing Duel", category:"HEAD-TO-HEAD RACE", description:"Race an adaptive rival through three rounds. Accuracy and rhythm decide who reaches the finish first.", icon:"⚡", meta:"3 rounds · Rival difficulty scales" },
  { id:"typing-lab", number:"06", title:"Typing Lab", category:"CLASSIC SKILL ARCADE", description:"Prefer keyboard-first challenges? Open the dedicated lab for the classic typing campaigns and drills.", icon:"⌨️", meta:"Classic typing challenges" }
];

export default function GamesPage(){
  return <main className="page-shell arcade-hub-page">
    <PageIntro eyebrow="TYPNIVO ARCADE · PLAY DIFFERENTLY" title="A game for every kind of skill." description="Race, dodge, remember, navigate and compete. Every game has its own page, controls, rules and scoring — choose your next challenge."/>
    <section className="arcade-hub-intro"><div><span className="eyebrow">THE ARCADE</span><h2>Pick a world. Learn its rules. Beat your best.</h2><p>These are not reskinned typing tests. Each challenge has a different objective and a dedicated game screen.</p></div><div className="arcade-hub-count"><strong>06</strong><span>GAME WORLDS</span></div></section>
    <div className="arcade-game-catalog">{arcadeGames.map(game=><Link key={game.id} to={"/games/"+game.id} className="arcade-game-card">
      <div className="arcade-card-top"><span>{game.number} / {game.category}</span><span className="arcade-game-icon" aria-hidden="true">{game.icon}</span></div>
      <h2>{game.title}</h2><p>{game.description}</p><div className="arcade-card-bottom"><small>{game.meta}</small><strong>PLAY GAME <span aria-hidden="true">↗</span></strong></div>
    </Link>)}</div>
    <section className="arcade-hub-note"><strong>Made for more than fast fingers.</strong><p>Some games test reaction and planning. Others challenge memory, navigation and concentration. Use a keyboard, mouse or touch controls where supported, and take breaks whenever you need them.</p></section>
  </main>;
}
