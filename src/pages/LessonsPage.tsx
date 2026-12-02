import { Link } from "react-router-dom";
import { lessonGroups } from "../lib/content";
import { PageIntro } from "../app/shared";

export function LessonsPage() {
  return (
    <>
      <PageIntro eyebrow="Guided practice" title="Typing practice lessons" description="Build good habits in small steps. Choose a level, practise a focused skill and use a timed test to review your progress." />
      <div className="lesson-groups">
        {lessonGroups.map((group, groupIndex) => (
          <section className="lesson-group" key={group.level}>
            <div className="lesson-group-intro"><span>LEVEL 0{groupIndex + 1}</span><h2>{group.level}</h2><p>{group.description}</p></div>
            <div className="lesson-list">
              {group.lessons.map((lesson, lessonIndex) => (
                <article className="lesson-row" key={lesson.title}><div className="lesson-number">{String(lessonIndex + 1).padStart(2, "0")}</div><div><h3>{lesson.title}</h3><p>{lesson.detail}</p></div><Link className="text-link" to={"/typing-test/english?kind=" + lesson.kind}>Practise →</Link></article>
              ))}
            </div>
          </section>
        ))}
      </div>
      <div className="notice-box"><strong>Tip</strong><p>Practise slowly enough to stay accurate. Increase speed after your accuracy becomes consistent across different passages.</p></div>
    </>
  );
}

export default LessonsPage;
