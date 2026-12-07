"use client"

import { useMemo, type ChangeEvent } from "react"
import { ChevronDown, ChevronLeft, ChevronRight, Search } from "lucide-react"
import { useRouter, useSearchParams } from "next/navigation"

import { JobCard } from "@/components/jobs/JobCard"
import { JobFilters } from "@/components/jobs/JobFilters"
import type { NewJob } from "@/lib/types/jobs"

const SORT_OPTIONS = ["Most Recent", "Relevance", "Salary: High to Low", "Salary: Low to High"]

type BrowseJobsContentProps = {
  jobs: NewJob[]
}

export function BrowseJobsContent({ jobs }: BrowseJobsContentProps) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const selectedJobType = searchParams.get("jobType")
  const selectedJobCategory = searchParams.get("category")

  const jobTypeOptions = useMemo(() => {
    const jobTypes = [...new Set(jobs.map((job) => job.jobType))]

    return jobTypes.map((label) => ({
      label,
      count: jobs.filter((job) => job.jobType === label).length,
    }))
  }, [jobs])

  const jobCategoryOptions = useMemo(() => {
    const categories = [...new Set(jobs.map((job) => job.category))]

    return categories.map((label) => ({
      label,
      count: jobs.filter((job) => job.category === label).length,
    }))
  }, [jobs])

  function handleJobTypeChange(event: ChangeEvent<HTMLInputElement>) {
    updateFilter("jobType", event.currentTarget)
  }

  function handleJobCategoryChange(event: ChangeEvent<HTMLInputElement>) {
    updateFilter("category", event.currentTarget)
  }

  function updateFilter(key: "jobType" | "category", input: HTMLInputElement) {
    const params = new URLSearchParams(searchParams.toString())

    if (input.checked) {
      params.set(key, input.value)
    } else {
      params.delete(key)
    }

    const query = params.toString()
    router.push(query ? `/browse-jobs?${query}` : "/browse-jobs")
  }

  function handleSearchSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const search = String(formData.get("search") ?? "").trim()
    const params = new URLSearchParams(searchParams.toString())

    if (search) {
      params.set("search", search)
    } else {
      params.delete("search")
    }

    const query = params.toString()
    router.push(query ? `/browse-jobs?${query}` : "/browse-jobs")
  }

  return (
    <main className="min-h-screen bg-[#09090b] px-4 pb-12 pt-28 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1320px]">
        <form
          onSubmit={handleSearchSubmit}
          className="flex gap-3 rounded-lg border border-white/[0.08] bg-[#141416] p-3"
        >
          <label className="flex min-w-0 flex-1 items-center gap-2 rounded-md border border-white/[0.06] bg-[#1a1a1d] px-3">
            <Search aria-hidden="true" className="size-4 shrink-0 text-neutral-500" />
            <span className="sr-only">Search jobs</span>
            <input
              type="search"
              name="search"
              defaultValue={searchParams.get("search") ?? ""}
              placeholder="Search by job title, keywords..."
              className="h-9 w-full min-w-0 bg-transparent text-xs text-neutral-100 outline-none placeholder:text-neutral-500"
            />
          </label>
          <button
            type="submit"
            className="h-9 shrink-0 rounded-md bg-white px-4 text-xs font-semibold text-neutral-900 transition-colors hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Search Jobs
          </button>
        </form>

        <div className="mt-4 grid gap-4 md:grid-cols-[192px_minmax(0,1fr)]">
          <JobFilters
            jobTypes={jobTypeOptions}
            jobCategories={jobCategoryOptions}
            onJobTypeChange={handleJobTypeChange}
            onJobCategoryChange={handleJobCategoryChange}
            selectedJobType={selectedJobType}
            selectedJobCategory={selectedJobCategory}
          />

          <section aria-labelledby="job-results-heading" className="min-w-0">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
              <h1 id="job-results-heading" className="text-sm font-semibold text-neutral-200">
                Found {jobs.length.toLocaleString()} Professional Jobs
              </h1>
              <label className="flex items-center gap-2 text-[10px] text-neutral-500">
                <span>Sort by:</span>
                <span className="relative">
                  <select
                    name="sort"
                    defaultValue={SORT_OPTIONS[0]}
                    onChange={() => undefined}
                    className="h-8 appearance-none rounded-md border border-white/[0.08] bg-[#111113] py-1 pr-7 pl-2 text-[10px] text-neutral-200 outline-none focus-visible:border-indigo-400"
                  >
                    {SORT_OPTIONS.map((option) => (
                      <option key={option} value={option} className="bg-[#111113]">
                        {option}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 right-2 size-3 -translate-y-1/2 text-neutral-400"
                  />
                </span>
              </label>
            </div>

            <div className="space-y-2">
              {jobs.map((job, index) => (
                <JobCard
                  key={job._id ?? `${job.title}-${index}`}
                  job={job}
                  onSave={() => undefined}
                />
              ))}
              {jobs.length === 0 && (
                <p className="rounded-lg border border-white/[0.08] bg-[#141416] p-6 text-center text-sm text-neutral-400">
                  No jobs match your search or filters.
                </p>
              )}
            </div>

            <nav aria-label="Pagination" className="mt-5 flex justify-center">
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  aria-label="Previous page"
                  onClick={() => undefined}
                  className="flex size-8 items-center justify-center rounded-md border border-white/[0.08] text-neutral-400 hover:bg-white/[0.06] hover:text-white"
                >
                  <ChevronLeft aria-hidden="true" className="size-4" />
                </button>
                {[1, 2, 3].map((page) => (
                  <button
                    key={page}
                    type="button"
                    aria-current={page === 1 ? "page" : undefined}
                    onClick={() => undefined}
                    className={
                      page === 1
                        ? "size-8 rounded-md bg-white text-xs font-medium text-neutral-900"
                        : "size-8 rounded-md border border-white/[0.08] text-xs text-neutral-400 hover:bg-white/[0.06] hover:text-white"
                    }
                  >
                    {page}
                  </button>
                ))}
                <span className="px-1 text-xs text-neutral-500">…</span>
                <button
                  type="button"
                  onClick={() => undefined}
                  className="size-8 rounded-md border border-white/[0.08] text-xs text-neutral-400 hover:bg-white/[0.06] hover:text-white"
                >
                  42
                </button>
                <button
                  type="button"
                  aria-label="Next page"
                  onClick={() => undefined}
                  className="flex size-8 items-center justify-center rounded-md border border-white/[0.08] text-neutral-400 hover:bg-white/[0.06] hover:text-white"
                >
                  <ChevronRight aria-hidden="true" className="size-4" />
                </button>
              </div>
            </nav>
          </section>
        </div>
      </div>
    </main>
  )
}
