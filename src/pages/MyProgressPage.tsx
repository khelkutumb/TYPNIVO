import { useEffect, useState, type ChangeEvent } from "react";
import { Link } from "react-router-dom";
import { formatClock, formatMetric } from "../lib/typing";
import { BEST_KEY, EXAM_HISTORY_KEY, HISTORY_KEY, PageIntro, type SavedSession } from "../app/shared";
import { lessonGroups } from "../lib/content";
import { emptyLessonProgress, getLessonProgressSummary, LESSON_PROGRESS_KEY, parseLessonProgress, type LessonProgress } from "../lib/lesson-progress";

type ExamAttempt = { date:string; className:string; subject:string; score:number; total:number; accuracy:number; seconds:number };
function safeRecordNumber(value: unknown): number { return typeof value === "number" && Number.isFinite(value) && value >= 0 ? value : 0; }
function validDate(value: unknown): value is string { return typeof value === "string" && Number.isFinite(Date.parse(value)); }
type Records = { totalTests:number; highestWpm:number; highestCpm:number; bestAccuracy:number };
function validSession(v:unknown):v is SavedSession {
  if(!v||typeof v!=="object")return false;
  const x=v as Record<string,unknown>;
  return validDate(x.date)&&typeof x.route==="string"&&typeof x.language==="string"&&
    typeof x.durationSeconds==="number"&&Number.isFinite(x.durationSeconds)&&x.durationSeconds>=0&&typeof x.wpm==="number"&&Number.isFinite(x.wpm)&&x.wpm>=0&&
    typeof x.cpm==="number"&&Number.isFinite(x.cpm)&&x.cpm>=0&&typeof x.accuracy==="number"&&Number.isFinite(x.accuracy)&&x.accuracy>=0&&x.accuracy<=100&&
    typeof x.errors==="number"&&Number.isFinite(x.errors)&&x.errors>=0;
}
function validExam(v:unknown):v is ExamAttempt {
  if(!v||typeof v!=="object")return false;
  const x=v as Record<string,unknown>;
  return validDate(x.date)&&typeof x.className==="string"&&typeof x.subject==="string"&&
    typeof x.score==="number"&&Number.isFinite(x.score)&&typeof x.total==="number"&&Number.isFinite(x.total)&&x.total>0&&typeof x.accuracy==="number"&&Number.isFinite(x.accuracy)&&
    x.accuracy>=0&&x.accuracy<=100&&typeof x.seconds==="number"&&Number.isFinite(x.seconds)&&x.seconds>=0;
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
  const [lessonProgress,setLessonProgress]=useState<LessonProgress>(emptyLessonProgress());
  const [records,setRecords]=useState<Records>({totalTests:0,highestWpm:0,highestCpm:0,bestAccuracy:0});
  const [message,setMessage]=useState("");
  useEffect(()=>{
    try{
      const raw:unknown=JSON.parse(localStorage.getItem(HISTORY_KEY)||"[]");
      const examRaw:unknown=JSON.parse(localStorage.getItem(EXAM_HISTORY_KEY)||"[]");
      setSessions(Array.isArray(raw)?raw.filter(validSession).slice(0,250):[]);
      setExams(Array.isArray(examRaw)?examRaw.filter(validExam).slice(0,100):[]);
      setLessonProgress(parseLessonProgress(localStorage.getItem(LESSON_PROGRESS_KEY)));
      const rawRecords=JSON.parse(localStorage.getItem(BEST_KEY)||"{}") as Partial<Records>;
      setRecords({totalTests:safeRecordNumber(rawRecords.totalTests),highestWpm:safeRecordNumber(rawRecords.highestWpm),highestCpm:safeRecordNumber(rawRecords.highestCpm),bestAccuracy:Math.min(100,safeRecordNumber(rawRecords.bestAccuracy))});
    }catch{/* Keep this page usable if browser storage is unavailable. */}
  },[]);
  function clearAll(){
    if(!window.confirm("Clear all saved Typerekha results and personal records from this browser?"))return;
    [HISTORY_KEY,BEST_KEY,EXAM_HISTORY_KEY,LESSON_PROGRESS_KEY].forEach(key=>localStorage.removeItem(key));
    setSessions([]);setExams([]);setLessonProgress(emptyLessonProgress());setRecords({totalTests:0,highestWpm:0,highestCpm:0,bestAccuracy:0});
  }
  function exportJson(){
    const payload={application:"Typerekha",format:"typerekha-history",version:2,exportedAt:new Date().toISOString(),sessions,examAttempts:exams,records,lessons:lessonProgress};
    const url=URL.createObjectURL(new Blob([JSON.stringify(payload,null,2)],{type:"application/json"}));
    const anchor=document.createElement("a");anchor.href=url;anchor.download="typerekha-history.json";anchor.click();URL.revokeObjectURL(url);
  }
  async function importJson(event:ChangeEvent<HTMLInputElement>){
    const input=event.currentTarget,file=input.files?.[0];if(!file)return;
    try{
      const data:unknown=JSON.parse(await file.text());
      if(!data||typeof data!=="object"||!["typerekha-history","typnivo-history"].includes((data as {format?:string}).format ?? "")||![1,2].includes((data as {version?:number}).version ?? 0))throw new Error("This is not a supported Typerekha history file.");
      const payload=data as {sessions?:unknown;examAttempts?:unknown;records?:Partial<Records>;lessons?:unknown};
      const nextSessions=Array.isArray(payload.sessions)?payload.sessions.filter(validSession).slice(0,250):[];
      const nextExams=Array.isArray(payload.examAttempts)?payload.examAttempts.filter(validExam).slice(0,100):[];
      const source=payload.records||{};
      const nextRecords:Records={totalTests:safeRecordNumber(source.totalTests),highestWpm:safeRecordNumber(source.highestWpm),highestCpm:safeRecordNumber(source.highestCpm),bestAccuracy:Math.min(100,safeRecordNumber(source.bestAccuracy))};
      const nextLessons=payload.lessons===undefined?parseLessonProgress(localStorage.getItem(LESSON_PROGRESS_KEY)):parseLessonProgress(JSON.stringify(payload.lessons));
      localStorage.setItem(HISTORY_KEY,JSON.stringify(nextSessions));localStorage.setItem(EXAM_HISTORY_KEY,JSON.stringify(nextExams));localStorage.setItem(BEST_KEY,JSON.stringify(nextRecords));localStorage.setItem(LESSON_PROGRESS_KEY,JSON.stringify(nextLessons));
      setSessions(nextSessions);setExams(nextExams);setLessonProgress(nextLessons);setRecords(nextRecords);
      const dropped=(Array.isArray(payload.sessions)?payload.sessions.length-nextSessions.length:0)+(Array.isArray(payload.examAttempts)?payload.examAttempts.length-nextExams.length:0);
      setMessage(dropped>0?`History imported. ${dropped} invalid record(s) were skipped.`:"History imported successfully.");
    }catch(error){setMessage(error instanceof Error?error.message:"Could not read this history file.");}
    finally{input.value="";}
  }
  return <>
    <PageIntro eyebrow="Your records" title="My progress" description="Review your typing results, completed lessons and exam attempts. Your records are saved in this browser."/>
    <div className="record-grid progress-record-grid">
      <div className="record-card"><span>HIGHEST TYPING SPEED</span><strong>{formatMetric(records.highestWpm)} <small>WPM</small></strong><p>Personal best</p></div>
      <div className="record-card"><span>BEST ACCURACY</span><strong>{formatMetric(records.bestAccuracy)}<small>%</small></strong><p>Personal best</p></div>
      <div className="record-card"><span>BEST CPM</span><strong>{Math.round(records.highestCpm)} <small>CPM</small></strong><p>Personal best</p></div>
      <div className="record-card"><span>TYPING TESTS</span><strong>{records.totalTests}</strong><p>Completed attempts</p></div>
    </div>
    <section className="progress-history lessons-progress-summary"><div className="section-heading"><div><p className="eyebrow">Guided learning</p><h2>Lesson progress</h2><p className="section-copy">Your completed lessons stay on this device and are included in your JSON backup.</p></div><span className="progress-count">{lessonProgress.completedIds.length} / {getLessonProgressSummary(lessonProgress).total} complete</span></div>
      <div className="lessons-progress-card"><div className="lessons-progress-copy"><h2>{getLessonProgressSummary(lessonProgress).percent}% of the learning path complete</h2><p>{getLessonProgressSummary(lessonProgress).remaining} lessons left to finish.</p></div><div className="lessons-progress-meter"><strong>{getLessonProgressSummary(lessonProgress).completed}/{getLessonProgressSummary(lessonProgress).total}</strong><div className="progress-track" role="progressbar" aria-label="Lesson completion" aria-valuemin={0} aria-valuemax={100} aria-valuenow={getLessonProgressSummary(lessonProgress).percent}><span style={{width:getLessonProgressSummary(lessonProgress).percent+"%"}}/></div><span><Link className="text-link" to="/lessons">Continue lessons →</Link></span></div></div>
      {lessonProgress.completedIds.length ? <div className="completed-lesson-list">{lessonGroups.flatMap(group=>group.lessons.map(lesson=>({...lesson,level:group.level}))).filter(lesson=>lessonProgress.completedIds.includes(lesson.id)).map(lesson=><div className="completed-lesson-item" key={lesson.id}><strong>{lesson.title}</strong><span>{lesson.level} · Completed{lessonProgress.completedAt[lesson.id]?" "+new Date(lessonProgress.completedAt[lesson.id]).toLocaleDateString():""}</span></div>)}</div> : <div className="recent-session-empty"><p>No lessons completed yet.</p><Link className="text-link" to="/lessons">Start guided lessons →</Link></div>}
    </section>
    <TrendChart sessions={sessions}/>
    <section className="progress-history"><div className="section-heading"><div><p className="eyebrow">Typing performance</p><h2>Saved typing sessions</h2><p className="section-copy">Showing up to 250 recent completed sessions.</p></div><span className="progress-count">{sessions.length} saved</span></div>
      {sessions.length?<div className="progress-table">{sessions.map((x,i)=><div className="progress-row" key={x.date+i}><div><strong>{x.route}</strong><span>{new Date(x.date).toLocaleString()} · {x.language}</span></div><b>{formatMetric(x.wpm)} WPM</b><b>{Math.round(x.cpm)} CPM</b><b>{formatMetric(x.accuracy)}%</b><span>{x.errors} errors</span></div>)}</div>:<div className="recent-session-empty"><p>No typing tests saved yet.</p><Link className="text-link" to="/typing-test">Start a typing test →</Link></div>}
    </section>
    <section className="progress-history"><div className="section-heading"><div><p className="eyebrow">School practice</p><h2>Exam attempts</h2><p className="section-copy">Completed quiz marks, accuracy and time taken.</p></div><span className="progress-count">{exams.length} saved</span></div>
      {exams.length?<div className="progress-table">{exams.map((x,i)=><div className="progress-row exam-progress-row" key={x.date+i}><div><strong>Class {x.className} · {x.subject}</strong><span>{new Date(x.date).toLocaleString()}</span></div><b>{x.score}/{x.total} marks</b><b>{x.accuracy}%</b><b>{formatClock(x.seconds)}</b><span>Time taken</span></div>)}</div>:<div className="recent-session-empty"><p>No exam attempts saved yet.</p><Link className="text-link" to="/exam-practice">Start class-wise practice →</Link></div>}
    </section>
    <section className="history-tools"><div><h2>Back up your records</h2><p>Export your records or import a previous backup. Importing replaces the records saved on this device.</p>
      <div className="history-tools-actions"><button className="button button-secondary" type="button" onClick={exportJson}>Export JSON</button><label className="button button-secondary file-button">Import JSON<input type="file" accept="application/json,.json" onChange={importJson}/></label><button className="button button-secondary" type="button" onClick={clearAll}>Clear all records</button></div>
      {message?<p className="form-status" role="status">{message}</p>:null}
    </div></section>
  </>;
}
