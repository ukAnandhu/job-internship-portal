
import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import {
  Search,
  SlidersHorizontal,
  X,
  ArrowDownWideNarrow,
  BriefcaseBusiness,
  MapPin,
} from 'lucide-react'

import { jobs } from '../../data/jobs'
import JobCard from '../../components/jobs/JobCard'
import { useSavedJobs } from '../../context/SavedJobsContext'

type SortOption =
  | 'latest'
  | 'salary-high'
  | 'salary-low'
  | 'title'
  | 'company'

const JobsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams()

  const { toggleSavedJob, isSaved } = useSavedJobs()

  // Read filters from URL
  const keyword = searchParams.get('q') || ''
  const location = searchParams.get('location') || ''
  const company = searchParams.get('company') || 'Company'
  const experience = searchParams.get('experience') || 'Experience'
  const salary = searchParams.get('salary') || 'Salary'
  const jobType = searchParams.get('type') || 'Job type'
  const sort = (searchParams.get('sort') || 'latest') as SortOption

  // Update one URL parameter without removing the others
  const updateParam = (key: string, value: string) => {
    setSearchParams((previous) => {
      const updated = new URLSearchParams(previous)

      if (value) {
        updated.set(key, value)
      } else {
        updated.delete(key)
      }

      return updated
    })
  }

  // Clear all filters and sorting
  const clearFilters = () => {
    setSearchParams({})
  }

  // Convert posted date into a sortable number
  const getPostedDays = (postedAt: string) => {
    if (postedAt.toLowerCase() === 'today') return 0

    const match = postedAt.match(/(\d+)\s+days?\s+ago/i)

    return match ? Number(match[1]) : 999
  }

  // Filter and sort jobs
  const filteredJobs = useMemo(() => {
    const searchKeyword = keyword.trim().toLowerCase()
    const searchLocation = location.trim().toLowerCase()

    const salaryRanges: Record<string, [number, number]> = {
      '0-2 LPA': [0, 2],
      '2-4 LPA': [2, 4],
      '4-6 LPA': [4, 6],
      '6-10 LPA': [6, 10],
      '10+ LPA': [10, Infinity],
    }

    const selectedRange = salaryRanges[salary]

    const filtered = jobs.filter((job) => {
      const searchableText = [
        job.title,
        job.company,
        job.description,
        ...job.skills,
      ]
        .join(' ')
        .toLowerCase()

      const matchesKeyword =
        !searchKeyword ||
        searchableText.includes(searchKeyword)

      const matchesLocation =
        !searchLocation ||
        job.location.toLowerCase().includes(searchLocation)

      const matchesCompany =
        company === 'Company' ||
        job.companyType.toLowerCase() === company.toLowerCase()

      const matchesExperience =
        experience === 'Experience' ||
        (
          experience === '0-1 Years'
            ? ['Fresher', '0-1 Years'].includes(job.experience)
            : job.experience === experience
        )

      const matchesSalary =
        !selectedRange ||
        (
          job.salaryMin >= selectedRange[0] &&
          job.salaryMin <= selectedRange[1]
        )

      const matchesType =
        jobType === 'Job type' ||
        (
          jobType === 'Remote'
            ? (
                job.location.toLowerCase() === 'remote' ||
                job.type.toLowerCase() === 'remote'
              )
            : job.type.toLowerCase() === jobType.toLowerCase()
        )

      return (
        matchesKeyword &&
        matchesLocation &&
        matchesCompany &&
        matchesExperience &&
        matchesSalary &&
        matchesType
      )
    })

    // Sorting
    switch (sort) {
      case 'salary-high':
        filtered.sort((a, b) => b.salaryMin - a.salaryMin)
        break

      case 'salary-low':
        filtered.sort((a, b) => a.salaryMin - b.salaryMin)
        break

      case 'title':
        filtered.sort((a, b) => a.title.localeCompare(b.title))
        break

      case 'company':
        filtered.sort((a, b) => a.company.localeCompare(b.company))
        break

      case 'latest':
      default:
        filtered.sort(
          (a, b) =>
            getPostedDays(a.postedAt) - getPostedDays(b.postedAt)
        )
        break
    }

    return filtered
  }, [
    keyword,
    location,
    company,
    experience,
    salary,
    jobType,
    sort,
  ])

  const hasFilters =
    Boolean(keyword || location) ||
    company !== 'Company' ||
    experience !== 'Experience' ||
    salary !== 'Salary' ||
    jobType !== 'Job type'

  return (
    <div className="space-y-6">

      {/* Page Heading */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Find Your Next Opportunity
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Discover jobs and internships that match your skills.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start rounded-xl bg-indigo-50 px-4 py-3 text-sm font-semibold text-indigo-700">
          <BriefcaseBusiness size={18} />
          {filteredJobs.length} Opportunities Found
        </div>
      </section>

      {/* Search Summary */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">

        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
              <Search size={20} />
            </div>

            <div>
              <p className="font-semibold text-slate-900">
                {filteredJobs.length} jobs found
              </p>

              <p className="text-xs text-slate-500">
                Out of {jobs.length} available opportunities
              </p>
            </div>
          </div>

          {/* Sorting */}
          <div className="flex items-center gap-2">
            <ArrowDownWideNarrow
              size={18}
              className="text-slate-400"
            />

            <label
              htmlFor="job-sort"
              className="whitespace-nowrap text-sm text-slate-500"
            >
              Sort by:
            </label>

            <select
              id="job-sort"
              value={sort}
              onChange={(e) => updateParam('sort', e.target.value)}
              className="max-w-[190px] rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 outline-none focus:border-indigo-500"
            >
              <option value="latest">Latest Jobs</option>
              <option value="salary-high">Highest Salary</option>
              <option value="salary-low">Lowest Salary</option>
              <option value="title">Job Title A-Z</option>
              <option value="company">Company A-Z</option>
            </select>
          </div>
        </div>

        {/* Active Filters */}
        {hasFilters && (
          <div className="mt-5 border-t border-slate-100 pt-4">
            <div className="flex flex-wrap items-center gap-2">

              <span className="mr-1 text-xs font-semibold text-slate-500">
                Active filters:
              </span>

              {keyword && (
                <button
                  type="button"
                  onClick={() => updateParam('q', '')}
                  className="flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1.5 text-xs font-medium text-indigo-700"
                >
                  {keyword}
                  <X size={13} />
                </button>
              )}

              {location && (
                <button
                  type="button"
                  onClick={() => updateParam('location', '')}
                  className="flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1.5 text-xs font-medium text-indigo-700"
                >
                  <MapPin size={12} />
                  {location}
                  <X size={13} />
                </button>
              )}

              {company !== 'Company' && (
                <button
                  type="button"
                  onClick={() => updateParam('company', '')}
                  className="flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1.5 text-xs font-medium text-indigo-700"
                >
                  {company}
                  <X size={13} />
                </button>
              )}

              {experience !== 'Experience' && (
                <button
                  type="button"
                  onClick={() => updateParam('experience', '')}
                  className="flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1.5 text-xs font-medium text-indigo-700"
                >
                  {experience}
                  <X size={13} />
                </button>
              )}

              {salary !== 'Salary' && (
                <button
                  type="button"
                  onClick={() => updateParam('salary', '')}
                  className="flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1.5 text-xs font-medium text-indigo-700"
                >
                  {salary}
                  <X size={13} />
                </button>
              )}

              {jobType !== 'Job type' && (
                <button
                  type="button"
                  onClick={() => updateParam('type', '')}
                  className="flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1.5 text-xs font-medium text-indigo-700"
                >
                  {jobType}
                  <X size={13} />
                </button>
              )}

              <button
                type="button"
                onClick={clearFilters}
                className="ml-1 text-xs font-semibold text-red-500 hover:text-red-700"
              >
                Clear all
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Job Listings */}
      {filteredJobs.length > 0 ? (
        <section className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredJobs.map((job) => (
            <JobCard
              key={job.id}
              job={job}
              isSaved={isSaved(job.id)}
              onToggleSave={toggleSavedJob}
            />
          ))}
        </section>
      ) : (
        <section className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">

          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-indigo-50 text-indigo-600">
            <Search size={28} />
          </div>

          <h3 className="mt-5 text-lg font-bold text-slate-900">
            No opportunities found
          </h3>

          <p className="mt-2 text-sm text-slate-500">
            We couldn't find jobs matching your current search.
            Try different keywords or remove some filters.
          </p>

          <button
            type="button"
            onClick={clearFilters}
            className="mt-5 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
          >
            Clear all filters
          </button>
        </section>
      )}
    </div>
  )
}

export default JobsPage
