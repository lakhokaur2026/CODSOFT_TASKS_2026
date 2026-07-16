import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const AuthContext = createContext(null)

const parseStoredValue = (key) => {
  try {
    const storedValue = window.localStorage.getItem(key)
    return storedValue ? JSON.parse(storedValue) : null
  } catch {
    return null
  }
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [users, setUsers] = useState([])

  useEffect(() => {
    const storedUser = parseStoredValue('quizmaster-session')
    const storedUsers = parseStoredValue('quizmaster-users')
    if (storedUser) setUser(storedUser)
    if (storedUsers) setUsers(storedUsers)
  }, [])

  const login = (email, password) => {
    const normalizedEmail = email.trim().toLowerCase()
    const existingUsers = parseStoredValue('quizmaster-users') || []
    const found = existingUsers.find((entry) => entry.email.toLowerCase() === normalizedEmail && entry.password === password)
    if (!found) return { success: false, message: 'Invalid email or password.' }
    const sessionUser = { id: found.id, name: found.name, email: found.email }
    window.localStorage.setItem('quizmaster-session', JSON.stringify(sessionUser))
    setUser(sessionUser)
    return { success: true, user: sessionUser }
  }

  const signup = (name, email, password) => {
    const normalizedName = name.trim()
    const normalizedEmail = email.trim().toLowerCase()
    const existingUsers = parseStoredValue('quizmaster-users') || []
    if (existingUsers.some((entry) => entry.email.toLowerCase() === normalizedEmail)) {
      return { success: false, message: 'An account with this email already exists.' }
    }
    const newUser = { id: Date.now(), name: normalizedName, email: normalizedEmail, password }
    const nextUsers = [...existingUsers, newUser]
    window.localStorage.setItem('quizmaster-users', JSON.stringify(nextUsers))
    const sessionUser = { id: newUser.id, name: normalizedName, email: normalizedEmail }
    window.localStorage.setItem('quizmaster-session', JSON.stringify(sessionUser))
    setUser(sessionUser)
    setUsers(nextUsers)
    return { success: true, user: sessionUser }
  }

  const logout = () => {
    window.localStorage.removeItem('quizmaster-session')
    setUser(null)
  }

  const updateProfile = (name) => {
    const current = user ? { ...user, name: name.trim() } : null
    if (current) {
      window.localStorage.setItem('quizmaster-session', JSON.stringify(current))
      const storedUsers = parseStoredValue('quizmaster-users') || []
      const nextUsers = storedUsers.map((entry) => (entry.email.toLowerCase() === current.email.toLowerCase() ? { ...entry, name: current.name } : entry))
      window.localStorage.setItem('quizmaster-users', JSON.stringify(nextUsers))
      setUsers(nextUsers)
      setUser(current)
    }
  }

  const value = useMemo(() => ({ user, users, login, signup, logout, updateProfile }), [user, users])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => useContext(AuthContext)
