
import { useEffect, useState } from 'react'
import {
  Search,
  MapPin,
  Filter,
  ChevronDown,
  Menu,
  LogOut,
} from 'lucide-react'

import { useNavigate, useSearchParams } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

interface HeaderProps {
  onMenuClick: () => void
}

const Header = ({ onMenuClick }: HeaderProps) => {
  const [searchParams] = useSearchParams()
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const [keyword, setKeyword] = useState('')
  const [location, setLocation] = useState('')
  const [experience, setExperience] = useState('Experience')
  const [salary, setSalary] = useState('Salary')
  const [jobType, setJobType] = useState('Job type')

  useEffect(() => {
    setKeyword(searchParams.get('q') || '')
    setLocation(searchParams.get('location') || '')
    setExperience(searchParams.get('experience') || 'Experience')
    setSalary(searchParams.get('salary') || 'Salary')
    setJobType(searchParams.get('type') || 'Job type')
  }, [searchParams])

  // Disable search when every field is empty/default
  const isSearchDisabled =
    !keyword.trim() &&
    !location.trim() &&
    experience === 'Experience' &&
    salary === 'Salary' &&
    jobType === 'Job type'

  const handleLogout = () => {
    logout()
    navigate('/login', { replace: true })
  }

  const handleSearch = () => {
    // Prevent search functionality when disabled
    if (isSearchDisabled) return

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

    navigate({
      pathname: '/jobs',
      search: params.toString(),
    })
  }

  return (
    <header className="sticky top-0 z-30 border-b border-slate-100 bg-white px-3 py-4 sm:px-6 lg:px-8">

      {/* Mobile Header */}
      <div className="mb-3 flex items-center gap-3 lg:hidden">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open menu"
          className="rounded-lg p-2 text-slate-600 hover:bg-slate-100"
        >
          <Menu size={23} />
        </button>

        <h1 className="text-lg font-bold text-slate-900">
          Find Opportunities
        </h1>
      </div>

      <div className="mx-auto max-w-7xl rounded-3xl border border-slate-100 bg-white p-3 sm:p-4">

        {/* Search Section */}
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">

          {/* Keyword */}
          <div className="flex min-h-[68px] flex-1 items-center gap-3 rounded-2xl bg-slate-50 px-4">
            <Search
              size={22}
              className="shrink-0 text-slate-400"
            />

            <input
              type="text"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !isSearchDisabled) {
                  handleSearch()
                }
              }}
              placeholder="Job profile or skill"
              className="w-full bg-transparent text-base text-slate-700 outline-none placeholder:text-slate-400"
            />
          </div>

          {/* Location */}
          <div className="flex min-h-[68px] flex-1 items-center gap-3 rounded-2xl bg-slate-50 px-4 lg:border-l lg:border-slate-200 lg:bg-transparent">
            <MapPin
              size={22}
              className="shrink-0 text-slate-400"
            />

            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !isSearchDisabled) {
                  handleSearch()
                }
              }}
              placeholder="City or location"
              className="w-full bg-transparent text-base text-slate-700 outline-none placeholder:text-slate-400"
            />
          </div>

          {/* Search Button */}
          <div
            className={
              isSearchDisabled
                ? 'cursor-not-allowed'
                : 'cursor-pointer'
            }
            title={
              isSearchDisabled
                ? 'Enter a keyword, location, or select a filter'
                : 'Search jobs'
            }
          >
            <button
              type="button"
              disabled={isSearchDisabled}
              onClick={handleSearch}
              className={`flex min-h-[60px] w-full items-center justify-center gap-3 rounded-2xl px-8 text-base font-semibold text-white transition ${
                isSearchDisabled
                  ? 'pointer-events-none cursor-not-allowed bg-slate-300 opacity-60'
                  : 'cursor-pointer bg-gradient-to-r from-indigo-600 to-violet-600 shadow-lg shadow-indigo-200 hover:-translate-y-0.5 hover:shadow-xl'
              }`}
            >
              <Search size={21} />
              Search
            </button>
          </div>
        </div>

        {/* Filters and Logout */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3">

          <div className="flex flex-wrap items-center gap-2.5">

            {/* Filter Label */}
            <span className="flex items-center gap-1 text-xs font-semibold text-slate-400">
              <Filter size={15} />
              Filters:
            </span>

            {/* Experience */}
            <div className="relative">
              <select
                value={experience}
                onChange={(e) => setExperience(e.target.value)}
                className="appearance-none rounded-xl border border-slate-200 bg-white py-2.5 pl-3 pr-9 text-xs font-medium text-slate-600 outline-none transition hover:border-indigo-300 focus:border-indigo-500"
              >
                <option value="Experience">Experience</option>
                <option value="Fresher">Fresher</option>
                <option value="0-1 Years">0-1 Years</option>
                <option value="1-3 Years">1-3 Years</option>
                <option value="3-5 Years">3-5 Years</option>
                <option value="5+ Years">5+ Years</option>
              </select>

              <ChevronDown
                size={14}
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
            </div>

            {/* Salary */}
            <div className="relative">
              <select
                value={salary}
                onChange={(e) => setSalary(e.target.value)}
                className="appearance-none rounded-xl border border-slate-200 bg-white py-2.5 pl-3 pr-9 text-xs font-medium text-slate-600 outline-none transition hover:border-indigo-300 focus:border-indigo-500"
              >
                <option value="Salary">Salary</option>
                <option value="0-2 LPA">0-2 LPA</option>
                <option value="2-4 LPA">2-4 LPA</option>
                <option value="4-6 LPA">4-6 LPA</option>
                <option value="6-10 LPA">6-10 LPA</option>
                <option value="10+ LPA">10+ LPA</option>
              </select>

              <ChevronDown
                size={14}
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
            </div>

            {/* Job Type */}
            <div className="relative">
              <select
                value={jobType}
                onChange={(e) => setJobType(e.target.value)}
                className="appearance-none rounded-xl border border-slate-200 bg-white py-2.5 pl-3 pr-9 text-xs font-medium text-slate-600 outline-none transition hover:border-indigo-300 focus:border-indigo-500"
              >
                <option value="Job type">Job type</option>
                <option value="Full Time">Full Time</option>
                <option value="Internship">Internship</option>
                <option value="Part Time">Part Time</option>
                <option value="Remote">Remote</option>
                <option value="Hybrid">Hybrid</option>
              </select>

              <ChevronDown
                size={14}
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
            </div>
          </div>

          {/* Logout - Tablet and Laptop */}
          {user && (
            <button
              type="button"
              onClick={handleLogout}
              className="hidden items-center justify-center gap-2 rounded-full border border-red-100 px-5 py-3 text-sm font-semibold text-red-500 transition hover:border-red-200 hover:bg-red-50 md:flex"
            >
              <LogOut size={17} />
              Logout
            </button>
          )}
        </div>
      </div>
    </header>
  )
}

export default Header
