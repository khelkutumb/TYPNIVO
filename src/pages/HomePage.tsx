import { Link } from "react-router-dom";

const destinations = [
  { number: "01", symbol: "WPM", title: "Typing test", detail: "Measure your speed and accuracy with focused timed tests.", href: "/typing-test", action: "Take a test" },
  { number: "02", symbol: "Aa", title: "Typing practice", detail: "Build rhythm with words, sentences and custom passages.", href: "/typing-practice", action: "Start practising" },
  { number: "03", symbol: "⌨", title: "Guided lessons", detail: "Learn touch typing step by step, from the home row onward.", href: "/lessons", action: "Explore lessons" },
  { number: "04", symbol: "✳", title: "Typing games", detail: "Turn accuracy and speed practice into short challenges.", href: "/games", action: "Play games" },
  { number: "05", symbol: "◎", title: "Mouse practice", detail: "Improve pointer control with clicking and tracing exercises.", href: "/mouse-practice", action: "Try exercises" },
  { number: "06", symbol: "EX", title: "Exam preparation", detail: "Practise school subjects with questions and explanations.", href: "/exam-practice", action: "Prepare now" }
];

const faqs = [
  ["Is Typnivo free to use?", "Yes. You can start typing tests, lessons and games without creating an account."],
  ["Can I track my typing progress?", "Your practice history and personal records are saved locally on this device."],
  ["Does Typnivo work on mobile?", "Yes. The website adapts to mobile screens. A physical keyboard is recommended for realistic typing practice."]
];

export default function HomePage() {
  return <div className="home-page redesign-home">
    <section className="redesign-hero" aria-labelledby="home-close-title">
      <div className="redesign-hero-copy">
        <p className="redesign-kicker"><span /> TYPE. LEARN. IMPROVE.</p>
        <h1 id="home-close-title">Your next chapter starts <em>with every keystroke.</em></h1>
        <p className="redesign-hero-lede">Build confident typing skills with focused practice, useful lessons and challenges that make improvement feel natural.</p>
        <div className="redesign-actions">
          <Link className="button button-primary" to="/typing-test">Start practising <span aria-hidden="true">↗</span></Link>
          <Link className="button button-secondary" to="/lessons">Explore lessons <span aria-hidden="true">→</span></Link>
        </div>
        <div className="redesign-proof"><span className="proof-mark">T.</span><span><strong>Made for steady progress</strong><small>Free practice · No account required</small></span></div>
      </div>
      <div className="redesign-hero-art" aria-label="Decorative typing test preview">
        <div className="hero-orbit hero-orbit-one" /><div className="hero-orbit hero-orbit-two" />
        <span className="floating-key floating-key-one">T</span><span className="floating-key floating-key-two">↗</span><span className="floating-key floating-key-three">⌘</span>
        <div className="typing-preview">
          <div className="preview-topline"><span>LIVE TYPING PREVIEW</span><span className="preview-live"><i /> READY</span></div>
          <p className="preview-passage">The quick brown fox jumps over the lazy dog.</p>
          <div className="preview-cursor" />
          <div className="preview-stats"><div><strong>60s</strong><small>Duration</small></div><div><strong>WPM</strong><small>Speed</small></div><div><strong>100%</strong><small>Accuracy goal</small></div></div>
          <Link to="/typing-test" className="preview-start">Try a typing test <span>↗</span></Link>
        </div>
        <div className="hero-art-caption">A calmer way to get better.</div>
      </div>
    </section>

    <section className="redesign-benefit-strip" aria-label="Typnivo benefits">
      <div><span className="benefit-symbol">↗</span><span><strong>Track your growth</strong><small>See how your skills develop</small></span></div>
      <div><span className="benefit-symbol">⌁</span><span><strong>Learn at your pace</strong><small>Lessons built around you</small></span></div>
      <div><span className="benefit-symbol">✳</span><span><strong>Make practice fun</strong><small>Play focused typing games</small></span></div>
      <div><span className="benefit-symbol">◎</span><span><strong>Build real confidence</strong><small>Progress one session at a time</small></span></div>
    </section>

    <section className="redesign-section redesign-test-section">
      <div className="redesign-section-copy"><p className="redesign-eyebrow">01 / TYPING TEST</p><h2>Know your pace.<br/><em>Own your progress.</em></h2><p>Take a quick test to understand your current typing speed and accuracy. Then use that insight to guide your next practice session.</p><Link className="redesign-text-link" to="/typing-test">Take a typing test <span>↗</span></Link></div>
      <div className="test-dashboard-preview"><div className="speed-ring"><div><strong>WPM</strong><small>YOUR SPEED</small></div></div><div className="dashboard-metrics"><div><span className="metric-icon">◷</span><span><small>Test duration</small><strong>Choose your time</strong></span></div><div><span className="metric-icon">◎</span><span><small>Accuracy</small><strong>Every character counts</strong></span></div><div><span className="metric-icon">⌁</span><span><small>Progress</small><strong>Keep improving</strong></span></div></div></div>
    </section>

    <section className="redesign-section redesign-destinations" id="practice-paths">
      <div className="redesign-section-heading"><div><p className="redesign-eyebrow">02 / FIND YOUR FLOW</p><h2>One place. <em>Many ways to improve.</em></h2><p>Choose the path that fits what you want to work on today.</p></div><Link className="redesign-text-link" to="/typing-practice">Explore practice <span>↗</span></Link></div>
      <div className="redesign-card-grid">{destinations.map((item) => <Link className="redesign-destination-card" to={item.href} key={item.number}><div className="destination-card-top"><span>{item.number}</span><span className="destination-symbol">{item.symbol}</span></div><div><h3>{item.title}</h3><p>{item.detail}</p></div><span className="destination-action">{item.action}<b>↗</b></span></Link>)}</div>
    </section>

    <section className="redesign-utility-band"><div><p className="redesign-eyebrow">YOUR PRACTICE, YOUR PACE</p><h2>Small sessions.<br/><em>Meaningful progress.</em></h2><p>Come back whenever you're ready. Your typing history stays on this device, so you can keep an eye on your own improvement.</p><Link className="button button-primary" to="/my-progress">View my progress <span>↗</span></Link></div><div className="utility-visual"><span className="utility-grid-mark">T</span><div className="utility-line utility-line-one"/><div className="utility-line utility-line-two"/><div className="utility-line utility-line-three"/><small>KEEP MOVING FORWARD</small></div></section>

    <section className="redesign-section redesign-faq"><div className="redesign-faq-copy"><p className="redesign-eyebrow">GOOD TO KNOW</p><h2>Questions?<br/><em>Start here.</em></h2><p>Find quick answers about practice, progress and using Typnivo.</p><Link className="redesign-text-link" to="/help">Visit the help centre <span>↗</span></Link></div><div className="redesign-faq-list">{faqs.map(([question, answer]) => <details key={question}><summary>{question}<span>＋</span></summary><p>{answer}</p></details>)}</div></section>
  </div>;
}
