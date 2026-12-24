import initialDatabase from '../database/db.json'

export interface Database {
  users: Record<string, unknown>[]
  jobs: Record<string, unknown>[]
  savedJobs: Record<string, unknown>[]
  applications: Record<string, unknown>[]
}

const STORAGE_KEY = 'careerhub_database'

export const getDatabase = (): Database => {
  try {
    const storedData = localStorage.getItem(STORAGE_KEY)

    if (storedData) {
      return JSON.parse(storedData) as Database
    }

    const initialData = initialDatabase as Database

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(initialData)
    )

    return initialData
  } catch (error) {
    console.error('Unable to read CareerHub data:', error)
    return initialDatabase as Database
  }
}

export const saveDatabase = (database: Database): void => {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(database)
    )
  } catch (error) {
    console.error('Unable to save CareerHub data:', error)
    throw new Error('Could not save CareerHub data.')
  }
}

export const updateDatabase = (
  updater: (database: Database) => Database
): Database => {
  const currentDatabase = getDatabase()
  const updatedDatabase = updater(currentDatabase)

  saveDatabase(updatedDatabase)

  return updatedDatabase
}