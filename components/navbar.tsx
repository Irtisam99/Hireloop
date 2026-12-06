"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { Menu, X } from "lucide-react"

import { cn } from "@/lib/utils"
import { useSession, signOut } from "@/lib/auth-client"



export function Navbar() {
  const { data: session } = useSession()

  const NAV_LINKS = [
    { name: "Browse Jobs", href: "/browse-jobs" },
    { name: "Company", href: "/companies" },
    { name: "Pricing", href: "/pricing" },
    { name: "Dashboard", href: `/dashboard/${session?.user?.role || "seeker"}` },
  ] as const
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false)

  // Close the drawer with Escape and lock body scroll while it is open.
  React.useEffect(() => {
    if (!isMobileMenuOpen) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMobileMenuOpen(false)
    }

    document.body.style.overflow = "hidden"
    window.addEventListener("keydown", onKeyDown)

    return () => {
      document.body.style.overflow = ""
      window.removeEventListener("keydown", onKeyDown)
    }
  }, [isMobileMenuOpen])

  return (
    <>
      <header className="absolute inset-x-0 top-0 z-40 px-4 pt-4 sm:px-6 lg:px-10">
        <div className="mx-auto flex h-[58px] w-full max-w-[1320px] items-center justify-between rounded-xl bg-[#141414] px-7 shadow-xl shadow-black/20 ring-1 ring-white/5 sm:px-8">
          {/* Brand */}
          <Link href="/" className="flex shrink-0 items-center">
            <Image
              src="/logo.png"
              alt="HireLoop"
              width={160}
              height={44}
              className="h-8 w-auto"
              preload
            />
          </Link>

          {/* Desktop navigation */}
          <nav className="hidden items-center gap-7 md:flex">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-[11px] font-medium text-neutral-400 transition-colors hover:text-white"
              >
                {link.name}
              </Link>
            ))}

            <span className="h-7 w-px bg-white/15" aria-hidden="true" />

            {
              session?.user ?

                <>
                  <span className="text-sm font-medium text-white">
                    Welcome {session.user.name}
                  </span>
                  <button
                    onClick={() => signOut()}
                    className="text-sm font-medium text-white hover:text-indigo-300"
                  >
                    Sign Out
                  </button>
                </>
                : <>
                  <Link
                    href="/sign-in"
                    className="text-sm font-medium text-indigo-400 transition-colors hover:text-indigo-300"
                  >
                    Sign In
                  </Link>

                  <Link
                    href="/sign-up"
                    className="inline-flex h-10 items-center justify-center rounded-lg bg-[#5b5cf0] px-5 text-sm font-semibold text-white transition-colors hover:bg-indigo-500"
                  >
                    Get Started
                  </Link>

                </>
            }
          </nav>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(true)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-neutral-200 transition-colors hover:bg-white/10 md:hidden"
            aria-label="Open menu"
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </header>

      {/* Mobile drawer overlay */}
      <div
        className={cn(
          "fixed inset-0 z-50 bg-black/60 backdrop-blur-sm transition-opacity duration-300 md:hidden",
          isMobileMenuOpen ? "opacity-100" : "pointer-events-none opacity-0"
        )}
        onClick={() => setIsMobileMenuOpen(false)}
        aria-hidden="true"
      />

      {/* Mobile drawer */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        inert={!isMobileMenuOpen}
        className={cn(
          "fixed inset-y-0 right-0 z-50 flex w-72 max-w-[85vw] flex-col bg-[#141414] p-6 shadow-2xl ring-1 ring-white/10 transition-transform duration-300 ease-out md:hidden",
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <div className="mb-8 flex items-center justify-between">
          <Image
            src="/logo.png"
            alt="HireLoop"
            width={130}
            height={36}
            className="h-9 w-auto"
          />
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(false)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-neutral-300 transition-colors hover:bg-white/10"
            aria-label="Close menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex flex-col gap-1">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="rounded-lg px-3 py-3 text-sm font-medium text-neutral-300 transition-colors hover:bg-white/10 hover:text-white"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {
          session?.user ?
            <>
              <span className="mt-auto text-xl font-medium text-white">
                Welcome {session.user.name}
              </span>
              <button
                onClick={() => {
                  signOut()
                  setIsMobileMenuOpen(false)
                }}
                className="mt-4 text-m font-medium text-white hover:text-indigo-300 mr-40"
              >
                Sign Out
              </button>
            </>

            : <>
              <div className="mt-auto flex flex-col gap-3 pt-6">
                <Link
                  href="/sign-in"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="inline-flex h-11 w-full items-center justify-center rounded-xl border border-white/15 text-sm font-medium text-indigo-400 transition-colors hover:bg-white/5"
                >
                  Sign In
                </Link>
                <Link
                  href="/sign-up"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="inline-flex h-11 w-full items-center justify-center rounded-xl bg-indigo-500 text-sm font-semibold text-white transition-colors hover:bg-indigo-600"
                >
                  Get Started
                </Link>
              </div>
            </>
        }
      </div>
    </>
  )
}
