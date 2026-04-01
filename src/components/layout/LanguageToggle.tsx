'use client'

import { Globe, Check, ChevronDown } from 'lucide-react'
import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const languages = [
  { code: 'en-US', label: 'English', flag: '🇬🇧' },
  { code: 'hi-IN', label: 'हिंदी', flag: '🇮🇳' },
]

interface LanguageToggleProps {
  currentLang: string
  onLanguageChange: (lang: string) => void
}

const LanguageToggle = ({ currentLang, onLanguageChange }: LanguageToggleProps) => {
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <div className="relative" ref={dropdownRef}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2.5 px-3 py-2 rounded-xl 
                   bg-light-grey hover:bg-gray-100 transition-all duration-200
                   border border-gray-100 shadow-sm group"
      >
        <Globe className="w-4 h-4 text-electric-blue group-hover:rotate-12 transition-transform" />
        <span className="text-xs font-bold text-navy-blue uppercase flex items-center gap-1.5">
          {languages.find(l => l.code === currentLang)?.code.split('-')[0]}
          <ChevronDown className={`w-3 h-3 text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
        </span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="absolute right-0 mt-2 bg-white rounded-2xl shadow-xl border border-gray-100 
                       overflow-hidden z-[100] min-w-[150px]"
          >
            {languages.map((lang) => (
              <button 
                key={lang.code}
                onClick={() => {
                  onLanguageChange(lang.code)
                  setIsOpen(false)
                }}
                className={`w-full px-4 py-3.5 hover:bg-blue-50/50 flex items-center justify-between
                           transition-colors group
                           ${currentLang === lang.code ? 'bg-blue-50/30' : ''}`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-lg">{lang.flag}</span>
                  <span className={`text-sm font-bold ${
                    currentLang === lang.code ? 'text-electric-blue' : 'text-navy-blue'
                  }`}>
                    {lang.label}
                  </span>
                </div>
                {currentLang === lang.code && (
                  <Check className="w-4 h-4 text-electric-blue" />
                )}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default LanguageToggle
