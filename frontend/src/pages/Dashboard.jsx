import React, { useEffect, useState } from 'react'
import client from '../api/client'
import { Link } from 'react-router-dom'

export default function Dashboard() {
  const [projects, setProjects] = useState([])
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')

  async function load() {
    const { data } = await client.get('/projects')
    setProjects(data)
  }
  useEffect(() => { load() }, [])

  async function createProject(e) {
    e.preventDefault()
    await client.post('/projects', { name, description })
    setName(''); setDescription('')
    load()
  }

  return (
    <div>
      <h2>Your Projects</h2>
      <ul>
        {projects.map(p => (
          <li key={p.id}><Link to={`/board/${p.id}`}>{p.name}</Link></li>
        ))}
      </ul>

      <h3>Create New Project</h3>
      <form onSubmit={createProject}>
        <input placeholder="Project name" value={name} onChange={e=>setName(e.target.value)} required />
        <input placeholder="Description" value={description} onChange={e=>setDescription(e.target.value)} />
        <button>Create</button>
      </form>
    </div>
  )
}
