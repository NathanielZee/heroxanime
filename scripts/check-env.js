// scripts/check-env.js
// Run this to check if your environment variables are loading properly
console.log('=== Environment Variables Check ===')
console.log('NEXT_PUBLIC_SUPABASE_URL:', process.env.NEXT_PUBLIC_SUPABASE_URL ? '✅ Found' : '❌ Missing')
console.log('NEXT_PUBLIC_SUPABASE_ANON_KEY:', process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ? '✅ Found' : '❌ Missing')
console.log('SUPABASE_SERVICE_ROLE_KEY:', process.env.SUPABASE_SERVICE_ROLE_KEY ? '✅ Found' : '❌ Missing')

console.log('\n=== Values (first 20 chars) ===')
console.log('URL:', process.env.NEXT_PUBLIC_SUPABASE_URL?.substring(0, 20) + '...')
console.log('ANON:', process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.substring(0, 20) + '...')
console.log('SERVICE:', process.env.SUPABASE_SERVICE_ROLE_KEY?.substring(0, 20) + '...')