import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import { useAuth } from '../context/AuthContext'
import { useQuiz } from '../context/QuizContext'
import { LogOut, Pencil, Sparkles } from 'lucide-react'

export default function ProfilePage() {
  const { user, logout, updateProfile } = useAuth()
  const { quizzes, attempts } = useQuiz()
  const [editing, setEditing] = useState(false)
  const [name, setName] = useState(user?.name || '')

  const stats = useMemo(() => {
    const totalAttempts = attempts.length
    const averageScore = totalAttempts > 0 ? Math.round(attempts.reduce((sum, attempt) => sum + (attempt.score / attempt.total) * 100, 0) / totalAttempts) : 0
    const bestScore = totalAttempts > 0 ? Math.max(...attempts.map((attempt) => Math.round((attempt.score / attempt.total) * 100))) : 0
    const streak = attempts.length > 0 ? Math.min(7, Math.floor(attempts.length / 2)) : 0
    const completedQuizzes = attempts.filter((attempt) => attempt.score === attempt.total).length
    return {
      totalAttempts,
      averageScore,
      bestScore,
      createdQuizzes: quizzes.filter((quiz) => quiz.creator === user?.name || quiz.creator === 'You').length,
      streak,
      completedQuizzes,
    }
  }, [attempts, quizzes, user?.name])

  const recentAttempts = attempts.slice(0, 5)
  const createdQuizzes = quizzes.filter((quiz) => quiz.creator === user?.name || quiz.creator === 'You')

  const handleSave = () => {
    updateProfile(name)
    setEditing(false)
  }

  return (
    <div className="app-shell">
      <Navbar />
      <main className="container page profile-layout">
        <section className="card profile-summary">
          <div>
            <p className="eyebrow">Profile dashboard</p>
            <h1>{user?.name || 'Learner'}</h1>
            <p>{user?.email}</p>
          </div>
          <div className="profile-actions">
            <button className="btn btn-secondary" onClick={() => setEditing((value) => !value)}><Pencil size={16} /> Edit name</button>
            <button className="btn btn-primary" onClick={logout}><LogOut size={16} /> Logout</button>
          </div>
          {editing ? <div className="field"><input value={name} onChange={(event) => setName(event.target.value)} /></div> : null}
          {editing ? <button className="btn btn-primary" onClick={handleSave}>Save</button> : null}
          <div className="profile-welcome">
            <p>Welcome back, {user?.name || 'student'}! Keep pushing your learning streak and challenge yourself with fresh quizzes every day.</p>
          </div>
        </section>

        <section className="stats-grid">
          <div className="stat-card card"><h4>{stats.totalAttempts}</h4><p>Quizzes taken</p></div>
          <div className="stat-card card"><h4>{stats.averageScore}%</h4><p>Average score</p></div>
          <div className="stat-card card"><h4>{stats.bestScore}%</h4><p>Best score</p></div>
          <div className="stat-card card"><h4>{stats.createdQuizzes}</h4><p>Quizzes created</p></div>
          <div className="stat-card card"><h4>{stats.streak} days</h4><p>Learning streak</p></div>
          <div className="stat-card card"><h4>{stats.completedQuizzes}</h4><p>Perfect quizzes</p></div>
        </section>

        <section className="profile-grid">
          <div className="card profile-section">
            <div className="section-heading-row">
              <h3>Recent attempts</h3>
              <Link to="/browse" className="pill">Take another quiz</Link>
            </div>
            {recentAttempts.length > 0 ? recentAttempts.map((attempt) => (
              <div key={attempt.id} className="profile-row">
                <div>
                  <strong>{attempt.title}</strong>
                  <p>{attempt.score}/{attempt.total} correct • {attempt.scorePercentage || Math.round((attempt.score / attempt.total) * 100)}%</p>
                </div>
                <span>{attempt.user || 'You'}</span>
              </div>
            )) : <p className="empty-state-text">No attempts yet. Start a quiz to build momentum.</p>}
          </div>

          <div className="card profile-section">
            <div className="section-heading-row">
              <h3>Created quizzes</h3>
              <Link to="/create" className="pill">Create new</Link>
            </div>
            {createdQuizzes.length > 0 ? createdQuizzes.slice(0, 5).map((quiz) => (
              <div key={quiz.id} className="profile-row">
                <div>
                  <strong>{quiz.title}</strong>
                  <p>{quiz.category} • {(quiz.questions?.length || quiz.questionsCount || 0)} questions</p>
                </div>
                <Link to={`/quiz/${quiz.id}`} className="pill">View</Link>
              </div>
            )) : <p className="empty-state-text">Create your first quiz to populate this section.</p>}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
