'use client'

import React from 'react'
import { Button } from '@/components/ui/button'
import { CreditCard, CheckCircle, Download, ChevronRight } from 'lucide-react'

type Feature = {
  label: string
}

type Transaction = {
  date: string
  plan: string
  amount: string
  transactionId: string
  status: string
}

const FEATURES: Feature[] = [
  { label: 'Unlimited Applications' },
  { label: 'Premium Job Insights' },
  { label: 'Priority Candidate Badge' },
  { label: 'Direct Recruiter Messaging' },
]

const TRANSACTIONS: Transaction[] = [
  { date: 'Sep 24, 2023', plan: 'Professional Tier', amount: '$29.00', transactionId: 'TRK-948102-HL', status: 'Paid' },
  { date: 'Aug 24, 2023', plan: 'Professional Tier', amount: '$29.00', transactionId: 'TRK-771920-HL', status: 'Paid' },
  { date: 'Jul 24, 2023', plan: 'Professional Tier', amount: '$29.00', transactionId: 'TRK-531805-HL', status: 'Paid' },
  { date: 'Jun 24, 2023', plan: 'Standard Tier', amount: '$12.00', transactionId: 'TRK-228199-HL', status: 'Paid' },
]

export default function SeekerBillingsPage() {
  return (
    <div className="min-h-screen bg-[#0B0B0F] text-white p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto space-y-6">

        {/* Page Header */}
        <div className="space-y-2">
          <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">Subscription &amp; Billing</h1>
          <p className="text-sm text-neutral-400">
            Manage your professional tier features, recurring payments, and billing history.
          </p>
        </div>

        {/* Two cards: Current Plan + Payment Method */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Current Plan Card */}
          <div className="rounded-xl border border-white/[0.06] bg-[#121214]/80 shadow-sm p-6 sm:p-8 flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-medium text-blue-400 uppercase tracking-wider">Current Plan</span>
              <span className="text-2xl font-bold text-white">$29/mo</span>
            </div>

            <h2 className="text-lg font-semibold text-white mb-1">Professional Tier</h2>
            <p className="text-xs text-neutral-400 mb-6">
              Next billing date: Oct 24, 2023
            </p>

            <p className="text-xs text-neutral-500 mb-3">
              Unlock global job insights and unlimited applications.
            </p>

            <ul className="space-y-2 mb-6">
              {FEATURES.map((feature, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-neutral-300">
                  <CheckCircle className="h-4 w-4 shrink-0 text-green-400 mt-0.5" />
                  <span>{feature.label}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-col sm:flex-row gap-2 mt-auto">
              <Button variant="outline" size="sm" className="w-full sm:w-auto">
                Upgrade Plan
              </Button>
              <Button variant="ghost" size="sm" className="w-full sm:w-auto text-neutral-400 hover:text-white">
                Manage Plan
              </Button>
            </div>
          </div>

          {/* Payment Method Card */}
          <div className="rounded-xl border border-white/[0.06] bg-[#121214]/80 shadow-sm p-6 sm:p-8 flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-white">Payment Method</h2>
              <span className="text-[10px] font-medium text-blue-400 uppercase tracking-wider border border-blue-400/20 bg-blue-400/5 px-2 py-0.5 rounded-full">
                Secure by Stripe
              </span>
            </div>

            <div className="relative flex items-center justify-center gap-2 mb-6">
              <CreditCard className="absolute -left-4 top-1/2 -translate-y-1/2 h-8 w-8 text-blue-400 opacity-60" />
              <div className="relative z-10 rounded-xl bg-gradient-to-br from-[#1a1a2e] to-[#121214] border border-white/[0.08] p-6 shadow-inner overflow-hidden">
                <div className="flex items-center gap-2 mb-4">
                  <div className="h-4 w-4 rounded-full bg-yellow-400" />
                  <div className="h-4 w-4 rounded-full bg-yellow-400 opacity-60" />
                  <div className="h-4 w-4 rounded-full bg-yellow-400 opacity-40" />
                </div>
                <div className="mb-2 text-xs text-neutral-400">Card Holder</div>
                <div className="text-lg font-mono font-bold text-white">ALEXANDER SEEKER</div>
                <div className="mt-6 flex items-baseline gap-1">
                  <span className="text-2xl font-bold text-white tracking-tighter">•••• •••• •••• 4242</span>
                  <div className="ml-auto text-right text-xs text-neutral-400 space-y-1">
                    <div>Expires</div>
                    <div className="text-white font-medium">12/25</div>
                  </div>
                </div>
                <div className="absolute inset-x-0 bottom-0 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                <div className="absolute -bottom-2 left-6 text-neutral-400 text-xs">••••</div>
                <div className="absolute -bottom-2 -right-6 text-neutral-400 text-xs">
                  <svg width="16" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white">
                    <path d="M0 0h24v24H0z" />
                    <rect width="13" height="8" x="2" y="3" rx="2" ry="2" />
                    <line x1="4" y1="7" x2="20" y2="7" />
                  </svg>
                  VISA
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 pt-4 border-t border-white/[0.06]">
              <span className="text-xs text-neutral-400">Ending in 4242</span>
              <div className="flex items-center gap-1 text-sm text-neutral-400 hover:text-white cursor-pointer transition-colors">
                <span>+ Add New Payment Method</span>
                <ChevronRight className="size-4" />
              </div>
            </div>
          </div>
        </div>

        {/* Billing History */}
        <div className="rounded-xl border border-white/[0.06] bg-[#121214]/80 shadow-sm overflow-hidden">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 px-6 sm:px-8 py-5 border-b border-white/[0.06]">
            <h2 className="text-lg font-semibold text-white">Billing History</h2>
            <div className="flex items-center gap-2 text-xs text-neutral-400 cursor-pointer hover:text-white transition-colors">
              <Download className="size-4" /> Export PDF
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-white/[0.06] text-xs font-medium text-neutral-400 uppercase tracking-wider">
                  <th className="px-6 sm:px-8 py-4">Date</th>
                  <th className="px-6 sm:px-8 py-4">Plan</th>
                  <th className="px-6 sm:px-8 py-4 text-right">Amount</th>
                  <th className="px-6 sm:px-8 py-4 text-right">Transaction ID</th>
                  <th className="px-6 sm:px-8 py-4 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06]">
                {TRANSACTIONS.map((tx, i) => (
                  <tr key={i} className="text-sm">
                    <td className="px-6 sm:px-8 py-4 text-white">{tx.date}</td>
                    <td className="px-6 sm:px-8 py-4 text-neutral-300">{tx.plan}</td>
                    <td className="px-6 sm:px-8 py-4 text-right text-white">{tx.amount}</td>
                    <td className="px-6 sm:px-8 py-4 text-right text-neutral-400">{tx.transactionId}</td>
                    <td className="px-6 sm:px-8 py-4 text-right">
                      <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/20 bg-emerald-500/5 px-2 py-0.5 text-[10px] font-medium text-emerald-400">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                        {tx.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Empty state for mobile */}
          {TRANSACTIONS.length === 0 && (
            <div className="px-6 sm:px-8 py-12 text-center">
              <p className="text-sm text-neutral-400">No billing history found.</p>
            </div>
          )}
        </div>

        {/* Help Section */}
        <div className="rounded-xl border border-white/[0.06] bg-[#121214]/80 shadow-sm p-6 sm:p-8 flex items-center justify-between gap-4 sm:gap-6">
          <div className="flex-1">
            <h2 className="text-base font-semibold text-white mb-1">Need help with your invoice?</h2>
            <p className="text-sm text-neutral-400">
              Our support team is available 24/7 to help you resolve any payment issues or clarify billing details.
            </p>
          </div>
          <div className="flex sm:flex-col gap-2">
            <Button variant="outline" size="sm" className="text-neutral-400 hover:text-white">
              Contact Support
            </Button>
            <a href="#" className="text-xs text-neutral-400 hover:text-white transition-colors">
              Read Refund Policy
            </a>
          </div>
        </div>

      </div>
    </div>
  )
}