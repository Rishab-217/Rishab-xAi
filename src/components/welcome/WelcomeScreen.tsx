'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Instagram, Linkedin, ExternalLink } from 'lucide-react'
import ModeSelector from './ModeSelector'
import QuickChips from './QuickChips'
import { useRouter } from 'next/navigation'
import Dialog from '../ui/Dialog'
import Toast from '../ui/Toast'

const PhysioAILogo = () => (
  <div className="w-12 h-12 md:w-14 md:h-14 bg-black rounded-2xl shadow-2xl shadow-black/40 flex flex-col items-center justify-center p-1.5 border border-white/5 transform hover:scale-105 transition-all duration-300 overflow-hidden leading-none select-none">
    <div className="text-[7px] md:text-[8px] font-black text-white tracking-tight text-center">PHYSIO</div>
    <div className="text-[7px] md:text-[8px] font-black text-white tracking-tight text-center mb-0.5">AI</div>
    <div className="text-[8px] md:text-[9px] font-black bg-gradient-to-br from-cyan-400 to-purple-400 bg-clip-text text-transparent tracking-tight text-center uppercase">Clinical</div>
    <div className="text-[10px] md:text-[11px] font-black bg-gradient-to-br from-cyan-400 to-purple-400 bg-clip-text text-transparent tracking-tight text-center uppercase">OS</div>
  </div>
)

const WelcomeScreen = ({ onStart }: { onStart: (mode: string, model: string) => void }) => {
  const [selectedModel, setSelectedModel] = useState('gemini-1.5-flash')
  const [showAuthDialog, setShowAuthDialog] = useState(false)
  const [showToast, setShowToast] = useState(false)
  const router = useRouter()

  const handleGuardedStart = (mode: string, model: string) => {
    const storedUser = localStorage.getItem('rehabx_user')
    if (!storedUser) {
      setShowAuthDialog(true)
      return
    }
    onStart(mode, model)
  }
  return (
    <>
      <Toast 
        isVisible={showToast}
        onClose={() => setShowToast(false)}
        message="Pro (Smart) mode is coming soon! 🚀"
        type="info"
      />
      <Dialog 
        isOpen={showAuthDialog}
        onClose={() => setShowAuthDialog(false)}
        title="Clinical Access Required"
        message="Please sign in to start your personalized physiotherapy journey and save your clinical history."
        type="info"
        confirmText="Sign In"
        onConfirm={() => router.push('/login')}
      />
      <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center h-screen bg-[#FDFDFD] p-4 md:p-6 overflow-hidden"
    >
      {/* Sponsorship Branding */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
        className="mb-4 md:mb-6 flex flex-col items-center gap-2 md:gap-3"
      >
        <a
          href="https://www.physioai.in/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-2.5 py-0.5 md:px-3 md:py-1 bg-blue-50 rounded-full border border-blue-100 shadow-sm hover:bg-blue-100 transition-colors"
        >
          <div className="w-1 h-1 md:w-1.5 md:h-1.5 bg-electric-blue rounded-full animate-pulse" />
          <span className="text-[7px] md:text-[8px] font-black text-navy-blue uppercase tracking-[0.2em]">Co-powered by Physio AI</span>
        </a>

        <div className="flex items-center gap-3 md:gap-4">
          <div className="w-12 h-12 md:w-14 md:h-14 bg-white rounded-2xl shadow-xl shadow-blue-900/5 flex items-center justify-center p-1.5 border border-gray-100 transform hover:scale-105 transition-all duration-300">
            <img src="/rehabx-logo.jpeg" alt="RehabX" className="w-full h-full object-contain rounded-lg" />
          </div>
          <div className="text-gray-200 font-bold text-xl tracking-tighter">/</div>
          <a href="https://www.physioai.in/" target="_blank" rel="noopener noreferrer" className="block hover:opacity-80 transition-opacity">
            <PhysioAILogo />
          </a>
        </div>
      </motion.div>

      <div className="text-center mb-4 md:mb-8 max-w-2xl px-4">
        <h1 className="text-2xl md:text-4xl font-black text-[#0A1628] mb-1 md:mb-2 leading-tight tracking-tight">
          Namaste! 🙏
        </h1>
        <p className="text-base md:text-xl text-gray-500 mb-0.5">
          I&apos;m <span className="text-electric-blue font-black">RehabX AI</span> —
          India&apos;s First AI Physiotherapy Advisor
        </p>
        <p className="text-[12px] md:text-sm text-gray-400 font-medium mb-4">
          How can I help you today? 💙
        </p>

        {/* Model Selection Pills */}
        <div className="flex items-center justify-center gap-3 mb-2 scale-90 md:scale-100">
           <div className="flex items-center gap-1.5 bg-gray-100 p-1 rounded-full border border-gray-200">
             <button 
               onClick={() => setSelectedModel('gemini-1.5-flash')}
               className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${
                 selectedModel === 'gemini-1.5-flash' 
                   ? 'bg-white text-electric-blue shadow-md' 
                   : 'text-gray-400 hover:text-gray-600'
               }`}
             >
               Flash (Fast)
             </button>
             <button 
               onClick={() => setShowToast(true)}
               className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${
                 selectedModel === 'gemini-1.5-pro' 
                   ? 'bg-white text-electric-blue shadow-md' 
                   : 'text-gray-400 hover:text-gray-600 opacity-50 cursor-not-allowed'
               }`}
             >
               Pro (Smart)
             </button>
           </div>
        </div>
      </div>

      <div className="scale-[0.85] md:scale-100 transform-gpu mb-4 md:mb-8">
        <ModeSelector onModeSelect={(mode) => handleGuardedStart(mode, selectedModel)} />
      </div>

      <div className="mt-2 md:mt-4 text-center">
        <div className="flex items-center justify-center gap-2 mb-3 md:mb-4">
          <div className="h-px w-4 md:w-6 bg-gray-100" />
          <p className="text-[8px] md:text-[9px] font-black text-gray-400 uppercase tracking-[0.2em]">Quick Suggestions</p>
          <div className="h-px w-4 md:w-6 bg-gray-100" />
        </div>
        <QuickChips onChipClick={(topic: string) => handleGuardedStart(topic, selectedModel)} />
      </div>

      {/* Social Links - Connect with me */}
      <div className="mt-auto pt-6 flex flex-col items-center gap-3">
        <div className="flex items-center gap-2">
          <div className="h-px w-4 bg-gray-100" />
          <p className="text-[8px] font-bold text-gray-400 uppercase tracking-[0.2em]">Connect with me</p>
          <div className="h-px w-4 bg-gray-100" />
        </div>
        <div className="flex items-center gap-4">
          <a href="https://www.instagram.com/rehabxai?igsh=MXR3d2dld3Z2Mzl1cQ==" target="_blank" rel="noopener noreferrer" 
             className="w-8 h-8 flex items-center justify-center rounded-xl bg-white border border-gray-100 shadow-sm text-gray-400 hover:text-pink-500 hover:border-pink-100 hover:scale-110 transition-all duration-300">
            <Instagram className="w-4 h-4" />
          </a>
          <a href="https://www.linkedin.com/company/rehab-x-ai/" target="_blank" rel="noopener noreferrer"
             className="w-8 h-8 flex items-center justify-center rounded-xl bg-white border border-gray-100 shadow-sm text-gray-400 hover:text-blue-600 hover:border-blue-100 hover:scale-110 transition-all duration-300">
            <Linkedin className="w-4 h-4" />
          </a>
          {/* <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"
             className="w-8 h-8 flex items-center justify-center rounded-xl bg-white border border-gray-100 shadow-sm text-gray-400 hover:text-black hover:border-black/10 hover:scale-110 transition-all duration-300">
            <Twitter className="w-4 h-4" />
          </a> */}
          <a href="https://www.physiodietfitcare.com" target="_blank" rel="noopener noreferrer"
             className="w-8 h-8 flex items-center justify-center rounded-xl bg-white border border-gray-100 shadow-sm text-gray-400 hover:text-electric-blue hover:border-blue-100 hover:scale-110 transition-all duration-300">
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Trust Badge */}
      <div className="py-2 md:py-4 flex flex-col items-center gap-1 opacity-90">
        <p className="text-[6px] md:text-[7px] font-black text-gray-400 uppercase tracking-[0.4em]">Clinical Grade AI • Secure & Private</p>
      </div>
      </motion.div>
    </>
  )
}

export default WelcomeScreen
