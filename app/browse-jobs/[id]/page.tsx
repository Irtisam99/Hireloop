import Link from "next/link"
import { notFound } from "next/navigation"
import {
  Bookmark,
  BriefcaseBusiness,
  Building2,
  CheckCircle2,
  Clock3,
  Euro,
  Globe2,
  Laptop,
  MapPin,
  MousePointerClick,
  ShieldCheck,
  Wallet,
} from "lucide-react"
import type { LucideIcon } from "lucide-react"

import type { NewJob } from "@/lib/types/jobs"
import { getJobs } from "@/lib/api/jobs"
import { getJobById } from "@/lib/api/jobs"
function formatCompensation(job: NewJob) {
  const period =
    job.salaryFrequency === "per year"
      ? "year"
      : job.salaryFrequency === "per month"
        ? "month"
        : "hour"

  return `€${job.minSalary.toLocaleString()} – €${job.maxSalary.toLocaleString()} / ${period}`
}

function toListItems(value: string) {
  return value
    .split(/\n+/)
    .map((item) => item.replace(/^\s*(?:[-*•]|\d+[.)])\s*/, "").trim())
    .filter(Boolean)
}

function getCompanyWebsiteUrl(value: string | undefined) {
  if (!value) return undefined

  try {
    const url = new URL(value)
    return url.protocol === "https:" || url.protocol === "http:" ? url.href : undefined
  } catch {
    return undefined
  }
}

function DetailCard({
  icon: Icon,
  label,
  value,
}: {
  icon: LucideIcon
  label: string
  value: string
}) {
  return (
    <div className="rounded-lg border border-white/[0.07] bg-[#141416] px-3 py-3">
      <div className="flex items-center gap-2 text-neutral-400">
        <Icon aria-hidden="true" className="size-3.5" />
        <span className="text-[8px] font-medium tracking-wide uppercase">{label}</span>
      </div>
      <p className="mt-1 text-[10px] font-medium text-neutral-100">{value}</p>
    </div>
  )
}

function TextList({ items }: { items: string[] }) {
  if (items.length === 0) {
    return <p className="text-[10px] leading-relaxed text-neutral-500">Not provided.</p>
  }

  return (
    <ul className="space-y-2">
      {items.map((item, index) => (
        <li key={`${item}-${index}`} className="flex gap-2.5 text-[10px] leading-relaxed text-neutral-400">
          <span aria-hidden="true" className="mt-[7px] size-1 shrink-0 rounded-full bg-neutral-400" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

export default async function JobDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const job = await getJobById(id)

  if (!job) {
    notFound()
  }

  const responsibilities = toListItems(job.responsibilities)
  const requirements = toListItems(job.requirements)
  const skills = job.skills ?? []
  const benefits = job.benefits ?? []
  const companyWebsite = getCompanyWebsiteUrl(job.companyWebsite?.trim())
  const description = job.description?.trim()

  return (
    <main className="min-h-screen bg-[#09090b] px-4 pb-12 pt-[74px] text-white sm:px-6 lg:px-8 mt-8">
      <div className="mx-auto max-w-[1120px]">
        <section className="flex min-h-[104px] flex-wrap items-center justify-between gap-4 rounded-lg border border-white/[0.07] bg-[#141416] px-4 py-4 sm:px-5 py-4">
          <div className="flex min-w-0 items-center gap-4">
            <div className="flex size-12 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-[#1d1d20] text-neutral-300 shadow-inner shadow-white/[0.03]">
              <Building2 aria-hidden="true" className="size-5" />
            </div>
            <div className="min-w-0">
              <h1 className="truncate text-base font-semibold text-neutral-100 sm:text-lg">
                {job.title}
              </h1>
              <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-neutral-400">
                <span>{job.company}</span>
                <span aria-hidden="true">•</span>
                {job.isVerifiedEmployer ? (
                  <span className="inline-flex items-center gap-1 text-emerald-400">
                    <CheckCircle2 aria-hidden="true" className="size-3" />
                    Verified Employer
                  </span>
                ) : (
                  <span>{job.category}</span>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label={`Save ${job.title}`}
              className="flex size-9 items-center justify-center rounded-md border border-white/[0.08] bg-[#1d1d20] text-neutral-300 transition-colors hover:border-white/20 hover:bg-[#26262a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400"
            >
              <Bookmark aria-hidden="true" className="size-4" />
            </button>
            <Link
              href="/sign-in"
              className="inline-flex h-9 items-center justify-center rounded-md bg-white px-4 text-xs font-semibold text-neutral-900 transition-colors hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Apply Now
            </Link>
          </div>
        </section>

        <div className="mt-3 grid items-start gap-3 lg:grid-cols-[minmax(0,2fr)_minmax(240px,1fr)]">
          <div className="space-y-3">
            <section aria-label="Job summary" className="grid grid-cols-2 gap-2 sm:grid-cols-4 ">
              <DetailCard icon={Euro} label="Salary Range" value={formatCompensation(job)} />
              <DetailCard
                icon={job.isRemote ? Globe2 : MapPin}
                label="Location"
                value={job.isRemote ? `Remote (${job.location})` : job.location}
              />
              <DetailCard icon={Clock3} label="Job Type" value={job.jobType} />
              <DetailCard
                icon={BriefcaseBusiness}
                label="Experience"
                value={job.experience || "Not specified"}
              />
            </section>

            <article className="rounded-lg border border-white/[0.07] bg-[#141416] px-4 py-4 sm:px-5">
              <section>
                <h2 className="text-xs font-semibold text-neutral-100">Job Description</h2>
                <p className="mt-3 text-[10px] leading-[1.65] text-neutral-400">
                  {description || "No job description was provided."}
                </p>
              </section>

              <section className="mt-4 border-t border-white/[0.06] pt-4">
                <h2 className="text-xs font-semibold text-neutral-100">Responsibilities</h2>
                <div className="mt-3">
                  <TextList items={responsibilities} />
                </div>
              </section>

              <section className="mt-4 border-t border-white/[0.06] pt-4">
                <h2 className="text-xs font-semibold text-neutral-100">Requirements</h2>
                {skills.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {skills.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center gap-1 rounded-md border border-white/[0.08] bg-[#19191c] px-2 py-1 text-[9px] text-neutral-300"
                      >
                        <CheckCircle2 aria-hidden="true" className="size-3 text-neutral-500" />
                        {skill}
                      </span>
                    ))}
                  </div>
                )}
                <div className="mt-3">
                  <TextList items={requirements} />
                </div>
              </section>

              <section className="mt-4 border-t border-white/[0.06] pt-4">
                <h2 className="text-xs font-semibold text-neutral-100">Benefits</h2>
                {benefits.length > 0 ? (
                  <ul className="mt-3 grid gap-3 sm:grid-cols-2">
                    {benefits.map((benefit, index) => {
                      const BenefitIcon = [ShieldCheck, Wallet, Laptop, MousePointerClick][index % 4]
                      return (
                        <li key={`${benefit}-${index}`} className="flex items-center gap-2.5 text-[10px] text-neutral-300">
                          <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-white/[0.08] text-neutral-300">
                            <BenefitIcon aria-hidden="true" className="size-3.5" />
                          </span>
                          {benefit}
                        </li>
                      )
                    })}
                  </ul>
                ) : (
                  <p className="mt-2 text-[10px] text-neutral-500">Benefits not specified.</p>
                )}
              </section>
            </article>
          </div>

          <aside className="h-fit rounded-lg border border-white/[0.07] bg-[#141416] p-4">
            <h2 className="text-xs font-semibold text-neutral-100">Company Overview</h2>
            <div
              aria-hidden="true"
              className="relative mt-3 h-[110px] overflow-hidden rounded-md border border-white/[0.06] bg-[#081012]"
            >
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,rgba(80,130,135,0.28),transparent_65%),linear-gradient(180deg,#0b1719,#101719_55%,#080b0c)]" />
              <div className="absolute inset-x-[14%] top-0 h-[78%] border-x border-white/10 bg-[repeating-linear-gradient(90deg,transparent_0,transparent_18%,rgba(115,155,158,0.14)_19%,transparent_20%)]" />
              <div className="absolute inset-x-[29%] top-[12%] h-[62%] border border-cyan-100/15 bg-[linear-gradient(180deg,rgba(115,175,180,0.14),rgba(7,12,14,0.74))] shadow-[0_0_24px_rgba(80,160,170,0.12)]" />
              <div className="absolute inset-x-[22%] bottom-[21%] h-[2px] bg-white/10" />
              <div className="absolute bottom-[12%] left-[39%] h-[10%] w-[22%] bg-[#1d2729]" />
              <div className="absolute bottom-[7%] left-[34%] h-[5%] w-[32%] rounded-sm bg-[#293638]" />
              <div className="absolute inset-x-0 bottom-0 h-[12%] bg-gradient-to-t from-black/60 to-transparent" />
            </div>
            <dl className="mt-2 divide-y divide-white/[0.06]">
              <div className="flex items-center justify-between gap-3 py-3">
                <dt className="text-[8px] tracking-wide text-neutral-500 uppercase">Size</dt>
                <dd className="text-right text-[10px] text-neutral-200">
                  {job.companySize || "Not specified"}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-3 py-3">
                <dt className="text-[8px] tracking-wide text-neutral-500 uppercase">Industry</dt>
                <dd className="text-right text-[10px] text-neutral-200">
                  {job.industry || "Not specified"}
                </dd>
              </div>
            </dl>
            {companyWebsite ? (
              <a
                href={companyWebsite}
                target="_blank"
                rel="noreferrer"
                className="mt-1 flex h-8 items-center justify-center rounded-md border border-white/[0.07] bg-[#1a1a1d] text-[9px] text-neutral-200 transition-colors hover:bg-[#222226] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400"
              >
                Visit Website
              </a>
            ) : (
              <span className="mt-1 flex h-8 items-center justify-center rounded-md border border-white/[0.07] bg-[#1a1a1d] text-[9px] text-neutral-500">
                Website not provided
              </span>
            )}
          </aside>
        </div>
      </div>
    </main>
  )
}
