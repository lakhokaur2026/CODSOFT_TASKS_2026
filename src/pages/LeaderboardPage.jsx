import { Link } from 'react-router-dom'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import { useQuiz } from '../context/QuizContext'
import { useAuth } from '../context/AuthContext'
import { Trophy, ChevronUp, Award, Star } from 'lucide-react'

export default function LeaderboardPage() {
  const { attempts, quizzes } = useQuiz()
  const { user } = useAuth()

  const leaderboard = [...attempts]
    .filter((attempt) => typeof attempt.scorePercentage === 'number')
    .sort((a, b) => b.scorePercentage - a.scorePercentage)
    .slice(0, 8)

  const totalAttempts = attempts.length
  const averageLeaderboard = totalAttempts > 0 ? Math.round(attempts.reduce((sum, attempt) => sum + (attempt.scorePercentage || 0), 0) / totalAttempts) : 0
  const topQuiz = quizzes.slice(0, 3)
  const yourBest = attempts.length > 0 ? attempts.reduce((best, attempt) => (attempt.scorePercentage > (best.scorePercentage || 0) ? attempt : best), attempts[0]) : null

  return (
    <div className="app-shell">
      <Navbar />
      <main className="container page">
        <section className="section-heading">
          <p className="eyebrow">Leaderboard</p>
          <h1>Top performers</h1>
          <p className="hero-text">See who is leading the QuizMaster community and get inspired to climb the ranks.</p>
        </section>

        <section className="leaderboard-card card">
          <div className="leaderboard-header">
            <div>
              <h2>Leaderboard overview</h2>
              <p>Ranked by score percentage across recent attempts.</p>
            </div>
            <span className="pill"><Trophy size={16} /> Leaderboard</span>
          </div>

          <div className="leaderboard-summary-grid">
            <div className="stat-card card">
              <h4>{totalAttempts}</h4>
              <p>Total attempts recorded</p>
            </div>
            <div className="stat-card card">
              <h4>{averageLeaderboard}%</h4>
              <p>Average leaderboard score</p>
            </div>
            <div className="stat-card card">
              <h4>{leaderboard.length}</h4>
              <p>Top performers shown</p>
            </div>
          </div>

          {user && yourBest ? (
            <div className="leaderboard-highlight card">
              <div>
                <h3>Your best score</h3>
                <p>{yourBest.title}</p>
              </div>
              <div className="leaderboard-score">
                <strong>{yourBest.scorePercentage}%</strong>
                <span>{yourBest.score}/{yourBest.total}</span>
              </div>
            </div>
          ) : null}

          {leaderboard.length > 0 ? (
            <div className="leaderboard-list">
              {leaderboard.map((attempt, index) => (
                <div key={attempt.id} className="leaderboard-row">
                  <span className="leaderboard-rank">#{index + 1}</span>
                  <div>
                    <h4>{attempt.user || 'Guest'}</h4>
                    <p>{attempt.title}</p>
                  </div>
                  <div className="leaderboard-score">
                    <strong>{attempt.scorePercentage}%</strong>
                    <span>{attempt.score}/{attempt.total} correct</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <p className="empty-state-text">No leaderboard entries yet. Take a quiz to add your score.</p>
              <Link to="/browse" className="btn btn-primary">Browse Quizzes</Link>
            </div>
          )}

          <div className="leaderboard-recommendations">
            <div className="recommendation-card card">
              <div className="recommendation-title"><Award size={18} /><span>Recommended quizzes</span></div>
              <ul>
                {topQuiz.map((quiz) => (
                  <li key={quiz.id}>{quiz.title} • {quiz.category}</li>
                ))}
              </ul>
            </div>
            <div className="recommendation-card card">
              <div className="recommendation-title"><Star size={18} /><span>Why join the leaderboard?</span></div>
              <p>Track your progress, push your limits, and compare your results with other learners in the community.</p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
