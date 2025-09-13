import React, { useEffect, useState, useMemo } from 'react'
import { useParams } from 'react-router-dom'
import client from '../api/client'
import { getSocket } from '../api/socket'

export default function Board() {
  const { projectId } = useParams()
  const [columns, setColumns] = useState([])
  const [tasks, setTasks] = useState([])
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const socket = useMemo(() => getSocket(), [])

  useEffect(() => {
    async function load() {
      const cols = await client.get(`/columns/${projectId}`)
      const t = await client.get(`/tasks/${projectId}`)
      setColumns(cols.data)
      setTasks(t.data)
    }
    load()
    socket.emit('join:project', projectId)
    socket.on('task:created', (t) => setTasks(prev => [...prev, t]))
    socket.on('task:moved', (t) => setTasks(prev => prev.map(x => x.id === t.id ? t : x)))
    socket.on('comment:created', (c) => console.log('New comment', c))
    return () => { socket.off('task:created'); socket.off('task:moved'); socket.off('comment:created') }
  }, [projectId, socket])

  async function addTask(e) {
    e.preventDefault()
    const firstCol = columns[0]
    if (!firstCol) return alert('No columns in project')
    await client.post(`/tasks/${projectId}`, { title, description, columnId: firstCol.id })
    setTitle(''); setDescription('')
  }

  function tasksIn(colId) {
    return tasks.filter(t => t.columnId === colId).sort((a,b) => a.position - b.position)
  }

  return (
    <div>
      <h2>Board</h2>
      <div style={{ display:'flex', gap:12, alignItems:'flex-start' }}>
        {columns.map(col => (
          <div key={col.id} style={{ width: 300, background:'#f5f5f5', padding:8, borderRadius:8 }}>
            <h3>{col.name}</h3>
            {tasksIn(col.id).map(t => (
              <div key={t.id} style={{ background:'#fff', border:'1px solid #ddd', padding:8, borderRadius:6, marginBottom:8 }}>
                <strong>{t.title}</strong>
                <p style={{ margin:0 }}>{t.description}</p>
              </div>
            ))}
          </div>
        ))}
      </div>

      <h3 style={{ marginTop: 24 }}>Create Task</h3>
      <form onSubmit={addTask} style={{ display:'flex', gap:8 }}>
        <input placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} required />
        <input placeholder="Description" value={description} onChange={e=>setDescription(e.target.value)} />
        <button>Add</button>
      </form>
    </div>
  )
}
