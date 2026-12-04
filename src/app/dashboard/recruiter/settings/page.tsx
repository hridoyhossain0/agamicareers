'use client'

import React, { useState } from 'react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { FileText, X, Plus } from 'lucide-react'
import { useSession } from '@/lib/auth-client'

function getInitials(name: string) {
  const parts = name.trim().split(/[\s@._-]+/).filter(Boolean).slice(0, 2)
  const initials = parts.map((part) => part[0]?.toUpperCase() ?? '').join('')
  return initials || 'U'
}

export default function RecruiterSettingsPage() {
  const { data: session } = useSession()
  const user = session?.user as
    | { name?: string | null; email?: string | null; image?: string | null; role?: string | null }
    | undefined

  // Use real user data, fall back to reasonable defaults if not available
  const fullName = user?.name ?? 'Recruiter Name'
  const email = user?.email ?? 'recruiter@example.com'
  const headline = user?.name ? `Recruiter at ${user.name.split(' ')[0] || 'Company'} Hiring` : 'Senior Recruiter'
  const bio = user?.bio || 'Professional recruiter dedicated to finding top talent for your organization.'

  const [skills, setSkills] = useState<string[]>(['Recruiting', 'Sourcing', 'Candidate Assessment'])
  const [newSkill, setNewSkill] = useState('')

  const addSkill = () => {
    const value = newSkill.trim()
    if (!value) return
    if (skills.some((skill) => skill.toLowerCase() === value.toLowerCase())) {
      setNewSkill('')
      return
    }
    setSkills((prev) => [...prev, value])
    setNewSkill('')
  }

  const removeSkill = (skill: string) => {
    setSkills((prev) => prev.filter((item) => item !== skill))
  }

  const displayName = user?.name || fullName

  return (
    <div className="min-h-screen bg-[#0B0B0F] text-white p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Page Header */}
        <div className="mb-6 space-y-1.5">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">Settings</h1>
          <p className="text-sm text-neutral-400">
            Manage your account details and professional profile.
          </p>
        </div>

        {/* Main Grid: left form column + right resume column */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* LEFT COLUMN */}
          <div className="lg:col-span-2 space-y-6">
            {/* Profile Information */}
            <section className="rounded-xl border border-white/[0.06] bg-[#121214]/80 p-6 sm:p-8 shadow-sm">
              <h2 className="text-lg font-semibold text-white mb-6">Profile Information</h2>

              {/* Avatar row */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-6">
                <Avatar size="lg" className="size-16 after:border-neutral-700">
                  <AvatarImage src={user?.image ?? undefined} alt={displayName} className="grayscale" />
                  <AvatarFallback className="bg-neutral-800 text-lg text-white">
                    {getInitials(displayName)}
                  </AvatarFallback>
                </Avatar>

                <div className="flex flex-col gap-1">
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-fit border-white/10 bg-neutral-900/60 text-neutral-200 hover:bg-neutral-800 hover:text-white"
                  >
                    Change Avatar
                  </Button>
                  <p className="text-xs text-neutral-500">JPG, GIF or PNG. Max size of 5MB.</p>
                </div>
              </div>

              {/* Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label htmlFor="fullName" className="text-xs text-neutral-400">
                    Full Name
                  </Label>
                  <Input
                    id="fullName"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="h-10 border-white/[0.06] bg-neutral-900/60 text-sm text-white placeholder:text-neutral-600 focus-visible:border-white/30 focus-visible:ring-white/10"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="email" className="text-xs text-neutral-400">
                    Email Address
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-10 border-white/[0.06] bg-neutral-900/60 text-sm text-white placeholder:text-neutral-600 focus-visible:border-white/30 focus-visible:ring-white/10"
                  />
                </div>
              </div>

              {/* Buttons */}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Button
                  size="sm"
                  className="h-9 rounded-lg bg-white px-4 text-sm font-semibold text-neutral-900 hover:bg-neutral-200"
                >
                  Update Profile
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="h-9 rounded-lg border-white/10 bg-neutral-900/60 px-4 text-sm text-neutral-200 hover:bg-neutral-800 hover:text-white"
                >
                  Reset Password
                </Button>
              </div>
            </section>

            {/* Professional Details */}
            <section className="rounded-xl border border-white/[0.06] bg-[#121214]/80 p-6 sm:p-8 shadow-sm">
              <h2 className="text-lg font-semibold text-white mb-6">Professional Details</h2>

              <div className="space-y-5">
                {/* Headline */}
                <div className="space-y-1.5">
                  <Label htmlFor="headline" className="text-xs text-neutral-400">
                    Professional Headline
                  </Label>
                  <Input
                    id="headline"
                    value={headline}
                    onChange={(e) => setHeadline(e.target.value)}
                    className="h-10 border-white/[0.06] bg-neutral-900/60 text-sm text-white placeholder:text-neutral-600 focus-visible:border-white/30 focus-visible:ring-white/10"
                  />
                </div>

                {/* Bio */}
                <div className="space-y-1.5">
                  <Label htmlFor="bio" className="text-xs text-neutral-400">
                    Bio
                  </Label>
                  <Textarea
                    id="bio"
                    rows={4}
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    className="min-h-[110px] resize-none border-white/[0.06] bg-neutral-900/60 text-sm text-white placeholder:text-neutral-600 focus-visible:border-white/30 focus-visible:ring-white/10"
                  />
                </div>

                {/* Skills */}
                <div className="space-y-2">
                  <Label className="text-xs text-neutral-400">Skills</Label>
                  <div className="flex flex-wrap items-center gap-2 rounded-lg border border-white/[0.06] bg-neutral-900/60 p-2.5">
                    {skills.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-neutral-800/80 py-1 pl-3 pr-1.5 text-xs text-neutral-200"
                      >
                        {skill}
                        <button
                          type="button"
                          onClick={() => removeSkill(skill)}
                          aria-label={`Remove ${skill}`}
                          className="flex size-4 items-center justify-circle rounded-full text-neutral-500 hover:bg-white/10 hover:text-white transition-colors"
                        >
                          <X className="size-3" />
                        </button>
                      </span>
                    ))}
                    <input
                      value={newSkill}
                      onChange={(e) => setNewSkill(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault()
                          addSkill()
                        }
                      }}
                      placeholder="Add a skill..."
                      className="min-w-[110px] flex-1 bg-transparent px-1 text-xs text-white outline-none placeholder:text-neutral-600"
                    />
                    <button
                      type="button"
                      onClick={addSkill}
                      aria-label="Add skill"
                      className="flex size-6 items-center justify-circle rounded-full text-neutral-500 hover:bg-white/10 hover:text-white transition-colors"
                    >
                      <Plus className="size-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="mt-6">
                <Button
                  size="sm"
                  className="h-9 rounded-lg bg-white px-4 text-sm font-semibold text-neutral-900 hover:bg-neutral-200"
                >
                  Save Details
                </Button>
              </div>
            </section>
          </div>

          {/* RIGHT COLUMN: Resume */}
          <div className="lg:col-span-1">
            <section className="rounded-xl border border-white/[0.06] bg-[#121214]/80 p-6 sm:p-8 shadow-sm">
              <h2 className="text-lg font-semibold text-white mb-2">Resume</h2>
              <p className="text-xs text-neutral-400 mb-5">
                Upload your most recent resume to enable one-click applications.
              </p>

              {/* Drop zone */}
              <div className="rounded-lg border border-dashed border-white/15 bg-neutral-900/40 p-5 text-center">
                <div className="mx-auto mb-3 flex size-10 items-center justify-center rounded-md border border-white/10 bg-neutral-800/80">
                  <FileText className="size-5 text-neutral-400" />
                </div>
                <p className="truncate text-sm font-medium text-neutral-200">
                  Resume PDF
                </p>
                <p className="mt-1 text-xs text-neutral-500">
                  Last updated —
                </p>
              </div>

              {/* Resume actions */}
              <div className="mt-4 grid grid-cols-2 gap-3">
                <Button
                  variant="outline"
                  size="sm"
                  className="h-9 rounded-lg border-white/10 bg-neutral-900/60 text-sm text-neutral-200 hover:bg-neutral-800 hover:text-white"
                >
                  Replace
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="h-9 rounded-lg border-white/10 bg-neutral-900/60 text-sm text-neutral-200 hover:bg-neutral-800 hover:text-white"
                >
                  Remove
                </Button>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}