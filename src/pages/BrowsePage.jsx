import { useMemo, useState } from 'react'
import { Search, SlidersHorizontal } from 'lucide-react'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import QuizCard from '../components/QuizCard'
import { useQuiz } from '../context/QuizContext'

const tabs = ['All Quizzes', 'Tech', 'Science', 'History', 'Art']

export default function BrowsePage() {
  const { quizzes } = useQuiz()
  const [activeTab, setActiveTab] = useState('All Quizzes')
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(1)
  const perPage = 6

  const filteredQuizzes = useMemo(() => {
    const normalized = query.toLowerCase()
    return quizzes.filter((quiz) => {
      const matchesTab = activeTab === 'All Quizzes' || quiz.category === activeTab
      const matchesSearch = `${quiz.title} ${quiz.description} ${quiz.category}`.toLowerCase().includes(normalized)
      return matchesTab && matchesSearch
    })
  }, [activeTab, query, quizzes])

  const pageCount = Math.max(1, Math.ceil(filteredQuizzes.length / perPage))
  const visibleQuizzes = filteredQuizzes.slice((page - 1) * perPage, page * perPage)

  return (
    <div className="app-shell">
      <Navbar />
      <main className="container page">
        <section className="section-heading">
          <p className="eyebrow">Explore knowledge</p>
          <h1>Discover curated quizzes that fit your curiosity.</h1>
          <p className="hero-text">Search by theme, difficulty, or creator and jump into your next challenge.</p>
        </section>
        <div className="browse-tools card">
          <label className="searchbox">
            <Search size={16} />
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search quizzes" />
          </label>
          <div className="filter-row">
            {tabs.map((tab) => (
              <button key={tab} className={`chip ${activeTab === tab ? 'active' : ''}`} onClick={() => setActiveTab(tab)}>{tab}</button>
            ))}
            <button className="chip filter-chip"><SlidersHorizontal size={14} /> Filters</button>
          </div>
        </div>
        <div className="quiz-grid">
          {visibleQuizzes.length > 0 ? visibleQuizzes.map((quiz) => <QuizCard key={quiz.id} quiz={quiz} />) : <div className="empty-state card"><h3>No quizzes match your search.</h3><p>Try another category or a broader term.</p></div>}
        </div>
        <div className="pagination">
          <button className="btn btn-secondary" onClick={() => setPage((value) => Math.max(1, value - 1))} disabled={page === 1}>Previous</button>
          <span>Page {page} of {pageCount}</span>
          <button className="btn btn-secondary" onClick={() => setPage((value) => Math.min(pageCount, value + 1))} disabled={page === pageCount}>Next</button>
        </div>
      </main>
      <Footer />
    </div>
  )
}
