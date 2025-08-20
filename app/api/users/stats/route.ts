// app/api/users/stats/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'

export async function GET(request: NextRequest) {
  try {
    // Get total user count
    const { count: totalUsers, error: countError } = await supabaseAdmin
      .from('profiles')
      .select('*', { count: 'exact', head: true })

    if (countError) {
      console.error('Error getting user count:', countError)
      return NextResponse.json({ error: 'Failed to get user count' }, { status: 500 })
    }

    // Get users registered today
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const todayISO = today.toISOString()

    const { data: todayUsers, error: todayError } = await supabaseAdmin
      .from('profiles')
      .select('id, created_at')
      .gte('created_at', todayISO)

    if (todayError) {
      console.error('Error getting today users:', todayError)
    }

    // Get users registered this week
    const weekAgo = new Date()
    weekAgo.setDate(weekAgo.getDate() - 7)
    weekAgo.setHours(0, 0, 0, 0)
    const weekAgoISO = weekAgo.toISOString()

    const { data: weekUsers, error: weekError } = await supabaseAdmin
      .from('profiles')
      .select('id, created_at')
      .gte('created_at', weekAgoISO)

    if (weekError) {
      console.error('Error getting week users:', weekError)
    }

    // Get latest 5 users
    const { data: latestUsers, error: latestError } = await supabaseAdmin
      .from('profiles')
      .select('username, email, created_at')
      .order('created_at', { ascending: false })
      .limit(5)

    if (latestError) {
      console.error('Error getting latest users:', latestError)
    }

    return NextResponse.json({
      totalUsers: totalUsers || 0,
      todayUsers: todayUsers?.length || 0,
      weekUsers: weekUsers?.length || 0,
      latestUsers: latestUsers || []
    })
  } catch (error) {
    console.error('API error:', error)
    return NextResponse.json({ error: 'Failed to get user stats' }, { status: 500 })
  }
}