
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react'

import type { Job } from '../types/job'
import { useAuth } from './AuthContext'
import {
  getDatabase,
  updateDatabase,
} from '../services/storageService'

interface SavedJobRecord {
  userId: string
  jobId: string
  job: Job
  savedAt: string
}

interface SavedJobsContextType {
  savedJobs: Job[]
  toggleSavedJob: (job: Job) => void
  isSaved: (jobId: string) => boolean
}

const SavedJobsContext =
  createContext<SavedJobsContextType | undefined>(undefined)

interface SavedJobsProviderProps {
  children: ReactNode
}

export const SavedJobsProvider = ({
  children,
}: SavedJobsProviderProps) => {
  const { user, loading } = useAuth()

  const [savedJobs, setSavedJobs] = useState<Job[]>([])

  // Load saved jobs belonging only to the logged-in user
  useEffect(() => {
    if (loading) return

    if (!user) {
      setSavedJobs([])
      return
    }

    try {
      const database = getDatabase()

      const userSavedJobs = (
        database.savedJobs as unknown as SavedJobRecord[]
      )
        .filter((item) => item.userId === user.id)
        .map((item) => item.job)

      setSavedJobs(userSavedJobs)
    } catch (error) {
      console.error('Unable to load saved jobs:', error)
      setSavedJobs([])
    }
  }, [user, loading])

  // Save or remove a job for the current user
  const toggleSavedJob = (job: Job) => {
    if (!user) {
      return
    }

    const updatedDatabase = updateDatabase((database) => {
      const records = database.savedJobs as unknown as SavedJobRecord[]

      const alreadySaved = records.some(
        (item) =>
          item.userId === user.id &&
          item.jobId === job.id
      )

      let updatedRecords: SavedJobRecord[]

      if (alreadySaved) {
        updatedRecords = records.filter(
          (item) =>
            !(
              item.userId === user.id &&
              item.jobId === job.id
            )
        )
      } else {
        updatedRecords = [
          ...records,
          {
            userId: user.id,
            jobId: job.id,
            job,
            savedAt: new Date().toISOString(),
          },
        ]
      }

      return {
        ...database,
        savedJobs: updatedRecords,
      }
    })

    const records = updatedDatabase.savedJobs as unknown as SavedJobRecord[]

    setSavedJobs(
      records
        .filter((item) => item.userId === user.id)
        .map((item) => item.job)
    )
  }

  const isSaved = (jobId: string) => {
    return savedJobs.some((job) => job.id === jobId)
  }

  return (
    <SavedJobsContext.Provider
      value={{
        savedJobs,
        toggleSavedJob,
        isSaved,
      }}
    >
      {children}
    </SavedJobsContext.Provider>
  )
}

export const useSavedJobs = () => {
  const context = useContext(SavedJobsContext)

  if (!context) {
    throw new Error(
      'useSavedJobs must be used inside SavedJobsProvider'
    )
  }

  return context
}
