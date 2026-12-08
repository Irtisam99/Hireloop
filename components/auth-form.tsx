"use client"

import * as React from "react"
import Link from "next/link"
import {
  Briefcase,
  Eye,
  EyeOff,
  Lock,
  Mail,
  Search,
  ShieldCheck,
  User,
} from "lucide-react"
import { useSearchParams } from "next/navigation"
import { cn } from "@/lib/utils"
import { authClient } from "@/lib/auth-client"
import { useRouter } from "next/navigation"

type AuthMode = "sign-in" | "sign-up"

export type SignInFormData = {
  email: string
  password: string
  remember: boolean
}

export type UserRole = "seeker" | "recruiter" | "admin"

export type SignUpFormData = {
  name: string
  email: string
  password: string
  confirmPassword: string
  role: UserRole
}

const ROLES: {
  value: UserRole
  label: string
  icon: React.ComponentType<{ className?: string }>
}[] = [
  { value: "seeker", label: "Job Seeker", icon: Search },
  { value: "recruiter", label: "Recruiter", icon: Briefcase },
  { value: "admin", label: "Admin", icon: ShieldCheck },
]

const COPY = {
  "sign-in": {
    title: "Welcome back",
    subtitle: "Sign in to continue your job search with HireLoop.",
    submit: "Sign In",
    switchText: "Don't have an account?",
    switchLabel: "Sign up",
    switchHref: "/sign-up",
  },
  "sign-up": {
    title: "Create your account",
    subtitle: "Join HireLoop and find your dream job faster.",
    submit: "Create Account",
    switchText: "Already have an account?",
    switchLabel: "Sign in",
    switchHref: "/sign-in",
  },
} as const

export function AuthForm({ mode }: { mode: AuthMode }) {
  const router=useRouter()
  const copy = COPY[mode]
  const [showPassword, setShowPassword] = React.useState(false)
  const searchParams=useSearchParams()
  const ridirectTo=searchParams.get("redirectTo")?? "/"

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)

    if (mode === "sign-in") {
      const datas: SignInFormData = {
        email: String(formData.get("email") ?? ""),
        password: String(formData.get("password") ?? ""),
        remember: formData.get("remember") === "on",
      }
      // TODO: integrate sign-in (e.g. authClient.signIn.email)

      const {data,error}=await authClient.signIn.email({
        email: datas.email,
        password: datas.password,
        callbackURL: ridirectTo
      })

      console.log("Sign-in response:", { data, error });

    } else {
      const datas: SignUpFormData = {
        name: String(formData.get("name") ?? ""),
        email: String(formData.get("email") ?? ""),
        password: String(formData.get("password") ?? ""),
        confirmPassword: String(formData.get("confirmPassword") ?? ""),
        role: (formData.get("role") as UserRole | null) ?? "seeker",
      }
      // TODO: integrate sign-up (e.g. authClient.signUp.email)

      if (datas.password !== datas.confirmPassword) {
        console.error("Passwords do not match")
        return
      }
      const { data, error } = await authClient.signUp.email({
        name: datas.name,
        email: datas.email,
        password: datas.password,
        role: datas.role,
        callbackURL: "/"
      })

      console.log("Sign-up response:", { data, error })
      if(!error){
        router.push("/")
      }
    
    }
  }

  const handleGoogle = () => {
    // TODO: integrate Google sign-in (e.g. authClient.signIn.social)
    console.log(`${mode}: continue with Google clicked`)
  }

  return (
    <div className="w-full max-w-md rounded-2xl border border-white/10 bg-[#141414] p-6 shadow-2xl shadow-black/40 sm:p-8">
      {/* Toggle between pages */}
      <div className="grid grid-cols-2 gap-1 rounded-xl bg-white/5 p-1">
        {(["sign-in", "sign-up"] as const).map((tab) => (
          <Link
            key={tab}
            href={`/${tab}`}
            aria-current={mode === tab ? "page" : undefined}
            className={cn(
              "rounded-lg py-2 text-center text-sm font-medium transition-colors",
              mode === tab
                ? "bg-[#5b5cf0] text-white"
                : "text-neutral-400 hover:text-white"
            )}
          >
            {tab === "sign-in" ? "Sign In" : "Sign Up"}
          </Link>
        ))}
      </div>

      <div className="mt-6 text-center">
        <h1 className="text-2xl font-bold tracking-tight text-white">
          {copy.title}
        </h1>
        <p className="mt-2 text-sm text-neutral-400">{copy.subtitle}</p>
      </div>

      <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
        {mode === "sign-up" && (
          <fieldset className="flex flex-col gap-1.5">
            <legend className="mb-1.5 text-sm font-medium text-neutral-300">
              I am a
            </legend>
            <div className="grid grid-cols-3 gap-2">
              {ROLES.map(({ value, label, icon: Icon }) => (
                <label key={value} className="cursor-pointer">
                  <input
                    type="radio"
                    name="role"
                    value={value}
                    defaultChecked={value === "seeker"}
                    className="peer sr-only"
                  />
                  <span className="flex flex-col items-center gap-1.5 rounded-lg border border-white/10 bg-[#0a0a0a] px-2 py-3 text-xs font-medium text-neutral-400 transition-colors peer-checked:border-[#5b5cf0] peer-checked:bg-[#5b5cf0]/10 peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-[#5b5cf0]/50 hover:text-white">
                    <Icon className="h-4 w-4" />
                    {label}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
        )}

        {mode === "sign-up" && (
          <Field
            id="name"
            label="Full name"
            icon={User}
            type="text"
            autoComplete="name"
            placeholder="John Doe"
          />
        )}

        <Field
          id="email"
          label="Email"
          icon={Mail}
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
        />

        <Field
          id="password"
          label="Password"
          icon={Lock}
          type={showPassword ? "text" : "password"}
          autoComplete={mode === "sign-in" ? "current-password" : "new-password"}
          placeholder="••••••••"
          minLength={mode === "sign-up" ? 8 : undefined}
          trailing={
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="text-neutral-500 transition-colors hover:text-white"
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4" />
              ) : (
                <Eye className="h-4 w-4" />
              )}
            </button>
          }
        />

        {mode === "sign-up" && (
          <Field
            id="confirmPassword"
            label="Confirm password"
            icon={Lock}
            type={showPassword ? "text" : "password"}
            autoComplete="new-password"
            placeholder="••••••••"
            minLength={8}
          />
        )}

        {mode === "sign-in" && (
          <div className="flex items-center justify-between text-sm">
            <label className="flex cursor-pointer items-center gap-2 text-neutral-400">
              <input
                type="checkbox"
                name="remember"
                className="h-4 w-4 accent-[#5b5cf0]"
              />
              Remember me
            </label>
            <Link
              href="#"
              className="text-indigo-400 transition-colors hover:text-indigo-300"
            >
              Forgot password?
            </Link>
          </div>
        )}

        <button
          type="submit"
          className="mt-2 inline-flex h-11 w-full items-center justify-center rounded-lg bg-[#5b5cf0] text-sm font-semibold text-white transition-colors hover:bg-indigo-500"
        >
          {copy.submit}
        </button>
      </form>

      <div className="my-6 flex items-center gap-3">
        <span className="h-px flex-1 bg-white/10" />
        <span className="text-xs text-neutral-500 uppercase">or</span>
        <span className="h-px flex-1 bg-white/10" />
      </div>

      <button
        type="button"
        onClick={handleGoogle}
        className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg border border-white/15 text-sm font-medium text-white transition-colors hover:bg-white/5"
      >
        <GoogleIcon />
        Continue with Google
      </button>

      <p className="mt-6 text-center text-sm text-neutral-400">
        {copy.switchText}{" "}
        <Link
          href={copy.switchHref}
          className="font-medium text-indigo-400 transition-colors hover:text-indigo-300"
        >
          {copy.switchLabel}
        </Link>
      </p>
    </div>
  )
}

type FieldProps = React.ComponentProps<"input"> & {
  id: string
  label: string
  icon: React.ComponentType<{ className?: string }>
  trailing?: React.ReactNode
}

function Field({ id, label, icon: Icon, trailing, ...inputProps }: FieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-neutral-300">
        {label}
      </label>
      <div className="flex items-center gap-3 rounded-lg border border-white/10 bg-[#0a0a0a] px-3 transition-colors focus-within:border-[#5b5cf0]">
        <Icon className="h-4 w-4 shrink-0 text-neutral-500" />
        <input
          id={id}
          name={id}
          required
          className="h-11 w-full bg-transparent text-sm text-white placeholder:text-neutral-600 focus:outline-none"
          {...inputProps}
        />
        {trailing}
      </div>
    </div>
  )
}

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
      <path
        fill="#EA4335"
        d="M12 10.2v3.9h5.5c-.2 1.3-1.6 3.9-5.5 3.9-3.3 0-6-2.7-6-6.1s2.7-6.1 6-6.1c1.9 0 3.1.8 3.8 1.5l2.6-2.5C16.8 3.2 14.6 2.2 12 2.2 6.6 2.2 2.2 6.6 2.2 12s4.4 9.8 9.8 9.8c5.7 0 9.4-4 9.4-9.6 0-.6-.1-1.1-.2-1.6H12z"
      />
    </svg>
  )
}
