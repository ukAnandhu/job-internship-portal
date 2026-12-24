
export interface Job {
  id: string
  title: string
  company: string
  companyType: string
  location: string
  type: string
  experience: string
  salary: string
  salaryMin: number
  description: string
  skills: string[]
  postedAt: string
  logo: string
  logoColor: string

  responsibilities?: string[]
  requirements?: string[]
  benefits?: string[]
  aboutCompany?: string
}
