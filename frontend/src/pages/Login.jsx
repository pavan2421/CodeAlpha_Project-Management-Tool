import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import client from '../api/client'

export default function Login() {
  const nav = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  async function submit(e) {
    e.preventDefault()
    const { data } = await client.post('/auth/login', { email, password })
    localStorage.setItem('token', data.token)
    nav('/dashboard')
  }

  return (
    <form onSubmit={submit} style={{ maxWidth: 360, margin:'60px auto' }}>
      <h2>Login</h2>
      <label>Email</label>
      <input value={email} onChange={e=>setEmail(e.target.value)} required />
      <label>Password</label>
      <input type="password" value={password} onChange={e=>setPassword(e.target.value)} required />
      <button type="submit">Login</button>
      <p>New? <Link to="/register">Create an account</Link></p>
    </form>
  )
}
