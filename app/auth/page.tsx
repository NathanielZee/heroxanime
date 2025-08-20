"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { ArrowLeft, Eye, EyeOff, Mail } from "lucide-react"
import { useRouter, useSearchParams } from "next/navigation"
import Image from "next/image"
import { motion } from "framer-motion"
import { useAuth } from "@/contexts/AuthContext"

export default function AuthPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { signIn, signUp, resetPassword, user, loading: authLoading } = useAuth()
  const [mode, setMode] = useState<'login' | 'register' | 'reset'>('login')

  // Check URL parameter to determine which form to show
  useEffect(() => {
    const urlMode = searchParams.get('mode')
    if (urlMode === 'register') {
      setMode('register')
    } else if (urlMode === 'reset') {
      setMode('reset')
    } else {
      setMode('login')
    }
  }, [searchParams])

  // Redirect if already logged in
  useEffect(() => {
    if (user && !authLoading) {
      const redirect = searchParams.get('redirect')
      if (redirect === 'premium') {
        router.push('/premium')
      } else {
        router.push('/')
      }
    }
  }, [user, authLoading, router, searchParams])
  
  const [showPassword, setShowPassword] = useState(false)
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")

  const handleGoogleSignIn = async () => {
    setLoading(true)
    setError("")
    
    try {
      // Dynamic import to ensure Supabase is available
      const { supabase } = await import('@/lib/supabase')
      
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${window.location.origin}/auth/callback`
        }
      })

      if (error) {
        setError(error.message || "Google sign-in failed")
      }
    } catch (error) {
      setError("Failed to initialize Google sign-in")
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")
    setSuccess("")

    try {
      if (mode === 'login') {
        // Login with Supabase
        const { error } = await signIn(formData.email, formData.password)
        
        if (error) {
          setError(error.message || "Invalid credentials")
        } else {
          // Redirect will be handled by useEffect above
        }
      } else if (mode === 'register') {
        // Register with Supabase
        if (formData.password !== formData.confirmPassword) {
          setError("Passwords don't match")
          return
        }

        if (formData.password.length < 6) {
          setError("Password must be at least 6 characters")
          return
        }

        const { error } = await signUp(formData.email, formData.password, formData.username)
        
        if (error) {
          setError(error.message || "Registration failed")
        } else {
          setSuccess("Registration successful! Please check your email to confirm your account.")
          // Switch to login mode after 3 seconds
          setTimeout(() => {
            setMode('login')
            setFormData({ username: "", email: "", password: "", confirmPassword: "" })
            setSuccess("")
          }, 3000)
        }
      } else if (mode === 'reset') {
        // Reset password
        if (!formData.email) {
          setError("Please enter your email address")
          return
        }

        const { error } = await resetPassword(formData.email)
        
        if (error) {
          setError(error.message || "Failed to send reset email")
        } else {
          setSuccess("Password reset email sent! Check your inbox for further instructions.")
          // Switch back to login after 3 seconds
          setTimeout(() => {
            setMode('login')
            setFormData({ username: "", email: "", password: "", confirmPassword: "" })
            setSuccess("")
          }, 3000)
        }
      }
    } catch (error) {
      setError("Something went wrong")
    } finally {
      setLoading(false)
    }
  }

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

  const getTitle = () => {
    switch (mode) {
      case 'register': return "Create Account"
      case 'reset': return "Reset Password"
      default: return "Welcome Back"
    }
  }

  const getButtonText = () => {
    if (loading) return "Please wait..."
    switch (mode) {
      case 'register': return "Create Account"
      case 'reset': return "Send Reset Email"
      default: return "Sign In"
    }
  }

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <div className="flex items-center gap-4 px-6 py-4">
        <button onClick={() => router.back()} className="p-2 hover:bg-gray-800 rounded-full">
          <ArrowLeft className="w-5 h-5" />
        </button>
      </div>

      {/* Form */}
      <motion.div
        key={mode} // Re-animate when mode changes
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="px-6 py-8"
      >
        <div className="max-w-md mx-auto">
          {/* Logo */}
          <div className="flex justify-center mb-8">
            <Image src="/logo.png" alt="H Anime Logo" width={80} height={80} className="object-contain" />
          </div>

          <h1 className="text-2xl font-bold text-center mb-8">{getTitle()}</h1>

          {error && (
            <div className="bg-red-900/20 border border-red-500/30 rounded-lg p-3 mb-4">
              <p className="text-red-400 text-sm">{error}</p>
            </div>
          )}

          {success && (
            <div className="bg-green-900/20 border border-green-500/30 rounded-lg p-3 mb-4">
              <p className="text-green-400 text-sm">{success}</p>
            </div>
          )}

          {/* Google Sign-In Button (only for login and register) */}
          {mode !== 'reset' && (
            <button
              onClick={handleGoogleSignIn}
              disabled={loading}
              className="w-full bg-white hover:bg-gray-100 text-black font-medium py-3 rounded-lg transition-colors disabled:opacity-50 mb-4 flex items-center justify-center gap-3"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              Continue with Google
            </button>
          )}

          {/* Divider (only for login and register) */}
          {mode !== 'reset' && (
            <div className="relative mb-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-700"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-black text-gray-400">or</span>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'register' && (
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Username</label>
                <input
                  type="text"
                  required
                  value={formData.username}
                  onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                  className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-[#ff914d]"
                  placeholder="Enter your username"
                />
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
              <div className="relative">
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-[#ff914d] pr-12"
                  placeholder="Enter your email"
                />
                <Mail className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              </div>
            </div>

            {mode !== 'reset' && (
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-[#ff914d] pr-12"
                    placeholder="Enter your password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>
            )}

            {mode === 'register' && (
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Confirm Password</label>
                <input
                  type="password"
                  required
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                  className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-[#ff914d]"
                  placeholder="Confirm your password"
                />
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#ff914d] hover:bg-[#e8823d] text-white font-medium py-3 rounded-lg transition-colors disabled:opacity-50"
            >
              {getButtonText()}
            </button>
          </form>

          {/* Navigation Links */}
          <div className="text-center mt-6 space-y-2">
            {mode === 'login' && (
              <>
                <button 
                  onClick={() => setMode('reset')} 
                  className="text-gray-400 hover:text-[#ff914d] text-sm block w-full"
                >
                  Forgot your password?
                </button>
                <button 
                  onClick={() => setMode('register')} 
                  className="text-[#ff914d] hover:underline text-sm"
                >
                  Don't have an account? Sign up
                </button>
              </>
            )}

            {mode === 'register' && (
              <button 
                onClick={() => setMode('login')} 
                className="text-[#ff914d] hover:underline text-sm"
              >
                Already have an account? Sign in
              </button>
            )}

            {mode === 'reset' && (
              <button 
                onClick={() => setMode('login')} 
                className="text-[#ff914d] hover:underline text-sm"
              >
                Back to sign in
              </button>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  )
}