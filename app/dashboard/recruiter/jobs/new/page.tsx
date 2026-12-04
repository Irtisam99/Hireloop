import Link from "next/link"
import { ArrowRight, ChevronRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import { NEW_JOB_FORM_ID, NewJobForm } from "@/components/new-job-form"

const NewJobPage = () => {
  return (
    <div className="w-full space-y-5 p-4 sm:p-5">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-2">
          <nav className="flex items-center gap-1 text-[10px] text-neutral-500">
            <Link href="/dashboard/recruiter/jobs" className="hover:text-foreground">
              Manage Jobs
            </Link>
            <ChevronRight className="size-4" />
            <span className="text-neutral-300">Create New Listing</span>
          </nav>
          <h1 className="text-2xl font-semibold text-white">Post a New Job</h1>
          <p className="text-xs text-neutral-400">
            Fill in the position specifications to attract qualified talent across our network.
          </p>
        </div>
        {/* `form` attribute lets this header button submit the form below */}

      </div>

      <NewJobForm />
    </div>
  )
}

export default NewJobPage
