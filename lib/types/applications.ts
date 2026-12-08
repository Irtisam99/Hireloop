export type ApplicationStatus =
  | "Applied"
  | "Review"
  | "Shortlisted"
  | "Interview"
  | "Offered"
  | "Rejected"

export type JobApplication = {
  _id?: string
  jobId: string
  userId: string
  applicantName?: string
  email: string
  jobTitle: string
  companyName: string
  minSalary: number
  maxSalary: number
  salaryFrequency: string
  deadline: string
  jobType?: string
  location?: string
  workMode?: "Remote" | "Hybrid" | "On-site"
  status: ApplicationStatus
  appliedAt: string
  updatedAt?: string
  isArchived: boolean
  resumeUrl?: string
  coverLetter?: string
}

export type CreateJobApplicationInput = Pick<
  JobApplication,
  | "jobId"
  | "jobTitle"
  | "companyName"
  | "userId"
  | "email"
  | "minSalary"
  | "maxSalary"
  | "salaryFrequency"
  | "deadline"
  | "status"
  | "appliedAt"
  | "isArchived"
> &
  Partial<Pick<JobApplication, "jobType" | "location" | "workMode" | "resumeUrl" | "coverLetter">>
