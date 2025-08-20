// app/auth/callback/page.tsx
"use client"

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/AuthContext'

export default function AuthCallback() {
  const router = useRouter()
  const { user, loading } = useAuth()

  useEffect(() => {
    const handleCallback = async () => {
      try {
        // Import Supabase client
        const { supabase } = await import('@/lib/supabase')
        
        // Handle the auth callback
        const { data, error } = await supabase.auth.getSession()
        
        if (error) {
          console.error('Auth callback error:', error)
          router.push('/auth?error=callback_failed')
          return
        }

        if (data.session) {
          // Successfully authenticated, redirect to home
          router.push('/')
        } else {
          // No session, redirect back to auth
          router.push('/auth')
        }
      } catch (error) {
        console.error('Error in auth callback:', error)
        router.push('/auth?error=callback_failed')
      }
    }

    // Only handle callback if not loading and no user yet
    if (!loading) {
      if (user) {
        // User is already authenticated, go to home
        router.push('/')
      } else {
        // Handle the callback
        handleCallback()
      }
    }
  }, [loading, user, router])

  return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <div className="text-center">
        <div className="mb-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#ff914d] mx-auto"></div>
        </div>
        <p className="text-gray-400">Completing sign-in...</p>
      </div>
    </div>
  )
}