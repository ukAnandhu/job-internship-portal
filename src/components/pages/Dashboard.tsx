
import {
  BriefcaseBusiness,
  Bookmark,
  FileCheck,
  Clock,
  ArrowUpRight,
  MapPin,
  Building2,
  ChevronRight,
  Eye,
  CalendarDays,
} from 'lucide-react'

import { useNavigate } from 'react-router-dom'

import { jobs } from '../../data/jobs'
import { useAuth } from '../../context/AuthContext'
import { useSavedJobs } from '../../context/SavedJobsContext'

import {
  getUserApplications,
  type ApplicationRecord,
} from '../../services/applicationService'

const Dashboard = () => {
  const navigate = useNavigate()

  const { user } = useAuth()
  const { savedJobs } = useSavedJobs()

  // Get applications belonging to the logged-in user
  const applications: ApplicationRecord[] = user
    ? getUserApplications(user.id)
    : []

  // Recently applied jobs
  const recentApplications = applications.slice(0, 4)

  // Pending applications
  const pendingApplications = applications.filter(
    (application) => application.status === 'Pending'
  ).length

  // Recommended jobs
  const recommendedJobs = jobs.slice(0, 6)

  // Dashboard statistics
  const stats = [
    {
      title: 'Available Jobs',
      value: jobs.length.toString(),
      description: 'Opportunities available',
      icon: BriefcaseBusiness,
      color: 'bg-blue-50 text-blue-600',
    },
    {
      title: 'Saved Jobs',
      value: savedJobs.length.toString(),
      description: 'Jobs bookmarked',
      icon: Bookmark,
      color: 'bg-purple-50 text-purple-600',
    },
    {
      title: 'Applications',
      value: applications.length.toString(),
      description: 'Total applications',
      icon: FileCheck,
      color: 'bg-emerald-50 text-emerald-600',
    },
    {
      title: 'Pending',
      value: pendingApplications.toString(),
      description: 'Awaiting response',
      icon: Clock,
      color: 'bg-orange-50 text-orange-600',
    },
  ]

  const firstName = user?.name?.split(' ')[0] || 'User'

  const statusStyles: Record<ApplicationRecord['status'], string> = {
    Pending: 'bg-amber-50 text-amber-700',
    Reviewed: 'bg-blue-50 text-blue-700',
    Shortlisted: 'bg-emerald-50 text-emerald-700',
    Rejected: 'bg-red-50 text-red-700',
  }

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    })
  }

  return (
    <div className="space-y-8">

      {/* Welcome Section */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            Good morning, {firstName}! 👋
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Find your next opportunity and take your career forward.
          </p>
        </div>

        <button
          type="button"
          onClick={() => navigate('/jobs')}
          className="flex w-fit items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
        >
          Explore Jobs
          <ArrowUpRight size={17} />
        </button>
      </section>

      {/* Statistics */}
      <section>
        <div className="mb-4">
          <h3 className="text-lg font-bold text-slate-900">
            Overview
          </h3>

          <p className="text-sm text-slate-500">
            Your career activity at a glance.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon

            return (
              <div
                key={stat.title}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <div className={`rounded-xl p-3 ${stat.color}`}>
                    <Icon size={22} />
                  </div>

                  <ArrowUpRight
                    size={18}
                    className="text-slate-300"
                  />
                </div>

                <h3 className="mt-5 text-2xl font-bold text-slate-900">
                  {stat.value}
                </h3>

                <p className="mt-1 text-sm font-medium text-slate-700">
                  {stat.title}
                </p>

                <p className="mt-1 text-xs text-slate-400">
                  {stat.description}
                </p>
              </div>
            )
          })}
        </div>
      </section>

      {/* Recommended Opportunities */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-slate-900">
              Recommended Opportunities
            </h3>

            <p className="text-sm text-slate-500">
              Latest opportunities you might like.
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate('/jobs')}
            className="flex items-center gap-1 text-sm font-semibold text-indigo-600 hover:text-indigo-700"
          >
            View all
            <ChevronRight size={17} />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 xl:grid-cols-3">
          {recommendedJobs.map((job) => (
            <div
              key={job.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="flex items-start justify-between">
                <div className={`rounded-xl p-3 ${job.logoColor}`}>
                  <span className="text-sm font-bold">
                    {job.logo}
                  </span>
                </div>

                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                  {job.type}
                </span>
              </div>

              <h4 className="mt-5 text-base font-bold text-slate-900">
                {job.title}
              </h4>

              <p className="mt-1 text-sm text-slate-500">
                {job.company}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-slate-500">
                <span className="flex items-center gap-1">
                  <MapPin size={15} />
                  {job.location}
                </span>

                <span className="flex items-center gap-1">
                  <Building2 size={15} />
                  {job.experience}
                </span>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {job.skills.slice(0, 3).map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md bg-indigo-50 px-2 py-1 text-xs text-indigo-700"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                <span className="text-sm font-semibold text-slate-800">
                  ₹{job.salary}
                </span>

                <button
                  type="button"
                  onClick={() => navigate(`/jobs/${job.id}`)}
                  className="flex items-center gap-2 rounded-lg bg-indigo-50 px-3 py-2 text-xs font-semibold text-indigo-700 transition hover:bg-indigo-100"
                >
                  <Eye size={15} />
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Recent Applications */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-slate-900">
              Recent Applications
            </h3>

            <p className="text-sm text-slate-500">
              Keep track of your latest applications.
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate('/applications')}
            className="flex items-center gap-1 text-sm font-semibold text-indigo-600 hover:text-indigo-700"
          >
            View all
            <ChevronRight size={17} />
          </button>
        </div>

        {recentApplications.length > 0 ? (
          <div className="space-y-3">
            {recentApplications.map((application) => (
              <div
                key={application.id}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center"
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl font-bold ${application.job.logoColor}`}
                  >
                    {application.job.logo}
                  </div>

                  <div>
                    <h4 className="font-bold text-slate-900">
                      {application.job.title}
                    </h4>

                    <p className="mt-1 text-sm text-slate-500">
                      {application.job.company}
                    </p>

                    <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-slate-400">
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

                <div className="flex items-center justify-between gap-3 sm:justify-end">
                  <span
                    className={`rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyles[application.status]}`}
                  >
                    {application.status}
                  </span>

                  <button
                    type="button"
                    onClick={() => navigate('/applications')}
                    className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:border-indigo-300 hover:text-indigo-600"
                  >
                    View
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
            <FileCheck
              size={35}
              className="mx-auto text-slate-300"
            />

            <h4 className="mt-3 text-sm font-semibold text-slate-700">
              No applications yet
            </h4>

            <p className="mt-1 text-xs text-slate-400">
              Your recently applied jobs will appear here.
            </p>

            <button
              type="button"
              onClick={() => navigate('/jobs')}
              className="mt-4 rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-indigo-700"
            >
              Explore Jobs
            </button>
          </div>
        )}
      </section>

    </div>
  )
}

export default Dashboard
