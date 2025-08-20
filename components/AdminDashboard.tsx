"use client"

import { useState, useEffect } from "react"
import { Users, UserPlus, Calendar, Clock, Download } from "lucide-react"

// Import the getUserStats function from your auth page
const getUserStats = () => {
  const registry = JSON.parse(localStorage.getItem("user_registry") || "[]")
  const today = new Date().toDateString()
  const thisWeek = new Date()
  thisWeek.setDate(thisWeek.getDate() - 7)
  
  return {
    totalUsers: registry.length,
    usersToday: registry.filter((user: any) => {
      const userDate = new Date(user.registeredAt).toDateString()
      return today === userDate
    }).length,
    usersThisWeek: registry.filter((user: any) => {
      const userDate = new Date(user.registeredAt)
      return userDate >= thisWeek
    }).length,
    latestUsers: registry.slice(-5).reverse(),
    allUsers: registry
  }
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<any>(null)
  const [showAllUsers, setShowAllUsers] = useState(false)

  useEffect(() => {
    const updateStats = () => {
      setStats(getUserStats())
    }
    
    updateStats()
    
    // Update stats every 5 seconds
    const interval = setInterval(updateStats, 5000)
    
    // Listen for localStorage changes
    const handleStorageChange = () => {
      updateStats()
    }
    
    window.addEventListener('storage', handleStorageChange)
    
    return () => {
      clearInterval(interval)
      window.removeEventListener('storage', handleStorageChange)
    }
  }, [])

  const exportUsers = () => {
    if (!stats) return
    
    const dataStr = JSON.stringify(stats.allUsers, null, 2)
    const dataBlob = new Blob([dataStr], { type: 'application/json' })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement('a')
    link.href = url
    link.download = `users_${new Date().toISOString().split('T')[0]}.json`
    link.click()
  }

  if (!stats) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-2 border-orange-500 border-t-transparent mx-auto mb-4"></div>
          <p>Loading user statistics...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black text-white p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white">Admin Dashboard</h1>
            <p className="text-gray-400 mt-1">User registration and activity overview</p>
          </div>
          <button
            onClick={exportUsers}
            className="flex items-center gap-2 bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-lg transition-colors"
          >
            <Download className="w-4 h-4" />
            Export Users
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Total Users */}
          <div className="bg-gray-900 border border-gray-700 rounded-xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm font-medium">Total Users</p>
                <p className="text-3xl font-bold text-white mt-2">{stats.totalUsers}</p>
              </div>
              <div className="bg-blue-600 p-3 rounded-lg">
                <Users className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>

          {/* Users Today */}
          <div className="bg-gray-900 border border-gray-700 rounded-xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm font-medium">Users Today</p>
                <p className="text-3xl font-bold text-green-400 mt-2">{stats.usersToday}</p>
              </div>
              <div className="bg-green-600 p-3 rounded-lg">
                <UserPlus className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>

          {/* Users This Week */}
          <div className="bg-gray-900 border border-gray-700 rounded-xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm font-medium">This Week</p>
                <p className="text-3xl font-bold text-purple-400 mt-2">{stats.usersThisWeek}</p>
              </div>
              <div className="bg-purple-600 p-3 rounded-lg">
                <Calendar className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>

          {/* Latest Registration */}
          <div className="bg-gray-900 border border-gray-700 rounded-xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm font-medium">Latest User</p>
                <p className="text-lg font-bold text-orange-400 mt-2">
                  {stats.latestUsers[0]?.username || 'None'}
                </p>
                {stats.latestUsers[0] && (
                  <p className="text-xs text-gray-500 mt-1">
                    {new Date(stats.latestUsers[0].registeredAt).toLocaleString()}
                  </p>
                )}
              </div>
              <div className="bg-orange-600 p-3 rounded-lg">
                <Clock className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        </div>

        {/* Recent Users Table */}
        <div className="bg-gray-900 border border-gray-700 rounded-xl overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-700 flex items-center justify-between">
            <h2 className="text-xl font-semibold text-white">Recent Registrations</h2>
            <button
              onClick={() => setShowAllUsers(!showAllUsers)}
              className="text-orange-400 hover:text-orange-300 text-sm font-medium"
            >
              {showAllUsers ? 'Show Recent' : 'Show All'}
            </button>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-800">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                    User
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                    Email
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                    Registered
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                    Last Login
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-700">
                {(showAllUsers ? stats.allUsers.reverse() : stats.latestUsers).map((user: any, index: number) => (
                  <tr key={user.id} className="hover:bg-gray-800">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="bg-orange-600 rounded-full w-8 h-8 flex items-center justify-center text-white text-sm font-medium">
                          {user.username.charAt(0).toUpperCase()}
                        </div>
                        <div className="ml-3">
                          <div className="text-sm font-medium text-white">{user.username}</div>
                          <div className="text-sm text-gray-400">#{user.id}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                      {user.email}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                      {new Date(user.registeredAt).toLocaleDateString()}
                      <div className="text-xs text-gray-500">
                        {new Date(user.registeredAt).toLocaleTimeString()}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                      {user.lastLogin ? (
                        <>
                          {new Date(user.lastLogin).toLocaleDateString()}
                          <div className="text-xs text-gray-500">
                            {new Date(user.lastLogin).toLocaleTimeString()}
                          </div>
                        </>
                      ) : (
                        <span className="text-gray-500">Never</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8 bg-gray-900 border border-gray-700 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Quick Actions</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button 
              onClick={() => localStorage.removeItem('user_registry')}
              className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-colors text-sm"
            >
              Clear All Data
            </button>
            <button 
              onClick={() => console.log('Current registry:', localStorage.getItem('user_registry'))}
              className="bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded-lg transition-colors text-sm"
            >
              Log Registry to Console
            </button>
            <button 
              onClick={() => setStats(getUserStats())}
              className="bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-lg transition-colors text-sm"
            >
              Refresh Data
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}