import { useLocation, useNavigate, useParams } from 'react-router-dom'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import { useQuiz } from '../context/QuizContext'
import { Award, ArrowLeft, RotateCcw, Sparkles } from 'lucide-react'

export default function ResultsPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const location = useLocation()
  const { quizzes } = useQuiz()
  const attempt = location.state?.attempt
  const quiz = location.state?.quiz || quizzes.find((entry) => entry.id === id)

  if (!quiz || !attempt) {
    return <div className="container page"><h2>No result available.</h2></div>
  }

  const percentage = Math.round((attempt.score / attempt.total) * 100)
  const correct = attempt.score
  const incorrect = attempt.total - attempt.score

  return (
    <div className="app-shell">
      <Navbar />
      <main className="container page results-layout">
        <section className="card results-summary">
          <div className="results-score">
            <div className="score-ring">
              <span>{percentage}%</span>
            </div>
            <div>
              <p className="eyebrow">Outcome</p>
              <h1>{quiz.title}</h1>
              <p>You scored {correct} out of {attempt.total} questions.</p>
            </div>
          </div>
          <div className="stats-grid">
            <div className="stat-card card">
              <h4>{correct}</h4>
              <p>Correct</p>
            </div>
            <div className="stat-card card">
              <h4>{incorrect}</h4>
              <p>Incorrect</p>
            </div>
            <div className="stat-card card">
              <h4>{Math.ceil(attempt.timeSpent / 60)} min</h4>
              <p>Total time</p>
            </div>
          </div>
          <div className="results-actions">
            <button className="btn btn-primary" onClick={() => navigate(`/take/${quiz.id}`)}><RotateCcw size={16} /> Retake Quiz</button>
            <button className="btn btn-secondary" onClick={() => navigate('/browse')}><ArrowLeft size={16} /> Back to Browse</button>
          </div>
        </section>

        <section className="review-grid">
          <div className="card review-card">
            <h3>Review answers</h3>
            {quiz.questions.map((question, index) => {
              const selected = attempt.selectedAnswers?.[question.id] || 'Not answered'
              const isCorrect = selected === question.answer
              return (
                <div key={question.id} className={`review-item ${isCorrect ? 'correct' : 'incorrect'}`}>
                  <div className="review-question">
                    <strong>{index + 1}. {question.prompt}</strong>
                    <span>{isCorrect ? 'Correct' : 'Review'}</span>
                  </div>
                  <p><span className="label">Selected:</span> {selected}</p>
                  <p><span className="label">Correct:</span> {question.answer}</p>
                  <p className="review-explanation">{question.explanation}</p>
                </div>
              )
            })}
          </div>
          <div className="side-stack">
            <div className="card reward-card">
              <Award size={24} />
              <h3>Achievement unlocked</h3>
              <p>Sharpening your focus earns a fresh streak bonus on your next quiz.</p>
            </div>
            <div className="card next-quiz-card">
              <Sparkles size={24} />
              <h3>Suggested next quiz</h3>
              <p>Try the Cosmos & Climate challenge to expand your scientific perspective.</p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
