"use client"

// app/test-env/page.tsx
export default function TestEnvPage() {
  // Check environment variables in the browser
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  return (
    <div className="min-h-screen bg-black text-white p-6">
      <h1 className="text-2xl font-bold mb-6">Environment Variables Test</h1>
      
      <div className="space-y-4">
        <div className="p-4 bg-gray-900 rounded-lg">
          <h2 className="text-lg font-semibold mb-2">NEXT_PUBLIC_SUPABASE_URL</h2>
          <p className={`${supabaseUrl ? 'text-green-400' : 'text-red-400'}`}>
            {supabaseUrl ? `✅ Found: ${supabaseUrl}` : '❌ Missing'}
          </p>
        </div>

        <div className="p-4 bg-gray-900 rounded-lg">
          <h2 className="text-lg font-semibold mb-2">NEXT_PUBLIC_SUPABASE_ANON_KEY</h2>
          <p className={`${supabaseKey ? 'text-green-400' : 'text-red-400'}`}>
            {supabaseKey ? `✅ Found: ${supabaseKey.substring(0, 50)}...` : '❌ Missing'}
          </p>
        </div>

        <div className="p-4 bg-blue-900 rounded-lg">
          <h3 className="text-sm font-semibold mb-2">Debug Info:</h3>
          <pre className="text-xs text-gray-300">
            {JSON.stringify({
              hasUrl: !!supabaseUrl,
              hasKey: !!supabaseKey,
              urlLength: supabaseUrl?.length || 0,
              keyLength: supabaseKey?.length || 0
            }, null, 2)}
          </pre>
        </div>

        <button 
          onClick={() => window.location.href = '/'}
          className="bg-[#ff914d] text-black px-4 py-2 rounded hover:bg-[#e8823d]"
        >
          Back to Home
        </button>
      </div>
    </div>
  )
}
