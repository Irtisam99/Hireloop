import {
  Bookmark,
  BriefcaseBusiness,
  Clock3,
  Euro,
  Globe2,
  MapPin,
  type LucideIcon,
} from "lucide-react"
import Link from "next/link"

import type { NewJob } from "@/lib/types/jobs"

const categoryIcons: Record<string, LucideIcon> = {
  "Engineering & Tech": BriefcaseBusiness,
  Design: BriefcaseBusiness,
  Marketing: BriefcaseBusiness,
  Sales: BriefcaseBusiness,
  Finance: BriefcaseBusiness,
  Operations: BriefcaseBusiness,
}

type JobCardProps = {
  job: NewJob
  onSave: () => void
}

function formatCompensation(job: NewJob) {
  const period =
    job.salaryFrequency === "per year"
      ? "yr"
      : job.salaryFrequency === "per month"
        ? "mo"
        : "hr"

  return `€${job.minSalary.toLocaleString()} – €${job.maxSalary.toLocaleString()} / ${period}`
}



export function JobCard({ job, onSave }: JobCardProps) {
  const CategoryIcon = categoryIcons[job.category] ?? BriefcaseBusiness

  return (
    <article
      className="group relative cursor-pointer rounded-lg border border-white/[0.07] bg-[#141416] p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-400/40 hover:bg-[#18181c] hover:shadow-lg hover:shadow-indigo-950/20 sm:p-4"
    >
      {job._id && (
        <Link
          href={`/browse-jobs/${job._id}`}
          aria-label={`View details for ${job.title}`}
          className="absolute inset-0 z-10 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400"
        />
      )}
      <div className="pointer-events-none flex items-start gap-3">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-md border border-white/[0.06] bg-[#202024] text-neutral-300">
          <CategoryIcon aria-hidden="true" className="size-5" />
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-sm font-semibold text-neutral-100 transition-colors group-hover:text-indigo-200">
            {job.title}
          </h3>
          <p className="mt-1 truncate text-xs text-neutral-500">
            {job.company} <span aria-hidden="true">•</span>{" "}
            {job.isRemote ? (
              <>
                {job.location} <span>(Remote)</span>
              </>
            ) : (
              job.location
            )}
          </p>
        </div>
        <button
          type="button"
          onClick={onSave}
          aria-label={`Save ${job.title}`}
          className="relative z-20 flex size-8 shrink-0 items-center justify-center rounded-md text-neutral-400 transition-colors hover:bg-white/[0.06] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400"
        >
          <Bookmark aria-hidden="true" className="size-4" />
        </button>
      </div>

      <div className="pointer-events-none mt-3 flex flex-wrap gap-2 pl-0 sm:pl-[55px]">
        <span className="inline-flex items-center gap-1 rounded-md border border-white/[0.08] px-2 py-1 text-[10px] text-neutral-300">
          <Euro aria-hidden="true" className="size-3" />
          {formatCompensation(job)}
        </span>
        <span className="inline-flex items-center gap-1 rounded-md border border-white/[0.08] px-2 py-1 text-[10px] text-neutral-300">
          {job.jobType === "Full-time" ? (
            <Clock3 aria-hidden="true" className="size-3" />
          ) : (
            <BriefcaseBusiness aria-hidden="true" className="size-3" />
          )}
          {job.jobType}
        </span>
        {job.isRemote && (
          <span className="inline-flex items-center gap-1 rounded-md border border-white/[0.08] px-2 py-1 text-[10px] text-neutral-300">
            <Globe2 aria-hidden="true" className="size-3" />
            Remote
          </span>
        )}
        {!job.isRemote && (
          <span className="inline-flex items-center gap-1 rounded-md border border-white/[0.08] px-2 py-1 text-[10px] text-neutral-300">
            <MapPin aria-hidden="true" className="size-3" />
            On-site
          </span>
        )}
      </div>
    </article>
  )
}
