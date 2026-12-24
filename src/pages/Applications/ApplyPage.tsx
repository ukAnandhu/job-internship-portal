
import { useState, type FormEvent } from 'react'
import { useNavigate, useParams, Navigate } from 'react-router-dom'

import {
  ArrowLeft,
  Send,
  FileCheck,
  User,
  Mail,
  Phone,
  FileText,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react'

import { jobs } from '../../data/jobs'
import { useAuth } from '../../context/AuthContext'

import {
  hasApplied,
  submitApplication,
} from '../../services/applicationService'

const ApplyPage = () => {
  const { jobId } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()

  const job = jobs.find((item) => item.id === jobId)

  const [phone, setPhone] = useState('')
  const [resumeLink, setResumeLink] = useState('')
  const [coverLetter, setCoverLetter] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  if (!job) {
    return <Navigate to="/jobs" replace />
  }

  if (!user) {
    return <Navigate to="/login" replace />
  }

  const alreadyApplied = hasApplied(user.id, job.id)

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError('')

    if (alreadyApplied) {
      setError('You have already applied for this job.')
      return
    }

    const cleanPhone = phone.trim()
    const cleanResume = resumeLink.trim()

    if (!/^[0-9+\-\s()]{10,15}$/.test(cleanPhone)) {
      setError('Please enter a valid phone number.')
      return
    }

    try {
      setSubmitting(true)

      submitApplication({
        userId: user.id,
        jobId: job.id,
        job,
        applicantName: user.name,
        applicantEmail: user.email,
        phone: cleanPhone,
        resumeLink: cleanResume,
        coverLetter: coverLetter.trim(),
      })

      setSuccess(true)
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to submit your application.'
      )
    } finally {
      setSubmitting(false)
    }
  }

  if (success) {
    return (
      <div className="mx-auto max-w-2xl">
        <div className="rounded-2xl border border-emerald-200 bg-white p-8 text-center shadow-sm sm:p-10">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
            <CheckCircle2 size={34} />
          </div>

          <h1 className="mt-5 text-2xl font-bold text-slate-900">
            Application Submitted!
          </h1>

          <p className="mt-3 text-sm leading-6 text-slate-500">
            Your application for <strong>{job.title}</strong> at{' '}
            <strong>{job.company}</strong> has been submitted successfully.
          </p>

          <p className="mt-2 text-sm text-emerald-600">
            You can track your application in Recently Applied.
          </p>

          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => navigate('/applications')}
              className="rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
            >
              View My Applications
            </button>

            <button
              type="button"
              onClick={() => navigate('/dashboard')}
              className="rounded-xl border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
            >
              Go to Dashboard
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">

      {/* Back Button */}
      <button
        type="button"
        onClick={() => navigate(`/jobs/${job.id}`)}
        className="flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-indigo-600"
      >
        <ArrowLeft size={18} />
        Back to Job Details
      </button>

      {/* Job Information */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-4">
          <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-xl text-lg font-bold ${job.logoColor}`}>
            {job.logo}
          </div>

          <div>
            <h1 className="text-xl font-bold text-slate-900">
              Apply for {job.title}
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              {job.company} · {job.location}
            </p>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          <span className="rounded-full bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-700">
            {job.type}
          </span>

          <span className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600">
            {job.experience}
          </span>

          <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">
            {job.salary}
          </span>
        </div>
      </section>

      {/* Already Applied Message */}
      {alreadyApplied ? (
        <section className="rounded-2xl border border-amber-200 bg-amber-50 p-6">
          <div className="flex items-start gap-3">
            <AlertCircle size={22} className="shrink-0 text-amber-600" />

            <div>
              <h2 className="font-bold text-amber-800">
                Already Applied
              </h2>

              <p className="mt-1 text-sm text-amber-700">
                You have already submitted an application for this job.
                You can check its status in Recently Applied.
              </p>

              <button
                type="button"
                onClick={() => navigate('/applications')}
                className="mt-4 rounded-lg bg-amber-600 px-4 py-2 text-sm font-semibold text-white hover:bg-amber-700"
              >
                View Applications
              </button>
            </div>
          </div>
        </section>
      ) : (
        /* Application Form */
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="mb-6">
            <h2 className="text-xl font-bold text-slate-900">
              Application Form
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Review your details and submit your application.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Applicant Name */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Full Name
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
                <User size={19} className="text-slate-400" />

                <input
                  type="text"
                  value={user.name}
                  readOnly
                  className="w-full bg-transparent text-sm text-slate-600 outline-none"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Email Address
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
                <Mail size={19} className="text-slate-400" />

                <input
                  type="email"
                  value={user.email}
                  readOnly
                  className="w-full bg-transparent text-sm text-slate-600 outline-none"
                />
              </div>
            </div>

            {/* Phone */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Phone Number <span className="text-red-500">*</span>
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-slate-200 px-4 py-3 transition focus-within:border-indigo-500">
                <Phone size={19} className="text-slate-400" />

                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Enter your phone number"
                  required
                  maxLength={15}
                  className="w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
                />
              </div>
            </div>

            {/* Resume Link */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Resume Link <span className="text-red-500">*</span>
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-slate-200 px-4 py-3 transition focus-within:border-indigo-500">
                <FileText size={19} className="text-slate-400" />

                <input
                  type="url"
                  value={resumeLink}
                  onChange={(e) => setResumeLink(e.target.value)}
                  placeholder="https://your-resume-link.com"
                  required
                  className="w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
                />
              </div>

              <p className="mt-2 text-xs text-slate-400">
                Add a shareable Google Drive, portfolio or resume URL.
              </p>
            </div>

            {/* Cover Letter */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Cover Letter
              </label>

              <textarea
                value={coverLetter}
                onChange={(e) => setCoverLetter(e.target.value)}
                placeholder="Tell the employer why you are suitable for this opportunity..."
                rows={5}
                className="w-full resize-y rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-indigo-500"
              />
            </div>

            {/* Error */}
            {error && (
              <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
                <AlertCircle size={18} className="shrink-0" />
                {error}
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={submitting}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Send size={18} />
              {submitting ? 'Submitting...' : 'Submit Application'}
            </button>

            <p className="text-center text-xs text-slate-400">
              Please make sure your contact details and resume link are correct.
            </p>
          </form>
        </section>
      )}
    </div>
  )
}

export default ApplyPage
