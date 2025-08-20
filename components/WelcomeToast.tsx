// components/WelcomeToast.tsx
"use client"

import { useState, useEffect, useRef } from 'react'
import { CheckCircle, Crown } from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'
import { usePremium } from '@/contexts/PremiumContext'

export default function WelcomeToast() {
  const { user, profile } = useAuth()
  const { isPremium } = usePremium()
  const [showToast, setShowToast] = useState(false)
  const timeoutRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    // Show welcome toast when user logs in
    if (user && profile) {
      // Check if we should show welcome (avoid showing on every page refresh)
      const hasShownWelcome = sessionStorage.getItem('hasShownWelcome')
      
      if (!hasShownWelcome) {
        console.log('🎉 Showing welcome toast for:', profile.username)
        
        // Mark as shown for this session
        sessionStorage.setItem('hasShownWelcome', 'true')
        
        // Show the toast
        setShowToast(true)
        
        // Auto-hide after 5 seconds - using ref to ensure it doesn't get cleared
        timeoutRef.current = setTimeout(() => {
          console.log('⏰ 5 seconds passed - hiding toast')
          setShowToast(false)
        }, 5000)
      }
    }

    // Cleanup function
    return () => {
      if (timeoutRef.current) {
        console.log('🧹 Cleaning up timer')
        clearTimeout(timeoutRef.current)
        timeoutRef.current = null
      }
    }
  }, [user, profile])

  // Reset the welcome flag when user logs out
  useEffect(() => {
    if (!user) {
      sessionStorage.removeItem('hasShownWelcome')
      // Also hide toast if user logs out
      if (showToast) {
        setShowToast(false)
      }
    }
  }, [user, showToast])

  // Don't render anything if toast shouldn't show
  if (!showToast) {
    console.log('❌ Toast hidden - not rendering')
    return null
  }

  console.log('✅ Toast visible - rendering')

  return (
    <div className="fixed bottom-24 left-1/2 transform -translate-x-1/2 z-50 animate-in slide-in-from-bottom-8 fade-in duration-500">
      <div className="bg-gradient-to-r from-[#ff914d] to-[#e8823d] text-white px-6 py-3 rounded-2xl shadow-2xl border border-white/10 backdrop-blur-sm">
        <div className="flex items-center gap-3">
          <CheckCircle className="w-5 h-5 text-white flex-shrink-0" />
          <div className="flex items-center gap-2">
            <span className="font-medium">
              Welcome back, {profile?.username || user?.email?.split('@')[0]}!
            </span>
            {isPremium && <Crown className="w-4 h-4 text-yellow-300 flex-shrink-0" />}
          </div>
        </div>
      </div>
    </div>
  )
}