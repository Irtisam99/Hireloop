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
  applicants?: number
  status?: "Active" | "Expired"
}

export type JobListing = NewJob & {
  _id: string
  postedAgo: string
}
