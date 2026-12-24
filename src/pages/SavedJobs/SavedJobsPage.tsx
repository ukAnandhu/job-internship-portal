
import { Bookmark, Search } from 'lucide-react'

import JobCard from '../../components/jobs/JobCard'
import { useSavedJobs } from '../../context/SavedJobsContext'

const SavedJobsPage = () => {
  const { savedJobs, toggleSavedJob, isSaved } = useSavedJobs()

  return (
    <div className="space-y-6">

      <section>
        <h1 className="text-2xl font-bold text-slate-900">
          Saved Jobs
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          Keep your favourite opportunities in one place.
        </p>
      </section>

      <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4">
        <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
          <Bookmark size={22} />
        </div>

        <div>
          <p className="text-xl font-bold text-slate-900">
            {savedJobs.length}
          </p>
          <p className="text-sm text-slate-500">
            Saved opportunities
          </p>
        </div>
      </div>

      {savedJobs.length > 0 ? (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {savedJobs.map((job) => (
            <JobCard
              key={job.id}
              job={job}
              isSaved={isSaved(job.id)}
              onToggleSave={toggleSavedJob}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-indigo-50 text-indigo-600">
            <Search size={28} />
          </div>

          <h3 className="mt-5 text-lg font-bold text-slate-900">
            No saved jobs yet
          </h3>

          <p className="mt-2 text-sm text-slate-500">
            Explore opportunities and bookmark the jobs you like.
          </p>
        </div>
      )}
    </div>
  )
}

export default SavedJobsPage
