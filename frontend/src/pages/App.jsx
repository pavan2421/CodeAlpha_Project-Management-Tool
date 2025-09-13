import React from 'react'
import { Outlet, Link, useNavigate } from 'react-router-dom'

export default function App() {
  const nav = useNavigate()
  function logout() {
    localStorage.removeItem('token')
    nav('/login')
  }
  return (
    <div style={{ fontFamily:'system-ui, Arial', padding: 12 }}>
      <header style={{ display:'flex', alignItems:'center', gap:12, marginBottom: 16 }}>
        <Link to="/dashboard"><strong>📋 Collab Tool</strong></Link>
        <nav style={{ marginLeft:'auto', display:'flex', gap:8 }}>
          <Link to="/dashboard">Dashboard</Link>
          <button onClick={logout}>Logout</button>
        </nav>
      </header>
      <Outlet />
    </div>
  )
}
