'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, Mail, Lock, User, UserPlus, ShieldCheck, ChevronRight, CheckCircle2, Loader2, Send } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import Dialog from '@/components/ui/Dialog'
import Toast from '@/components/ui/Toast'

export default function SignupPage() {
  const [step, setStep] = useState<1 | 2>(1)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [otp, setOtp] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [isSuccessOpen, setIsSuccessOpen] = useState(false)
  const router = useRouter()

  const handleSendOTP = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    try {
      const res = await fetch('/api/auth/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, type: 'signup' }),
      })

      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Failed to send verification code')

      setStep(2)
    } catch (err: any) {
      setError(err.message)
    } finally {
      setIsLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    try {
      const res = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password, otp }),
      })

      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Failed to create account')

      setIsSuccessOpen(true)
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
        onClose={() => router.push('/login')}
        title="Account Created!"
        message="Your clinical profile has been established. You can now sign in to access all features."
        type="success"
        confirmText="Proceed to Login"
      />

      <Toast 
        isVisible={!!error}
        onClose={() => setError('')}
        message={error}
        type="error"
      />

      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-50/50 blur-[120px] rounded-full -z-10" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-50/30 blur-[120px] rounded-full -z-10" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 text-gray-400 hover:text-electric-blue transition-colors mb-8 group">
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span className="text-xs font-black uppercase tracking-widest">Back to Home</span>
          </Link>
          
          <h1 className="text-3xl font-black text-navy-blue mb-2 tracking-tight">Join RehabX</h1>
          <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Create your clinical profile</p>
        </div>

        <div className="bg-white border border-gray-100 rounded-[2.5rem] p-8 shadow-2xl shadow-blue-900/5 relative z-10 overflow-hidden">
          <AnimatePresence mode="wait">
            {step === 1 ? (
              <motion.form 
                key="step1"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                onSubmit={handleSendOTP} 
                className="space-y-6"
              >
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-4">Full Name</label>
                  <div className="relative group">
                    <User className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300 group-focus-within:text-electric-blue transition-colors" />
                    <input 
                      type="text" 
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Dr. John Doe / Patient Name"
                      required
                      className="w-full bg-light-grey border border-transparent focus:border-electric-blue focus:bg-white focus:ring-4 focus:ring-electric-blue rounded-2xl py-4 pl-14 pr-6 text-sm font-bold text-navy-blue outline-none transition-all"
                    />
                  </div>
                </div>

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
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-4">Set Password</label>
                  <div className="relative group">
                    <Lock className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300 group-focus-within:text-electric-blue transition-colors" />
                    <input 
                      type="password" 
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Min. 8 characters"
                      required
                      minLength={8}
                      className="w-full bg-light-grey border border-transparent focus:border-electric-blue focus:bg-white focus:ring-4 focus:ring-electric-blue rounded-2xl py-4 pl-14 pr-6 text-sm font-bold text-navy-blue outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="flex items-start gap-3 px-2 mb-4">
                  <CheckCircle2 className="w-4 h-4 text-electric-blue shrink-0 mt-0.5" />
                  <p className="text-[10px] text-gray-500 leading-relaxed">
                    By signing up, you agree to our <span className="text-navy-blue font-bold">Terms of Clinical Use</span> and <span className="text-navy-blue font-bold">Privacy Policy</span>.
                  </p>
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
                      <Send className="w-5 h-5" />
                      Send Verification Code
                      <ChevronRight className="w-4 h-4 text-white/40 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </button>
              </motion.form>
            ) : (
              <motion.form 
                key="step2"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                onSubmit={handleSubmit} 
                className="space-y-6"
              >
                <div className="text-center mb-6">
                  <p className="text-[10px] font-black text-electric-blue uppercase tracking-widest mb-2">Check your inbox</p>
                  <p className="text-sm font-medium text-gray-500 leading-relaxed">We sent a 6-digit code to <br/><span className="font-bold text-navy-blue">{email}</span></p>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between items-center ml-4">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">6-Digit Code</label>
                    <button type="button" onClick={handleSendOTP} className="text-[10px] font-black text-electric-blue uppercase tracking-widest hover:underline">Resend Code</button>
                  </div>
                  <div className="relative group">
                    <ShieldCheck className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300 group-focus-within:text-electric-blue transition-colors" />
                    <input 
                      type="text" 
                      maxLength={6}
                      value={otp}
                      onChange={(e) => setOtp(e.target.value.replace(/[^0-9]/g, ''))}
                      placeholder="000000"
                      required
                      className="w-full tracking-[1em] text-center bg-light-grey border border-transparent focus:border-electric-blue focus:bg-white focus:ring-4 focus:ring-electric-blue rounded-2xl py-4 pl-14 pr-6 text-lg font-black text-navy-blue outline-none transition-all placeholder:tracking-normal placeholder:font-bold placeholder:text-sm"
                    />
                  </div>
                </div>

                <button 
                  type="submit" 
                  disabled={isLoading || otp.length < 6}
                  className="w-full bg-electric-blue text-white rounded-2xl py-4 font-black text-sm uppercase tracking-widest 
                                   shadow-xl shadow-electric-blue/20 hover:bg-electric-blue/90 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3 group disabled:opacity-70 disabled:hover:scale-100"
                >
                  {isLoading ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <>
                      <UserPlus className="w-5 h-5" />
                      Create Account
                      <ChevronRight className="w-4 h-4 text-white/40 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>

        <p className="mt-8 text-center text-sm font-bold text-text-secondary">
          Already have an account? 
          <Link href="/login" className="text-electric-blue hover:underline ml-2">Sign In</Link>
        </p>
      </motion.div>

      <div className="mt-auto py-8 text-[9px] font-black text-gray-300 uppercase tracking-[0.3em]">
        RehabX AI • India's First Physiotherapy Advisor
      </div>
    </div>
  )
}
