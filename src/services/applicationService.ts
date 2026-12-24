
import type { Job } from '../types/job'
import { getDatabase, updateDatabase } from './storageService'

export interface ApplicationRecord {
  id: string
  userId: string
  jobId: string
  job: Job
  applicantName: string
  applicantEmail: string
  phone: string
  resumeLink: string
  coverLetter: string
  status: 'Pending' | 'Reviewed' | 'Shortlisted' | 'Rejected'
  appliedAt: string
}

export const getUserApplications = (
  userId: string
): ApplicationRecord[] => {
  const database = getDatabase()

  return (database.applications as unknown as ApplicationRecord[])
    .filter((application) => application.userId === userId)
    .sort(
      (a, b) =>
        new Date(b.appliedAt).getTime() -
        new Date(a.appliedAt).getTime()
    )
}

export const hasApplied = (userId: string, jobId: string): boolean => {
  return getUserApplications(userId).some(
    (application) => application.jobId === jobId
  )
}

export const submitApplication = (
  application: Omit<ApplicationRecord, 'id' | 'appliedAt' | 'status'>
): ApplicationRecord => {
  if (hasApplied(application.userId, application.jobId)) {
    throw new Error('You have already applied for this job.')
  }

  const newApplication: ApplicationRecord = {
    ...application,
    id: crypto.randomUUID(),
    status: 'Pending',
    appliedAt: new Date().toISOString(),
  }

  updateDatabase((database) => ({
    ...database,
    applications: [...database.applications, newApplication],
  }))

  return newApplication
}
