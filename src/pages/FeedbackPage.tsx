import { useState, type FormEvent } from "react";
import { PageIntro, type RouteInfo } from "../app/shared";

export default function FeedbackPage({route}:{route:RouteInfo}) {
  const isReport=route.kind==="report";
  const [subject,setSubject]=useState(isReport?"Problem on Typnivo":"Product feedback");
  const [details,setDetails]=useState("");
  const [page,setPage]=useState(window.location.pathname);
  function submit(event:FormEvent<HTMLFormElement>){
    event.preventDefault();
    const title=subject.trim()||(isReport?"Problem report":"Product feedback");
    const body=[isReport?"## What happened?":"## Your feedback",details.trim(),"## Page",page,"## Environment","Please add your device, browser and steps to reproduce if relevant.","\nDo not include passwords or sensitive personal information."].join("\n\n");
    const url="https://github.com/khelkutumb/TYPNIVO/issues/new?"+new URLSearchParams({title,body}).toString();
    window.open(url,"_blank","noopener,noreferrer");
  }
  return <><PageIntro eyebrow={isReport?"Help us reproduce it":"Help improve Typnivo"} title={isReport?"Report a problem":"Share feedback"} description={isReport?"Describe what went wrong. Your report will open as a prefilled GitHub issue for you to review and submit.":"Tell us what works well or what could be better. Your feedback opens as a prefilled issue that you can edit before submitting."}/>
    <form className="feedback-form" onSubmit={submit}><label className="field"><span>{isReport?"Issue title":"Feedback title"}</span><input required maxLength={120} value={subject} onChange={e=>setSubject(e.target.value)}/></label><label className="field"><span>Page or URL</span><input value={page} onChange={e=>setPage(e.target.value)} maxLength={300}/></label><label className="field"><span>{isReport?"Steps to reproduce and expected behaviour":"Your suggestions"}</span><textarea rows={7} required minLength={10} maxLength={5000} value={details} onChange={e=>setDetails(e.target.value)} placeholder="Describe the issue or suggestion…"/></label><p className="small-note">No information is sent until you review and submit the GitHub issue. Do not include private or sensitive information.</p><button className="button button-primary" type="submit">{isReport?"Continue to GitHub issue":"Continue to feedback issue"} →</button></form>
  </>;
}
