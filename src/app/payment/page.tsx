import Link from 'next/link';
import { Suspense } from 'react';

/**
 * Stripe-hosted Checkout.
 *
 * Card details are never collected or transmitted by this page: the form POSTs
 * to the server, which creates a Checkout Session and answers with a 303
 * redirect to Stripe's hosted payment page
 * (https://docs.stripe.com/payments/checkout).
 *
 * The price and the success URL live on the server (`app/api/checkout_sessions`),
 * so the amount can't be tampered with from the browser — the form only submits
 * the request, it never posts line items.
 *
 * `searchParams` is request-time data, so it is read inside a <Suspense>
 * boundary — otherwise `cacheComponents` fails the build with
 * `blocking-prerender-runtime`. Everything else stays in the static shell.
 */

const BRAND_NAME = 'AgamiCareers';
const PLAN_NAME = 'AgamiCareers Pro Plan';
const PLAN_DESCRIPTION = 'Access to all features';
const AMOUNT = 20.0;
const CURRENCY_SYMBOL = '$';

/** Server route that creates the Checkout Session and redirects to Stripe. */
const CHECKOUT_ENDPOINT = '/api/checkout_sessions';

type PaymentPageProps = {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

/** Reads `?canceled=…` and shows the "you backed out" notice when present. */
async function CanceledNotice({ searchParams }: Pick<PaymentPageProps, 'searchParams'>) {
    const { canceled } = await searchParams;

    if (!canceled) return null;

    console.log(
        'Order canceled -- continue to shop around and check out when you\'re ready.'
    );

    return (
        <p
            role="status"
            className="mb-8 rounded-lg border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-200"
        >
            Your payment was canceled — you can try again whenever you&apos;re ready.
        </p>
    );
}

export default function PaymentPage({ searchParams }: PaymentPageProps) {
    const formattedAmount = `${CURRENCY_SYMBOL}${AMOUNT.toFixed(2)}`;

    return (
        <div className="min-h-screen w-full bg-[#09090b] text-white flex flex-col items-center px-4 py-8 sm:px-8 sm:py-12 font-sans antialiased">
            {/* Main Centered Container */}
            <div className="w-full max-w-4xl">
                <Suspense fallback={null}>
                    <CanceledNotice searchParams={searchParams} />
                </Suspense>

                {/* Top Navigation / Back Button */}
                <header className="mb-10 sm:mb-14">
                    <Link
                        href="/"
                        className="group inline-flex items-center gap-3 text-base sm:text-lg font-semibold text-white hover:text-zinc-300 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-md"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth={2}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="w-5 h-5 text-zinc-400 group-hover:text-white group-hover:-translate-x-0.5 transition-all"
                            aria-hidden="true"
                        >
                            <path d="M19 12H5" />
                            <path d="M12 19l-7-7 7-7" />
                        </svg>
                        <span>{BRAND_NAME}</span>
                    </Link>
                </header>

                {/* Responsive Two-Column Grid */}
                <main className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 lg:gap-24 items-start">
                    {/* Left Column: Order Summary */}
                    <section aria-labelledby="order-summary-heading" className="w-full">
                        <h2
                            id="order-summary-heading"
                            className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-6"
                        >
                            Order Summary
                        </h2>

                        {/* Plan Details Row */}
                        <div className="flex items-start justify-between gap-4 pb-6 border-b border-zinc-800/90">
                            <div>
                                <h3 className="text-base sm:text-lg font-semibold text-zinc-100">
                                    {PLAN_NAME}
                                </h3>
                                <p className="text-sm text-zinc-400 mt-1">{PLAN_DESCRIPTION}</p>
                            </div>
                            <span className="text-base sm:text-lg font-semibold text-zinc-100 tabular-nums">
                                {formattedAmount}
                            </span>
                        </div>

                        {/* Total Row */}
                        <div className="flex items-center justify-between pt-6">
                            <span className="text-base sm:text-lg font-semibold text-zinc-100">
                                Total
                            </span>
                            <span className="text-base sm:text-lg font-semibold text-zinc-100 tabular-nums">
                                {formattedAmount}
                            </span>
                        </div>
                    </section>

                    {/* Right Column: Payment Method & Action */}
                    <section aria-labelledby="payment-method-heading" className="w-full">
                        <h2
                            id="payment-method-heading"
                            className="text-sm sm:text-base font-semibold text-zinc-100 mb-5"
                        >
                            Payment method
                        </h2>

                        {/* Card Info Box */}
                        <div className="rounded-lg border border-zinc-800 bg-[#141416] overflow-hidden">
                            {/* Box Header */}
                            <div className="flex items-center gap-2.5 px-4 py-3.5 bg-[#1c1c1f] border-b border-zinc-800">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth={1.75}
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    className="w-4 h-4 text-zinc-400"
                                    aria-hidden="true"
                                >
                                    <rect width="20" height="14" x="2" y="5" rx="2" />
                                    <line x1="2" x2="22" y1="10" y2="10" />
                                </svg>
                                <span className="text-sm font-medium text-zinc-200">Card</span>
                            </div>

                            {/* Box Body */}
                            <div className="p-4 sm:p-5">
                                <p className="text-sm leading-relaxed text-zinc-400">
                                    You&apos;ll be redirected to Stripe&apos;s secure checkout to
                                    complete your payment. Card details are never stored on{' '}
                                    {BRAND_NAME}.
                                </p>
                            </div>
                        </div>

                        {/* Primary CTA — a real form POST so the 303 redirect to
                            Stripe's hosted Checkout is followed by the browser. */}
                        <form action={CHECKOUT_ENDPOINT} method="POST">
                            <button
                                type="submit"
                                className="mt-6 w-full rounded-lg bg-[#0d6efd] hover:bg-[#0b5ed7] active:bg-[#0a58ca] py-3.5 px-6 text-sm sm:text-base font-semibold text-white shadow-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090b]"
                            >
                                {`Pay ${formattedAmount}`}
                            </button>
                        </form>

                        {/* Footer Security Badge */}
                        <div className="mt-4 flex items-center justify-center gap-1.5 text-xs text-zinc-500">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth={2}
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="w-3.5 h-3.5"
                                aria-hidden="true"
                            >
                                <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
                                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                            </svg>
                            <span>Powered by Stripe</span>
                        </div>
                    </section>
                </main>
            </div>
        </div>
    );
}
