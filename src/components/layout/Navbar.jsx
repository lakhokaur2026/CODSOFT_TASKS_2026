import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Menu, X, Sparkles, LogOut, UserCircle } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'Categories', to: '/browse' },
  { label: 'Leaderboard', to: '/leaderboard' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <header className="navbar-shell">
      <div className="container navbar">
        <Link to="/" className="brand">
          <Sparkles size={18} />
          <span>QuizMaster</span>
        </Link>
        <button className="mobile-menu" onClick={() => setOpen((prev) => !prev)} aria-label="Toggle navigation">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
        <nav className={`nav-links ${open ? 'open' : ''}`}>
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')} onClick={() => setOpen(false)}>
              {item.label}
            </NavLink>
          ))}
          {user ? (
            <>
              <NavLink to="/profile" className="nav-link" onClick={() => setOpen(false)}>
                <UserCircle size={16} /> Profile
              </NavLink>
              <button className="btn btn-secondary nav-btn" onClick={handleLogout}>
                <LogOut size={16} /> Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-secondary nav-btn" onClick={() => setOpen(false)}>
                Sign In
              </Link>
              <Link to="/create" className="btn btn-primary nav-btn" onClick={() => setOpen(false)}>
                Create Quiz
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  )
}
