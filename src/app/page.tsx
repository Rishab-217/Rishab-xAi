'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import WelcomeScreen from '@/components/welcome/WelcomeScreen'
import ChatContainer from '@/components/chat/ChatContainer'

export default function Home() {
  const [isChatStarted, setIsChatStarted] = useState(false)
  const [mode, setMode] = useState<string>('patient')
  const [selectedModel, setSelectedModel] = useState<string>('gemini-1.5-flash')

  const handleStartChat = (selectedMode: string, model: string) => {
    setMode(selectedMode)
    setSelectedModel(model)
    setIsChatStarted(true)
  }

  const handleReset = () => {
    setIsChatStarted(false)
  }

  return (
    <main className="min-h-screen bg-white overflow-x-hidden">
      <AnimatePresence mode="wait">
        {!isChatStarted ? (
          <motion.div
            key="welcome"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.4 }}
          >
            <WelcomeScreen onStart={handleStartChat} />
          </motion.div>
        ) : (
          <motion.div
            key="chat"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, type: 'spring', damping: 25 }}
          >
            <ChatContainer initialMode={mode} initialModel={selectedModel} onReset={handleReset} />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  )
}
