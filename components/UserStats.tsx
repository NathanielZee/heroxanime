// components/UserStats.tsx
"use client"

import { useUserStats } from '@/hooks/useUserStats'
import { Users, UserPlus, Calendar, Clock } from 'lucide-react'

export default function UserStats() {
  const { stats, loading, error } = useUserStats()

  if (loading) {
    return (
      <div className="bg-gray-900 rounded-lg p-6">
        <h2 className="text-xl font-bold mb-4">User Statistics</h2>
        <div className="animate-pulse space-y-4">
          <div className="h-20 bg-gray-800 rounded"></div>
          <div className="h-20 bg-gray-800 rounded"></div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="bg-red-900/20 border border-red-500/30 rounded-lg p-6">
        <h2 className="text-xl font-bold mb-2">Error</h2>
        <p className="text-red-400">{error}</p>
      </div>
    )
  }

  if (!stats) return null

  return (
    <div className="bg-gray-900 rounded-lg p-6">
      <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
        <Users className="w-5 h-5" />
        User Statistics
      </h2>
      
      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-black p-4 rounded-lg text-center">
          <Users className="w-6 h-6 mx-auto mb-2 text-blue-400" />
          <h3 className="text-sm font-medium text-gray-300">Total Users</h3>
          <p className="text-2xl font-bold text-blue-400">{stats.totalUsers}</p>
        </div>
        
        <div className="bg-black p-4 rounded-lg text-center">
          <UserPlus className="w-6 h-6 mx-auto mb-2 text-green-400" />
          <h3 className="text-sm font-medium text-gray-300">Today</h3>
          <p className="text-2xl font-bold text-green-400">{stats.todayUsers}</p>
        </div>
        
        <div className="bg-black p-4 rounded-lg text-center">
          <Calendar className="w-6 h-6 mx-auto mb-2 text-yellow-400" />
          <h3 className="text-sm font-medium text-gray-300">This Week</h3>
          <p className="text-2xl font-bold text-yellow-400">{stats.weekUsers}</p>
        </div>
        
        <div className="bg-black p-4 rounded-lg text-center">
          <Clock className="w-6 h-6 mx-auto mb-2 text-purple-400" />
          <h3 className="text-sm font-medium text-gray-300">Growth Rate</h3>
          <p className="text-2xl font-bold text-purple-400">
            {stats.totalUsers > 0 ? Math.round((stats.weekUsers / stats.totalUsers) * 100) : 0}%
          </p>
        </div>
      </div>

      {/* Recent Users */}
      <div>
        <h3 className="text-lg font-semibold mb-3">Recent Users</h3>
        <div className="space-y-2 max-h-40 overflow-y-auto">
          {stats.latestUsers.length > 0 ? (
            stats.latestUsers.map((user, index) => (
              <div key={index} className="flex justify-between items-center text-sm bg-black p-3 rounded">
                <div>
                  <span className="font-medium">{user.username}</span>
                  <span className="text-gray-400 ml-2">{user.email}</span>
                </div>
                <span className="text-gray-400">
                  {new Date(user.created_at).toLocaleDateString()}
                </span>
              </div>
            ))
          ) : (
            <p className="text-gray-400 text-center py-4">No recent users</p>
          )}
        </div>
      </div>
    </div>
  )
}