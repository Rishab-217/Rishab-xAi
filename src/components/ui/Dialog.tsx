'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { X, CheckCircle2, AlertCircle, Info, LucideIcon } from 'lucide-react'
import { useEffect } from 'react'

interface DialogProps {
  isOpen: boolean
  onClose: () => void
  title: string
  message: string
  type?: 'success' | 'error' | 'info'
  confirmText?: string
  onConfirm?: () => void
}

const icons: Record<string, LucideIcon> = {
  success: CheckCircle2,
  error: AlertCircle,
  info: Info,
}

const colors = {
  success: 'text-green-500 bg-green-50/50 border-green-100',
  error: 'text-red-500 bg-red-50/50 border-red-100',
  info: 'text-electric-blue bg-blue-50/50 border-blue-100',
}

export default function Dialog({ 
  isOpen, 
  onClose, 
  title, 
  message, 
  type = 'info', 
  confirmText = 'Got it',
  onConfirm 
}: DialogProps) {
  
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => { document.body.style.overflow = 'unset' }
  }, [isOpen])

  const Icon = icons[type]

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-navy-blue/20 backdrop-blur-md"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="w-full max-w-sm bg-white border border-gray-100 rounded-[2.5rem] p-8 shadow-2xl relative z-10 overflow-hidden"
          >
            {/* Background Orb */}
            <div className={`absolute top-[-20%] right-[-20%] w-[50%] h-[50%] blur-[60px] rounded-full opacity-20 -z-10 ${type === 'success' ? 'bg-green-400' : type === 'error' ? 'bg-red-400' : 'bg-electric-blue'}`} />

            <div className="flex flex-col items-center text-center">
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-inner border ${colors[type]}`}>
                <Icon className="w-8 h-8" />
              </div>
              
              <h3 className="text-xl font-black text-navy-blue mb-2 tracking-tight">{title}</h3>
              <p className="text-sm font-bold text-gray-400 leading-relaxed mb-8">
                {message}
              </p>

              <div className="flex w-full gap-4">
                <button
                  onClick={onConfirm || onClose}
                  className="flex-1 bg-navy-blue text-white rounded-2xl py-4 font-black text-xs uppercase tracking-widest shadow-xl shadow-navy-blue/10 hover:bg-navy-blue/90 hover:scale-[1.02] active:scale-[0.98] transition-all"
                >
                  {confirmText}
                </button>
              </div>
            </div>

            <button 
              onClick={onClose}
              className="absolute top-6 right-6 p-2 text-gray-300 hover:text-navy-blue transition-colors rounded-xl hover:bg-gray-50"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
