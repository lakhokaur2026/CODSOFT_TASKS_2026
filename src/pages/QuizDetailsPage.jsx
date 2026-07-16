import { useMemo } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import { useAuth } from '../context/AuthContext'
import { useQuiz } from '../context/QuizContext'
import { ArrowRight, Clock3, BrainCircuit, UserCircle2 } from 'lucide-react'

export default function QuizDetailsPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()
  const { quizzes } = useQuiz()

  const quiz = useMemo(() => quizzes.find((entry) => entry.id === id), [id, quizzes])

  if (!quiz) {
    return (
      <div className="app-shell">
        <Navbar />
        <main className="container page"><div className="empty-state card"><h2>Quiz not found.</h2></div></main>
        <Footer />
      </div>
    )
  }

  const handleStart = () => {
    if (!user) {
      navigate('/login', { state: { from: `/take/${quiz.id}` } })
      return
    }
    navigate(`/take/${quiz.id}`)
  }

  return (
    <div className="app-shell">
      <Navbar />
      <main className="container page quiz-details-layout">
        <section className="card quiz-hero">
          <img src={quiz.cover} alt={quiz.title} />
          <div className="quiz-hero-body">
            <span className="pill">{quiz.category}</span>
            <h1>{quiz.title}</h1>
            <p>{quiz.description}</p>
            <div className="quiz-card-stats">
              <span><UserCircle2 size={14} /> {quiz.creator}</span>
              <span><BrainCircuit size={14} /> {(quiz.questions?.length || quiz.questionsCount || 0)} questions</span>
              <span><Clock3 size={14} /> {quiz.timeLimit} min</span>
            </div>
            <button className="btn btn-primary" onClick={handleStart}>Start Quiz <ArrowRight size={16} /></button>
          </div>
        </section>
        <section className="card quiz-preview-card">
          <h3>Preview</h3>
          <ul>
            {quiz.questions.slice(0, 4).map((question) => (
              <li key={question.id}><strong>{question.prompt}</strong><div>{question.options.join(' • ')}</div></li>
            ))}
          </ul>
        </section>
      </main>
      <Footer />
    </div>
  )
}
