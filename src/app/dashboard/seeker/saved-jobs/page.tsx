'use client'

import React from 'react'
import { Button } from '@/components/ui/button'
import { Bookmark, Plus, Building2 } from 'lucide-react'
import { useSession } from '@/lib/auth-client'

type JobRow = {
  _id: string
  title: string
  companyName: string
  location: string
  isRemote: boolean
  category: string
  jobType?: string
  salaryMin?: number
  salaryMax?: number
  salaryBonus?: string
}

const SeekerSaveJobPage = () => {
  const { data: session } = useSession()
  const user = session?.user as any

  const savedJobs = [
    {
      _id: '1',
      title: 'Senior Product Designer',
      companyName: 'TechFlow',
      location: 'San Francisco, CA',
      isRemote: false,
      category: 'Design',
      jobType: 'Hybrid',
      salaryMin: 160,
      salaryMax: 200,
    },
    {
      _id: '2',
      title: 'Frontend Engineer',
      companyName: 'Vercel',
      location: 'Remote',
      isRemote: true,
      category: 'Engineering',
      jobType: 'Full-time',
      salaryMin: 140,
      salaryMax: 180,
    },
    {
      _id: '3',
      title: 'Staff UX Researcher',
      companyName: 'Linear',
      location: 'New York, NY',
      isRemote: true,
      category: 'UX',
      jobType: 'On-site',
      salaryMin: 180,
      salaryMax: 220,
    },
    {
      _id: '4',
      title: 'Full Stack Developer',
      companyName: 'Meta',
      location: 'Menlo Park, CA',
      isRemote: false,
      category: 'Engineering',
      jobType: 'Hybrid',
      salaryMin: 150,
      salaryMax: 210,
      salaryBonus: 'Bonus',
    },
    {
      _id: '5',
      title: 'Design Systems Lead',
      companyName: 'Spotify',
      location: 'Remote',
      isRemote: true,
      category: 'Design',
      jobType: 'Full-time',
      salaryMin: 210,
      salaryMax: 250,
    },
  ]

  return (
    <div className="min-h-screen bg-[#0B0B0F] text-white p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto space-y-6">

        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Saved Jobs
            </h1>
            <p className="mt-1 text-sm text-neutral-400">
              Manage and track your bookmarked opportunities.
            </p>
          </div>

          <div className="flex items-end gap-3">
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

        {/* Top stat cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Stats (desktop only) */}
          <div className="hidden lg:flex gap-3">
            <div className="flex-1 rounded-xl border border-white/[0.06] bg-[#121214]/80 p-4 shadow-sm">
              <div className="flex items-center gap-2">
                <Bookmark className="h-5 w-5 text-neutral-400" />
                <span className="text-xs text-neutral-400 uppercase tracking-wider font-medium">
                  Total Saved
                </span>
              </div>
              <div className="mt-1 text-xl font-bold text-white">
                {savedJobs.length}
              </div>
            </div>
            <div className="flex-1 rounded-xl border border-white/[0.06] bg-[#121214]/80 p-4 shadow-sm">
              <div className="flex items-center gap-2">
                <span className="h-5 w-5 text-neutral-400" aria-hidden>
                  {/* Clock placeholder using SVG path */}
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                </span>
                <span className="text-xs text-neutral-400 uppercase tracking-wider font-medium">
                  Closing Soon
                </span>
              </div>
              <div className="mt-1 text-xl font-bold text-white">3</div>
            </div>
          </div>
        </div>

        {/* Filter & Sort Row */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:justify-between">
          <div className="flex flex-wrap gap-2">
            <Button
              variant="outline"
              className="px-3 py-1 text-xs text-neutral-400 rounded-md hover:text-white transition-colors"
            >
              All Saved
            </Button>
            <Button
              variant="outline"
              className="px-3 py-1 text-xs text-neutral-400 rounded-md hover:text-white transition-colors"
            >
              Design (8)
            </Button>
            <Button
              variant="outline"
              className="px-3 py-1 text-xs text-neutral-400 rounded-md hover:text-white transition-colors"
            >
              Engineering (12)
            </Button>
            <Button
              variant="outline"
              className="px-3 py-1 text-xs text-neutral-400 rounded-md hover:text-white transition-colors"
            >
              Product (4)
            </Button>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-neutral-400 hidden sm:inline">Sort by:</span>
            <select
              className="rounded-md border border-white/[0.06] bg-[#121214]/80 px-3 py-1 text-xs text-neutral-400 outline-none focus:border-white/30 transition-colors"
            >
              <option>Recently Saved</option>
              <option>Recently Applied</option>
              <option>Job Title</option>
              <option>Company</option>
            </select>
          </div>
        </div>

        {/* Jobs Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {savedJobs.map((job) => (
            <div key={job._id} className="rounded-xl border border-white/[0.06] bg-[#121214]/80 shadow-sm overflow-hidden flex flex-col">
              <div className="flex items-start gap-4 p-6 md:p-8">
                {/* Job Icon */}
                <div className="w-10 h-10 rounded-lg bg-[#1a1a1f] flex items-center justify-center shrink-0">
                  <Bookmark className="h-5 w-5 text-neutral-400" />
                </div>

                {/* Job Details */}
                <div className="flex-1 min-w-0">
                  <h2 className="text-xl font-semibold text-white truncate">
                    {job.title}
                  </h2>
                  <div className="flex items-center gap-2 text-sm text-gray-400 mt-1">
                    <Building2 aria-hidden className="h-4 w-4 shrink-0" />
                    <span className="truncate">{job.companyName}</span>
                  </div>
                  <div className="mt-1 text-xs text-neutral-500">
                    {job.location}{job.isRemote ? ' • Remote' : ' • On-site'}
                  </div>
                  <div className="mt-1 text-xs text-neutral-500">
                    {job.category} • {job.jobType}
                  </div>
                  <div className="mt-1 text-xs text-neutral-500">
                    ${job.salaryMin}k - ${job.salaryMax}k{' '}
                    {job.salaryBonus && `+ ${job.salaryBonus}`}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center justify-end gap-3 pt-6 md:pt-8">
                  <Bookmark
                    className="h-6 w-6 text-white cursor-pointer hover:text-white"
                    onClick={() => console.log('Bookmark clicked')}
                  />
                  <Button
                    variant="outline"
                    size="sm"
                    className="text-white hover:text-neutral-300"
                  >
                    Apply Now
                  </Button>
                </div>
              </div>
            </div>
          ))}

          {/* Load More */}
          {savedJobs.length > 0 && (
            <div className="col-span-full mt-8 text-center">
              <Button
                variant="outline"
                size="lg"
                className="text-neutral-400 hover:text-white transition-colors w-full sm:w-auto"
              >
                Load More
              </Button>
            </div>
          )}
        </div>

      </div>
    </div>
  )
}

export default SeekerSaveJobPage