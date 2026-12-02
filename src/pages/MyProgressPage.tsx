import { useEffect, useState, type ChangeEvent } from "react";
import { Link } from "react-router-dom";
import { formatClock, formatMetric } from "../lib/typing";
import { BEST_KEY, EXAM_HISTORY_KEY, HISTORY_KEY, PageIntro, type SavedSession } from "../app/shared";

type ExamAttempt = { date:string; className:string; subject:string; score:number; total:number; accuracy:number; seconds:number };
type Records = { totalTests:number; highestWpm:number; highestCpm:number; bestAccuracy:number };
function validSession(v:unknown):v is SavedSession {
  if(!v||typeof v!=="object")return false;
  const x=v as Record<string,unknown>;
  return typeof x.date==="string"&&typeof x.route==="string"&&typeof x.language==="string"&&
    typeof x.durationSeconds==="number"&&typeof x.wpm==="number"&&typeof x.cpm==="number"&&
    typeof x.accuracy==="number"&&typeof x.errors==="number";
}
function validExam(v:unknown):v is ExamAttempt {
  if(!v||typeof v!=="object")return false;
  const x=v as Record<string,unknown>;
  return typeof x.date==="string"&&typeof x.className==="string"&&typeof x.subject==="string"&&
    typeof x.score==="number"&&typeof x.total==="number"&&typeof x.accuracy==="number"&&typeof x.seconds==="number";
}
function points(values:number[],max:number){return values.map((v,i)=>({x:24+i/Math.max(1,values.length-1)*552,y:126-Math.max(0,Math.min(max,v))/max*104}));}
function TrendChart({sessions}:{sessions:SavedSession[]}){
  const recent=[...sessions].reverse().slice(-20);
  if(recent.length<2)return <section className="progress-chart-panel"><div className="chart-heading"><h2>Performance over time</h2></div><div className="chart-empty">Complete at least two typing tests to see your trend.</div></section>;
  const wpm=recent.map(x=>x.wpm),accuracy=recent.map(x=>x.accuracy),max=Math.max(20,Math.ceil(Math.max(...wpm)/10)*10);
  const wp=points(wpm,max),ap=points(accuracy,100),serialize=(list:{x:number;y:number}[])=>list.map(p=>p.x.toFixed(1)+","+p.y.toFixed(1)).join(" ");
  return <section className="progress-chart-panel" aria-label="Typing progress charts">
    <div className="chart-heading"><div><p className="eyebrow">Your recent trend</p><h2>Performance over time</h2></div><span>{recent.length} sessions</span></div>
    <div className="chart-legend"><span><i className="chart-key chart-key-wpm"/>WPM</span><span><i className="chart-key chart-key-accuracy"/>Accuracy</span></div>
    <svg viewBox="0 0 600 150" role="img" aria-label="Typing speed trend" className="progress-line-chart"><title>Typing speed trend</title>{[22,74,126].map(y=><line key={y} x1="24" y1={y} x2="576" y2={y} className="chart-grid-line"/>)}<polyline points={serialize(wp)} className="chart-line chart-line-wpm"/>{wp.map((p,i)=><circle key={i} cx={p.x} cy={p.y} r="3.5" className="chart-dot-wpm"><title>{formatMetric(wpm[i])} WPM</title></circle>)}</svg>
    <svg viewBox="0 0 600 150" role="img" aria-label="Typing accuracy trend" className="progress-line-chart"><title>Typing accuracy trend</title>{[22,74,126].map(y=><line key={y} x1="24" y1={y} x2="576" y2={y} className="chart-grid-line"/>)}<polyline points={serialize(ap)} className="chart-line chart-line-accuracy"/>{ap.map((p,i)=><circle key={i} cx={p.x} cy={p.y} r="3.5" className="chart-dot-accuracy"><title>{formatMetric(accuracy[i])}%</title></circle>)}</svg>
    <div className="chart-axis"><span>Older sessions</span><span>Latest session</span></div>
  </section>;
}
export default function MyProgressPage(){
  const [sessions,setSessions]=useState<SavedSession[]>([]);
  const [exams,setExams]=useState<ExamAttempt[]>([]);
  const [records,setRecords]=useState<Records>({totalTests:0,highestWpm:0,highestCpm:0,bestAccuracy:0});
  const [message,setMessage]=useState("");
  useEffect(()=>{
    try{
      const raw:unknown=JSON.parse(localStorage.getItem(HISTORY_KEY)||"[]");
      const examRaw:unknown=JSON.parse(localStorage.getItem(EXAM_HISTORY_KEY)||"[]");
      setSessions(Array.isArray(raw)?raw.filter(validSession).slice(0,250):[]);
      setExams(Array.isArray(examRaw)?examRaw.filter(validExam).slice(0,100):[]);
      const rawRecords=JSON.parse(localStorage.getItem(BEST_KEY)||"{}") as Partial<Records>;
      setRecords({totalTests:Number(rawRecords.totalTests)||0,highestWpm:Number(rawRecords.highestWpm)||0,highestCpm:Number(rawRecords.highestCpm)||0,bestAccuracy:Number(rawRecords.bestAccuracy)||0});
    }catch{/* Keep this page usable if browser storage is unavailable. */}
  },[]);
  function clearAll(){
    if(!window.confirm("Clear all saved Typnivo results and personal records from this browser?"))return;
    [HISTORY_KEY,BEST_KEY,EXAM_HISTORY_KEY].forEach(key=>localStorage.removeItem(key));
    setSessions([]);setExams([]);setRecords({totalTests:0,highestWpm:0,highestCpm:0,bestAccuracy:0});
  }
  function exportJson(){
    const payload={application:"Typnivo",format:"typnivo-history",version:1,exportedAt:new Date().toISOString(),sessions,examAttempts:exams,records};
    const url=URL.createObjectURL(new Blob([JSON.stringify(payload,null,2)],{type:"application/json"}));
    const anchor=document.createElement("a");anchor.href=url;anchor.download="typnivo-history.json";anchor.click();URL.revokeObjectURL(url);
  }
  async function importJson(event:ChangeEvent<HTMLInputElement>){
    const input=event.currentTarget,file=input.files?.[0];if(!file)return;
    try{
      const data:unknown=JSON.parse(await file.text());
      if(!data||typeof data!=="object"||(data as {format?:string}).format!=="typnivo-history"||(data as {version?:number}).version!==1)throw new Error("This is not a supported Typnivo history file.");
      const payload=data as {sessions?:unknown;examAttempts?:unknown;records?:Partial<Records>};
      const nextSessions=Array.isArray(payload.sessions)?payload.sessions.filter(validSession).slice(0,250):[];
      const nextExams=Array.isArray(payload.examAttempts)?payload.examAttempts.filter(validExam).slice(0,100):[];
      const source=payload.records||{};
      const nextRecords:Records={totalTests:Number(source.totalTests)||0,highestWpm:Number(source.highestWpm)||0,highestCpm:Number(source.highestCpm)||0,bestAccuracy:Number(source.bestAccuracy)||0};
      localStorage.setItem(HISTORY_KEY,JSON.stringify(nextSessions));localStorage.setItem(EXAM_HISTORY_KEY,JSON.stringify(nextExams));localStorage.setItem(BEST_KEY,JSON.stringify(nextRecords));
      setSessions(nextSessions);setExams(nextExams);setRecords(nextRecords);setMessage("History imported successfully.");
    }catch(error){setMessage(error instanceof Error?error.message:"Could not read this history file.");}
    finally{input.value="";}
  }
  return <>
    <PageIntro eyebrow="Your private dashboard" title="My progress" description="Review your typing personal bests, recent tests and school exam attempts. Your results stay in this browser."/>
    <div className="record-grid progress-record-grid">
      <div className="record-card"><span>HIGHEST TYPING SPEED</span><strong>{formatMetric(records.highestWpm)} <small>WPM</small></strong><p>Personal best</p></div>
      <div className="record-card"><span>BEST ACCURACY</span><strong>{formatMetric(records.bestAccuracy)}<small>%</small></strong><p>Personal best</p></div>
      <div className="record-card"><span>BEST CHARACTER RATE</span><strong>{Math.round(records.highestCpm)} <small>CPM</small></strong><p>Personal best</p></div>
      <div className="record-card"><span>TYPING TESTS</span><strong>{records.totalTests}</strong><p>Completed attempts</p></div>
    </div>
    <TrendChart sessions={sessions}/>
    <section className="progress-history"><div className="section-heading"><div><p className="eyebrow">Typing performance</p><h2>Saved typing sessions</h2><p className="section-copy">Showing up to 250 recent completed sessions.</p></div><span className="progress-count">{sessions.length} saved</span></div>
      {sessions.length?<div className="progress-table">{sessions.map((x,i)=><div className="progress-row" key={x.date+i}><div><strong>{x.route}</strong><span>{new Date(x.date).toLocaleString()} · {x.language}</span></div><b>{formatMetric(x.wpm)} WPM</b><b>{Math.round(x.cpm)} CPM</b><b>{formatMetric(x.accuracy)}%</b><span>{x.errors} errors</span></div>)}</div>:<div className="recent-session-empty"><p>No typing tests saved yet.</p><Link className="text-link" to="/typing-test">Start a typing test →</Link></div>}
    </section>
    <section className="progress-history"><div className="section-heading"><div><p className="eyebrow">School practice</p><h2>Exam attempts</h2><p className="section-copy">Completed quiz marks, accuracy and time taken.</p></div><span className="progress-count">{exams.length} saved</span></div>
      {exams.length?<div className="progress-table">{exams.map((x,i)=><div className="progress-row exam-progress-row" key={x.date+i}><div><strong>Class {x.className} · {x.subject}</strong><span>{new Date(x.date).toLocaleString()}</span></div><b>{x.score}/{x.total} marks</b><b>{x.accuracy}%</b><b>{formatClock(x.seconds)}</b><span>Time taken</span></div>)}</div>:<div className="recent-session-empty"><p>No exam attempts saved yet.</p><Link className="text-link" to="/exam-practice">Start class-wise practice →</Link></div>}
    </section>
    <section className="history-tools"><div><h2>Back up your practice history</h2><p>Export a portable JSON copy or import a previous Typnivo backup. Import replaces saved history on this device.</p>
      <div className="history-tools-actions"><button className="button button-secondary" type="button" onClick={exportJson}>Export JSON</button><label className="button button-secondary file-button">Import JSON<input type="file" accept="application/json,.json" onChange={importJson}/></label><button className="button button-secondary" type="button" onClick={clearAll}>Clear all records</button></div>
      {message?<p className="form-status" role="status">{message}</p>:null}
    </div></section>
  </>;
}
