
export interface User {
  id: string
  name: string
  email: string
  password: string
  createdAt: string
}

export interface RegisterFormValues {
  name: string
  email: string
  password: string
  confirmPassword: string
}

export interface LoginFormValues {
  email: string
  password: string
}

export interface AuthContextType {
  user: Omit<User, 'password'> | null
  isAuthenticated: boolean
  loading: boolean
  register: (
    values: RegisterFormValues
  ) => Promise<void>
  login: (
    email: string,
    password: string
  ) => Promise<void>
  logout: () => void
}
