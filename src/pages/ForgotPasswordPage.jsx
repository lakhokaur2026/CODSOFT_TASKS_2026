import { Link } from 'react-router-dom'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'

export default function ForgotPasswordPage() {
  return (
    <div className="app-shell auth-shell">
      <Navbar />
      <main className="container page auth-page">
        <form className="auth-form card">
          <h2>Forgot password?</h2>
          <p>Enter your email and we will send a reset link.</p>
          <label className="field">
            <span>Email</span>
            <input type="email" placeholder="you@example.com" />
          </label>
          <button className="btn btn-primary auth-submit">Send reset link</button>
          <p className="auth-footer"><Link to="/login">Back to login</Link></p>
        </form>
        <div className="auth-side card">
          <h3>Secure recovery.</h3>
          <p>Reset access quickly with a lightweight recovery flow.</p>
        </div>
      </main>
      <Footer />
    </div>
  )
}
