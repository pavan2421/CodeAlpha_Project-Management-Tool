import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import client from '../api/client'

export default function Register() {
  const nav = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  async function submit(e) {
    e.preventDefault()
    const { data } = await client.post('/auth/register', { name, email, password })
    localStorage.setItem('token', data.token)
    nav('/dashboard')
  }

  return (
    <form onSubmit={submit} style={{ maxWidth: 360, margin:'60px auto' }}>
      <h2>Create Account</h2>
      <label>Name</label>
      <input value={name} onChange={e=>setName(e.target.value)} required />
      <label>Email</label>
      <input value={email} onChange={e=>setEmail(e.target.value)} required />
      <label>Password</label>
      <input type="password" value={password} onChange={e=>setPassword(e.target.value)} required />
      <button type="submit">Register</button>
      <p>Have an account? <Link to="/login">Login</Link></p>
    </form>
  )
}
