type PageIntroProps = { eyebrow?: string; title: string; description: string };
export default function PageIntro({ eyebrow, title, description }: PageIntroProps) {
  return (
    <div className="page-intro">
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <h1>{title}</h1>
      <p className="page-lede">{description}</p>
    </div>
  );
}
