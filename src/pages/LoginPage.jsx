import { useMemo, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import AuthForm from '../components/AuthForm'
import { useAuth } from '../context/AuthContext'

export default function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (form) => {
    setIsSubmitting(true)
    const validationErrors = {}
    if (!form.email) validationErrors.email = 'Email is required.'
    if (!form.password) validationErrors.password = 'Password is required.'
    setErrors(validationErrors)
    if (Object.keys(validationErrors).length) {
      setIsSubmitting(false)
      return
    }
    const result = login(form.email, form.password)
    if (result.success) {
      navigate(location.state?.from || '/profile')
    } else {
      setErrors({ email: result.message })
    }
    setIsSubmitting(false)
  }

  return (
    <div className="app-shell auth-shell">
      <Navbar />
      <main className="container page auth-page">
        <AuthForm type="login" buttonLabel="Log in" isSubmitting={isSubmitting} errors={errors} onSubmit={handleSubmit} footer={<p className="auth-footer">New here? <Link to="/signup">Create an account</Link></p>} />
        <div className="auth-side card">
          <h3>Start your next streak.</h3>
          <p>Track progress, save achievements, and build your own quiz library.</p>
        </div>
      </main>
      <Footer />
    </div>
  )
}
