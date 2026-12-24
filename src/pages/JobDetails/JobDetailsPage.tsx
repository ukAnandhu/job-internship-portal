
import { useNavigate, useParams, Navigate } from 'react-router-dom'
import {
  ArrowLeft,
  MapPin,
  BriefcaseBusiness,
  IndianRupee,
  Clock,
  Bookmark,
  Building2,
  CheckCircle2,
  ArrowUpRight,
  Send,
} from 'lucide-react'

import { jobs } from '../../data/jobs'
import { useSavedJobs } from '../../context/SavedJobsContext'

const JobDetailsPage = () => {
  const { jobId } = useParams()
  const navigate = useNavigate()

  const job = jobs.find((item) => item.id === jobId)

  const { isSaved, toggleSavedJob } = useSavedJobs()

  if (!job) {
    return <Navigate to="/jobs" replace />
  }

  const responsibilities = job.responsibilities ?? [
    `Work on projects related to ${job.title}.`,
    'Develop and maintain application features.',
    'Collaborate with team members.',
    'Write clean and maintainable code.',
  ]

  const requirements = job.requirements ?? [
    `Knowledge of ${job.skills.slice(0, 3).join(', ')}.`,
    'Good problem-solving skills.',
    'Understanding of development fundamentals.',
    'Willingness to learn new technologies.',
  ]

  const benefits = job.benefits ?? [
    'Professional development opportunities.',
    'Collaborative working environment.',
    'Career growth opportunities.',
  ]

  return (
    <div className="mx-auto max-w-6xl space-y-6">

      {/* Back Button */}
      <button
        type="button"
        onClick={() => navigate('/jobs')}
        className="flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-indigo-600"
      >
        <ArrowLeft size={18} />
        Back to Jobs
      </button>

      {/* Job Header */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">

        <div className="flex flex-col justify-between gap-6 md:flex-row">

          <div className="flex items-start gap-4">
            <div
              className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl text-xl font-bold ${job.logoColor}`}
            >
              {job.logo}
            </div>

            <div>
              <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
                {job.title}
              </h1>

              <p className="mt-2 font-semibold text-slate-600">
                {job.company}
              </p>

              <div className="mt-3 flex flex-wrap gap-3 text-sm text-slate-500">
                <span className="flex items-center gap-1.5">
                  <MapPin size={16} />
                  {job.location}
                </span>

                <span className="flex items-center gap-1.5">
                  <BriefcaseBusiness size={16} />
                  {job.experience}
                </span>

                <span className="flex items-center gap-1.5">
                  <Clock size={16} />
                  {job.postedAt}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-start gap-3">
            <button
              type="button"
              onClick={() => toggleSavedJob(job)}
              className={`flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold transition ${
                isSaved(job.id)
                  ? 'border-indigo-200 bg-indigo-50 text-indigo-700'
                  : 'border-slate-200 text-slate-600 hover:border-indigo-300 hover:text-indigo-600'
              }`}
            >
              <Bookmark
                size={18}
                fill={isSaved(job.id) ? 'currentColor' : 'none'}
              />

              {isSaved(job.id) ? 'Saved' : 'Save Job'}
            </button>

            <button
              type="button"
              onClick={() => navigate(`/jobs/${job.id}/apply`)}
              className="flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
            >
              <Send size={17} />
              Apply Now
            </button>
          </div>
        </div>

        <div className="mt-7 flex flex-wrap gap-2 border-t border-slate-100 pt-6">
          <span className="rounded-full bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-700">
            {job.type}
          </span>

          <span className="rounded-full bg-slate-100 px-4 py-2 text-sm font-medium text-slate-600">
            {job.experience}
          </span>

          <span className="rounded-full bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700">
            {job.salary}
          </span>
        </div>
      </section>

      {/* Main Content */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">

        {/* Left Content */}
        <div className="space-y-6 lg:col-span-2">

          {/* Description */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900">
              Job Description
            </h2>

            <p className="mt-4 text-sm leading-7 text-slate-600">
              {job.description}
            </p>
          </section>

          {/* Responsibilities */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900">
              Key Responsibilities
            </h2>

            <div className="mt-5 space-y-4">
              {responsibilities.map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle2
                    size={19}
                    className="mt-0.5 shrink-0 text-indigo-600"
                  />

                  <p className="text-sm leading-6 text-slate-600">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Requirements */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900">
              Requirements & Qualifications
            </h2>

            <div className="mt-5 space-y-4">
              {requirements.map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle2
                    size={19}
                    className="mt-0.5 shrink-0 text-emerald-600"
                  />

                  <p className="text-sm leading-6 text-slate-600">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Skills */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900">
              Required Skills
            </h2>

            <div className="mt-5 flex flex-wrap gap-3">
              {job.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-lg border border-indigo-100 bg-indigo-50 px-4 py-2 text-sm font-medium text-indigo-700"
                >
                  {skill}
                </span>
              ))}
            </div>
          </section>

          {/* Benefits */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900">
              Benefits & Perks
            </h2>

            <div className="mt-5 space-y-3">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle2
                    size={18}
                    className="text-emerald-600"
                  />

                  <p className="text-sm text-slate-600">
                    {benefit}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right Sidebar */}
        <aside className="space-y-6">

          {/* Job Overview */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900">
              Job Overview
            </h2>

            <div className="mt-5 space-y-5">

              <div className="flex items-start gap-3">
                <BriefcaseBusiness size={19} className="text-indigo-600" />
                <div>
                  <p className="text-xs text-slate-400">Job Type</p>
                  <p className="mt-1 text-sm font-semibold text-slate-800">
                    {job.type}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <IndianRupee size={19} className="text-indigo-600" />
                <div>
                  <p className="text-xs text-slate-400">Salary</p>
                  <p className="mt-1 text-sm font-semibold text-slate-800">
                    {job.salary}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin size={19} className="text-indigo-600" />
                <div>
                  <p className="text-xs text-slate-400">Location</p>
                  <p className="mt-1 text-sm font-semibold text-slate-800">
                    {job.location}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock size={19} className="text-indigo-600" />
                <div>
                  <p className="text-xs text-slate-400">Experience</p>
                  <p className="mt-1 text-sm font-semibold text-slate-800">
                    {job.experience}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Company Information */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-3">
              <div className={`flex h-12 w-12 items-center justify-center rounded-xl font-bold ${job.logoColor}`}>
                <Building2 size={22} />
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

            <p className="mt-5 text-sm leading-7 text-slate-600">
              {job.aboutCompany ||
                `${job.company} is a sample company listing on CareerHub.`}
            </p>

            <div className="mt-5 border-t border-slate-100 pt-4">
              <p className="text-xs text-slate-400">
                Opportunity posted
              </p>

              <p className="mt-1 text-sm font-semibold text-slate-700">
                {job.postedAt}
              </p>
            </div>
          </section>

          {/* Apply CTA */}
          <section className="rounded-2xl bg-indigo-600 p-6 text-white shadow-lg shadow-indigo-100">
            <h3 className="text-lg font-bold">
              Interested in this opportunity?
            </h3>

            <p className="mt-2 text-sm leading-6 text-indigo-100">
              Take the next step towards your career goals.
            </p>

            <button
              type="button"
              onClick={() => navigate(`/jobs/${job.id}/apply`)}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-bold text-indigo-700 transition hover:bg-indigo-50"
            >
              Apply Now
              <ArrowUpRight size={18} />
            </button>
          </section>
        </aside>
      </div>
    </div>
  )
}

export default JobDetailsPage
