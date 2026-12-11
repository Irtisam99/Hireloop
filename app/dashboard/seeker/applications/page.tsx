"use client"
import {useSession} from "@/lib/auth-client"
import {
  Bell,
  Bot,
  ChevronLeft,
  ChevronRight,
  Cloud,
  Code2,
  Database,
  Download,
  Mail,
  Palette,
  Search,
  X,
  type LucideIcon,
} from "lucide-react"
import { useEffect, useState } from "react"
import { getApplications } from "@/lib/actions/jobs"
import type { ApplicationStatus, JobApplication } from "@/lib/types/applications"

const pageSize = 5

const jobIcons: LucideIcon[] = [Code2, Palette, Database, Cloud, Bot]
const jobIconColors = [
  "bg-[#292b2e] text-neutral-300",
  "bg-[#373737] text-neutral-200",
  "bg-[#202126] text-neutral-300",
  "bg-red-950 text-red-400",
  "bg-[#242429] text-neutral-200",
]

const statusStyles: Record<ApplicationStatus, string> = {
  Applied: "border-white/10 bg-white/[0.08] text-neutral-300",
  Review: "border-amber-500/25 bg-amber-500/10 text-amber-400",
  Shortlisted: "border-blue-500/25 bg-blue-500/10 text-blue-400",
  Interview: "border-violet-500/25 bg-violet-500/10 text-violet-400",
  Rejected: "border-red-500/25 bg-red-500/10 text-red-400",
  Offered: "border-emerald-500/25 bg-emerald-500/10 text-emerald-400",
}

function formatTimeAgo(value: string) {
  const elapsed = Math.max(0, Date.now() - new Date(value).getTime())
  const hours = Math.floor(elapsed / (60 * 60 * 1000))
  const days = Math.floor(hours / 24)

  if (hours < 1) return "Just now"
  if (hours < 24) return `${hours} ${hours === 1 ? "hour" : "hours"} ago`
  if (days < 7) return `${days} ${days === 1 ? "day" : "days"} ago`
  const weeks = Math.floor(days / 7)
  return `${weeks} ${weeks === 1 ? "week" : "weeks"} ago`
}


function ApplicationsTable({
  items,
  onSelect,
}: {
  items: JobApplication[]
  onSelect: (application: JobApplication) => void
}) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[760px] border-collapse text-left">
        <thead className="bg-white/[0.035] text-[11px] font-medium text-neutral-500">
          <tr>
            <th className="px-6 py-3 font-medium">Job Title</th>
            <th className="px-5 py-3 font-medium">Company</th>
            <th className="px-5 py-3 font-medium">Applied</th>
            <th className="px-5 py-3 font-medium">Status</th>
            <th className="px-6 py-3 text-right font-medium">Action</th>
          </tr>
        </thead>
        <tbody>
          {items.map((application, index) => {
            const Icon = jobIcons[index % jobIcons.length]

            return (
              <tr
                key={application._id ?? application.jobId}
                className="border-t border-white/[0.07] text-xs text-neutral-300 transition-colors hover:bg-white/[0.025]"
              >
                <td className="px-6 py-3">
                  <div className="flex items-center gap-3">
                    <span
                      className={`flex size-8 shrink-0 items-center justify-center rounded ${jobIconColors[index % jobIconColors.length]}`}
                    >
                      <Icon aria-hidden="true" className="size-4" />
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate font-medium text-neutral-200">
                        {application.jobTitle}
                      </span>
                      <span className="mt-0.5 block text-[10px] text-neutral-500">
                        {application.jobType ?? "Full-time"} <span aria-hidden="true">•</span>{" "}
                        {application.workMode ?? application.location ?? "Remote"}
                      </span>
                    </span>
                  </div>
                </td>
                <td className="px-5 py-3 text-neutral-300">{application.companyName}</td>
                <td className="px-5 py-3 whitespace-nowrap text-neutral-400">
                  {formatTimeAgo(application.appliedAt)}
                </td>
                <td className="px-5 py-3">
                  <span
                    className={`inline-flex rounded-full border px-2 py-1 text-[10px] leading-none ${statusStyles[application.status]}`}
                  >
                    {application.status}
                  </span>
                </td>
                <td className="px-6 py-3 text-right">
                  <button
                    type="button"
                    onClick={() => onSelect(application)}
                    className="text-xs text-neutral-300 transition-colors hover:text-white focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-400"
                  >
                    Details
                  </button>
                </td>
              </tr>
            )
          })}
          {items.length === 0 && (
            <tr>
              <td colSpan={5} className="px-6 py-12 text-center text-sm text-neutral-500">
                No applications found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}

export default function SeekerApplicationsPage() {
    const {data: session } = useSession()

    console.log(session?.user)

  const [applications, setApplications] = useState<JobApplication[]>([])
  const [query, setQuery] = useState("")
  const [showArchived, setShowArchived] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)
  const [selectedApplication, setSelectedApplication] = useState<JobApplication | null>(null)

  useEffect(() => {


    let isCurrent = true

    async function loadApplications() {
      try {
        const result = await getApplications(`applicantId=${session?.user?.id}`)
        if (isCurrent) setApplications(result)
      } catch (error) {
        console.error("Failed to load applications.", error)
      }
    }

    void loadApplications()

    return () => {
      isCurrent = false
    }
  }, [session?.user?.id])

  const normalizedQuery = query.trim().toLowerCase()
  const filteredApplications = applications.filter((application) => {
    const matchesArchive = application.isArchived === showArchived
    const matchesSearch =
      application.jobTitle.toLowerCase().includes(normalizedQuery) ||
      application.companyName.toLowerCase().includes(normalizedQuery) ||
      application.status.toLowerCase().includes(normalizedQuery)

    return matchesArchive && matchesSearch
  })

  const pageCount = Math.max(1, Math.ceil(filteredApplications.length / pageSize))
  const visibleApplications = filteredApplications.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  )
  const firstItem = filteredApplications.length ? (currentPage - 1) * pageSize + 1 : 0
  const lastItem = Math.min(currentPage * pageSize, filteredApplications.length)
  const totalApplied = applications.filter((application) => !application.isArchived).length
  const archivedCount = applications.filter((application) => application.isArchived).length
  const shortlisted = applications.filter(
    (application) => !application.isArchived && application.status === "Shortlisted",
  ).length
  const interviews = applications.filter(
    (application) => !application.isArchived && application.status === "Interview",
  ).length
  const offers = applications.filter(
    (application) => !application.isArchived && application.status === "Offered",
  ).length
  const successRate = totalApplied ? Math.round((offers / totalApplied) * 100) : 0

  return (
    <div className="min-h-svh bg-[#0d0d0f] text-neutral-100">
      <header className="flex h-14 items-center justify-between gap-4 border-b border-white/[0.07] px-4 sm:px-7">
        <label className="flex h-9 w-full max-w-[360px] items-center gap-2 rounded-lg border border-white/[0.08] bg-[#101012] px-3 text-neutral-400 focus-within:border-white/20">
          <Search aria-hidden="true" className="size-4 shrink-0" />
          <input
            type="search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value)
              setCurrentPage(1)
            }}
            placeholder="Search applications..."
            aria-label="Search applications"
            className="w-full bg-transparent text-xs text-neutral-200 outline-none placeholder:text-neutral-600"
          />
        </label>
        <div className="flex shrink-0 items-center gap-4 text-neutral-400">
          <button type="button" aria-label="Notifications" className="hover:text-white">
            <Bell aria-hidden="true" className="size-4" />
          </button>
          <button type="button" aria-label="Messages" className="hover:text-white">
            <Mail aria-hidden="true" className="size-4" />
          </button>
          <span className="flex size-8 items-center justify-center rounded-full border border-white/10 bg-[#25252a] text-neutral-300">
            <span className="sr-only">Profile</span>
            <span aria-hidden="true" className="text-[10px] font-semibold">AM</span>
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-[1500px] px-4 pb-10 pt-5 sm:px-7 sm:pt-6">
        <div className="mb-5 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-lg font-semibold tracking-tight text-neutral-100">My Applications</h1>
            <p className="mt-1 text-xs text-neutral-400">
              Track your job applications and interview progress in real-time.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="inline-flex rounded-lg border border-white/[0.08] bg-[#17171a] p-1">
              <button
                type="button"
                aria-pressed={!showArchived}
                onClick={() => {
                  setShowArchived(false)
                  setCurrentPage(1)
                }}
                className={`rounded-md px-3.5 py-1.5 text-[11px] transition-colors ${
                  !showArchived
                    ? "border border-white/[0.08] bg-[#202024] text-neutral-100"
                    : "text-neutral-400 hover:text-neutral-100"
                }`}
              >
                Active
              </button>
              <button
                type="button"
                aria-pressed={showArchived}
                onClick={() => {
                  setShowArchived(true)
                  setCurrentPage(1)
                }}
                className={`rounded-md px-3.5 py-1.5 text-[11px] transition-colors ${
                  showArchived
                    ? "border border-white/[0.08] bg-[#202024] text-neutral-100"
                    : "text-neutral-400 hover:text-neutral-100"
                }`}
              >
                Archived
              </button>
            </div>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex h-9 items-center gap-2 rounded-lg bg-neutral-100 px-3.5 text-[11px] font-semibold text-neutral-900 transition-colors hover:bg-white"
            >
              <Download aria-hidden="true" className="size-3.5" />
              Export PDF
            </button>
          </div>
        </div>

        <section
          aria-label="Application statistics"
          className="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-5"
        >
          {[
            { label: "Total Applied", value: totalApplied.toString(), color: "text-neutral-100" },
            { label: "Archived", value: archivedCount.toString(), color: "text-neutral-100" },
            { label: "Shortlisted", value: shortlisted.toString(), color: "text-neutral-100" },
            { label: "Interviews", value: interviews.toString(), color: "text-amber-400" },
            { label: "Success Rate", value: `${successRate}%`, color: "text-emerald-400" },
          ].map((stat) => (
            <article
              key={stat.label}
              className="rounded-xl border border-white/[0.07] bg-[#141416] px-5 py-3.5"
            >
              <p className="text-[11px] text-neutral-500">{stat.label}</p>
              <p className={`mt-1 text-2xl font-semibold leading-none ${stat.color}`}>{stat.value}</p>
            </article>
          ))}
        </section>

        <section
          aria-label="Job applications"
          className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#141416]"
        >
          <ApplicationsTable items={visibleApplications} onSelect={setSelectedApplication} />
          <footer className="flex flex-col gap-3 border-t border-white/[0.07] bg-[#19191c] px-5 py-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[11px] text-neutral-500">
              Showing {firstItem}–{lastItem} of {filteredApplications.length}{" "}
              {showArchived ? "archived " : ""}applications
            </p>
            <nav aria-label="Applications pages" className="flex items-center gap-1">
              <button
                type="button"
                aria-label="Previous page"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
                className="flex size-7 items-center justify-center rounded-md border border-white/[0.08] text-neutral-400 hover:bg-white/[0.06] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft aria-hidden="true" className="size-4" />
              </button>
              {Array.from({ length: pageCount }, (_, index) => index + 1).map((page) => (
                <button
                  key={page}
                  type="button"
                  aria-current={currentPage === page ? "page" : undefined}
                  onClick={() => setCurrentPage(page)}
                  className={`flex size-7 items-center justify-center rounded-md border text-[11px] ${
                    currentPage === page
                      ? "border-neutral-100 bg-neutral-100 font-semibold text-neutral-900"
                      : "border-white/[0.08] text-neutral-400 hover:bg-white/[0.06]"
                  }`}
                >
                  {page}
                </button>
              ))}
              <button
                type="button"
                aria-label="Next page"
                disabled={currentPage === pageCount}
                onClick={() => setCurrentPage((page) => Math.min(pageCount, page + 1))}
                className="flex size-7 items-center justify-center rounded-md border border-white/[0.08] text-neutral-400 hover:bg-white/[0.06] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronRight aria-hidden="true" className="size-4" />
              </button>
            </nav>
          </footer>
        </section>
      </main>

      {selectedApplication && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSelectedApplication(null)
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="application-details-title"
            className="w-full max-w-md rounded-xl border border-white/10 bg-[#19191c] p-5 shadow-2xl"
          >
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <h2 id="application-details-title" className="text-base font-semibold">
                  Application details
                </h2>
                <p className="mt-1 text-xs text-neutral-500">{selectedApplication.companyName}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedApplication(null)}
                aria-label="Close application details"
                className="rounded-md p-1 text-neutral-400 hover:bg-white/[0.06] hover:text-white"
              >
                <X aria-hidden="true" className="size-4" />
              </button>
            </div>
            <dl className="grid grid-cols-2 gap-x-4 gap-y-4 text-xs">
              <div className="col-span-2">
                <dt className="text-neutral-500">Job title</dt>
                <dd className="mt-1 font-medium text-neutral-200">{selectedApplication.jobTitle}</dd>
              </div>
              <div>
                <dt className="text-neutral-500">Status</dt>
                <dd className="mt-1 text-neutral-200">{selectedApplication.status}</dd>
              </div>
              <div>
                <dt className="text-neutral-500">Applied</dt>
                <dd className="mt-1 text-neutral-200">{formatTimeAgo(selectedApplication.appliedAt)}</dd>
              </div>
              <div>
                <dt className="text-neutral-500">Employment</dt>
                <dd className="mt-1 text-neutral-200">
                  {selectedApplication.jobType ?? "Not specified"}
                </dd>
              </div>
              <div>
                <dt className="text-neutral-500">Work location</dt>
                <dd className="mt-1 text-neutral-200">
                  {selectedApplication.workMode ?? selectedApplication.location ?? "Not specified"}
                </dd>
              </div>
              {selectedApplication.coverLetter && (
                <div className="col-span-2">
                  <dt className="text-neutral-500">Cover letter</dt>
                  <dd className="mt-1 whitespace-pre-wrap text-neutral-300">
                    {selectedApplication.coverLetter}
                  </dd>
                </div>
              )}
            </dl>
          </section>
        </div>
      )}

      <style jsx global>{`
        @media print {
          body,
          div {
            background: #fff !important;
            color: #111 !important;
          }

          header button,
          header input,
          main > div:first-child > div:last-child,
          section[aria-label="Applications pages"],
          [role="dialog"] {
            display: none !important;
          }

          table,
          th,
          td,
          article,
          footer {
            border-color: #ddd !important;
          }
        }
      `}</style>
    </div>
  )
}