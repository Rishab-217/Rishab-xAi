'use client'

import { useState, useEffect, useRef } from 'react'

export const useVoice = (language: 'en-US' | 'hi-IN' = 'en-US') => {
  const [isRecording, setIsRecording] = useState(false)
  const [transcript, setTranscript] = useState('')
  const [error, setError] = useState<string | null>(null)
  const recognitionRef = useRef<any>(null)

  useEffect(() => {
    if (typeof window === 'undefined') return

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
    if (!SpeechRecognition) {
      setError('Speech recognition is not supported in this browser.')
      return
    }

    const recognition = new SpeechRecognition()
    recognition.continuous = false
    recognition.interimResults = true
    recognition.lang = language

    recognition.onresult = (event: any) => {
      const current = event.resultIndex
      const transcriptStr = event.results[current][0].transcript
      setTranscript(transcriptStr)

      if (event.results[current].isFinal) {
        setIsRecording(false)
      }
    }

    recognition.onerror = (event: any) => {
      console.error('Speech recognition error:', event.error)
      setError(event.error)
      setIsRecording(false)
    }

    recognition.onend = () => {
      setIsRecording(false)
    }

    recognitionRef.current = recognition
  }, [language])

  const startRecording = () => {
    if (recognitionRef.current) {
      setTranscript('')
      setError(null)
      try {
        recognitionRef.current.start()
        setIsRecording(true)
      } catch (err: any) {
        console.error('Failed to start recognition:', err)
        setError('Failed to start voice recognition.')
        setIsRecording(false)
      }
    }
  }

  const stopRecording = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop()
      setIsRecording(false)
    }
  }

  return { isRecording, transcript, error, startRecording, stopRecording }
}
