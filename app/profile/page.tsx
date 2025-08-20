"use client"

import { useEffect, useState } from "react"
import { ChevronRight, Settings, HelpCircle, LogOut, Home, Calendar, Bookmark, User, Crown } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { usePremium } from "@/contexts/PremiumContext"
import { useAuth } from "@/contexts/AuthContext"

export default function ProfilePage() {
  const router = useRouter()
  const { user, profile, loading: authLoading, signOut } = useAuth()
  
  // Premium context
  const { isPremium, premiumStatus, getDaysRemaining } = usePremium()

  const handleSignIn = () => {
    router.push("/auth")
  }

  const handleSignOut = async () => {
    try {
      await signOut()
      router.push("/")
    } catch (error) {
      console.error("Error signing out:", error)
    }
  }

  const daysRemaining = getDaysRemaining()

  if (authLoading) {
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

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-3">
          <Image src="/logo.png" alt="H Anime Logo" width={32} height={32} className="object-contain" />
          <h1 className="text-xl font-bold text-white">Profile</h1>
        </div>
        
        {/* Premium Badge in Header */}
        {user && isPremium && (
          <div className="bg-gradient-to-r from-[#ff914d] to-orange-600 px-3 py-1 rounded-full flex items-center gap-1.5">
            <Crown className="w-4 h-4 text-white" />
            <span className="text-white text-xs font-bold">PREMIUM</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="px-6 pb-24">
        {!user ? (
          /* Sign In Prompt */
          <div className="bg-gray-900 rounded-lg p-6 mb-6">
            <h2 className="text-lg font-bold text-white mb-2">My profile</h2>
            <p className="text-gray-400 text-sm mb-6">Sign in to synchronize your anime</p>
            <button
              onClick={handleSignIn}
              className="w-full bg-[#ff914d] hover:bg-[#e8823d] text-white font-medium py-3 rounded-full transition-colors"
            >
              Continue
            </button>
          </div>
        ) : (
          /* User Profile */
          <div className="bg-gray-900 rounded-lg p-6 mb-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h2 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
                  Welcome back!
                  {isPremium && (
                    <Crown className="w-5 h-5 text-[#ff914d]" />
                  )}
                </h2>
                <p className="text-gray-400 text-sm mb-1">{profile?.username || user.email?.split('@')[0]}</p>
                <p className="text-gray-500 text-xs mb-4">{user.email}</p>
              </div>
            </div>

            {/* Premium Status Card */}
            {isPremium ? (
              <div className="mb-4 p-4 bg-gradient-to-r from-[#ff914d]/10 to-orange-600/10 border border-[#ff914d]/30 rounded-xl">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-[#ff914d] to-orange-600 rounded-full flex items-center justify-center">
                    <Crown className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-white font-bold">Premium Member</h3>
                    <p className="text-[#ff914d] text-sm font-medium">
                      {premiumStatus.tier && premiumStatus.tier.charAt(0).toUpperCase() + premiumStatus.tier.slice(1)} Plan
                    </p>
                  </div>
                </div>
                
                {daysRemaining !== null && (
                  <div className="flex items-center justify-between">
                    <span className="text-gray-300 text-sm">Days remaining:</span>
                    <span className="text-white font-bold">
                      {daysRemaining > 0 ? `${daysRemaining} days` : 'Expired'}
                    </span>
                  </div>
                )}
              </div>
            ) : (
              /* Premium Upgrade Prompt */
              <div className="mb-4 p-4 bg-gray-800/50 border border-gray-700 rounded-xl">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center">
                    <Crown className="w-5 h-5 text-gray-400" />
                  </div>
                  <div>
                    <h3 className="text-white font-bold">Free User</h3>
                    <p className="text-gray-400 text-sm">Limited downloads & features</p>
                  </div>
                </div>
                
                <Link 
                  href="/premium"
                  className="inline-flex items-center gap-2 bg-[#ff914d] hover:bg-[#e8823d] text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                >
                  <Crown className="w-4 h-4" />
                  Upgrade to Premium
                </Link>
              </div>
            )}

            <button onClick={handleSignOut} className="flex items-center gap-2 text-[#ff914d] text-sm hover:underline">
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
          </div>
        )}

        {/* Settings Menu */}
        <div className="space-y-1">
          <Link href="/premium" className="w-full flex items-center justify-between p-4 hover:bg-gray-900 rounded-lg transition-colors">
            <div className="flex items-center gap-3">
              <Crown className="w-5 h-5 text-[#ff914d]" />
              <span className="text-white">Premium</span>
              {isPremium && (
                <span className="bg-[#ff914d] text-white px-2 py-0.5 rounded-full text-xs font-bold">
                  ACTIVE
                </span>
              )}
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </Link>

          <Link href="/settings" className="w-full flex items-center justify-between p-4 hover:bg-gray-900 rounded-lg transition-colors">
            <div className="flex items-center gap-3">
              <Settings className="w-5 h-5 text-white" />
              <span className="text-white">Settings</span>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </Link>

          <Link href="/help-center" className="w-full flex items-center justify-between p-4 hover:bg-gray-900 rounded-lg transition-colors">
            <div className="flex items-center gap-3">
              <HelpCircle className="w-5 h-5 text-white" />
              <span className="text-white">Help center</span>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </Link>
        </div>
      </div>

      {/* Bottom Navigation with Premium Crown */}
      <div className="fixed bottom-0 left-0 right-0 bg-black border-t border-gray-800">
        <div className="flex justify-around items-center py-3">
          <Link href="/" className="flex flex-col items-center gap-1">
            <Home className="w-5 h-5 text-gray-400" />
            <span className="text-xs text-gray-400">Home</span>
          </Link>
          <Link href="/schedule" className="flex flex-col items-center gap-1">
            <Calendar className="w-5 h-5 text-gray-400" />
            <span className="text-xs text-gray-400">Schedule</span>
          </Link>
          <Link href="/my-list" className="flex flex-col items-center gap-1">
            <Bookmark className="w-5 h-5 text-gray-400" />
            <span className="text-xs text-gray-400">My List</span>
          </Link>
          <Link href="/profile" className="flex flex-col items-center gap-1 relative">
            <div className="relative">
              <User className="w-5 h-5 text-[#ff914d]" />
              {/* Premium Crown Icon */}
              {user && isPremium && (
                <Crown className="w-3 h-3 text-[#ff914d] absolute -top-1 -right-1 bg-black rounded-full" />
              )}
            </div>
            <span className="text-xs text-[#ff914d] font-medium">Profile</span>
          </Link>
        </div>
      </div>
    </div>
  )
}