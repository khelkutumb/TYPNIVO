import { useEffect, useMemo, useState } from "react";
import { getPracticeText, languageOptions, type Difficulty, type Language, type TextKind } from "../lib/content";
import { splitGraphemes } from "../engine/typing";
import { PageIntro } from "../app/shared";
import { completeFunTask, getFunFontClass, useFunRun } from "../lib/fun-run";

export default function PracticePage() {
  const funRun=useFunRun();
  const [language,setLanguage]=useState<Language>("en");
  const [difficulty,setDifficulty]=useState<Difficulty>("beginner");
  const [kind,setKind]=useState<TextKind>("paragraph");
  const [customText,setCustomText]=useState("Practice at a comfortable pace. Focus on smooth movement, relaxed hands and accurate keystrokes.");
  const [value,setValue]=useState("");
  const [seed,setSeed]=useState(1);
  const target=useMemo(()=>kind==="custom"?customText.trim():getPracticeText(language,difficulty,kind,seed),[language,difficulty,kind,customText,seed]);
  const targetUnits=useMemo(()=>splitGraphemes(target),[target]);
  const typedUnits=useMemo(()=>splitGraphemes(value),[value]);
  const correct=typedUnits.reduce((count,unit,index)=>count+(unit===targetUnits[index]?1:0),0);
  const accuracy=typedUnits.length?correct/typedUnits.length*100:0;
  const complete=targetUnits.length>0&&typedUnits.length>=targetUnits.length;
  useEffect(()=>{if(!complete)return;completeFunTask();const timer=window.setTimeout(()=>{setValue("");setSeed(current=>current+1);},900);return()=>window.clearTimeout(timer);},[complete]);
  function reset(nextSeed=seed){setValue("");setSeed(nextSeed);}
  return (
    <>
      <PageIntro eyebrow="No timer, no pressure" title="Typing practice" description="Practise at your own pace with language, difficulty and text choices. Use your own passage whenever you want." />
      <section className="practice-workspace">
        <div className="practice-settings">
          <label className="field"><span>Language</span><select value={language} onChange={e=>{setLanguage(e.target.value as Language);reset();}}>{languageOptions.map(item=><option key={item.code} value={item.code}>{item.name}</option>)}</select></label>
          <label className="field"><span>Difficulty</span><select value={difficulty} onChange={e=>{setDifficulty(e.target.value as Difficulty);reset();}}><option value="beginner">Beginner</option><option value="intermediate">Intermediate</option><option value="advanced">Advanced</option></select></label>
          <label className="field"><span>Text type</span><select value={kind} onChange={e=>{setKind(e.target.value as TextKind);reset();}}><option value="paragraph">Paragraph</option><option value="sentence">Sentences</option><option value="words">Common words</option><option value="numbers">Numbers</option><option value="punctuation">Punctuation</option><option value="custom">My own text</option></select></label>
        </div>
        {kind==="custom"?<label className="field practice-custom-text"><span>Your passage</span><textarea rows={4} value={customText} onChange={e=>{setCustomText(e.target.value);setValue("");}} /></label>:null}
        <div className={"practice-passage "+getFunFontClass(funRun.level)} aria-label="Practice passage">
          {targetUnits.map((unit,index)=><span key={index} className={index<typedUnits.length?(typedUnits[index]===unit?"target-correct":"target-incorrect"):""}>{unit}</span>)}
        </div>
        <label className="typing-input-label" htmlFor="practice-entry">TYPE AT YOUR OWN PACE</label>
        <textarea id="practice-entry" className={language==="en"?"typing-input":"typing-input unicode-text"} rows={5} value={value} onChange={e=>setValue(splitGraphemes(e.target.value).slice(0,targetUnits.length).join(""))} placeholder="Start practising here. There is no countdown." spellCheck={false} />
        <div className="practice-status" aria-live="polite"><span>{complete?"Challenge cleared — loading the next one…":typedUnits.length+" / "+targetUnits.length+" characters"}</span><span>{Math.round(accuracy)}% character accuracy</span><span>{Math.max(0,targetUnits.length-typedUnits.length)} remaining</span></div>
        <div className="workspace-actions"><button className="button button-primary" type="button" onClick={()=>reset(seed+1)}>New passage</button><button className="button button-secondary" type="button" onClick={()=>setValue("")}>Clear input</button></div>
      </section>
    </>
  );
}
