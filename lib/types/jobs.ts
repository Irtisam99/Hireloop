export type NewJob = {
  _id?: string
  title: string
  company: string
  category: string
  jobType: string
  isRemote: boolean
  location: string
  deadline: string
  minSalary: number
  maxSalary: number
  salaryFrequency: string
  responsibilities: string
  requirements: string
  description?: string
  experience?: string
  skills?: string[]
  benefits?: string[]
  companySize?: string
  industry?: string
  companyWebsite?: string
  isVerifiedEmployer?: boolean
  applicants?: number
  status?: "Active" | "Expired"
}

export type JobListing = NewJob & {
  _id: string
  postedAgo: string
}
