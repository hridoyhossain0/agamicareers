'use client'
import React, { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useSession } from '@/lib/auth-client'
import RecruiterDashboard from '@/componants/dashboard/RecruiterDashboard'

const RecruiterDashboardPage = () => {
  const router = useRouter()
  const { data: session } = useSession()
  const user = session?.user

  // Role-based access: only recruiters can access this page
  useEffect(() => {
    if (user?.role !== 'recruiter') {
      router.push('/dashboard/admin')
    }
  }, [user?.role, router])

  return (
    <div>
      <RecruiterDashboard/>
    </div>
  )
}

export default RecruiterDashboardPage