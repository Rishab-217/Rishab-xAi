'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, History, ChevronLeft, ChevronRight, LogOut } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

interface SidebarProps {
  isOpen: boolean
  onToggle: () => void
  onNewChat: () => void
  onSelectChat: (chat: any) => void
  refreshTrigger?: number
}

const Sidebar = ({ isOpen, onToggle, onNewChat, onSelectChat, refreshTrigger }: SidebarProps) => {
  const [userName, setUserName] = useState<string | null>(null)
  const [userId, setUserId] = useState<string>('guest')
  const [historyItems, setHistoryItems] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  useEffect(() => {
    // Check for user session in localStorage
    const storedName = localStorage.getItem('rehabx_user_name')
    const storedUser = localStorage.getItem('rehabx_user')
    let resolvedId = 'guest'
    
    if (storedUser) {
      try {
        const user = JSON.parse(storedUser)
        resolvedId = (user.id || user._id || 'guest').toString()
        if (resolvedId === "[object Object]") resolvedId = "guest"
      } catch (e) {
        console.error("Error parsing stored user:", e)
      }
    }

    if (storedName) setUserName(storedName)
    setUserId(resolvedId)
    fetchHistory(resolvedId)
  }, [])

  // Re-fetch whenever the parent signals a new chat was sent
  useEffect(() => {
    if (refreshTrigger && refreshTrigger > 0) {
      fetchHistory(userId)
    }
  }, [refreshTrigger])

  const fetchHistory = async (userId: string) => {
    setIsLoading(true)
    try {
      const res = await fetch(`/api/chat/history?userId=${userId}`)
      const data = await res.json()
      if (data.history) {
        setHistoryItems(data.history)
      }
    } catch (err) {
      console.error('Failed to fetch history:', err)
    } finally {
      setIsLoading(false)
    }
  }

  const handleLogout = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    localStorage.removeItem('rehabx_user')
    localStorage.removeItem('rehabx_user_name')
    setUserName(null)
    router.push('/login')
  }

  return (
    <>
      {/* Backdrop for Mobile */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onToggle}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 md:hidden"
          />
        )}
      </AnimatePresence>

      <motion.aside
        initial={false}
        animate={{ 
          width: isOpen ? 280 : 0, 
          opacity: isOpen ? 1 : 0,
          x: isOpen ? 0 : -280 
        }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="fixed left-0 top-0 bottom-0 bg-navy-blue text-white z-[60] overflow-hidden border-r border-white/10"
      >
        <div className="p-6 w-[280px] h-full flex flex-col">
          {/* Logo & New Chat */}
          <div className="mb-10">
            <div className="flex items-center gap-3 mb-8 px-2">
              <img src="/rehabx-logo.jpeg" alt="Logo" className="w-10 h-10 rounded-xl shadow-lg border border-white/10" />
              <span className="text-xl font-black tracking-tight text-white">RehabX AI</span>
            </div>
            
            <button
              onClick={onNewChat}
              className="w-full flex items-center justify-center gap-3 px-4 py-4 rounded-2xl bg-white/5 border border-white/10 
                         hover:bg-white/10 hover:border-white/20 transition-all group"
            >
              <Plus className="w-5 h-5 text-electric-blue group-hover:rotate-90 transition-transform" />
              <span className="font-bold text-sm tracking-wide">New Conversation</span>
            </button>
          </div>

          {/* History Section */}
          <div className="flex-1 overflow-y-auto custom-scrollbar">
            <div className="flex items-center gap-2 px-2 mb-4 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">
              <History className="w-3 h-3 text-electric-blue" />
              {userName ? 'Your History' : 'Recent History'}
            </div>
            <div className="space-y-2">
              {isLoading ? (
                <div className="flex justify-center p-4">
                  <div className="w-4 h-4 border-2 border-electric-blue border-t-transparent rounded-full animate-spin"></div>
                </div>
              ) : historyItems.length > 0 ? (
                historyItems.map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      onSelectChat(item);
                      if (window.innerWidth < 768) onToggle();
                    }}
                    className="w-full text-left p-3 rounded-xl bg-white/5 border border-white/5 hover:border-white/10 hover:bg-white/10 transition-all group"
                  >
                    <p className="text-[11px] font-medium text-gray-300 line-clamp-1 group-hover:text-white transition-colors">
                      {item.title || item.userMessage || 'New Chat'}
                    </p>
                    <p className="text-[8px] font-bold text-gray-500 mt-1 uppercase tracking-widest">
                      {new Date(item.updatedAt || item.createdAt).toLocaleDateString()} • {item.mode}
                    </p>
                  </button>
                ))
              ) : (
                <div className="p-4 text-center bg-white/5 rounded-2xl border border-white/5 opacity-50">
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-relaxed">
                    No history found
                  </p>
                </div>
              )}
            </div>

          </div>
          
          {/* User Profile */}
          <div className="mt-auto pt-6 border-t border-white/10">
            {userName ? (
              <div className="flex items-center gap-4 px-3 py-3 bg-white/5 rounded-2xl border border-white/5 group relative">
                <div className="w-10 h-10 rounded-full bg-electric-blue flex items-center justify-center font-black text-white text-lg shadow-inner">
                  {userName.charAt(0).toUpperCase()}
                </div>
                <div className="flex-1 overflow-hidden text-left">
                  <p className="text-sm font-black text-white truncate">{userName}</p>
                  <p className="text-[10px] font-bold text-electric-blue uppercase tracking-widest">Pro Tier</p>
                </div>
                <button 
                  onClick={handleLogout}
                  className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                  title="Logout"
                >
                  <LogOut className="w-4 h-4 text-gray-400 hover:text-red-400" />
                </button>
              </div>
            ) : (
              <Link href="/login" className="flex items-center gap-4 px-3 py-3 hover:bg-white/5 rounded-2xl cursor-pointer transition-colors border border-transparent hover:border-white/5">
                <div className="w-10 h-10 rounded-full bg-gray-600 flex items-center justify-center font-black text-white text-lg shadow-inner">
                  G
                </div>
                <div className="flex-1 overflow-hidden text-left">
                  <p className="text-sm font-black text-white truncate">Guest User</p>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Free Tier</p>
                </div>
              </Link>
            )}
          </div>
        </div>
      </motion.aside>

      {/* Desktop Toggle Handle */}
      <button
        onClick={onToggle}
        className={`fixed top-1/2 -translate-y-1/2 z-[70] hidden md:flex items-center justify-center 
                    w-4 h-16 bg-navy-blue text-white border-y border-r border-white/10 rounded-r-xl
                    hover:bg-electric-blue transition-all duration-300 group shadow-xl ${
                      isOpen ? 'left-[280px]' : 'left-0'
                    }`}
      >
        {isOpen ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5" />}
      </button>
    </>
  )
}

export default Sidebar
