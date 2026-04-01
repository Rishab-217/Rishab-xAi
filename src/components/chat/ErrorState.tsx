'use client'

import { AlertCircle, RefreshCw } from 'lucide-react'

interface ErrorStateProps {
  message?: string
  onRetry: () => void
}

const ErrorState = ({ message = "Something went wrong", onRetry }: ErrorStateProps) => {
  return (
    <div className="flex flex-col items-center justify-center p-8 bg-red-50/30 rounded-3xl border border-red-100/50 my-6 shadow-sm">
      <div className="w-14 h-14 bg-red-100 rounded-full flex items-center 
                      justify-center mb-4 animate-pulse">
        <AlertCircle className="w-8 h-8 text-red-600" />
      </div>
      <h3 className="text-lg font-bold text-navy-blue mb-1">
        Execution Error
      </h3>
      <p className="text-text-secondary text-sm text-center mb-6 max-w-xs">
        {message}. Please check your connection or try again 🙏
      </p>
      <button 
        onClick={onRetry}
        className="flex items-center gap-2 bg-navy-blue text-white px-6 py-3 
                   rounded-xl font-bold shadow-md shadow-navy-blue/10
                   hover:bg-navy-blue/90 transition-all active:scale-95 text-sm"
      >
        <RefreshCw className="w-4 h-4" />
        Try Again
      </button>
    </div>
  )
}

export default ErrorState
