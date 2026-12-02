"use client"

import { useState } from "react"
import { Globe } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"

const JOB_CATEGORIES = [
  "Engineering & Tech",
  "Design",
  "Marketing",
  "Sales",
  "Finance",
  "Operations",
]
const JOB_TYPES = ["Full-time", "Part-time", "Contract", "Internship"]
const SALARY_FREQUENCIES = ["per hour", "per month", "per year"]

export type NewJob = {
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
}

export const NEW_JOB_FORM_ID = "new-job-form"

export function NewJobForm() {
  // Only the pill buttons need state; every other field is read from FormData.
  const [jobType, setJobType] = useState(JOB_TYPES[0])

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = new FormData(e.currentTarget)

    const job: NewJob = {
      title: String(form.get("title")),
      company: String(form.get("company")),
      category: String(form.get("category")),
      jobType: String(form.get("jobType")),
      isRemote: form.get("isRemote") === "on",
      location: String(form.get("location")),
      deadline: String(form.get("deadline")),
      minSalary: Number(form.get("minSalary")),
      maxSalary: Number(form.get("maxSalary")),
      salaryFrequency: String(form.get("salaryFrequency")),
      responsibilities: String(form.get("responsibilities")),
      requirements: String(form.get("requirements")),
    }

    // TODO: send `job` to the API / database
    console.log(job)
  }

  return (
    <form id={NEW_JOB_FORM_ID} onSubmit={handleSubmit} className="space-y-6">
      {/* 1. Basic Information */}
      <Card>
        <CardHeader>
          <CardTitle>1. Basic Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Job Title *</Label>
            <Input id="title" name="title" placeholder="Frontend Developer" required />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="company">Company Name *</Label>
              <Input id="company" name="company" placeholder="HirePulse Network" required />
            </div>
            <div className="space-y-2">
              <Label>Job Category *</Label>
              <Select name="category" defaultValue={JOB_CATEGORIES[0]}>
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {JOB_CATEGORIES.map((c) => (
                    <SelectItem key={c} value={c}>
                      {c}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label>Job Type *</Label>
            <input type="hidden" name="jobType" value={jobType} />
            <div className="flex flex-wrap gap-2">
              {JOB_TYPES.map((type) => (
                <Button
                  key={type}
                  type="button"
                  variant={jobType === type ? "default" : "outline"}
                  onClick={() => setJobType(type)}
                >
                  {type}
                </Button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 2. Location, Compensation & Timeline */}
      <Card>
        <CardHeader>
          <CardTitle>2. Location, Compensation &amp; Timeline</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Label
            htmlFor="isRemote"
            className="flex items-center justify-between gap-4 rounded-lg border p-4"
          >
            <span className="flex items-center gap-3">
              <Globe className="size-5 text-muted-foreground" />
              <span className="space-y-1">
                <span className="block font-medium">Remote Work Allowed</span>
                <span className="block text-sm font-normal text-muted-foreground">
                  Enable worldwide or distributed candidate applications
                </span>
              </span>
            </span>
            <Switch id="isRemote" name="isRemote" />
          </Label>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="location">Job Location *</Label>
              <Input id="location" name="location" placeholder="New York, USA" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="deadline">Application Deadline</Label>
              <Input id="deadline" name="deadline" type="date" />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-2">
              <Label htmlFor="minSalary">Min Salary / Rate</Label>
              <Input id="minSalary" name="minSalary" type="number" min={0} placeholder="$ 0" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="maxSalary">Max Salary / Rate</Label>
              <Input id="maxSalary" name="maxSalary" type="number" min={0} placeholder="$ 0" />
            </div>
            <div className="space-y-2">
              <Label>Frequency</Label>
              <Select name="salaryFrequency" defaultValue={SALARY_FREQUENCIES[0]}>
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {SALARY_FREQUENCIES.map((f) => (
                    <SelectItem key={f} value={f}>
                      {f}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 3. Responsibilities & Requirements */}
      <Card>
        <CardHeader>
          <CardTitle>3. Responsibilities &amp; Requirements</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="responsibilities">Key Responsibilities *</Label>
            <Textarea
              id="responsibilities"
              name="responsibilities"
              rows={5}
              placeholder="Describe what this role will own day to day..."
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="requirements">Qualifications &amp; Requirements *</Label>
            <Textarea
              id="requirements"
              name="requirements"
              rows={5}
              placeholder={"3+ years of experience with React and TypeScript\nSolid understanding of DOM performance"}
              required
            />
          </div>
        </CardContent>
      </Card>
    </form>
  )
}
