import { ArrowRight, Clock3, BrainCircuit, BookmarkPlus } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function QuizCard({ quiz }) {
  return (
    <article className="quiz-card card">
      <img src={quiz.cover} alt={quiz.title} className="quiz-card-image" />
      <div className="quiz-card-body">
        <div className="quiz-card-meta">
          <span className="pill">{quiz.category}</span>
          <button className="icon-btn" aria-label={`Bookmark ${quiz.title}`}>
            <BookmarkPlus size={16} />
          </button>
        </div>
        <h3>{quiz.title}</h3>
        <p>{quiz.description}</p>
        <div className="quiz-card-stats">
          <span><BrainCircuit size={14} /> {(quiz.questions?.length || quiz.questionsCount || 0)} questions</span>
          <span><Clock3 size={14} /> {quiz.timeLimit} min</span>
        </div>
        <Link to={`/quiz/${quiz.id}`} className="btn btn-primary quiz-action">
          Take Quiz <ArrowRight size={16} />
        </Link>
      </div>
    </article>
  )
}
