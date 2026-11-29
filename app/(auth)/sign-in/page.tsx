import type { Metadata } from "next"

import { AuthForm } from "@/components/auth-form"

export const metadata: Metadata = {
  title: "Sign In | HireLoop",
}

export default function SignInPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#0a0a0a] px-4 pt-28 pb-12">
      <AuthForm mode="sign-in" />
    </main>
  )
}
