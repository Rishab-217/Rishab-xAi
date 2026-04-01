'use client'

import { Calendar, ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'

const FloatingCTA = () => {
  return (
    <motion.a
      href="https://www.physiodietfitcare.com"
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, x: 100 }}
      animate={{ scale: 1, x: 0 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-[180px] right-3 sm:bottom-28 sm:right-6 bg-electric-blue text-white 
                 px-4 py-3 sm:px-6 sm:py-4 rounded-full shadow-2xl flex items-center gap-2 sm:gap-3 
                 z-40 group transition-all duration-300 border border-white/20 animate-bounce-slow
                 scale-90 sm:scale-100"
    >
      <div className="bg-white p-1 sm:p-1.5 rounded-full">
        <Calendar className="w-3 h-3 sm:w-4 sm:h-4 text-electric-blue" />
      </div>
      <div className="flex flex-col items-start leading-[1.1]">
        <span className="text-[8px] sm:text-[10px] uppercase font-bold text-blue-100 tracking-wider">Book Now</span>
        <span className="text-xs sm:text-sm font-black text-white">Consult Expert</span>
      </div>
      <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 text-white/70 group-hover:text-white group-hover:translate-x-1 transition-all" />
    </motion.a>
  )
}

export default FloatingCTA
