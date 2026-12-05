import { Link } from "react-router-dom";

const destinations = [
  { number: "01", symbol: "WPM", title: "Typing test", detail: "Check your speed and accuracy.", href: "/typing-test", action: "Take a test" },
  { number: "02", symbol: "Aa", title: "Typing practice", detail: "Practise with words or your own text.", href: "/typing-practice", action: "Start practising" },
  { number: "03", symbol: "⌨", title: "Guided lessons", detail: "Learn touch typing step by step.", href: "/lessons", action: "Explore lessons" },
  { number: "04", symbol: "✳", title: "Typing games", detail: "Build speed through games.", href: "/games", action: "Play games" },
  { number: "05", symbol: "◎", title: "Mouse practice", detail: "Improve mouse control.", href: "/mouse-practice", action: "Try exercises" },
  { number: "06", symbol: "EX", title: "Exam preparation", detail: "Practise with subject-based questions.", href: "/exam-practice", action: "Prepare now" }
];

const faqs = [
  ["Is Typerekha free to use?", "Yes. Tests, lessons and games are free."],
  ["Can I track my typing progress?", "Yes. Your results are saved on this device."],
  ["Does Typerekha work on mobile?", "Yes. A keyboard gives the best practice experience."]
];

export default function HomePage() {
  return <div className="home-page redesign-home">
    <section className="redesign-hero" aria-labelledby="home-close-title">
      <div className="redesign-hero-copy">
        <p className="redesign-kicker"><span /> TYPE. LEARN. IMPROVE.</p>
        <h1 id="home-close-title">Type better. <em>Get faster.</em></h1>
        <p className="redesign-hero-lede">Free typing tests, lessons and games to build your skills.</p>
        <div className="redesign-actions">
          <Link className="button button-primary" to="/typing-test">Start practising <span aria-hidden="true">↗</span></Link>
          <Link className="button button-secondary" to="/lessons">Explore lessons <span aria-hidden="true">→</span></Link>
        </div>
        <div className="redesign-proof"><span className="proof-mark">T.</span><span><strong>Free typing practice</strong><small>No account needed</small></span></div>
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

    <section className="redesign-benefit-strip" aria-label="Typerekha benefits">
      <div><span className="benefit-symbol">↗</span><span><strong>Track progress</strong><small>See your results</small></span></div>
      <div><span className="benefit-symbol">⌁</span><span><strong>Learn at your pace</strong><small>Step-by-step lessons</small></span></div>
      <div><span className="benefit-symbol">✳</span><span><strong>Play and practise</strong><small>Quick typing games</small></span></div>
      <div><span className="benefit-symbol">◎</span><span><strong>Build confidence</strong><small>One session at a time</small></span></div>
    </section>

    <section className="redesign-section redesign-test-section">
      <div className="redesign-section-copy"><p className="redesign-eyebrow">01 / TYPING TEST</p><h2>Check your <em>typing speed.</em></h2><p>Check your speed and accuracy in one quick test.</p><Link className="redesign-text-link" to="/typing-test">Take a typing test <span>↗</span></Link></div>
      <div className="test-dashboard-preview"><div className="speed-ring"><div><strong>WPM</strong><small>YOUR SPEED</small></div></div><div className="dashboard-metrics"><div><span className="metric-icon">◷</span><span><small>Test duration</small><strong>Choose your time</strong></span></div><div><span className="metric-icon">◎</span><span><small>Accuracy</small><strong>Every character counts</strong></span></div><div><span className="metric-icon">⌁</span><span><small>Progress</small><strong>Keep improving</strong></span></div></div></div>
    </section>

    <section className="redesign-section redesign-destinations" id="practice-paths">
      <div className="redesign-section-heading"><div><p className="redesign-eyebrow">02 / FIND YOUR FLOW</p><h2>Choose how <em>you practise.</em></h2><p>Pick a tool and get started.</p></div><Link className="redesign-text-link" to="/typing-practice">Explore practice <span>↗</span></Link></div>
      <div className="redesign-card-grid">{destinations.map((item) => <Link className="redesign-destination-card" to={item.href} key={item.number}><div className="destination-card-top"><span>{item.number}</span><span className="destination-symbol">{item.symbol}</span></div><div><h3>{item.title}</h3><p>{item.detail}</p></div><span className="destination-action">{item.action}<b>↗</b></span></Link>)}</div>
    </section>

    <section className="redesign-utility-band"><div><p className="redesign-eyebrow">YOUR PROGRESS</p><h2>Every session <em>counts.</em></h2><p>Your results stay on this device. Come back and beat your best.</p><Link className="button button-primary" to="/my-progress">View my progress <span>↗</span></Link></div><div className="utility-visual"><span className="utility-grid-mark">T</span><div className="utility-line utility-line-one"/><div className="utility-line utility-line-two"/><div className="utility-line utility-line-three"/><small>KEEP MOVING FORWARD</small></div></section>

    <section className="redesign-section redesign-faq"><div className="redesign-faq-copy"><p className="redesign-eyebrow">GOOD TO KNOW</p><h2>Need help? <em>Start here.</em></h2><p>Quick answers about Typerekha.</p><Link className="redesign-text-link" to="/help">Visit the help centre <span>↗</span></Link></div><div className="redesign-faq-list">{faqs.map(([question, answer]) => <details key={question}><summary>{question}<span>＋</span></summary><p>{answer}</p></details>)}</div></section>
  </div>;
}
