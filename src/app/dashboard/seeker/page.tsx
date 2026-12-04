'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useSession } from '@/lib/auth-client'

import {
  Briefcase,
  FileText,
  Calendar,
  UserCircle,
  MessageCircle,
  AlertCircle,
  Plus,
  ChevronRight,
} from 'lucide-react'

import { Button } from '@/components/ui/button'

type IconComponent = React.ComponentType<{ className?: string }>

type StatCard = {
  title: string
  value: number
  icon: IconComponent
  color: string
  bg: string
}

type ActivityItem = {
  id: string
  title: string
  subtitle: string
  time: string
  icon: IconComponent
  iconColor: string
}

const STAT_CARDS: StatCard[] = [
  {
    title: 'Saved Jobs',
    value: 12,
    icon: FileText,
    color: 'text-blue-400',
    bg: 'bg-blue-500/10 border-blue-500/20',
  },
  {
    title: 'Applications Submitted',
    value: 24,
    icon: FileText,
    color: 'text-purple-400',
    bg: 'bg-purple-500/10 border-purple-500/20',
  },
  {
    title: 'Interviews Scheduled',
    value: 3,
    icon: Calendar,
    color: 'text-amber-400',
    bg: 'bg-amber-500/10 border-amber-500/20',
  },
  {
    title: 'Offers Received',
    value: 1,
    icon: UserCircle,
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/10 border-emerald-500/20',
  },
]

const RECENT_ACTIVITY: ActivityItem[] = [
  {
    id: '1',
    title: 'Application for Senior Product Designer at TechFlow updated to "Under Review"',
    subtitle: 'Application status changed',
    time: '2 hours ago',
    icon: FileText,
    iconColor: 'text-amber-400',
  },
  {
    id: '2',
    title: 'New Job Alert: Lead Frontend Engineer at FinGrid matches your profile.',
    subtitle: 'Recommended job',
    time: '5 hours ago',
    icon: Briefcase,
    iconColor: 'text-green-400',
  },
  {
    id: '3',
    title: 'You have a new message from Sarah Jenkins (Hiring Manager at CloudOps).',
    subtitle: 'New message',
    time: '1 day ago',
    icon: MessageCircle,
    iconColor: 'text-blue-400',
  },
]

export default function SeekerDashboardPage() {
  const router = useRouter()
  const { data: session } = useSession()
  const user = session?.user

  // Role-based access: only seekers can access this page
  useEffect(() => {
    if (user?.role !== 'seeker') {
      router.push('/dashboard/admin')
    }
  }, [user?.role, router])

  const [viewAll, setViewAll] = useState(false)

  return (
    <div className="min-h-screen bg-[#0B0B0F] text-white p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Seeker Portal
            </h1>
            <p className="mt-1 text-sm text-neutral-400">
              Track your applications, saved jobs, and interview progress.
            </p>
          </div>

          <div className="flex items-end gap-3">
            <Link
              href='/dashboard/seeker/post-resume'
              className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-neutral-900 shadow-sm hover:bg-neutral-100 transition-colors"
            >
              <Plus className="size-4" /> Post Resume
            </Link>
          </div>
        </div>

        {/* Stat Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {STAT_CARDS.map((card) => {
            const Icon = card.icon
            return (
              <div
                key={card.title}
                className="rounded-xl border border-neutral-800 bg-[#121214]/80 p-4 sm:p-6 shadow-sm"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className={`p-2 rounded-lg bg-current/10 ${card.color}`}>
                    <Icon className="size-5 sm:size-6" />
                  </div>
                </div>
                <p className="text-sm text-neutral-400">{card.title}</p>
                <h2 className="mt-1 text-2xl sm:text-3xl font-bold text-white">
                  {card.value}
                </h2>
              </div>
            )
          })}
        </div>

        {/* Recent Activity */}
        <section className="rounded-xl border border-neutral-800 bg-[#121214]/80 p-4 sm:p-6 shadow-sm">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-lg sm:text-xl font-semibold text-white">
              Recent Activity
            </h2>
            {RECENT_ACTIVITY.length > 3 && (
              <button
                onClick={() => setViewAll(!viewAll)}
                className="inline-flex items-center gap-1 text-xs sm:text-sm text-neutral-400 hover:text-white transition-colors"
              >
                {viewAll ? 'Show Less' : 'View All Activity'}
                <ChevronRight
                  className={`size-3 sm:size-4 transition-transform duration-200 ${
                    viewAll ? 'rotate-90' : ''
                  }`}
                />
              </button>
            )}
          </div>

          <div className="space-y-3">
            {RECENT_ACTIVITY.map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.id}
                  className="flex items-start gap-3 p-3 rounded-lg hover:bg-white/[0.03] transition-colors cursor-pointer"
                >
                  <div className={`flex shrink-0 items-center justify-center w-9 h-9 rounded-md bg-[#1a1a1f] ${item.iconColor}`}>
                    <Icon className="size-4 sm:size-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-white leading-snug">
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-xs text-neutral-500">
                      {item.subtitle}
                    </p>
                    <span className="text-xs text-neutral-600">{item.time}</span>
                  </div>
                </div>
              )
            })}
          </div>

          {RECENT_ACTIVITY.length === 0 && (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <AlertCircle className="size-10 mx-auto text-neutral-600 mb-3" />
              <p className="text-sm text-neutral-400">No recent activity yet.</p>
            </div>
          )}
        </section>

        {/* Floating Add Button (desktop bottom-right) */}
        <div className="fixed bottom-8 right-8">
          <Button
            variant="outline"
            size="icon"
            className="rounded-full bg-white text-neutral-900 shadow-lg hover:bg-neutral-100"
            aria-label="Add new"
          >
            <Plus className="size-5" />
          </Button>
        </div>
      </div>
    </div>
  )
}