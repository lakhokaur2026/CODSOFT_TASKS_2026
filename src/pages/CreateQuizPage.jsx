import { useMemo, useState } from 'react'
import { Plus, Trash2, Sparkles } from 'lucide-react'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import { useAuth } from '../context/AuthContext'
import { useQuiz } from '../context/QuizContext'

const defaultQuestion = () => ({ prompt: '', options: ['', '', '', ''], answer: '' })

export default function CreateQuizPage() {
  const { user } = useAuth()
  const { addQuiz } = useQuiz()
  const [quiz, setQuiz] = useState({ title: '', description: '', category: 'Tech', difficulty: 'Beginner', timeLimit: 10, visibility: 'Public', questions: [defaultQuestion()] })
  const [submitted, setSubmitted] = useState(false)

  const questionCount = quiz.questions.length
  const estimate = Math.max(quiz.questions.length * 2, quiz.timeLimit)

  const handleQuestionChange = (index, field, value) => {
    const nextQuestions = [...quiz.questions]
    nextQuestions[index][field] = value
    setQuiz((prev) => ({ ...prev, questions: nextQuestions }))
  }

  const addQuestion = () => setQuiz((prev) => ({ ...prev, questions: [...prev.questions, defaultQuestion()] }))
  const removeQuestion = (index) => setQuiz((prev) => ({ ...prev, questions: prev.questions.filter((_, current) => current !== index) }))

  const publishQuiz = () => {
    const payload = {
      id: `custom-${Date.now()}`,
      title: quiz.title || 'Untitled Quiz',
      cover: 'https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=900&q=80',
      category: quiz.category,
      difficulty: quiz.difficulty,
      description: quiz.description || 'A fresh quiz built in QuizMaster.',
      questions: quiz.questions.map((q, index) => ({ id: index + 1, prompt: q.prompt, options: q.options, answer: q.answer, explanation: 'This answer is part of your created quiz.' })),
      timeLimit: Number(quiz.timeLimit),
      creator: user?.name || 'You',
      questionsCount: quiz.questions.length,
      visibility: quiz.visibility,
      featured: false,
    }
    addQuiz(payload)
    setSubmitted(true)
  }

  const canPublish = useMemo(() => quiz.title && quiz.description && quiz.questions.every((q) => q.prompt && q.options.every(Boolean) && q.answer), [quiz])

  return (
    <div className="app-shell">
      <Navbar />
      <main className="container page create-layout">
        <section className="card create-form-card">
          <div className="section-heading">
            <p className="eyebrow">Create quiz</p>
            <h1>Shape a new learning experience.</h1>
          </div>
          <label className="field">
            <span>Title</span>
            <input value={quiz.title} onChange={(event) => setQuiz((prev) => ({ ...prev, title: event.target.value }))} placeholder="Quiz title" />
          </label>
          <label className="field">
            <span>Description</span>
            <textarea value={quiz.description} onChange={(event) => setQuiz((prev) => ({ ...prev, description: event.target.value }))} rows="3" placeholder="What will players learn?" />
          </label>
          <div className="create-grid">
            <label className="field">
              <span>Category</span>
              <select value={quiz.category} onChange={(event) => setQuiz((prev) => ({ ...prev, category: event.target.value }))}>
                <option value="Tech">Tech</option>
                <option value="Science">Science</option>
                <option value="History">History</option>
                <option value="Art">Art</option>
              </select>
            </label>
            <label className="field">
              <span>Difficulty</span>
              <select value={quiz.difficulty} onChange={(event) => setQuiz((prev) => ({ ...prev, difficulty: event.target.value }))}>
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
            </label>
          </div>
          <div className="create-grid">
            <label className="field">
              <span>Time limit (min)</span>
              <input type="number" value={quiz.timeLimit} onChange={(event) => setQuiz((prev) => ({ ...prev, timeLimit: Number(event.target.value) }))} />
            </label>
            <label className="field">
              <span>Visibility</span>
              <select value={quiz.visibility} onChange={(event) => setQuiz((prev) => ({ ...prev, visibility: event.target.value }))}>
                <option value="Public">Public</option>
                <option value="Private">Private</option>
              </select>
            </label>
          </div>

          <div className="question-builder">
            {quiz.questions.map((question, index) => (
              <div key={index} className="question-card card">
                <div className="question-card-header">
                  <h3>Question {index + 1}</h3>
                  {quiz.questions.length > 1 ? <button className="icon-btn" onClick={() => removeQuestion(index)}><Trash2 size={16} /></button> : null}
                </div>
                <label className="field">
                  <span>Question text</span>
                  <input value={question.prompt} onChange={(event) => handleQuestionChange(index, 'prompt', event.target.value)} placeholder="Type your question" />
                </label>
                <div className="option-grid builder-grid">
                  {question.options.map((option, optionIndex) => (
                    <label key={optionIndex} className="field">
                      <span>Option {optionIndex + 1}</span>
                      <input value={option} onChange={(event) => {
                        const nextOptions = [...question.options]
                        nextOptions[optionIndex] = event.target.value
                        handleQuestionChange(index, 'options', nextOptions)
                      }} />
                    </label>
                  ))}
                </div>
                <label className="field">
                  <span>Correct answer</span>
                  <select value={question.answer} onChange={(event) => handleQuestionChange(index, 'answer', event.target.value)}>
                    <option value="">Select correct option</option>
                    {question.options.map((option) => <option key={option} value={option}>{option}</option>)}
                  </select>
                </label>
              </div>
            ))}
            <button className="btn btn-secondary add-question-btn" onClick={addQuestion}><Plus size={16} /> Add question</button>
          </div>
          <div className="create-actions">
            <button className="btn btn-secondary" onClick={() => setQuiz((prev) => ({ ...prev, questions: [defaultQuestion()] }))}>Reset</button>
            <button className="btn btn-primary" onClick={publishQuiz} disabled={!canPublish}>Publish Quiz</button>
          </div>
          {submitted ? <div className="success-pill"><Sparkles size={16} /> Quiz published and added to the browse list.</div> : null}
        </section>
        <aside className="card summary-card">
          <h3>Quiz summary</h3>
          <p>{questionCount} questions</p>
          <p>Estimated time: {estimate} min</p>
          <p>{quiz.category} • {quiz.difficulty}</p>
          <p>{quiz.visibility}</p>
        </aside>
      </main>
      <Footer />
    </div>
  )
}
