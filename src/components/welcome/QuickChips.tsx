'use client'

import { motion } from 'framer-motion'

const topics = [
  "Back Pain",
  "Knee Pain",
  "Shoulder Pain",
  "Neck Pain",
  "Post-Surgery Rehab",
  "Exercises",
]

const QuickChips = ({ onChipClick }: { onChipClick: (topic: string) => void }) => {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2 max-w-2xl px-4 overflow-x-auto no-scrollbar md:pb-0 pb-2">
      {topics.map((topic, index) => (
        <motion.button
          key={topic}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: index * 0.05 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onChipClick(topic)}
          className="bg-white text-navy-blue px-4 py-2 rounded-full 
                     border border-blue-100 text-xs font-bold
                     hover:border-electric-blue hover:shadow-sm
                     transition-all duration-200 whitespace-nowrap"
        >
          {topic}
        </motion.button>
      ))}
    </div>
  )
}

export default QuickChips
