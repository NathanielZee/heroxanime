"use client"

import { useEffect, useState } from "react"
import { useRouter, usePathname } from "next/navigation"
import { useAuth } from "@/contexts/AuthContext"
import { SplashScreen } from "@/components/splash-screen"

interface AuthGuardProps {
  children: React.ReactNode
}

export default function AuthGuard({ children }: AuthGuardProps) {
  const { user, loading } = useAuth()
  const router = useRouter()
  const pathname = usePathname()
  
  // State to control splash screen
  const [showSplash, setShowSplash] = useState(false)
  const [hasCheckedSplash, setHasCheckedSplash] = useState(false)

  // Routes that don't require authentication
  const publicRoutes = ['/auth', '/reset-password']
  const isPublicRoute = publicRoutes.includes(pathname)

  useEffect(() => {
    // Only run logic after auth is loaded
    if (!loading && !hasCheckedSplash) {
      setHasCheckedSplash(true)
      
      // Check if user has seen splash screen before (in this session)
      const hasSeenSplash = sessionStorage.getItem('hasSeenSplash')
      
      if (!user && pathname === '/' && !hasSeenSplash) {
        // First-time visitor on home page - show splash screen
        setShowSplash(true)
      } else if (!user && !isPublicRoute) {
        // User not authenticated and trying to access protected route - redirect to auth
        router.push('/auth')
      } else if (user && pathname === '/auth') {
        // User authenticated but on auth page - redirect to home
        router.push('/')
      }
    }
  }, [user, loading, isPublicRoute, router, pathname, hasCheckedSplash])

  // Handle closing splash screen (user clicks login/register)
  const handleCloseSplash = () => {
    // Mark that user has seen splash screen for this session
    sessionStorage.setItem('hasSeenSplash', 'true')
    setShowSplash(false)
    // Don't redirect here - let the splash screen buttons handle navigation
  }

  // Show loading spinner while checking auth
  if (loading || !hasCheckedSplash) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <div className="mb-4">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#ff914d] mx-auto"></div>
          </div>
          <p className="text-gray-400">Loading...</p>
        </div>
      </div>
    )
  }

  // Show splash screen for first-time visitors
  if (showSplash) {
    return <SplashScreen onClose={handleCloseSplash} />
  }

  // Show auth page if user is not authenticated and not on public route
  if (!user && !isPublicRoute) {
    return null // Router will handle redirect to /auth
  }

  // Show the app content
  return <>{children}</>
}