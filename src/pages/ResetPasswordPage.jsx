import { Link } from 'react-router-dom'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'

export default function ResetPasswordPage() {
  return (
    <div className="app-shell auth-shell">
      <Navbar />
      <main className="container page auth-page">
        <form className="auth-form card">
          <h2>Reset password</h2>
          <p>Choose a new password for your account.</p>
          <label className="field">
            <span>New password</span>
            <input type="password" placeholder="New password" />
          </label>
          <label className="field">
            <span>Confirm password</span>
            <input type="password" placeholder="Confirm password" />
          </label>
          <button className="btn btn-primary auth-submit">Save password</button>
          <p className="auth-footer"><Link to="/login">Return to login</Link></p>
        </form>
        <div className="auth-side card">
          <h3>Protected account.</h3>
          <p>Your new password keeps your learning history safe.</p>
        </div>
      </main>
      <Footer />
    </div>
  )
}
