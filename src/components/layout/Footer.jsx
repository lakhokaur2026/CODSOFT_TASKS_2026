import { Instagram, Linkedin, Twitter } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="footer-shell">
      <div className="container footer-grid">
        <div>
          <h3>QuizMaster</h3>
          <p>Premium quiz experiences for curious minds and growing communities.</p>
        </div>
        <div>
          <h4>Product</h4>
          <ul>
            <li>Browse quizzes</li>
            <li>Create quiz</li>
            <li>Live analytics</li>
          </ul>
        </div>
        <div>
          <h4>Company</h4>
          <ul>
            <li>About us</li>
            <li>Careers</li>
            <li>Contact</li>
          </ul>
        </div>
        <div>
          <h4>Follow</h4>
          <div className="social-row">
            <a href="#" aria-label="Instagram"><Instagram size={18} /></a>
            <a href="#" aria-label="Twitter"><Twitter size={18} /></a>
            <a href="#" aria-label="LinkedIn"><Linkedin size={18} /></a>
          </div>
        </div>
      </div>
    </footer>
  )
}
