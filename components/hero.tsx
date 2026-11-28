import Image from "next/image"
import Link from "next/link"
import { Briefcase, Building2, MapPin, Search, Star, Users } from "lucide-react"

import globeImg from "@/app/images/globe.png"

const TRENDING = ["Product Designer", "AI Engineering", "Dev-ops Engineer"]

const STATS = [
  { icon: Briefcase, value: "50K", label: "Active Jobs" },
  { icon: Building2, value: "12K", label: "Companies" },
  { icon: Users, value: "2M", label: "Job Seekers" },
  { icon: Star, value: "97%", label: "Satisfaction Rate" },
]

const STARS = [
  { top: "6%", left: "12%", size: 2, opacity: 0.35 },
  { top: "10%", left: "30%", size: 1, opacity: 0.3 },
  { top: "7%", left: "48%", size: 1, opacity: 0.25 },
  { top: "12%", left: "68%", size: 2, opacity: 0.3 },
  { top: "9%", left: "86%", size: 1, opacity: 0.35 },
  { top: "18%", left: "18%", size: 1, opacity: 0.3 },
  { top: "22%", left: "40%", size: 2, opacity: 0.25 },
  { top: "16%", left: "60%", size: 1, opacity: 0.3 },
  { top: "20%", left: "80%", size: 2, opacity: 0.3 },
  { top: "28%", left: "8%", size: 2, opacity: 0.35 },
  { top: "30%", left: "26%", size: 1, opacity: 0.3 },
  { top: "26%", left: "52%", size: 1, opacity: 0.25 },
  { top: "32%", left: "72%", size: 2, opacity: 0.35 },
  { top: "28%", left: "90%", size: 1, opacity: 0.3 },
]

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#0a0a0a] text-white">
      {/* Background glow + stars */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-x-0 top-0 h-80 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.05),transparent_70%)]" />
        {STARS.map((star) => (
          <span
            key={`${star.top}-${star.left}`}
            className="absolute rounded-full bg-white"
            style={{
              top: star.top,
              left: star.left,
              width: star.size,
              height: star.size,
              opacity: star.opacity,
            }}
          />
        ))}
      </div>

      {/* Top content */}
      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-4 pt-[112px] text-center sm:px-6 sm:pt-[152px]">
        {/* Badge */}
        <div className="flex items-center gap-3 sm:gap-4">
          <span className="hidden h-px w-16 bg-gradient-to-r from-transparent to-white/25 sm:block" />
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 backdrop-blur-sm">
            <span className="flex h-6 w-6 items-center justify-center rounded-md bg-orange-500">
              <Briefcase className="h-3.5 w-3.5 text-white" />
            </span>
            <span className="text-sm font-semibold text-white">50,000+</span>
            <span className="text-[11px] font-medium tracking-wider text-neutral-400 uppercase">
              New Jobs This Month
            </span>
          </div>
          <span className="hidden h-px w-16 bg-gradient-to-l from-transparent to-white/25 sm:block" />
        </div>

        {/* Headline */}
        <h1 className="mt-5 text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-4xl lg:text-[34px]">
          Find Your Dream Job Today
        </h1>

        {/* Subheadline */}
        <p className="mt-3 max-w-xl text-sm leading-[1.55] text-neutral-400 sm:text-[12px]">
          HireLoop connects top talent with world-class companies. Browse thousands
          of curated opportunities and land your next role — faster.
        </p>

        {/* Search */}
        <form action="/jobs" method="get" className="mt-6 w-full max-w-[620px]">
          <div className="flex flex-col gap-2 rounded-2xl border border-white/10 bg-[#141414]/90 p-2 shadow-2xl shadow-black/40 sm:flex-row sm:items-center">
            <div className="flex flex-1 items-center gap-3 rounded-xl px-4 py-3">
              <Search className="h-5 w-5 shrink-0 text-neutral-400" />
              <input
                type="text"
                name="q"
                placeholder="Job title, skill or company"
                className="w-full bg-transparent text-sm text-white placeholder:text-neutral-500 focus:outline-none"
              />
            </div>

            <span className="hidden h-8 w-px shrink-0 bg-white/10 sm:block" />

            <div className="flex flex-1 items-center gap-3 rounded-xl px-4 py-3">
              <MapPin className="h-5 w-5 shrink-0 text-neutral-400" />
              <input
                type="text"
                name="location"
                placeholder="Location or Remote"
                className="w-full bg-transparent text-sm text-white placeholder:text-neutral-500 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              aria-label="Search jobs"
              className="inline-flex h-12 items-center justify-center rounded-lg bg-[#5b5cf0] px-5 text-white transition-colors hover:bg-indigo-500 sm:w-12 sm:px-0"
            >
              <Search className="h-5 w-5" />
            </button>
          </div>
        </form>

        {/* Trending */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
          <span className="text-[11px] text-neutral-400">Trending Position</span>
          {TRENDING.map((position) => (
            <Link
              key={position}
              href={`/jobs?q=${encodeURIComponent(position)}`}
              className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-neutral-300 transition-colors hover:bg-white/10 hover:text-white"
            >
              {position}
            </Link>
          ))}
        </div>
      </div>

      {/* Globe + stats */}
      <div className="relative mt-15 h-[520px] w-full overflow-hidden sm:h-[540px] lg:h-[520px]">
        <Image
          src={globeImg}
          alt=""
          fill
          sizes="100vw"
          priority
          className="scale-[1] object-cover object-[center_58%]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,#0a0a0a_0%,rgba(10,10,10,0.22)_8%,transparent_24%,transparent_100%)]" />

        <p className="absolute inset-x-0 top-[43%] mx-auto max-w-md px-6 text-center text-xl leading-[1.25] font-light text-balance text-white/90 sm:max-w-2xl sm:text-[35px] lg:top-[46%]">
          Assisting over <span className="font-medium">15,000</span> job seekers
          <br className="hidden sm:inline" />
          <span className="sm:ml-1.5">find their dream positions.</span>
        </p>

        {/* Stat cards */}
        <div className="absolute inset-x-0 bottom-0">
          <div className="mx-auto grid max-w-[1080px] grid-cols-2 gap-3 px-4 sm:gap-4 sm:px-6 lg:grid-cols-4">
            {STATS.map(({ icon: Icon, value, label }) => (
              <div
                key={label}
                className="flex h-[148px] flex-col justify-between rounded-lg border border-white/[0.06] bg-[#141414] px-5 py-5 shadow-[0_18px_50px_rgba(0,0,0,0.32)]"
              >
                <Icon className="h-[17px] w-[17px] text-neutral-400" strokeWidth={1.5} />
                <div>
                  <div className="text-[34px] leading-none font-bold tracking-tight text-white">{value}</div>
                  <div className="mt-2 text-[11px] leading-none text-neutral-400">{label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
