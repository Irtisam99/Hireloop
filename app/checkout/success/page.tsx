import Link from "next/link"
import { notFound, redirect } from "next/navigation"
import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  ReceiptText,
} from "lucide-react"
import { stripe } from "@/lib/stripe"
import { checkoutVerify } from "@/lib/actions/payment"

export default async function CheckoutSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string | string[] }>
}) {
  const { session_id } = await searchParams

  if (typeof session_id !== "string" || session_id.length === 0) {
    notFound()
  }

  const session = await stripe.checkout.sessions.retrieve(session_id, {
    expand: ["payment_intent"],
  })

  if (session.status !== "complete" || session.payment_status !== "paid") {
    redirect("/checkout")
  }

  await checkoutVerify(session_id)

  const transactionId =
    typeof session.payment_intent === "string"
      ? session.payment_intent
      : session.payment_intent?.id
  const currency = session.currency?.toUpperCase()
  const currencyFormatter = currency
    ? new Intl.NumberFormat("en-US", { style: "currency", currency })
    : null
  const amount =
    typeof session.amount_total === "number" && currencyFormatter
      ? currencyFormatter.format(
          session.amount_total /
            10 **
              (currencyFormatter.resolvedOptions().maximumFractionDigits ?? 2)
        )
      : "See your receipt"
  const paidAt = new Date(session.created * 1000).toLocaleString("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  })

  return (
    <main className="min-h-screen bg-[#080809] px-5 pt-14 pb-12 text-white sm:px-8 sm:pt-20">
      <div className="mx-auto w-full max-w-2xl">
        <Link
          href="/browse-jobs"
          className="mb-6 inline-flex items-center gap-2 text-sm text-neutral-400 transition-colors hover:text-white"
        >
          <ArrowLeft className="size-4" />
          Back to Hireloop
        </Link>

        <section className="overflow-hidden rounded-2xl border border-white/10 bg-[#111113] shadow-2xl shadow-black/30">
          <div className="border-b border-white/10 px-6 py-7 sm:px-8 sm:py-9">
            <div className="flex size-12 items-center justify-center rounded-full bg-emerald-400/10 text-emerald-400">
              <CheckCircle2 className="size-7" />
            </div>
            <p className="mt-6 text-xs font-semibold tracking-[0.16em] text-emerald-400 uppercase">
              Payment complete
            </p>
            <h1 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
              Thank you for your purchase
            </h1>
            <p className="mt-3 max-w-lg text-sm leading-6 text-neutral-400">
              Your Hireloop Pro plan is ready. A receipt will be sent to the
              email address used at checkout.
            </p>
          </div>

          <div className="space-y-6 px-6 py-6 sm:px-8 sm:py-8">
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-white/[0.08] bg-black/20 p-4">
                <p className="text-xs text-neutral-500">Plan</p>
                <p className="mt-2 text-sm font-medium">Hireloop Pro</p>
              </div>
              <div className="rounded-xl border border-white/[0.08] bg-black/20 p-4">
                <p className="text-xs text-neutral-500">Total paid</p>
                <p className="mt-2 text-sm font-medium">{amount}</p>
              </div>
              <div className="rounded-xl border border-white/[0.08] bg-black/20 p-4">
                <p className="flex items-center gap-2 text-xs text-neutral-500">
                  <CalendarDays className="size-3.5" />
                  Date
                </p>
                <p className="mt-2 text-sm font-medium">{paidAt}</p>
              </div>
              <div className="rounded-xl border border-white/[0.08] bg-black/20 p-4">
                <p className="flex items-center gap-2 text-xs text-neutral-500">
                  <ReceiptText className="size-3.5" />
                  Payment status
                </p>
                <p className="mt-2 text-sm font-medium text-emerald-400">
                  Paid
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-emerald-400/20 bg-emerald-400/[0.04] p-4 sm:p-5">
              <p className="text-xs font-semibold tracking-wide text-neutral-300 uppercase">
                Transaction ID
              </p>
              {transactionId ? (
                <code className="mt-3 block font-mono text-sm break-all text-emerald-300">
                  {transactionId}
                </code>
              ) : (
                <p className="mt-3 text-sm text-neutral-300">
                  Stripe did not return a transaction ID for this payment.
                </p>
              )}
              <p className="mt-3 text-xs leading-5 text-neutral-500">
                Keep this ID for your records or when contacting support.
              </p>
            </div>

            <Link
              href="/browse-jobs"
              className="inline-flex h-11 w-full items-center justify-center rounded-lg bg-[#006ee6] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#0879f5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
            >
              Continue to Hireloop
            </Link>
          </div>
        </section>
      </div>
    </main>
  )
}
