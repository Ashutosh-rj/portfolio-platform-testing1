import { createContext, useContext, useState, useEffect } from 'react'
import { authApi } from '../api/authApi'

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [admin, setAdmin]     = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('accessToken')
    const role  = localStorage.getItem('role')
    if (token && role === 'ADMIN') setAdmin({ token, role })
    setLoading(false)
  }, [])

  const login = async (email, password) => {
    const data = await authApi.login({ email, password })
    if (data.role !== 'ADMIN') throw new Error('Not authorized as admin')
    localStorage.setItem('accessToken',  data.accessToken)
    localStorage.setItem('refreshToken', data.refreshToken)
    localStorage.setItem('role',         data.role)
    setAdmin({ token: data.accessToken, role: data.role })
    return data
  }

  const logout = async () => {
    const refreshToken = localStorage.getItem('refreshToken')
    if (refreshToken) { try { await authApi.logout(refreshToken) } catch (_) {} }
    localStorage.clear()
    setAdmin(null)
  }

  return (
    <AuthContext.Provider value={{ admin, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
