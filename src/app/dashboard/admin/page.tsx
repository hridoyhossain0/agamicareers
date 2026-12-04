'use client'
import React, { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useSession } from '@/lib/auth-client'

const AdminDashboardPage = () => {
  const router = useRouter()
  const { data: session } = useSession()
  const user = session?.user

  // Role-based access: only admins can access this page
  useEffect(() => {
    if (user?.role !== 'admin') {
      router.push('/dashboard/seeker')
    }
  }, [user?.role, router])

  return (
    <div>
      <AdminDashboardPage />
    </div>
  )
}

export default AdminDashboardPage