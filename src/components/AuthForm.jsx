import { useState } from 'react'
import { Eye, EyeOff, ShieldCheck } from 'lucide-react'

export default function AuthForm({ type = 'login', onSubmit, buttonLabel, footer, errors = {}, isSubmitting = false }) {
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [form, setForm] = useState(type === 'signup' ? { name: '', email: '', password: '', confirmPassword: '', terms: false } : { email: '', password: '', remember: false })

  const handleChange = (event) => {
    const { name, value, type: fieldType, checked } = event.target
    setForm((prev) => ({ ...prev, [name]: fieldType === 'checkbox' ? checked : value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    onSubmit(form)
  }

  const passwordStrength = form.password?.length >= 8 ? 'Strong' : 'Use at least 8 characters'

  return (
    <form className="auth-form card" onSubmit={handleSubmit} noValidate>
      <div className="auth-form-header">
        <ShieldCheck size={24} />
        <div>
          <h2>{type === 'signup' ? 'Create your account' : 'Welcome back'}</h2>
          <p>{type === 'signup' ? 'Join QuizMaster and start curating smarter challenges.' : 'Sign in to continue your learning journey.'}</p>
        </div>
      </div>
      {type === 'signup' ? (
        <label className="field">
          <span>Name</span>
          <input name="name" value={form.name} onChange={handleChange} placeholder="Alicia Stone" />
          {errors.name ? <small className="error">{errors.name}</small> : null}
        </label>
      ) : null}
      <label className="field">
        <span>Email</span>
        <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="you@example.com" />
        {errors.email ? <small className="error">{errors.email}</small> : null}
      </label>
      <label className="field">
        <span>Password</span>
        <div className="password-input">
          <input type={showPassword ? 'text' : 'password'} name="password" value={form.password} onChange={handleChange} placeholder="Enter your password" />
          <button type="button" className="icon-btn" onClick={() => setShowPassword((prev) => !prev)} aria-label="Toggle password visibility">
            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        </div>
        {type === 'signup' ? <small className={`strength ${passwordStrength === 'Strong' ? 'strong' : ''}`}>Password strength: {passwordStrength}</small> : null}
        {errors.password ? <small className="error">{errors.password}</small> : null}
      </label>
      {type === 'signup' ? (
        <label className="field">
          <span>Confirm password</span>
          <div className="password-input">
            <input type={showConfirm ? 'text' : 'password'} name="confirmPassword" value={form.confirmPassword} onChange={handleChange} placeholder="Repeat password" />
            <button type="button" className="icon-btn" onClick={() => setShowConfirm((prev) => !prev)} aria-label="Toggle confirm password visibility">
              {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
          {errors.confirmPassword ? <small className="error">{errors.confirmPassword}</small> : null}
        </label>
      ) : null}
      {type === 'login' ? (
        <div className="auth-meta">
          <label className="checkbox-row">
            <input type="checkbox" name="remember" checked={form.remember} onChange={handleChange} />
            <span>Remember me</span>
          </label>
        </div>
      ) : (
        <label className="checkbox-row">
          <input type="checkbox" name="terms" checked={form.terms} onChange={handleChange} />
          <span>I agree to the terms and privacy policy</span>
        </label>
      )}
      <button className="btn btn-primary auth-submit" type="submit" disabled={isSubmitting}>{buttonLabel}</button>
      {footer}
    </form>
  )
}
