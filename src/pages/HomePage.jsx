import { ArrowRight, BadgeCheck, BookOpen, Compass, PlayCircle, Sparkles, Trophy, Zap } from 'lucide-react'
import { Link } from 'react-router-dom'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import QuizCard from '../components/QuizCard'
import { useQuiz } from '../context/QuizContext'

export default function HomePage() {
  const { quizzes } = useQuiz()
  const featuredQuiz = quizzes[0]
  const sideQuizzes = quizzes.slice(1, 4)

  return (
    <div className="app-shell">
      <Navbar />
      <main>
        <section className="hero-section container">
          <div className="hero-copy">
            <p className="eyebrow">Elevated learning experiences</p>
            <h1>Master Your Knowledge.</h1>
            <p className="hero-text">Take on curated challenges, sharpen your skills, and rise through the ranks with a polished quiz platform built for momentum.</p>
            <div className="hero-highlights">
              <div className="highlight-pill">5k+ learners active</div>
              <div className="highlight-pill">15 quiz categories</div>
              <div className="highlight-pill">Instant review</div>
            </div>
            <div className="hero-actions">
              <Link to="/browse" className="btn btn-primary">Explore Quizzes <ArrowRight size={16} /></Link>
              <Link to="/browse" className="btn btn-secondary">Explore Categories</Link>
            </div>
          </div>
          <div className="hero-preview card hero-feature-card">
            <div className="hero-feature-top">
              <span className="pill">Featured quiz</span>
              <p className="hero-feature-note">Designed for fast, focused practice across every topic.</p>
            </div>
            <div className="hero-feature-title">
              <h3>{featuredQuiz?.title}</h3>
              <p>{featuredQuiz?.description}</p>
            </div>
            <div className="hero-feature-meta">
              <span><BookOpen size={14} /> {(featuredQuiz?.questions?.length || featuredQuiz?.questionsCount || 0)} questions</span>
              <span><Zap size={14} /> {featuredQuiz?.timeLimit} min</span>
            </div>
            <ul className="hero-feature-list">
              <li>Instant answer review after each question</li>
              <li>Track progress with clear learning goals</li>
              <li>Perfect for fast study sessions or full practice runs</li>
            </ul>
            <div className="hero-preview-footer">
              <div>
                <h3>Live challenge</h3>
                <p>Adaptive path • 15 questions • 12 min</p>
              </div>
              <Link to="/browse" className="btn btn-primary">Start</Link>
            </div>
          </div>
          <div className="testimonial-card card">
            <div className="testimonial-starline">★★★★★</div>
            <p className="testimonial-text">"QuizMaster makes every study session feel focused and fast. I improved my score in just a few days and love how easy it is to track progress."</p>
            <div className="testimonial-author">
              <strong>Jordan R.</strong>
              <span>Top 10% learner</span>
            </div>
          </div>
        </section>

        <section className="container page section-block">
          <div className="section-heading">
            <p className="eyebrow">Trending quizzes</p>
            <h2>Popular picks right now</h2>
          </div>
          <div className="trending-layout">
            <div className="featured-card card">
              <img src={featuredQuiz?.cover} alt={featuredQuiz?.title} />
              <div className="featured-card-body">
                <span className="pill">{featuredQuiz?.category}</span>
                <h3>{featuredQuiz?.title}</h3>
                <p>{featuredQuiz?.description}</p>
                <div className="meta-row">
                  <span><BookOpen size={14} /> {(featuredQuiz?.questions?.length || featuredQuiz?.questionsCount || 0)} questions</span>
                  <span><Zap size={14} /> {featuredQuiz?.timeLimit} min</span>
                </div>
                <Link to={`/quiz/${featuredQuiz?.id}`} className="btn btn-primary">Take Quiz</Link>
              </div>
            </div>
            <div className="side-cards">
              {sideQuizzes.map((quiz) => <QuizCard key={quiz.id} quiz={quiz} />)}
            </div>
          </div>
        </section>

        <section className="container page section-block why-section">
          <div className="why-card card">
            <div className="why-copy">
              <p className="eyebrow">Why QuizMaster?</p>
              <h2>Everything you need for a premium quiz experience.</h2>
              <div className="feature-list">
                <div className="feature-item"><BadgeCheck size={18} /> <div><h4>Verified Content</h4><p>Curated questions from trusted creators.</p></div></div>
                <div className="feature-item"><Sparkles size={18} /> <div><h4>Global Arena</h4><p>Compete against learners across countries.</p></div></div>
                <div className="feature-item"><Compass size={18} /> <div><h4>Dynamic Levels</h4><p>Balance challenge with progress and mastery.</p></div></div>
                <div className="feature-item"><Trophy size={18} /> <div><h4>Deep Analytics</h4><p>See performance trends and keep improving.</p></div></div>
              </div>
            </div>
            <div className="illustration-card">
              <div className="illustration-text">
                <h3>Smart learning, simplified.</h3>
                <p>QuizMaster helps you stay focused with curated question sets, instant feedback, and progress tracking that keeps your study sessions productive.</p>
                <p>Experience quick wins, meaningful analytics, and adaptive challenges designed to boost confidence every time you return.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="container page section-block cta-banner card">
          <div>
            <p className="eyebrow">Ready to test your journey?</p>
            <h2>Start learning with focused, elegant quiz sessions.</h2>
          </div>
          <div className="cta-actions">
            <Link to="/take/q1" className="btn btn-primary">Start Quiz</Link>
            <Link to="/browse" className="btn btn-secondary">Browse Quizzes</Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
