import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { lessonGroups } from "../lib/content";
import { PageIntro } from "../app/shared";
import { getLessonProgressSummary, LESSON_PROGRESS_KEY, parseLessonProgress } from "../lib/lesson-progress";

export function LessonsPage() {
  const [completedIds, setCompletedIds] = useState<string[]>([]);
  useEffect(() => {
    try {
      setCompletedIds(parseLessonProgress(localStorage.getItem(LESSON_PROGRESS_KEY)).completedIds);
    } catch { setCompletedIds([]); }
  }, []);
  const lessonProgress = getLessonProgressSummary({ completedIds, completedAt: {} });

  return (
    <>
      <PageIntro eyebrow="Guided practice" title="Typing practice lessons" description="Build good habits in small steps. Choose a level, practise a focused skill and use a timed test to review your progress." />
      <section className="lessons-progress-card" aria-label="Your lesson progress">
        <div className="lessons-progress-copy"><span className="eyebrow">YOUR LEARNING PATH</span><h2>{lessonProgress.completed} of {lessonProgress.total} lessons completed</h2><p>Finish the full passage with at least 85% accuracy to record a lesson as complete.</p></div>
        <div className="lessons-progress-meter"><strong>{lessonProgress.percent}%</strong><div className="progress-track" role="progressbar" aria-label="Lesson completion" aria-valuemin={0} aria-valuemax={100} aria-valuenow={lessonProgress.percent}><span style={{ width: lessonProgress.percent + "%" }} /></div><span>{lessonProgress.remaining} remaining</span></div>
      </section>
      <div className="lesson-groups">
        {lessonGroups.map((group, groupIndex) => (
          <section className="lesson-group" key={group.level}>
            <div className="lesson-group-intro"><span>LEVEL 0{groupIndex + 1}</span><h2>{group.level}</h2><p>{group.description}</p></div>
            <div className="lesson-list">
              {group.lessons.map((lesson, lessonIndex) => (
                <article className={"lesson-row" + (completedIds.includes(lesson.id) ? " is-complete" : "")} key={lesson.id}><div className="lesson-number">{String(lessonIndex + 1).padStart(2, "0")}</div><div className="lesson-row-copy"><div className="lesson-row-title"><h3>{lesson.title}</h3>{completedIds.includes(lesson.id) ? <span className="lesson-complete-label">COMPLETED</span> : null}</div><p>{lesson.detail}</p></div><Link className="text-link" to={"/typing-test/english?kind=" + lesson.kind + "&lesson=" + lesson.id}>{completedIds.includes(lesson.id) ? "Practise again →" : "Start lesson →"}</Link></article>
              ))}
            </div>
          </section>
        ))}
      </div>
      <section className="finger-placement-lesson" aria-labelledby="finger-placement-title">
        <div>
          <p className="eyebrow">FOUNDATION LESSON</p>
          <h2 id="finger-placement-title">Finger placement and the home row</h2>
          <p>Rest your left fingers on A, S, D, F and your right fingers on J, K, L and ;. Keep both thumbs relaxed near the space bar. Reach for nearby keys with the assigned finger, then return to the home row.</p>
        </div>
        <div className="keyboard-guide" role="img" aria-label="Touch-typing finger map: left pinky Q A Z, left ring W S X, left middle E D C, left index R F V and T G B; right index Y H N and U J M, right middle I K comma, right ring O L period, right pinky P semicolon slash.">
          <div className="keyboard-row">{["Q","W","E","R","T","Y","U","I","O","P"].map((key,index)=><kbd className={"key-finger finger-"+["left-pinky","left-ring","left-middle","left-index","left-index","right-index","right-index","right-middle","right-ring","right-pinky"][index]} key={key}>{key}</kbd>)}</div>
          <div className="keyboard-row keyboard-row-inset">{["A","S","D","F","G","H","J","K","L",";"].map((key,index)=><kbd className={"key-finger finger-"+["left-pinky","left-ring","left-middle","left-index","left-index","right-index","right-index","right-middle","right-ring","right-pinky"][index]} key={key}>{key}</kbd>)}</div>
          <div className="keyboard-row keyboard-row-inset-wide">{["Z","X","C","V","B","N","M",",",".","/"].map((key,index)=><kbd className={"key-finger finger-"+["left-pinky","left-ring","left-middle","left-index","left-index","right-index","right-index","right-middle","right-ring","right-pinky"][index]} key={key}>{key}</kbd>)}</div>
          <div className="keyboard-row"><kbd className="key-finger finger-thumb space-key">SPACE · THUMBS</kbd></div>
          <div className="finger-legend"><span><i className="finger-swatch finger-left-pinky"/>Left pinky</span><span><i className="finger-swatch finger-left-ring"/>Left ring</span><span><i className="finger-swatch finger-left-middle"/>Left middle</span><span><i className="finger-swatch finger-left-index"/>Left index</span><span><i className="finger-swatch finger-right-index"/>Right index</span><span><i className="finger-swatch finger-right-middle"/>Right middle</span><span><i className="finger-swatch finger-right-ring"/>Right ring</span><span><i className="finger-swatch finger-right-pinky"/>Right pinky</span></div>
        </div>
        <div className="finger-home-row"><strong>Home-row reminder</strong><span>Left: A · S · D · F</span><span>Right: J · K · L · ;</span><span>Return to these keys after each reach.</span></div>
        <Link className="button button-primary" to="/typing-practice?kind=words">Practise home-row rhythm →</Link>
      </section>
      <div className="notice-box"><strong>Tip</strong><p>Practise slowly enough to stay accurate. Increase speed after your accuracy becomes consistent across different passages.</p></div>
    </>
  );
}

export default LessonsPage;
