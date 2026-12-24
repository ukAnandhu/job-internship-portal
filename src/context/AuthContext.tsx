
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react'

import type { User, AuthContextType, RegisterFormValues } from '../types/auth'

type StoredUser = Omit<User, 'password'> & {
  passwordHash: string
}

const USERS_KEY = 'careerhub_users'
const SESSION_KEY = 'careerhub_session'

const AuthContext = createContext<AuthContextType | undefined>(undefined)

const getStoredUsers = (): StoredUser[] => {
  try {
    const data = localStorage.getItem(USERS_KEY)
    return data ? JSON.parse(data) as StoredUser[] : []
  } catch {
    return []
  }
}

const hashPassword = async (password: string): Promise<string> => {
  const encoded = new TextEncoder().encode(password)
  const hash = await crypto.subtle.digest('SHA-256', encoded)

  return Array.from(new Uint8Array(hash))
    .map((byte) => byte.toString(16).padStart(2, '0'))
    .join('')
}

export const AuthProvider = ({
  children,
}: {
  children: ReactNode
}) => {
  const [user, setUser] = useState<Omit<User, 'password'> | null>(null)
  const [loading, setLoading] = useState(true)

  // Restore session
  useEffect(() => {
    try {
      const sessionId = localStorage.getItem(SESSION_KEY)

      if (sessionId) {
        const storedUser = getStoredUsers().find(
          (item) => item.id === sessionId
        )

        if (storedUser) {
          const { passwordHash: _hash, ...safeUser } = storedUser
          setUser(safeUser)
        } else {
          localStorage.removeItem(SESSION_KEY)
        }
      }
    } catch {
      localStorage.removeItem(SESSION_KEY)
    } finally {
      setLoading(false)
    }
  }, [])

  // Registration
  const register = async (values: RegisterFormValues) => {
    const name = values.name.trim()
    const email = values.email.trim().toLowerCase()

    if (name.length < 2) {
      throw new Error('Name must contain at least 2 characters.')
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      throw new Error('Please enter a valid email address.')
    }

    const passwordValid =
      values.password.length >= 8 &&
      /[A-Z]/.test(values.password) &&
      /[a-z]/.test(values.password) &&
      /\d/.test(values.password) &&
      /[^A-Za-z0-9]/.test(values.password)

    if (!passwordValid) {
      throw new Error(
        'Password must contain at least 8 characters, uppercase, lowercase, a number and a special character.'
      )
    }

    if (values.password !== values.confirmPassword) {
      throw new Error('Passwords do not match.')
    }

    const users = getStoredUsers()

    const existingUser = users.find(
      (item) => item.email === email
    )

    if (existingUser) {
      throw new Error('This email is already registered. Please login.')
    }

    const passwordHash = await hashPassword(values.password)

    const newUser: StoredUser = {
      id: crypto.randomUUID(),
      name,
      email,
      passwordHash,
      createdAt: new Date().toISOString(),
    }

    localStorage.setItem(
      USERS_KEY,
      JSON.stringify([...users, newUser])
    )
  }

  // Login
  const login = async (email: string, password: string) => {
    const normalizedEmail = email.trim().toLowerCase()

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      throw new Error('Please enter a valid email address.')
    }

    if (!password) {
      throw new Error('Please enter your password.')
    }

    const users = getStoredUsers()

    const existingUser = users.find(
      (item) => item.email === normalizedEmail
    )

    if (!existingUser) {
      throw new Error('No account found with this email address.')
    }

    const passwordHash = await hashPassword(password)

    if (existingUser.passwordHash !== passwordHash) {
      throw new Error('Incorrect password. Please try again.')
    }

    const { passwordHash: _hash, ...safeUser } = existingUser

    localStorage.setItem(SESSION_KEY, existingUser.id)
    setUser(safeUser)
  }

  // Logout
  const logout = () => {
    localStorage.removeItem(SESSION_KEY)
    setUser(null)
  }

  const value: AuthContextType = {
    user,
    isAuthenticated: Boolean(user),
    loading,
    register,
    login,
    logout,
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider')
  }

  return context
}
