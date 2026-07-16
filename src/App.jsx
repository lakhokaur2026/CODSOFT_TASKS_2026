import { useEffect } from 'react'
import { Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import HomePage from './pages/HomePage'
import BrowsePage from './pages/BrowsePage'
import QuizDetailsPage from './pages/QuizDetailsPage'
import TakeQuizPage from './pages/TakeQuizPage'
import ResultsPage from './pages/ResultsPage'
import CreateQuizPage from './pages/CreateQuizPage'
import ProfilePage from './pages/ProfilePage'
import LeaderboardPage from './pages/LeaderboardPage'
import LoginPage from './pages/LoginPage'
import SignupPage from './pages/SignupPage'
import ForgotPasswordPage from './pages/ForgotPasswordPage'
import ResetPasswordPage from './pages/ResetPasswordPage'
import ProtectedRoute from './components/ProtectedRoute'
import { AuthProvider } from './context/AuthContext'
import { QuizProvider } from './context/QuizContext'

function App() {
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const handleBeforeUnload = () => {
      sessionStorage.setItem('redirectToHomeOnRefresh', 'true')
    }

    window.addEventListener('beforeunload', handleBeforeUnload)

    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload)
    }
  }, [])

  useEffect(() => {
    const shouldRedirect = sessionStorage.getItem('redirectToHomeOnRefresh') === 'true'

    if (shouldRedirect) {
      sessionStorage.removeItem('redirectToHomeOnRefresh')

      if (location.pathname !== '/') {
        navigate('/', { replace: true })
      }
    }
  }, [location.pathname, navigate])

  return (
    <AuthProvider>
      <QuizProvider>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/browse" element={<BrowsePage />} />
          <Route path="/quiz/:id" element={<QuizDetailsPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/reset-password" element={<ResetPasswordPage />} />
          <Route path="/leaderboard" element={<LeaderboardPage />} />
          <Route element={<ProtectedRoute />}>
            <Route path="/take/:id" element={<TakeQuizPage />} />
            <Route path="/results/:id" element={<ResultsPage />} />
            <Route path="/create" element={<CreateQuizPage />} />
            <Route path="/profile" element={<ProfilePage />} />
          </Route>
        </Routes>
      </QuizProvider>
    </AuthProvider>
  )
}

export default App
