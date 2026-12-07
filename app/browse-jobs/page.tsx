import { getJobs } from "@/lib/api/jobs"
import type { NewJob } from "@/lib/types/jobs"

import { BrowseJobsContent } from "./BrowseJobsContent"

export default async function BrowseJobsPage({searchParams}:{searchParams: Promise<{[key:string]:string | string[] | undefined}>}) {
  const search = await searchParams
  const urlSearch = new URLSearchParams(search as Record<string, string>)
  const query = urlSearch.toString()
  const jobs: NewJob[] = await getJobs(query)

  return <BrowseJobsContent jobs={jobs} />
}
