import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { seedQuizzes } from '../data/seedData'

const QuizContext = createContext(null)

export const QuizProvider = ({ children }) => {
  const [quizzes, setQuizzes] = useState(seedQuizzes)
  const [attempts, setAttempts] = useState([])

  useEffect(() => {
    const storedQuizzes = localStorage.getItem('quizmaster-quizzes')
    const storedAttempts = localStorage.getItem('quizmaster-attempts')
    if (storedQuizzes) setQuizzes(JSON.parse(storedQuizzes))
    if (storedAttempts) setAttempts(JSON.parse(storedAttempts))
  }, [])

  useEffect(() => {
    localStorage.setItem('quizmaster-quizzes', JSON.stringify(quizzes))
  }, [quizzes])

  useEffect(() => {
    localStorage.setItem('quizmaster-attempts', JSON.stringify(attempts))
  }, [attempts])

  const addQuiz = (quiz) => {
    const nextQuizzes = [quiz, ...quizzes]
    setQuizzes(nextQuizzes)
    return nextQuizzes
  }

  const addAttempt = (attempt) => {
    const nextAttempts = [attempt, ...attempts]
    setAttempts(nextAttempts)
  }

  const value = useMemo(() => ({ quizzes, attempts, addQuiz, addAttempt }), [quizzes, attempts])

  return <QuizContext.Provider value={value}>{children}</QuizContext.Provider>
}

export const useQuiz = () => useContext(QuizContext)
