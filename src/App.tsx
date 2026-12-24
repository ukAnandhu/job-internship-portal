
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Outlet,
} from 'react-router-dom'

import MainLayout from './components/layout/MainLayout'

import ProtectedRoute from './components/auth/ProtectedRoute'
import PublicRoute from './components/auth/PublicRoute'

import LoginPage from './pages/Auth/LoginPage'
import RegisterPage from './pages/Auth/RegisterPage'

import Dashboard from './components/pages/Dashboard'
import JobsPage from './pages/Jobs/JobsPage'
import SavedJobsPage from './pages/SavedJobs/SavedJobsPage'
import JobDetailsPage from './pages/JobDetails/JobDetailsPage'
import ApplyPage from './pages/Applications/ApplyPage'
import ApplicationsPage from './pages/Applications/ApplicationsPage'

import { AuthProvider } from './context/AuthContext'
import { SavedJobsProvider } from './context/SavedJobsContext'

const Layout = () => (
  <MainLayout>
    <Outlet />
  </MainLayout>
)

const App = () => {
  return (
    <BrowserRouter>
      <AuthProvider>
        <SavedJobsProvider>
          <Routes>

            {/* Public Routes */}
            <Route element={<PublicRoute />}>
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
            </Route>

            {/* Protected Routes */}
            <Route element={<ProtectedRoute />}>
              <Route element={<Layout />}>

                <Route
                  path="/"
                  element={<Navigate to="/dashboard" replace />}
                />

                <Route path="/dashboard" element={<Dashboard />} />

                <Route path="/jobs" element={<JobsPage />} />

                <Route
                  path="/jobs/:jobId"
                  element={<JobDetailsPage />}
                />

                <Route
                  path="/jobs/:jobId/apply"
                  element={<ApplyPage />}
                />

                <Route path="/saved" element={<SavedJobsPage />} />

                {/* Recently Applied */}
                <Route
                  path="/applications"
                  element={<ApplicationsPage />}
                />

                <Route
                  path="/profile"
                  element={
                    <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-sm">
                      <h2 className="text-xl font-bold text-slate-900">
                        My Profile
                      </h2>
                      <p className="mt-2 text-sm text-slate-500">
                        Profile section coming soon.
                      </p>
                    </div>
                  }
                />

              </Route>
            </Route>

            {/* Unknown Routes */}
            <Route
              path="*"
              element={<Navigate to="/dashboard" replace />}
            />

          </Routes>
        </SavedJobsProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
