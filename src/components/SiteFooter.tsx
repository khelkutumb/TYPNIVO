import { Link } from "react-router-dom";
export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <Link to="/" className="brand"><span className="brand-mark" aria-hidden="true">t.</span><span>typnivo</span></Link>
          <p>Free typing practice for clearer, more confident work.</p>
        </div>
        <div><h3>Practise</h3><Link to="/typing-test">Typing test</Link><Link to="/practice">Free practice</Link><Link to="/lessons">Lessons</Link><Link to="/games">Typing games</Link><Link to="/exam-practice">Exam practice</Link><Link to="/my-progress">My progress</Link></div>
        <div><h3>More tools</h3><Link to="/tools/speed-calculator">Speed calculator</Link><Link to="/tools/accuracy-test">Accuracy test</Link><Link to="/typing-test/hindi-mangal">Mangal practice</Link><Link to="/typing-test/hindi-remington">Remington practice</Link><Link to="/practice/cpct">CPCT preparation</Link><Link to="/practice/ssc">SSC preparation</Link></div>
        <div><h3>Support</h3><Link to="/about">About</Link><Link to="/contact">Contact</Link><Link to="/help">Help centre</Link><Link to="/faq">FAQs</Link><Link to="/report-problem">Report a problem</Link><Link to="/feedback">Feedback</Link><Link to="/privacy-policy">Privacy</Link><Link to="/cookie-policy">Cookies</Link><Link to="/terms-and-conditions">Terms</Link><Link to="/disclaimer">Disclaimer</Link></div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} Typnivo</span><span>Made for focused practice. No account required.</span></div>
    </footer>
  );
}
