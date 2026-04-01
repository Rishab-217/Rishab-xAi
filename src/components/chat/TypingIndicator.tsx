'use client'

import { motion } from 'framer-motion'

const TypingIndicator = () => {
  return (
    <div className="flex items-center gap-3 mb-6 px-2">
      <div className="w-8 h-8 rounded-full bg-navy-blue flex items-center 
                      justify-center flex-shrink-0 shadow-sm">
        <img src="/rehabx-logo.jpeg" alt="Bot" className="w-6 h-6 rounded-full" />
      </div>
      <div className="bg-light-grey rounded-3xl px-6 py-4 border border-gray-100 flex items-center gap-3 shadow-sm">
        <span className="text-sm font-bold text-navy-blue tracking-tight">RehabX AI is thinking</span>
        <div className="flex gap-1">
          {[0, 0.2, 0.4].map((delay) => (
            <motion.span
              key={delay}
              animate={{ opacity: [0.3, 1, 0.3], y: [0, -3, 0] }}
              transition={{ duration: 1, repeat: Infinity, delay }}
              className="w-1.5 h-1.5 bg-electric-blue rounded-full"
            />
          ))}
        </div>
        <span className="ml-1 text-xs">💙</span>
      </div>
    </div>
  )
}

export default TypingIndicator
