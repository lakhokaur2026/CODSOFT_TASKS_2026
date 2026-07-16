import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { AlertTriangle, ArrowLeft, ArrowRight, Clock3, Flag } from 'lucide-react'
import Navbar from '../components/layout/Navbar'
import { useQuiz } from '../context/QuizContext'
import { useAuth } from '../context/AuthContext'

export default function TakeQuizPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { quizzes, addAttempt } = useQuiz()
  const { user } = useAuth()
  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState({})
  const [timeLeft, setTimeLeft] = useState(0)

  const quiz = useMemo(() => quizzes.find((entry) => entry.id === id), [id, quizzes])

  useEffect(() => {
    if (!quiz) return
    setTimeLeft(quiz.timeLimit * 60)
  }, [quiz])

  useEffect(() => {
    if (!quiz || timeLeft <= 0) return
    const timer = setInterval(() => setTimeLeft((value) => value - 1), 1000)
    return () => clearInterval(timer)
  }, [quiz, timeLeft])

  useEffect(() => {
    const handleBeforeUnload = (event) => {
      event.preventDefault()
      event.returnValue = ''
    }
    window.addEventListener('beforeunload', handleBeforeUnload)
    return () => window.removeEventListener('beforeunload', handleBeforeUnload)
  }, [])

  if (!quiz) return <div className="container page"><h2>Quiz not found.</h2></div>

  const currentQuestion = quiz.questions[currentIndex]
  const progress = ((currentIndex + 1) / quiz.questions.length) * 100

  const handleAnswer = (option) => {
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: option }))
  }

  const handleSubmit = () => {
    const score = quiz.questions.reduce((total, question) => total + (answers[question.id] === question.answer ? 1 : 0), 0)
    const scorePercentage = Math.round((score / quiz.questions.length) * 100)
    const attempt = {
      id: `${quiz.id}-${Date.now()}`,
      quizId: quiz.id,
      title: quiz.title,
      score,
      total: quiz.questions.length,
      scorePercentage,
      timeSpent: quiz.timeLimit * 60 - timeLeft,
      submittedAt: new Date().toISOString(),
      userEmail: user?.email || 'guest@example.com',
      user: user?.name || 'Guest',
      selectedAnswers: answers,
    }
    addAttempt(attempt)
    navigate(`/results/${quiz.id}`, { state: { attempt, quiz } })
  }

  return (
    <div className="app-shell">
      <Navbar />
      <main className="container page quiz-take-layout">
        <section className="card quiz-take-card">
          <div className="quiz-progress-row">
            <div>
              <p className="eyebrow">Question {currentIndex + 1}/{quiz.questions.length}</p>
              <h2>{quiz.title}</h2>
            </div>
            <div className="timer-pill"><Clock3 size={16} /> {Math.floor(timeLeft / 60)}:{String(timeLeft % 60).padStart(2, '0')}</div>
          </div>
          <div className="progress-track" aria-label="Quiz progress">
            <div className="progress-fill" style={{ width: `${progress}%` }} />
          </div>
          <div className="question-card">
            <h3>{currentQuestion.prompt}</h3>
            <div className="option-grid">
              {currentQuestion.options.map((option) => (
                <button key={option} className={`option-btn ${answers[currentQuestion.id] === option ? 'selected' : ''}`} onClick={() => handleAnswer(option)}>
                  {option}
                </button>
              ))}
            </div>
          </div>
          <div className="quiz-nav">
            <button className="btn btn-secondary" onClick={() => setCurrentIndex((value) => Math.max(0, value - 1))} disabled={currentIndex === 0}><ArrowLeft size={16} /> Previous</button>
            {currentIndex < quiz.questions.length - 1 ? (
              <button className="btn btn-primary" onClick={() => setCurrentIndex((value) => Math.min(quiz.questions.length - 1, value + 1))}>Next <ArrowRight size={16} /></button>
            ) : (
              <button className="btn btn-primary" onClick={handleSubmit}><Flag size={16} /> Submit Quiz</button>
            )}
          </div>
          <div className="warning-box"><AlertTriangle size={16} /> Leave before submitting and your progress may be lost.</div>
        </section>
      </main>
    </div>
  )
}
