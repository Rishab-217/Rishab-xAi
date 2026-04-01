'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, Mail, Lock, ShieldCheck, KeyRound, ChevronRight, Loader2, Send } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import Toast from '@/components/ui/Toast'
import Dialog from '@/components/ui/Dialog'

export default function ForgotPasswordPage() {
  const [step, setStep] = useState<1 | 2>(1)
  const [email, setEmail] = useState('')
  const [otp, setOtp] = useState('')
  const [newPassword, setNewPassword] = useState('')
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
        body: JSON.stringify({ email, type: 'reset' }),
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

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    try {
      const res = await fetch('/api/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp, newPassword }),
      })

      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Failed to reset password')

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
        title="Password Reset Successful!"
        message="Your account password has been updated securely. You can now sign in with your new credentials."
        type="success"
        confirmText="Back to Login"
      />

      <Toast 
        isVisible={!!error}
        onClose={() => setError('')}
        message={error}
        type="error"
      />

      <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-50/50 blur-[120px] rounded-full -z-10" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-50/30 blur-[120px] rounded-full -z-10" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-10">
          <Link href="/login" className="inline-flex items-center gap-2 text-gray-400 hover:text-electric-blue transition-colors mb-8 group">
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span className="text-xs font-black uppercase tracking-widest">Back to Login</span>
          </Link>
          
          <div className="w-20 h-20 bg-blue-50 rounded-[2rem] flex items-center justify-center mx-auto mb-6 shadow-inner border border-blue-100">
            <KeyRound className="w-10 h-10 text-electric-blue" />
          </div>
          <h1 className="text-3xl font-black text-navy-blue mb-2 tracking-tight">Account Recovery</h1>
          <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">
            {step === 1 ? "Reset your RehabX password" : "Secure verification required"}
          </p>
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
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-4">Account Email Address</label>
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
                      Send Reset Instructions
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
                onSubmit={handleResetPassword} 
                className="space-y-6"
              >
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

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-4">New Password</label>
                  <div className="relative group">
                    <Lock className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300 group-focus-within:text-electric-blue transition-colors" />
                    <input 
                      type="password" 
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="Min. 8 characters"
                      required
                      minLength={8}
                      className="w-full bg-light-grey border border-transparent focus:border-electric-blue focus:bg-white focus:ring-4 focus:ring-electric-blue rounded-2xl py-4 pl-14 pr-6 text-sm font-bold text-navy-blue outline-none transition-all"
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
                      <ShieldCheck className="w-5 h-5" />
                      Reset My Password
                      <ChevronRight className="w-4 h-4 text-white/40 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      <div className="mt-auto py-8 text-[9px] font-black text-gray-300 uppercase tracking-[0.3em]">
        RehabX AI • Protected by Physio AI Protocol
      </div>
    </div>
  )
}
