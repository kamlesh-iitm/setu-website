import { Link, useLocation } from 'react-router-dom'
import './Navigation.css'

const Navigation = () => {
  const location = useLocation()

  const isActive = (path: string) => {
    return location.pathname === path
  }

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          SETU
        </Link>
        <ul className="nav-menu">
          <li>
            <Link to="/" className={isActive('/') ? 'nav-link active' : 'nav-link'}>
              Home
            </Link>
          </li>
          <li>
            <Link to="/vision" className={isActive('/vision') ? 'nav-link active' : 'nav-link'}>
              Vision & Why SETU
            </Link>
          </li>
          <li>
            <Link to="/use-cases" className={isActive('/use-cases') ? 'nav-link active' : 'nav-link'}>
              Use Cases
            </Link>
          </li>
          <li>
            <Link to="/get-involved" className={isActive('/get-involved') ? 'nav-link active' : 'nav-link'}>
              Get Involved
            </Link>
          </li>
          <li>
            <Link to="/about" className={isActive('/about') ? 'nav-link active' : 'nav-link'}>
              About Us
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  )
}

export default Navigation