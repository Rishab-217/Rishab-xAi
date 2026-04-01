'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react'
import { useEffect } from 'react'

interface ToastProps {
  isVisible: boolean
  onClose: () => void
  message: string
  type?: 'success' | 'error' | 'info'
  duration?: number
}

const icons = {
  success: CheckCircle2,
  error: AlertCircle,
  info: Info,
}

const bgColors = {
  success: 'bg-green-50 border-green-100',
  error: 'bg-red-50 border-red-100',
  info: 'bg-blue-50 border-blue-100',
}

const textColors = {
  success: 'text-green-700',
  error: 'text-red-700',
  info: 'text-electric-blue',
}

export default function Toast({ 
  isVisible, 
  onClose, 
  message, 
  type = 'info', 
  duration = 3000 
}: ToastProps) {
  
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        onClose()
      }, duration)
      return () => clearTimeout(timer)
    }
  }, [isVisible, duration, onClose])

  const Icon = icons[type]

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          className="fixed bottom-8 right-8 z-[200] flex items-center gap-4 px-6 py-4 bg-white/80 backdrop-blur-xl border border-gray-100 rounded-2xl shadow-2xl min-w-[300px]"
        >
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${bgColors[type]}`}>
            <Icon className={`w-5 h-5 ${textColors[type]}`} />
          </div>
          
          <p className="flex-1 text-xs font-black text-navy-blue uppercase tracking-widest leading-none">
            {message}
          </p>

          <button 
            onClick={onClose}
            className="p-1 text-gray-300 hover:text-navy-blue transition-colors"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Progress bar */}
          <motion.div 
            initial={{ scaleX: 1 }}
            animate={{ scaleX: 0 }}
            transition={{ duration: duration / 1000, ease: 'linear' }}
            className={`absolute bottom-0 left-6 right-6 h-0.5 origin-left rounded-full ${textColors[type]} opacity-20`}
            style={{ backgroundColor: 'currentColor' }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
