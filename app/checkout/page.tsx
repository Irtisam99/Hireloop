import Link from "next/link"
import { ArrowLeft, LockKeyhole, ShieldCheck } from "lucide-react"
import { toast } from 'sonner'

const CheckoutPage = async ({ searchParams }: { searchParams: Promise<{ cancelled?: string }> }) => {

  const { cancelled } = await searchParams;

  if (cancelled) {
    toast.error('Order cancelled');
    console.log('Order cancelled');
  }

  return (
    <main className="flex min-h-screen flex-col bg-[#080809] text-white">
      <div className="mx-auto grid w-full flex-1 grid-cols-1 gap-12 px-6 pt-10 pb-16 md:w-[80vw] md:max-w-[1000px] md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-10 md:px-0 md:pt-16">
        <section aria-label="Order summary">
          <div className="flex items-center gap-4">
            <Link
              href="/browse-jobs"
              aria-label="Back to jobs"
              className="text-neutral-400 transition-colors hover:text-white"
            >
              <ArrowLeft className="size-5" />
            </Link>
            <span className="flex size-8 items-center justify-center rounded-md bg-[#1c1c1e] text-neutral-300">
              <LockKeyhole className="size-4" />
            </span>
          </div>

          <div className="mt-2">
            <p className="text-[10px] font-semibold tracking-[0.12em] text-neutral-400 uppercase">
              Choose a currency
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <div className="flex h-10 items-center gap-2 rounded-md border border-white/80 bg-[#111113] px-3 text-xs font-medium shadow-[0_0_0_1px_rgba(255,255,255,0.12)]">
                <span aria-hidden="true">🇧🇩</span>
                <span>BDT 2,553.33</span>
              </div>
              <div className="flex h-10 items-center gap-2 rounded-md border border-white/10 bg-transparent px-3 text-xs text-neutral-400">
                <span aria-hidden="true">🇺🇸</span>
                <span>$20.00</span>
              </div>
            </div>
            <p className="mt-2 text-[10px] italic text-neutral-500">
              1 USD = 127.6665 BDT
            </p>
          </div>

          <div className="mt-6 border-t border-white/10 pt-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h1 className="text-sm font-semibold">Hireloop Pro Plan</h1>
                <p className="mt-1 text-xs text-neutral-400">
                  Access to all features
                </p>
              </div>
              <p className="text-sm font-semibold">BDT 2,553.33</p>
            </div>
          </div>
        </section>

        <section aria-label="Payment details" className="md:pt-0">
          <div className="flex h-6 items-center justify-end">
            <span className="rounded-sm bg-[#252528] px-2 py-0.5 text-[9px] font-semibold tracking-wider text-neutral-200">
              SANDBOX
            </span>
          </div>

          <div className="mt-3 flex h-[30px] items-center justify-center gap-3 rounded-md bg-[#00d084] text-sm font-medium text-[#062c1e]">
            <span className="flex items-center gap-1">
              <span className="flex size-3 items-center justify-center rounded-full bg-[#062c1e] text-[8px] font-bold text-[#00d084]">
                i
              </span>
              link
            </span>
            <span aria-hidden="true" className="h-5 w-px bg-black/20" />
            <span className="rounded-sm bg-[#635bff] px-1.5 py-0.5 text-[9px] font-bold text-white">
              VISA
            </span>
            <span className="text-xs">4242</span>
          </div>

          <div className="my-5 flex items-center gap-3 text-[10px] font-medium tracking-wider text-neutral-500">
            <span className="h-px flex-1 bg-white/10" />
            OR
            <span className="h-px flex-1 bg-white/10" />
          </div>

          <div>
            <h2 className="text-[11px] font-semibold">Contact information</h2>
            <label
              htmlFor="email"
              className="mt-2 block text-[10px] text-neutral-400"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="email@example.com"
              className="mt-1.5 h-8 w-full rounded-md border border-white/[0.08] bg-[#1b1b1d] px-3 text-xs text-white outline-none placeholder:text-neutral-500 focus:border-white/30"
            />
          </div>

          <div className="mt-4">
            <h2 className="mb-2 text-[11px] font-semibold">Payment method</h2>
            <div className="overflow-hidden rounded-md border border-white/[0.1]">
              <div className="flex h-9 items-center gap-2 border-b border-white/[0.1] bg-[#19191b] px-3 text-xs text-neutral-200">
                <ShieldCheck className="size-4 text-neutral-400" />
                Secure payment
              </div>
              <div className="bg-[#101012] p-4">
                <p className="text-[10px] font-semibold tracking-wide text-neutral-400 uppercase">
                  Before you continue
                </p>
                <p className="mt-2 text-xs leading-5 text-neutral-300">
                  You’ll be taken to our secure payment provider to complete
                  your Hireloop Pro subscription. Your payment details are
                  entered securely there and are never stored by Hireloop.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-4 rounded-md border border-white/[0.1] p-3">
            <p className="text-xs font-medium">Secure and encrypted checkout</p>
            <p className="mt-1 text-[10px] leading-4 text-neutral-500">
              Review your plan and total before confirming your payment.
            </p>
          </div>

          <form action="/api/checkout_sessions" method="POST">
            <button type="submit" role="link"
              className="mt-4 h-[38px] w-full rounded-md bg-[#006ee6] text-xs font-semibold text-white shadow-lg shadow-blue-950/30 transition-colors hover:bg-[#0879f5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
            >
              Pay
            </button>
          </form>


        </section>
      </div>

      <footer className="flex min-h-24 flex-col items-center justify-center border-t border-white/[0.08] text-[10px] text-neutral-500">
        <p>Powered by Stripe</p>
        <div className="mt-3 flex gap-5">
          <span>Terms</span>
          <span>Privacy</span>
        </div>
      </footer>
    </main>
  )
}

export default CheckoutPage