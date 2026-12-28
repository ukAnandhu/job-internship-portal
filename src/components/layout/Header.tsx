
import { useEffect, useState } from 'react'
import {
  Search,
  MapPin,
  IndianRupee,
  Clock,
  LogOut,
  Menu,
  BriefcaseBusiness,
} from 'lucide-react'

import { useNavigate, useSearchParams } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

interface HeaderProps {
  onMenuClick: () => void
}

const Header = ({ onMenuClick }: HeaderProps) => {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const { user, logout } = useAuth()

  const [keyword, setKeyword] = useState('')
  const [location, setLocation] = useState('')
  const [experience, setExperience] = useState('Experience')
  const [salary, setSalary] = useState('Salary')
  const [jobType, setJobType] = useState('Job type')
  const [error, setError] = useState('')

  // Load search filters from URL
  useEffect(() => {
    setKeyword(searchParams.get('q') || '')
    setLocation(searchParams.get('location') || '')
    setExperience(searchParams.get('experience') || 'Experience')
    setSalary(searchParams.get('salary') || 'Salary')
    setJobType(searchParams.get('type') || 'Job type')
  }, [searchParams])

  // Check whether at least one search field is selected
  const hasSearchCriteria =
    keyword.trim() !== '' ||
    location.trim() !== '' ||
    experience !== 'Experience' ||
    salary !== 'Salary' ||
    jobType !== 'Job type'

  // Search functionality
  const handleSearch = () => {
    if (!hasSearchCriteria) {
      setError(
        'Enter a job title or location or any filter to start a search'
      )
      return
    }

    setError('')

    const params = new URLSearchParams()

    if (keyword.trim()) {
      params.set('q', keyword.trim())
    }

    if (location.trim()) {
      params.set('location', location.trim())
    }

    if (experience !== 'Experience') {
      params.set('experience', experience)
    }

    if (salary !== 'Salary') {
      params.set('salary', salary)
    }

    if (jobType !== 'Job type') {
      params.set('type', jobType)
    }

    navigate(`/jobs?${params.toString()}`)
  }

  // Logout functionality
  const handleLogout = () => {
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <header className="sticky top-0 z-30 w-full border-b border-gray-200 bg-white">
      <div className="flex min-h-[76px] items-center gap-3 px-3 py-3 sm:px-5 lg:px-6">

        {/* Mobile and tablet sidebar button */}
        <button
          type="button"
          onClick={onMenuClick}
          className="shrink-0 rounded-lg p-2 text-gray-600 transition hover:bg-gray-100 lg:hidden"
          aria-label="Open sidebar"
        >
          <Menu size={23} />
        </button>

        {/* Search section */}
        <div className="min-w-0 flex-1">
          <div className="mx-auto w-full max-w-4xl">

            <div className="flex flex-wrap items-center gap-2 rounded-xl border border-gray-200 bg-gray-50 p-2 lg:flex-nowrap">

              {/* Job title */}
              <div className="flex min-w-[130px] flex-1 items-center gap-2 px-2">
                <Search
                  size={17}
                  className="shrink-0 text-gray-400"
                />

                <input
                  type="text"
                  value={keyword}
                  onChange={(e) => {
                    setKeyword(e.target.value)
                    setError('')
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleSearch()
                  }}
                  placeholder="Job title or keyword"
                  className="w-full min-w-0 bg-transparent py-2 text-sm text-gray-700 outline-none placeholder:text-gray-400"
                />
              </div>

              <div className="hidden h-7 w-px bg-gray-200 lg:block" />

              {/* Location */}
              <div className="flex min-w-[110px] flex-1 items-center gap-2 px-2">
                <MapPin
                  size={17}
                  className="shrink-0 text-gray-400"
                />

                <input
                  type="text"
                  value={location}
                  onChange={(e) => {
                    setLocation(e.target.value)
                    setError('')
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleSearch()
                  }}
                  placeholder="Location"
                  className="w-full min-w-0 bg-transparent py-2 text-sm text-gray-700 outline-none placeholder:text-gray-400"
                />
              </div>

              {/* Experience */}
              <div className="flex min-w-[110px] flex-1 items-center gap-2 px-2">
                <Clock
                  size={16}
                  className="shrink-0 text-gray-400"
                />

                <select
                  value={experience}
                  onChange={(e) => {
                    setExperience(e.target.value)
                    setError('')
                  }}
                  className="w-full min-w-0 cursor-pointer bg-transparent py-2 text-sm text-gray-600 outline-none"
                >
                  <option value="Experience">Experience</option>
                  <option value="Fresher">Fresher</option>
                  <option value="0-1 Years">0-1 Years</option>
                  <option value="1-3 Years">1-3 Years</option>
                  <option value="3-5 Years">3-5 Years</option>
                  <option value="5+ Years">5+ Years</option>
                </select>
              </div>

              {/* Salary */}
              <div className="flex min-w-[95px] flex-1 items-center gap-2 px-2">
                <IndianRupee
                  size={16}
                  className="shrink-0 text-gray-400"
                />

                <select
                  value={salary}
                  onChange={(e) => {
                    setSalary(e.target.value)
                    setError('')
                  }}
                  className="w-full min-w-0 cursor-pointer bg-transparent py-2 text-sm text-gray-600 outline-none"
                >
                  <option value="Salary">Salary</option>
                  <option value="0-2 LPA">0-2 LPA</option>
                  <option value="2-4 LPA">2-4 LPA</option>
                  <option value="4-6 LPA">4-6 LPA</option>
                  <option value="6-10 LPA">6-10 LPA</option>
                  <option value="10+ LPA">10+ LPA</option>
                </select>
              </div>

              {/* Job type */}
              <div className="min-w-[100px] flex-1 px-2">
                <select
                  value={jobType}
                  onChange={(e) => {
                    setJobType(e.target.value)
                    setError('')
                  }}
                  className="w-full cursor-pointer bg-transparent py-2 text-sm text-gray-600 outline-none"
                >
                  <option value="Job type">Job type</option>
                  <option value="Full Time">Full Time</option>
                  <option value="Part Time">Part Time</option>
                  <option value="Internship">Internship</option>
                  <option value="Contract">Contract</option>
                  <option value="Remote">Remote</option>
                  <option value="Hybrid">Hybrid</option>
                </select>
              </div>

              {/* Search button */}
              <button
                type="button"
                onClick={handleSearch}
                className="flex w-full shrink-0 items-center justify-center gap-2 rounded-lg bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 sm:w-auto"
              >
                <Search size={17} />
                Search
              </button>
            </div>

            {/* Search validation message */}
            {error && (
              <p
                role="alert"
                className="mt-2 text-xs font-medium text-red-600"
              >
                ⚠ {error}
              </p>
            )}
          </div>
        </div>

        {/* Desktop logout only */}
        {user && (
          <div className="hidden shrink-0 items-center gap-3 lg:flex">

            <div className="hidden text-right xl:block">
              <p className="text-sm font-semibold text-gray-800">
                {user.name}
              </p>

              <p className="max-w-[140px] truncate text-xs text-gray-500">
                {user.email}
              </p>
            </div>

            <button
              type="button"
              onClick={handleLogout}
              className="flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-sm font-medium text-gray-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
            >
              <LogOut size={17} />
              Logout
            </button>
          </div>
        )}

      </div>
    </header>
  )
}

export default Header
