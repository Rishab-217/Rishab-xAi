'use client'

import { User, GraduationCap, Stethoscope, School } from 'lucide-react'
import { motion } from 'framer-motion'

const modes = [
  { id: 'patient', icon: User, label: 'I am a Patient', color: 'bg-blue-50/50' },
  { id: 'student', icon: GraduationCap, label: 'I am a Student', color: 'bg-green-50/50' },
  { id: 'professional', icon: Stethoscope, label: 'I am a Professional', color: 'bg-purple-50/50' },
  { id: 'teacher', icon: School, label: 'I am a Teacher', color: 'bg-orange-50/50' },
]

const ModeSelector = ({ onModeSelect }: { onModeSelect: (mode: string) => void }) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-4xl px-4">
      {modes.map((mode, index) => (
        <motion.button
          key={mode.id}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: index * 0.1 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onModeSelect(mode.id)}
          className={`${mode.color} rounded-3xl p-6 border-2 border-transparent
            hover:border-electric-blue transition-all duration-200
            shadow-sm hover:shadow-md flex flex-col items-center justify-center aspect-square`}
        >
          <mode.icon className="w-10 h-10 mb-4 text-electric-blue" />
          <p className="text-sm font-bold text-navy-blue text-center leading-tight">
            {mode.label.split('I am a ')[1] || mode.label}
          </p>
        </motion.button>
      ))}
    </div>
  )
}

export default ModeSelector
