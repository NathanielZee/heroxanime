// lib/supabase.ts
import { createClient } from '@supabase/supabase-js'

// Add fallback values and better error handling
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

// Check if required environment variables are present
if (!supabaseUrl) {
  throw new Error('Missing NEXT_PUBLIC_SUPABASE_URL environment variable')
}

if (!supabaseAnonKey) {
  throw new Error('Missing NEXT_PUBLIC_SUPABASE_ANON_KEY environment variable')
}

// Client for frontend (browser)
export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Admin client for backend API routes (only create if service key exists)
export const supabaseAdmin = supabaseServiceKey 
  ? createClient(supabaseUrl, supabaseServiceKey)
  : null

// Database types
export interface Comment {
  id: string
  username: string
  message: string
  anime_id: number
  episode_number: number
  created_at: string
}

export interface Rating {
  id: string
  username: string
  rating: number
  anime_id: number
  episode_number: number
  created_at: string
}

// User profile type for auth
export interface Profile {
  id: string
  username: string
  email: string
  avatar_url?: string
  created_at: string
  updated_at: string
}

// Database schema types for better TypeScript support
export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: Profile
        Insert: Omit<Profile, 'created_at' | 'updated_at'>
        Update: Partial<Omit<Profile, 'id' | 'created_at'>>
      }
      comments: {
        Row: Comment
        Insert: Omit<Comment, 'id' | 'created_at'>
        Update: Partial<Omit<Comment, 'id' | 'created_at'>>
      }
      ratings: {
        Row: Rating
        Insert: Omit<Rating, 'id' | 'created_at'>
        Update: Partial<Omit<Rating, 'id' | 'created_at'>>
      }
    }
  }
}