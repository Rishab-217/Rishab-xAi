'use client'

import { motion } from 'framer-motion'
import { Bot } from 'lucide-react'

interface MessageProps {
  message: string
  isUser: boolean
  timestamp?: string
}

const MessageBubble = ({ message, isUser, timestamp }: MessageProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-6 px-2`}
    >
      <div className={`flex items-start max-w-[90%] md:max-w-[80%] ${
        isUser ? 'flex-row-reverse' : 'flex-row'
      }`}>
        {/* Avatar */}
        {!isUser && (
          <div className="w-8 h-8 rounded-full bg-navy-blue flex items-center 
                          justify-center mr-3 mt-1 flex-shrink-0 shadow-sm">
            <img src="/rehabx-logo.jpeg" alt="Bot" className="w-6 h-6 rounded-full" />
          </div>
        )}

        {/* Message Content */}
        <div className={`relative rounded-3xl px-5 py-4 shadow-sm
          ${isUser 
            ? 'bg-electric-blue text-white rounded-tr-sm' 
            : 'bg-light-grey text-navy-blue border border-gray-100 rounded-tl-sm'
          }`}>
          <div className="text-[16px] leading-relaxed whitespace-pre-wrap font-medium">
            {message}
          </div>
          {timestamp && (
            <p className={`text-[10px] mt-2 font-bold uppercase tracking-wider ${
              isUser ? 'text-white/60' : 'text-gray-400'
            }`}>
              {timestamp}
            </p>
          )}
        </div>
      </div>
    </motion.div>
  )
}

export default MessageBubble
