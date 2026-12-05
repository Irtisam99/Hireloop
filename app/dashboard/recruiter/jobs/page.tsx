import Link from "next/link"
import {
    BriefcaseBusiness,
    ChevronRight,
    Code2,
    Globe2,
    MapPin,
    Megaphone,
    MoreVertical,
    Palette,
    Pencil,
    Plus,
    Settings,
    Trash2,
    Users,
    type LucideIcon,
} from "lucide-react"

import type { NewJob } from "@/components/new-job-form"
import { getJobs } from "@/lib/api/jobs"
import { DeleteJobDialog } from "@/app/components/DeleteJobDialog"

export type JobListing = NewJob & {
    id: string
    applicants: number
    status: "Active" | "Expired"
    postedAgo: string
}
const categoryIcons: Record<string, { icon: LucideIcon; className: string }> = {
    "Engineering & Tech": { icon: Code2, className: "bg-indigo-500/10 text-indigo-400" },
    Engineering: { icon: Code2, className: "bg-indigo-500/10 text-indigo-400" },
    Design: { icon: Palette, className: "bg-orange-500/10 text-orange-400" },
    Marketing: { icon: Megaphone, className: "bg-violet-500/10 text-violet-400" },
    Infrastructure: { icon: Settings, className: "bg-cyan-500/10 text-cyan-400" },
    Quality: { icon: BriefcaseBusiness, className: "bg-blue-500/10 text-blue-400" },
}
// const jobs: JobListing[] = [

// ]

function formatCompensation(job: NewJob) {
    const frequency =
        job.salaryFrequency === "per year"
            ? "yr"
            : job.salaryFrequency === "per month"
                ? "mo"
                : "hr"

    return `€${job.minSalary} – €${job.maxSalary} / ${frequency}`
}

function formatDeadline(deadline: string) {
    return new Date(`${deadline}T00:00:00`).toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    })
}

export default async function ManageJobsPage() {
    const jobs: JobListing[] = await getJobs();
    console.log("jobs data", jobs)

    return (
        <div className="min-h-svh w-full space-y-5 p-4 text-white sm:p-5">
            <header className="flex flex-wrap items-end justify-between gap-4">
                <div className="space-y-2">
                    <nav
                        aria-label="Breadcrumb"
                        className="flex items-center gap-1 text-[10px] text-neutral-500"
                    >
                        <span>Manage Jobs</span>
                        <ChevronRight aria-hidden="true" className="size-3" />
                        <span className="text-indigo-300">Job Listings &amp; Postings</span>
                    </nav>
                    <h1 className="text-2xl font-semibold">Manage Job Posts</h1>
                    <p className="text-xs text-neutral-400">
                        Review live listings, monitor applicants, and update job details across your organization.
                    </p>
                </div>
                <Link
                    href="/dashboard/recruiter/jobs/new"
                    className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#625bff] px-3 text-xs font-semibold text-white transition-colors hover:bg-[#716aff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#817aff]"
                >
                    <Plus aria-hidden="true" className="size-3.5" />
                    New Job Post
                </Link>
            </header>

            <section
                aria-label="Job listings"
                className="overflow-hidden rounded-xl border border-white/[0.07] bg-[#111112]"
            >
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[900px] border-collapse text-left">
                        <thead className="bg-[#0d0d0e]">
                            <tr className="text-[11px] font-medium tracking-wide text-neutral-400 uppercase">
                                <th scope="col" className="px-3 py-3 sm:px-4">Job Title &amp; Dept</th>
                                <th scope="col" className="px-3 py-3 sm:px-4">Company &amp; Location</th>
                                <th scope="col" className="px-3 py-3 sm:px-4">Type</th>
                                <th scope="col" className="px-3 py-3 sm:px-4">Compensation</th>
                                <th scope="col" className="px-3 py-3 sm:px-4">Applicants</th>
                                <th scope="col" className="px-3 py-3 sm:px-4">Status</th>
                                <th scope="col" className="px-3 py-3 sm:px-4">Deadline</th>
                                <th scope="col" className="px-3 py-3 sm:px-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/[0.06]">
                            {jobs.map((job) => {
                                const categoryStyle =
                                    categoryIcons[job.category] ?? {
                                        icon: BriefcaseBusiness,
                                        className: "bg-neutral-500/10 text-neutral-400",
                                    }

                                const Icon = categoryStyle.icon
                                return (
                                    <tr
                                        key={job._id}
                                        className="text-xs text-neutral-200 transition-colors hover:bg-white/[0.025]"
                                    >
                                        <td className="px-3 py-3 sm:px-4">
                                            <div className="flex min-w-[165px] items-center gap-2.5">
                                                <span className={`flex size-7 shrink-0 items-center justify-center rounded-md ${job.iconClassName}`}>
                                                    <Icon aria-hidden="true" className="size-4" />
                                                </span>
                                                <span className="min-w-0">
                                                    <span className="block truncate font-semibold text-neutral-100">{job.title}</span>
                                                    <span className="mt-0.5 block text-[11px] text-sky-400">{job.category}</span>
                                                </span>
                                            </div>
                                        </td>
                                        <td className="px-3 py-3 sm:px-4">
                                            <span className="block font-medium text-neutral-200">{job.company}</span>
                                            <span className="mt-0.5 flex items-center gap-1 text-[11px] text-neutral-500">
                                                {job.isRemote ? (
                                                    <Globe2 aria-hidden="true" className="size-3 shrink-0" />
                                                ) : (
                                                    <MapPin aria-hidden="true" className="size-3 shrink-0" />
                                                )}
                                                {job.isRemote ? "Remote" : job.location}
                                                {job.isRemote && ` (${job.location})`}
                                            </span>
                                        </td>
                                        <td className="px-3 py-3 sm:px-4">
                                            <span className="whitespace-nowrap rounded-full bg-white/[0.06] px-2.5 py-1 text-[11px] text-neutral-300">
                                                {job.jobType}
                                            </span>
                                        </td>
                                        <td className="whitespace-nowrap px-3 py-3 font-medium text-neutral-200 sm:px-4">
                                            {formatCompensation(job)}
                                        </td>
                                        <td className="px-3 py-3 sm:px-4">
                                            <span className="inline-flex items-center gap-1 whitespace-nowrap text-indigo-300">
                                                <Users aria-hidden="true" className="size-3.5" />
                                                {job.applicants} Candidates
                                            </span>
                                        </td>
                                        <td className="px-3 py-3 sm:px-4">
                                            <span
                                                className={
                                                    job.status === "Active"
                                                        ? "inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-1 text-[11px] text-emerald-400"
                                                        : "inline-flex items-center gap-1 rounded-full bg-white/[0.06] px-2 py-1 text-[11px] text-neutral-400"
                                                }
                                            >
                                                <span className={`size-1 rounded-full ${job.status === "Active" ? "bg-emerald-400" : "bg-neutral-500"}`} />
                                                {job.status}
                                            </span>
                                        </td>
                                        <td className="px-3 py-3 sm:px-4">
                                            <span className={job.status === "Expired" ? "block text-neutral-400" : "block text-neutral-200"}>
                                                {formatDeadline(job.deadline)}
                                            </span>
                                            <span className="mt-0.5 block text-[11px] text-neutral-500">{job.postedAgo}</span>
                                        </td>
                                        <td className="px-3 py-3 sm:px-4">
                                            <div className="flex items-center justify-end gap-1.5">
                                                <button
                                                    type="button"
                                                    aria-label={`Update ${job.title}`}
                                                    title="Update job"
                                                    className="inline-flex h-7 items-center gap-1 rounded-md bg-[#625bff]/20 px-2 text-[11px] font-medium text-indigo-200 transition-colors hover:bg-[#625bff]/35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#817aff]"
                                                >
                                                    <Pencil aria-hidden="true" className="size-3" />
                                                    Update
                                                </button>
                                                <DeleteJobDialog job={job}></DeleteJobDialog>
                                                <button
                                                    type="button"
                                                    aria-label={`More actions for ${job.title}`}
                                                    title="More actions"
                                                    className="flex size-6 items-center justify-center rounded-md text-neutral-400 transition-colors hover:bg-white/[0.07] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#817aff]"
                                                >
                                                    <MoreVertical aria-hidden="true" className="size-4" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                )
                            })}
                        </tbody>
                    </table>
                </div>
            </section>
        </div>
    )
}
