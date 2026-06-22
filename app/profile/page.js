"use client"

import React, { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useSession } from 'next-auth/react'

const Profile = () => {
  const { data: session, status } = useSession()
  const router = useRouter()

  useEffect(() => {
    if (status !== "loading" && !session) {
      router.push('/login')
    }
  }, [session, status, router])

  return (
    <div>
      Profile Page
    </div>
  )
}

export default Profile