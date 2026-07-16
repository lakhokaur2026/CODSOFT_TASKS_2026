import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import AuthForm from '../components/AuthForm'
import { useAuth } from '../context/AuthContext'

export default function SignupPage() {
  const { signup } = useAuth()
  const navigate = useNavigate()
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = (form) => {
    setIsSubmitting(true)
    const validationErrors = {}
    if (!form.name) validationErrors.name = 'Name is required.'
    if (!form.email) validationErrors.email = 'Email is required.'
    if (!form.password || form.password.length < 8) validationErrors.password = 'Use at least 8 characters.'
    if (form.password !== form.confirmPassword) validationErrors.confirmPassword = 'Passwords do not match.'
    if (!form.terms) validationErrors.terms = 'Please accept the terms.'
    setErrors(validationErrors)
    if (Object.keys(validationErrors).length) {
      setIsSubmitting(false)
      return
    }
    const result = signup(form.name, form.email, form.password)
    if (result.success) {
      navigate('/profile')
    } else {
      setErrors({ email: result.message })
    }
    setIsSubmitting(false)
  }

  return (
    <div className="app-shell auth-shell">
      <Navbar />
      <main className="container page auth-page">
        <AuthForm type="signup" buttonLabel="Create account" isSubmitting={isSubmitting} errors={errors} onSubmit={handleSubmit} footer={<p className="auth-footer">Already joined? <Link to="/login">Log in</Link></p>} />
        <div className="auth-side card">
          <h3>Join the community.</h3>
          <p>Save your progress, publish quizzes, and compare your performance with other learners.</p>
        </div>
      </main>
      <Footer />
    </div>
  )
}
