'use client'

import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import MessageBubble from './MessageBubble'
import InputBar from './InputBar'
import TypingIndicator from './TypingIndicator'
import ErrorState from './ErrorState'
import LanguageToggle from '../layout/LanguageToggle'
import FloatingCTA from '../layout/FloatingCTA'
import Sidebar from '../layout/Sidebar'
import { useVoice } from '@/hooks/useVoice'
import Toast from '../ui/Toast'
import { useRouter } from 'next/navigation'
import Dialog from '../ui/Dialog'

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: string
}

interface ChatContainerProps {
  initialMode: string
  initialModel?: string
  onReset: () => void
}

const ChatContainer = ({ initialMode, initialModel, onReset }: ChatContainerProps) => {
  const [messages, setMessages] = useState<Message[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [language, setLanguage] = useState<'en-US' | 'hi-IN'>('en-US')
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)
  const [selectedModel, setSelectedModel] = useState(initialModel || 'gemini-1.5-flash')
  const [historyRefreshTrigger, setHistoryRefreshTrigger] = useState(0)
  const [currentChatId, setCurrentChatId] = useState<string | null>(null)
  const [showAuthDialog, setShowAuthDialog] = useState(false)
  const router = useRouter()
  const messagesEndRef = useRef<HTMLDivElement>(null)
  
  const [toast, setToast] = useState<{ isVisible: boolean, message: string, type: 'success' | 'error' | 'info' }>({
    isVisible: false,
    message: '',
    type: 'info'
  })

  const { isRecording, transcript, startRecording, stopRecording } = useVoice(language)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isLoading])

  useEffect(() => {
    if (transcript && !isRecording) {
      handleSendMessage(transcript)
    }
  }, [transcript, isRecording])

  useEffect(() => {
    if (error) {
      setToast({ isVisible: true, message: error, type: 'error' })
    }
  }, [error])

  const handleSendMessage = async (content: string, attachments?: any[], modelOverride?: string) => {
    if (!content.trim() && (!attachments || attachments.length === 0)) return
    
    // Check for authentication
    const storedUser = localStorage.getItem('rehabx_user')
    if (!storedUser) {
      setShowAuthDialog(true)
      return
    }

    const activeModel = modelOverride || selectedModel

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: content || (attachments && attachments.length > 0 ? `[Attached File: ${attachments[0].name}]` : ""),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }

    setMessages(prev => [...prev, userMessage])
    setIsLoading(true)
    setError(null)

    try {
      const storedUser = localStorage.getItem('rehabx_user')
      let userId = 'guest'
      if (storedUser) {
        try {
          const user = JSON.parse(storedUser)
          userId = (user.id || user._id || 'guest').toString()
          if (userId === "[object Object]") userId = "guest"
        } catch (e) {
          console.error("Error parsing stored user in ChatContainer:", e)
        }
      }

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, userMessage].map(m => ({
            role: m.role,
            content: m.content
          })),
          mode: initialMode,
          model: activeModel,
          attachments: attachments,
          language: language === 'hi-IN' ? 'Hindi' : 'English',
          userId: userId,
          chatId: currentChatId
        })
      })

      const data = await response.json()
      if (!response.ok) throw new Error(data.content || 'Failed to get response')

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: data.content,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }

      if (data.chatId) {
        setCurrentChatId(data.chatId)
      }

      setMessages(prev => [...prev, assistantMessage])
      // Trigger sidebar history refresh after each successful reply
      setHistoryRefreshTrigger(prev => prev + 1)
    } catch (err: any) {
      console.error('Chat error:', err)
      setError(err.message || 'I encountered an error. Please try again 🙏')
    } finally {
      setIsLoading(false)
    }
  }

  const handleNewChat = () => {
    setMessages([])
    setCurrentChatId(null)
    setError(null)
    setToast({ isVisible: true, message: 'Chat Reset Successfully', type: 'success' })
  }

  const handleSelectChat = (chat: any) => {
    setCurrentChatId(chat._id)
    
    // Map the new session-based messages array if it exists
    let historyMessages: Message[] = []
    
    if (chat.messages && Array.isArray(chat.messages)) {
      historyMessages = chat.messages.map((m: any, idx: number) => ({
        id: 'hist-' + chat._id + '-' + idx,
        role: m.role || 'user',
        content: m.content || '',
        timestamp: m.timestamp ? new Date(m.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : ''
      }))
    } else if (chat.userMessage && chat.botResponse) {
      // Fallback for legacy database entries
      historyMessages = [
        {
          id: 'hist-user-' + chat._id,
          role: 'user',
          content: chat.userMessage,
          timestamp: new Date(chat.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        },
        {
          id: 'hist-bot-' + chat._id,
          role: 'assistant',
          content: chat.botResponse,
          timestamp: new Date(chat.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]
    }
    
    setMessages(historyMessages)
    setError(null)
  }

  return (
    <>
      <Dialog 
        isOpen={showAuthDialog}
        onClose={() => setShowAuthDialog(false)}
        title="Clinical Access Required"
        message="Please sign in to save your clinical history and get personalized physiotherapy advice."
        type="info"
        confirmText="Sign In"
        onConfirm={() => router.push('/login')}
      />
      <Toast 
        isVisible={toast.isVisible}
        onClose={() => setToast(prev => ({ ...prev, isVisible: false }))}
        message={toast.message}
        type={toast.type}
      />
      <div className="flex h-screen bg-white font-sans overflow-hidden">
        <Sidebar 
          isOpen={isSidebarOpen} 
          onToggle={() => setIsSidebarOpen(!isSidebarOpen)} 
          onNewChat={handleNewChat}
          onSelectChat={handleSelectChat}
          refreshTrigger={historyRefreshTrigger}
        />

        <div className={`flex flex-col flex-1 transition-all duration-500 ease-in-out relative ${
          isSidebarOpen ? 'md:ml-[280px]' : 'ml-0'
        }`}>
          {/* Top Header */}
          <header className="fixed top-0 right-0 h-16 bg-white/70 backdrop-blur-xl border-b border-gray-100 z-50 px-4 flex items-center justify-between transition-all duration-500"
            style={{ left: isSidebarOpen && typeof window !== 'undefined' && window.innerWidth > 768 ? '280px' : '0' }}>
            <div className="flex items-center gap-3">
              <button 
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                className="p-2 hover:bg-gray-100 rounded-xl transition-colors md:hidden text-navy-blue"
              >
                <div className="w-6 h-5 flex flex-col justify-between">
                  <span className={`h-0.5 bg-current rounded-full transition-all ${isSidebarOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
                  <span className={`h-0.5 bg-current rounded-full transition-all ${isSidebarOpen ? 'opacity-0' : ''}`}></span>
                  <span className={`h-0.5 bg-current rounded-full transition-all ${isSidebarOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
                </div>
              </button>
              <button 
                onClick={onReset}
                className="p-1 hover:bg-gray-100 rounded-xl transition-colors"
              >
                <img src="/rehabx-logo.jpeg" alt="Logo" className="w-8 h-8 rounded-lg" />
              </button>
              <div className="flex flex-col">
                <h2 className="text-[11px] font-black text-gray-400 uppercase tracking-[0.2em] mb-0.5">RehabX AI Assistant</h2>
                <div className="flex items-center gap-2">
                   <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.6)]"></span>
                   <span className="text-[10px] font-black text-navy-blue uppercase tracking-widest px-2 py-0.5 bg-blue-50 border border-blue-100/50 rounded-md">
                     {initialMode} Mode
                   </span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button onClick={handleNewChat} className="hidden sm:flex text-[10px] font-black text-electric-blue uppercase tracking-widest hover:underline px-2">New Chat</button>
              <LanguageToggle currentLang={language} onLanguageChange={(l) => setLanguage(l as any)} />
            </div>
          </header>

          {/* Chat Content */}
          <main className="flex-1 overflow-y-auto pt-24 pb-40 px-4 md:px-8 custom-scrollbar">
            <div className="max-w-3xl mx-auto w-full">
              {messages.length === 0 && !isLoading && (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col items-center justify-center py-24 text-center"
                >
                  <div className="w-24 h-24 bg-blue-50/50 rounded-[2rem] flex items-center justify-center mb-8 border border-blue-100 shadow-inner">
                    <img src="/rehabx-logo.jpeg" alt="Logo" className="w-14 h-14 rounded-2xl shadow-lg" />
                  </div>
                  <h3 className="text-2xl font-bold text-navy-blue mb-3">Namaste! How can I help today?</h3>
                  <p className="text-base text-text-secondary max-w-sm leading-relaxed font-medium px-4">
                    I'm your specialized physiotherapy assistant, co-powered by Physio AI. Ask me about rehabilitation, musculoskeletal health, or recovery.
                  </p>
                </motion.div>
              )}

              {messages.map((m) => (
                <MessageBubble 
                  key={m.id} 
                  message={m.content} 
                  isUser={m.role === 'user'} 
                  timestamp={m.timestamp} 
                />
              ))}

              {isLoading && <TypingIndicator />}
              
              {error && <ErrorState message={error} onRetry={() => handleSendMessage(messages[messages.length-1].content)} />}
              
              <div ref={messagesEndRef} />
            </div>
          </main>

          {/* Footer info strip */}
          <div className="fixed bottom-24 left-0 right-0 py-2 text-center pointer-events-none transition-all duration-500 z-10"
               style={{ left: isSidebarOpen && typeof window !== 'undefined' && window.innerWidth > 768 ? '280px' : '0' }}>
            <p className="text-[9px] font-black text-gray-300 uppercase tracking-[0.3em] bg-white/70 backdrop-blur-md inline-block px-6 py-2 rounded-full border border-gray-100 shadow-sm">
              AI can guide you. Professionals ensure your progress.
            </p>
          </div>

          {/* Input Dock */}
          <div className="transition-all duration-500"
               style={{ paddingLeft: isSidebarOpen && typeof window !== 'undefined' && window.innerWidth > 768 ? '280px' : '0' }}>
            <InputBar 
              onSend={handleSendMessage} 
              onVoiceStart={startRecording}
              onVoiceStop={stopRecording}
              isRecording={isRecording}
              selectedModel={selectedModel}
              onModelChange={(model) => {
                if (model === 'gemini-1.5-pro') {
                  setToast({ isVisible: true, message: 'Pro (Smart) mode is coming soon! 🚀', type: 'info' })
                } else {
                  setSelectedModel(model)
                }
              }}
            />
          </div>
        </div>

        <FloatingCTA />
      </div>
    </>
  )
}

export default ChatContainer
