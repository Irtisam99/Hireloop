"use client"
import { toast } from "sonner"
import { useState } from "react"
import { ArrowRight, Building2, CalendarDays, Check, Euro, Globe, MapPin } from "lucide-react"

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
import { createJob } from "@/lib/actions/jobs"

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
  _id:string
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
  const [jobType, setJobType] = useState(JOB_TYPES[0])

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const formElement=e.currentTarget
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

    console.log(job)

    const result=await createJob(job)

    if(result && result?.success){
      formElement.reset()
      setJobType(JOB_TYPES[0])
      toast.success("Job created successfully!")

    }
    
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Card className="gap-0 rounded-xl border-0 bg-[#111112] py-4 text-white ring-0">
        <CardHeader className="px-4 pb-4">
          <CardTitle className="flex items-center gap-2 text-[13px] font-medium">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-[#625bff]" />
            1. Basic Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 px-4">
          <div className="space-y-2">
            <Label htmlFor="title" className="text-[11px] text-neutral-200">
              Job Title <span className="text-[#756cff]">*</span>
            </Label>
            <Input
              id="title"
              name="title"
              placeholder="Frontend Developer"
              required
              className="h-9 border-0 bg-[#1d1d20] px-3 text-xs text-neutral-100 placeholder:text-neutral-400 focus-visible:border-[#625bff] focus-visible:ring-1 focus-visible:ring-[#625bff]/50"
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="company" className="text-[11px] text-neutral-200">
                Company Name <span className="text-[#756cff]">*</span>
              </Label>
              <div className="relative">
                <Building2 aria-hidden="true" className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-neutral-400" />
                <Input
                  id="company"
                  name="company"
                  placeholder="HirePulse Network"
                  required
                  className="h-9 border-0 bg-[#1d1d20] pl-8 text-xs text-neutral-100 placeholder:text-neutral-400 focus-visible:border-[#625bff] focus-visible:ring-1 focus-visible:ring-[#625bff]/50"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="category" className="text-[11px] text-neutral-200">
                Job Category <span className="text-[#756cff]">*</span>
              </Label>
              <Select name="category" defaultValue={JOB_CATEGORIES[0]}>
                <SelectTrigger
                  id="category"
                  className="h-9 w-full border-0 bg-[#1d1d20] px-3 text-xs text-neutral-100 focus-visible:border-[#625bff] focus-visible:ring-1 focus-visible:ring-[#625bff]/50"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="border border-white/10 bg-[#1d1d20] text-neutral-100">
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
            <Label className="text-[11px] text-neutral-200">
              Job Type <span className="text-[#756cff]">*</span>
            </Label>
            <input type="hidden" name="jobType" value={jobType} />
            <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
              {JOB_TYPES.map((type) => (
                <Button
                  key={type}
                  type="button"
                  variant="outline"
                  aria-pressed={jobType === type}
                  onClick={() => setJobType(type)}
                  className={
                    jobType === type
                      ? "h-9 border-[#817aff] bg-[#38336b] text-[11px] font-medium text-white shadow-[0_0_0_1px_rgba(129,122,255,0.2)] hover:bg-[#443e7d]"
                      : "h-9 border-white/[0.03] bg-[#1d1d20] text-[11px] font-normal text-neutral-400 hover:border-white/10 hover:bg-[#252528] hover:text-white"
                  }
                >
                  {type}
                  {jobType === type && <Check aria-hidden="true" className="size-3.5 text-[#c5c1ff]" />}
                </Button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="gap-0 rounded-xl border-0 bg-[#111112] py-4 text-white ring-0">
        <CardHeader className="px-4 pb-4">
          <CardTitle className="flex items-center gap-2 text-[13px] font-medium">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-[#625bff]" />
            2. Location, Compensation &amp; Timeline
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 px-4">
          <Label
            htmlFor="isRemote"
            className="flex cursor-pointer items-center justify-between gap-4 rounded-lg border border-white/[0.04] bg-[#1d1d20] p-3"
          >
            <span className="flex items-center gap-3">
              <span className="flex size-7 items-center justify-center rounded-full bg-[#625bff]/15">
                <Globe className="size-4 text-[#aaa5ff]" />
              </span>
              <span className="space-y-0.5">
                <span className="block text-[11px] font-medium text-neutral-100">Remote Work Allowed</span>
                <span className="block text-[10px] font-normal text-neutral-400">
                  Enable worldwide or distributed candidate applications
                </span>
              </span>
            </span>
            <Switch
              id="isRemote"
              name="isRemote"
              className="data-checked:bg-[#625bff] data-unchecked:bg-[#444448]"
            />
          </Label>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="location" className="text-[11px] text-neutral-200">
                  Job Location <span className="text-[#756cff]">*</span>
                </Label>
                <span className="text-[9px] text-neutral-500">Required</span>
              </div>
              <div className="relative">
                <MapPin aria-hidden="true" className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-neutral-400" />
                <Input
                  id="location"
                  name="location"
                  placeholder="New York, USA"
                  required
                  className="h-9 border-0 bg-[#1d1d20] pl-8 text-xs text-neutral-100 placeholder:text-neutral-400 focus-visible:border-[#625bff] focus-visible:ring-1 focus-visible:ring-[#625bff]/50"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="deadline" className="text-[11px] text-neutral-200">
                Application Deadline
              </Label>
              <div className="relative">
                <CalendarDays aria-hidden="true" className="pointer-events-none absolute top-1/2 left-2.5 z-10 size-3.5 -translate-y-1/2 text-neutral-400" />
                <Input
                  id="deadline"
                  name="deadline"
                  type="date"
                  className="h-9 border-0 bg-[#1d1d20] pl-8 text-xs text-neutral-100 focus-visible:border-[#625bff] focus-visible:ring-1 focus-visible:ring-[#625bff]/50 [color-scheme:dark]"
                />
              </div>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="space-y-2">
              <Label htmlFor="minSalary" className="text-[11px] text-neutral-200">
                Min Salary / Rate
              </Label>
              <div className="relative">
                <Euro aria-hidden="true" className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-neutral-400" />
                <Input
                  id="minSalary"
                  name="minSalary"
                  type="number"
                  min={0}
                  placeholder="25"
                  className="h-9 border-0 bg-[#1d1d20] pl-8 text-xs text-neutral-100 placeholder:text-neutral-400 focus-visible:border-[#625bff] focus-visible:ring-1 focus-visible:ring-[#625bff]/50"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="maxSalary" className="text-[11px] text-neutral-200">
                Max Salary / Rate
              </Label>
              <div className="relative">
                <Euro aria-hidden="true" className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-neutral-400" />
                <Input
                  id="maxSalary"
                  name="maxSalary"
                  type="number"
                  min={0}
                  placeholder="40"
                  className="h-9 border-0 bg-[#1d1d20] pl-8 text-xs text-neutral-100 placeholder:text-neutral-400 focus-visible:border-[#625bff] focus-visible:ring-1 focus-visible:ring-[#625bff]/50"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="salaryFrequency" className="text-[11px] text-neutral-200">
                Frequency
              </Label>
              <Select name="salaryFrequency" defaultValue={SALARY_FREQUENCIES[0]}>
                <SelectTrigger
                  id="salaryFrequency"
                  className="h-9 w-full border-0 bg-[#1d1d20] px-3 text-xs text-neutral-100 focus-visible:border-[#625bff] focus-visible:ring-1 focus-visible:ring-[#625bff]/50"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="border border-white/10 bg-[#1d1d20] text-neutral-100">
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

      <Card className="gap-0 rounded-xl border-0 bg-[#111112] py-4 text-white ring-0">
        <CardHeader className="px-4 pb-4">
          <CardTitle className="flex items-center gap-2 text-[13px] font-medium">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-[#625bff]" />
            3. Responsibilities &amp; Requirements
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 px-4">
          <div className="space-y-2">
            <Label htmlFor="responsibilities" className="text-[11px] text-neutral-200">
              Key Responsibilities <span className="text-[#756cff]">*</span>
            </Label>
            <Textarea
              id="responsibilities"
              name="responsibilities"
              rows={3}
              placeholder="Showcase your commitment to delivering exceptional user interfaces and digital experiences. You will collaborate directly with systems designers and backend engineers to craft responsive, micro-interaction rich products."
              required
              className="min-h-[60px] resize-y rounded-lg border-0 bg-[#1d1d20] px-3 py-2.5 text-[11px] leading-relaxed text-neutral-100 placeholder:text-neutral-300 focus-visible:border-[#625bff] focus-visible:ring-1 focus-visible:ring-[#625bff]/50"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="requirements" className="text-[11px] text-neutral-200">
              Qualifications &amp; Requirements <span className="text-[#756cff]">*</span>
            </Label>
            <Textarea
              id="requirements"
              name="requirements"
              rows={3}
              placeholder={"• 3+ years of experience with React, TypeScript, and modern state architectures\n• Solid understanding of DOM performance and component-driven design\n• Experience partnering closely with product teams and UI/UX designers"}
              required
              className="min-h-[60px] resize-y rounded-lg border-0 bg-[#1d1d20] px-3 py-2.5 text-[11px] leading-relaxed text-neutral-100 placeholder:text-neutral-300 focus-visible:border-[#625bff] focus-visible:ring-1 focus-visible:ring-[#625bff]/50"
            />
          </div>
        </CardContent>
      </Card>
      <Button
        type="submit"
        className="h-12 bg-[#625bff] px-4 text-s font-semibold text-white hover:bg-[#716aff] ml-4 mt-2"
      >
        Publish Job <ArrowRight />
      </Button>
    </form>
  )
}
