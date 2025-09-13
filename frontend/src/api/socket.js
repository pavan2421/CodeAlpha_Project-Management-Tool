import { io } from 'socket.io-client'
import { API_BASE } from './client'

export function getSocket() {
  const token = localStorage.getItem('token')
  const socket = io(API_BASE, { auth: { token } })
  return socket
}
