
import {
  MapPin,
  BriefcaseBusiness,
  Clock,
  Bookmark,
  IndianRupee,
  ArrowUpRight,
} from 'lucide-react'

import { useNavigate } from 'react-router-dom'
import type { Job } from '../../types/job'

interface JobCardProps {
  job: Job
  isSaved: boolean
  onToggleSave: (job: Job) => void
}

const JobCard = ({
  job,
  isSaved,
  onToggleSave,
}: JobCardProps) => {

  // Hooks must be called inside the component
  const navigate = useNavigate()

  const handleViewDetails = () => {
    navigate(`/jobs/${job.id}`)
  }

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg">

      {/* Company */}
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div
            className={`flex h-12 w-12 items-center justify-center rounded-xl text-sm font-bold ${job.logoColor}`}
          >
            {job.logo}
          </div>

          <div>
            <h3 className="font-bold text-slate-900">
              {job.company}
            </h3>

            <p className="text-xs text-slate-500">
              {job.companyType}
            </p>
          </div>
        </div>

        {/* Save Job */}
        <button
          type="button"
          onClick={() => onToggleSave(job)}
          aria-label={isSaved ? 'Remove saved job' : 'Save job'}
          className={`rounded-xl border p-2.5 transition ${
            isSaved
              ? 'border-indigo-200 bg-indigo-50 text-indigo-600'
              : 'border-slate-200 text-slate-400 hover:border-indigo-200 hover:text-indigo-600'
          }`}
        >
          <Bookmark
            size={19}
            fill={isSaved ? 'currentColor' : 'none'}
          />
        </button>
      </div>

      {/* Job Title */}
      <div className="mt-5">
        <h2 className="text-lg font-bold text-slate-900">
          {job.title}
        </h2>

        <div className="mt-3 flex flex-wrap gap-2">
          <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-600">
            {job.type}
          </span>

          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
            {job.experience}
          </span>
        </div>
      </div>

      {/* Description */}
      <p className="mt-4 line-clamp-2 text-sm leading-6 text-slate-500">
        {job.description}
      </p>

      {/* Skills */}
      <div className="mt-4 flex flex-wrap gap-2">
        {job.skills.slice(0, 3).map((skill) => (
          <span
            key={skill}
            className="rounded-md bg-slate-50 px-2.5 py-1 text-xs text-slate-600"
          >
            {skill}
          </span>
        ))}

        {job.skills.length > 3 && (
          <span className="rounded-md bg-slate-50 px-2.5 py-1 text-xs text-slate-500">
            +{job.skills.length - 3}
          </span>
        )}
      </div>

      {/* Job Information */}
      <div className="mt-5 space-y-3 border-t border-slate-100 pt-4">

        <div className="flex items-center gap-2 text-sm text-slate-500">
          <MapPin size={16} />
          {job.location}
        </div>

        <div className="flex items-center gap-2 text-sm text-slate-500">
          <BriefcaseBusiness size={16} />
          {job.experience}
        </div>

        <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
          <IndianRupee size={16} />
          {job.salary}
        </div>

      </div>

      {/* Footer */}
      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">

        <div className="flex items-center gap-1.5 text-xs text-slate-400">
          <Clock size={14} />
          {job.postedAt}
        </div>

        <button
          type="button"
          onClick={handleViewDetails}
          className="flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
        >
          View Details
          <ArrowUpRight size={16} />
        </button>

      </div>
    </article>
  )
}

export default JobCard
