// hooks/useUserStats.ts
"use client"

import { useState, useEffect } from 'react'

interface UserStats {
  totalUsers: number
  todayUsers: number
  weekUsers: number
  latestUsers: Array<{
    username: string
    email: string
    created_at: string
  }>
}

export function useUserStats() {
  const [stats, setStats] = useState<UserStats | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchStats = async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/users/stats')
      const data = await response.json()
      
      if (response.ok) {
        setStats(data)
        setError(null)
      } else {
        setError(data.error || 'Failed to fetch stats')
      }
    } catch (err) {
      setError('Failed to fetch stats')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchStats()
  }, [])

  return { stats, loading, error, refetch: fetchStats }
}