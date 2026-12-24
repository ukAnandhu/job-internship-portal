
import { useNavigate } from 'react-router-dom'
import {
  BriefcaseBusiness,
  CalendarDays,
  MapPin,
  ArrowUpRight,
  FileText,
} from 'lucide-react'

import { useAuth } from '../../context/AuthContext'
import {
  getUserApplications,
  type ApplicationRecord,
} from '../../services/applicationService'

const statusStyles: Record<string, string> = {
  Pending: 'bg-amber-100 text-amber-700',
  Reviewed: 'bg-blue-100 text-blue-700',
  Shortlisted: 'bg-green-100 text-green-700',
  Rejected: 'bg-red-100 text-red-700',
}

const ApplicationsPage = () => {
  const navigate = useNavigate()
  const { user } = useAuth()

  const applications: ApplicationRecord[] = user
    ? getUserApplications(user.id)
    : []

  const formatDate = (date: string) =>
    new Date(date).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    })

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          My Applications
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Track the jobs you have applied for.
        </p>
      </div>

      <div className="rounded-xl border border-gray-200 bg-white p-5">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">
              Applied Jobs
            </h2>
            <p className="text-sm text-gray-500">
              {applications.length} application(s)
            </p>
          </div>

          <BriefcaseBusiness className="text-blue-600" size={24} />
        </div>

        {applications.length === 0 ? (
          <div className="py-12 text-center">
            <FileText className="mx-auto mb-3 text-gray-300" size={44} />
            <h3 className="font-semibold text-gray-800">
              No applications yet
            </h3>
            <p className="mt-1 text-sm text-gray-500">
              Explore available opportunities and apply for a job.
            </p>
            <button
              onClick={() => navigate('/jobs')}
              className="mt-5 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
            >
              Explore Jobs
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {applications.map((application) => (
              <div
                key={application.id}
                className="rounded-xl border border-gray-200 p-4 transition hover:border-blue-200"
              >
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  <div className="flex gap-3">
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-lg text-lg font-bold ${application.job.logoColor}`}
                    >
                      {application.job.logo}
                    </div>

                    <div>
                      <h3 className="font-semibold text-gray-900">
                        {application.job.title}
                      </h3>
                      <p className="text-sm text-gray-600">
                        {application.job.company}
                      </p>

                      <div className="mt-2 flex flex-wrap gap-3 text-xs text-gray-500">
                        <span className="flex items-center gap-1">
                          <MapPin size={13} />
                          {application.job.location}
                        </span>

                        <span className="flex items-center gap-1">
                          <CalendarDays size={13} />
                          Applied {formatDate(application.appliedAt)}
                        </span>
                      </div>
                    </div>
                  </div>

                  <span
                    className={`w-fit rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[application.status] ?? 'bg-gray-100 text-gray-600'}`}
                  >
                    {application.status}
                  </span>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-4">
                  <p className="text-xs text-gray-500">
                    {application.job.type}
                  </p>

                  <div className="flex flex-wrap gap-3">
                    {application.resumeLink && (
                      <a
                        href={application.resumeLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 text-sm font-medium text-gray-600 hover:text-blue-600"
                      >
                        Resume <ArrowUpRight size={14} />
                      </a>
                    )}

                    <button
                      onClick={() =>
                        navigate(`/jobs/${application.jobId}`)
                      }
                      className="text-sm font-semibold text-blue-600 hover:text-blue-700"
                    >
                      View Job
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default ApplicationsPage
