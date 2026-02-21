import { createContext, useContext, useState, useEffect } from 'react'
import { authApi } from '../services/api'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(() => localStorage.getItem('accessToken'))
  const [authReady, setAuthReady] = useState(false)

  const login = (userData, accessToken) => {
    setUser(userData)
    setToken(accessToken)
    if (accessToken) localStorage.setItem('accessToken', accessToken)
  }

  const logout = () => {
    setUser(null)
    setToken(null)
    localStorage.removeItem('accessToken')
    localStorage.removeItem('refreshToken')
  }

  useEffect(() => {
    const t = localStorage.getItem('accessToken')
    if (!t) {
      setAuthReady(true)
      return
    }
    authApi
      .me()
      .then((res) => {
        setUser(res.data)
        setToken(t)
      })
      .catch(() => {
        localStorage.removeItem('accessToken')
        localStorage.removeItem('refreshToken')
        setToken(null)
        setUser(null)
      })
      .finally(() => setAuthReady(true))
  }, [])

  return (
    <AuthContext.Provider value={{ user, token, login, logout, isAuthenticated: !!token, authReady }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
