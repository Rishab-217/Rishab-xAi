'use client'

import { useState, useRef, useEffect } from 'react'
import { Send, Paperclip, Mic, MicOff } from 'lucide-react'

interface InputBarProps {
  onSend: (message: string, attachments?: any[], model?: string) => void
  onVoiceStart: () => void
  onVoiceStop: () => void
  isRecording: boolean
  selectedModel: string
  onModelChange: (model: string) => void
}

const InputBar = ({ onSend, onVoiceStart, onVoiceStop, isRecording, selectedModel, onModelChange }: InputBarProps) => {
  const [message, setMessage] = useState('')
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleSubmit = async (e?: React.FormEvent) => {
    e?.preventDefault()
    if (message.trim() || selectedFile) {
      let attachments: any[] = []
      
      if (selectedFile) {
        try {
          const base64Data = await new Promise<string>((resolve, reject) => {
            const reader = new FileReader()
            reader.onload = () => {
              const base64 = (reader.result as string).split(',')[1]
              resolve(base64)
            }
            reader.onerror = reject
            reader.readAsDataURL(selectedFile)
          })
          attachments.push({
            data: base64Data,
            mimeType: selectedFile.type,
            name: selectedFile.name
          })
        } catch (err) {
          console.error("File reading error:", err)
        }
      }

      onSend(message, attachments, selectedModel)
      setMessage('')
      setSelectedFile(null)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit()
    }
  }

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 150)}px`
    }
  }, [message])

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-xl border-t border-gray-100 z-40">
      <div className="max-w-3xl mx-auto p-4 md:p-6 pb-2 md:pb-4">
        {/* Model Selector & Selection Info */}
        <div className="flex flex-wrap items-center gap-3 mb-3 px-2">
           <div className="flex items-center gap-1.5 bg-gray-100/50 p-1 rounded-full border border-gray-200/50">
             <button 
               type="button"
               onClick={() => onModelChange('gemini-1.5-flash')}
               className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest transition-all ${
                 selectedModel === 'gemini-1.5-flash' 
                   ? 'bg-white text-electric-blue shadow-sm' 
                   : 'text-gray-400 hover:text-gray-600'
               }`}
             >
               Flash
             </button>
             <button 
               type="button"
               onClick={() => onModelChange('gemini-1.5-pro')}
               className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest transition-all ${
                 selectedModel === 'gemini-1.5-pro' 
                   ? 'bg-white text-electric-blue shadow-sm' 
                   : 'text-gray-400 hover:text-gray-600 opacity-50 cursor-not-allowed'
               }`}
             >
               Pro
             </button>
           </div>
           
           {selectedFile && (
             <div className="flex items-center gap-2 px-3 py-1.5 bg-blue-50 border border-blue-100 rounded-full animate-in fade-in slide-in-from-bottom-1">
               <Paperclip className="w-3 h-3 text-electric-blue" />
               <span className="text-[10px] font-bold text-navy-blue truncate max-w-[120px]">{selectedFile.name}</span>
               <button 
                 type="button" 
                 onClick={() => setSelectedFile(null)}
                 className="w-4 h-4 rounded-full bg-blue-100 flex items-center justify-center text-[10px] text-electric-blue hover:bg-blue-200"
               >
                 ×
               </button>
             </div>
           )}
        </div>

        <form onSubmit={handleSubmit} className="relative flex items-end gap-3 bg-white p-2 border border-gray-200 rounded-[2rem] shadow-lg focus-within:border-electric-blue/30 focus-within:ring-4 focus-within:ring-electric-blue/5 transition-all">
          {/* File Upload Hidden Input */}
          <input 
            type="file" 
            className="hidden" 
            ref={fileInputRef}
            onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
          />
          
          <button 
            type="button" 
            onClick={() => fileInputRef.current?.click()}
            className={`p-3 transition-colors flex-shrink-0 ${
              selectedFile ? 'text-electric-blue' : 'text-gray-400 hover:text-electric-blue'
            }`}
          >
            <Paperclip className="w-5 h-5" />
          </button>

          {/* Input Field */}
          <textarea
            ref={textareaRef}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={selectedFile ? "Add a description..." : "Ask me about your pain or health concern..."}
            className="w-full resize-none border-none bg-transparent py-3 pr-2 
                       focus:outline-none focus:ring-0 text-base leading-relaxed text-navy-blue"
            rows={1}
            style={{ minHeight: '44px' }}
          />

          <div className="flex items-center gap-2 pr-1 pb-1">
            {/* Voice Button */}
            <button 
              type="button" 
              onClick={isRecording ? onVoiceStop : onVoiceStart}
              className={`p-3 rounded-full transition-all duration-200 ${
                isRecording 
                  ? 'bg-red-500 text-white animate-pulse' 
                  : 'bg-light-grey text-gray-400 hover:text-electric-blue hover:bg-gray-100 md:flex hidden'
              }`}
            >
              {isRecording ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
            </button>

            {/* Send Button */}
            <button 
              type="submit" 
              disabled={!message.trim()}
              className={`p-3 rounded-full transition-all duration-200 ${
                message.trim()
                  ? 'bg-electric-blue text-white shadow-md hover:bg-electric-blue/90 active:scale-90'
                  : 'bg-gray-100 text-gray-400 cursor-not-allowed'
              }`}
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default InputBar
