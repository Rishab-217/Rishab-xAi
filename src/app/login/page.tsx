'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, Mail, Lock, LogIn, ChevronRight, Loader2 } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import Toast from '@/components/ui/Toast'
import Dialog from '@/components/ui/Dialog'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [isSuccessOpen, setIsSuccessOpen] = useState(false)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })

      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Failed to login')

      // Store user session in localStorage for UI updates
      if (data.user) {
        localStorage.setItem('rehabx_user', JSON.stringify(data.user))
        localStorage.setItem('rehabx_user_name', data.user.name)
      }

      setIsSuccessOpen(true)
      
      // Delay redirect to allow user to see the success dialog
      setTimeout(() => {
        router.push('/')
        router.refresh()
      }, 1500)

    } catch (err: any) {
      setError(err.message)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 relative overflow-hidden font-sans">
      <Dialog 
        isOpen={isSuccessOpen}
        onClose={() => router.push('/')}
        title="Login Successful!"
        message="Welcome back to your RehabX Clinical Dashboard. You are now securely signed in."
        type="success"
        confirmText="Open Dashboard"
      />

      <Toast 
        isVisible={!!error}
        onClose={() => setError('')}
        message={error}
        type="error"
      />

      {/* Background Orbs */}
      <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-50/50 blur-[120px] rounded-full -z-10" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-50/30 blur-[120px] rounded-full -z-10" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        {/* Header content section */}
        <div className="text-center mb-10">
          <Link href="/" className="inline-flex items-center gap-2 text-gray-400 hover:text-electric-blue transition-colors mb-8 group">
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span className="text-xs font-black uppercase tracking-widest">Back to Home</span>
          </Link>
          
          <div className="w-20 h-20 bg-blue-50 rounded-[2rem] flex items-center justify-center mx-auto mb-6 shadow-inner border border-blue-100">
            <img src="/rehabx-logo.jpeg" alt="Logo" className="w-12 h-12 rounded-xl shadow-lg" />
          </div>
          <h1 className="text-3xl font-black text-navy-blue mb-2 tracking-tight">Welcome Back</h1>
          <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Login to your RehabX account</p>
        </div>

        {/* Form area wrapper */}
        <div className="bg-white border border-gray-100 rounded-[2.5rem] p-8 shadow-2xl shadow-blue-900/5 relative z-10">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-4">Email Address</label>
              <div className="relative group">
                <Mail className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300 group-focus-within:text-electric-blue transition-colors" />
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  required
                  className="w-full bg-light-grey border border-transparent focus:border-electric-blue focus:bg-white focus:ring-4 focus:ring-electric-blue rounded-2xl py-4 pl-14 pr-6 text-sm font-bold text-navy-blue outline-none transition-all"
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center ml-4">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Password</label>
                <Link href="/forgot-password" className="text-[10px] font-black text-electric-blue uppercase tracking-widest hover:underline">Forgot?</Link>
              </div>
              <div className="relative group">
                <Lock className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300 group-focus-within:text-electric-blue transition-colors" />
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full bg-light-grey border border-transparent focus:border-electric-blue focus:bg-white focus:ring-4 focus:ring-electric-blue rounded-2xl py-4 pl-14 pr-6 text-sm font-bold text-navy-blue outline-none transition-all"
                />
              </div>
            </div>

            <button 
              type="submit" 
              disabled={isLoading}
              className="w-full bg-navy-blue text-white rounded-2xl py-4 font-black text-sm uppercase tracking-widest 
                                shadow-xl shadow-navy-blue/10 hover:bg-navy-blue/90 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3 group disabled:opacity-70 disabled:hover:scale-100"
            >
              {isLoading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  <LogIn className="w-5 h-5" />
                  Sign In
                  <ChevronRight className="w-4 h-4 text-white/40 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>
        </div>

        <p className="mt-8 text-center text-sm font-bold text-text-secondary">
          Don't have an account? 
          <Link href="/signup" className="text-electric-blue hover:underline ml-2">Create Account</Link>
        </p>
      </motion.div>

      <div className="mt-auto py-8 text-[9px] font-black text-gray-300 uppercase tracking-[0.3em]">
        RehabX AI • Secure Clinical Access
      </div>
    </div>
  )
}
