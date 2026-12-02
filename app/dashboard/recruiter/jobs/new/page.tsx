import Link from "next/link"
import { ChevronRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import { NEW_JOB_FORM_ID, NewJobForm } from "@/components/new-job-form"

const NewJobPage = () => {
  return (
    <div className="mx-auto max-w-4xl space-y-6 p-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-2">
          <nav className="flex items-center gap-1 text-sm text-muted-foreground">
            <Link href="/dashboard/recruiter/jobs" className="hover:text-foreground">
              Manage Jobs
            </Link>
            <ChevronRight className="size-4" />
            <span className="text-foreground">Create New Listing</span>
          </nav>
          <h1 className="text-2xl font-bold">Post a New Job</h1>
          <p className="text-muted-foreground">
            Fill in the position specifications to attract qualified talent across our network.
          </p>
        </div>
        {/* `form` attribute lets this header button submit the form below */}
        <Button type="submit" form={NEW_JOB_FORM_ID}>
          Publish Job
        </Button>
      </div>

      <NewJobForm />
    </div>
  )
}

export default NewJobPage
