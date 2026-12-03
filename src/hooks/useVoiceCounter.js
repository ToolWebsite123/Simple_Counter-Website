import { useState, useEffect, useRef, useCallback } from 'react'

const INCREMENT_WORDS = ['plus', 'add', 'next', 'up', 'count', 'one', 'more', 'جمع', 'اگلا', 'ایک', 'زيادة', 'التالي', 'واحد']
const DECREMENT_WORDS = ['minus', 'subtract', 'back', 'down', 'less', 'منفی', 'کم', 'ناقص', 'رجوع']
const RESET_WORDS = ['reset', 'zero', 'clear', 'ری سیٹ', 'صفر', 'إعادة']

const FATAL_ERRORS = new Set(['not-allowed', 'service-not-allowed', 'audio-capture', 'network', 'language-not-supported'])

export function useVoiceCounter({ lang = 'en', onIncrement, onDecrement, onReset }) {
  const [supported, setSupported] = useState(false)
  const [listening, setListening] = useState(false)
  const [lastHeard, setLastHeard] = useState('')
  const [error, setError] = useState('')
  const recognitionRef = useRef(null)
  const restartTimerRef = useRef(null)
  const callbacksRef = useRef({ onIncrement, onDecrement, onReset })
  callbacksRef.current = { onIncrement, onDecrement, onReset }

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition
      setSupported(Boolean(SR))
    }
  }, [])

  const stop = useCallback(() => {
    if (restartTimerRef.current) {
      clearTimeout(restartTimerRef.current)
      restartTimerRef.current = null
    }
    if (recognitionRef.current) {
      const rec = recognitionRef.current
      recognitionRef.current = null
      try {
        rec.onend = null
        rec.onerror = null
        rec.stop()
      } catch {
        // ignore
      }
    }
    setListening(false)
  }, [])

  const start = useCallback(() => {
    if (typeof window === 'undefined') return
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition
    if (!SR) return

    stop()
    setError('')
    try {
      const recognition = new SR()
      recognition.continuous = true
      recognition.interimResults = false
      recognition.lang = lang === 'ur' ? 'ur-PK' : lang === 'ar' ? 'ar-SA' : 'en-US'

      recognition.onresult = (event) => {
        const last = event.results[event.results.length - 1]
        if (!last || !last.isFinal) return
        const transcript = (last[0]?.transcript || '').trim().toLowerCase()
        setLastHeard(transcript)
        setError('')

        if (INCREMENT_WORDS.some((w) => transcript.includes(w))) {
          callbacksRef.current.onIncrement?.()
        } else if (DECREMENT_WORDS.some((w) => transcript.includes(w))) {
          callbacksRef.current.onDecrement?.()
        } else if (RESET_WORDS.some((w) => transcript.includes(w))) {
          callbacksRef.current.onReset?.()
        }
      }

      recognition.onerror = (event) => {
        const code = event?.error || 'unknown'
        if (code === 'aborted') return
        if (FATAL_ERRORS.has(code)) {
          // Stop cleanly without triggering infinite onend restart loop
          recognitionRef.current = null
          setListening(false)
          setError(
            code === 'not-allowed' || code === 'service-not-allowed'
              ? 'Microphone permission denied.'
              : code === 'audio-capture'
              ? 'No microphone detected.'
              : `Voice error: ${code}`
          )
        }
      }

      recognition.onend = () => {
        // Auto-restart only if still intentionally active (not stopped or fatally errored)
        if (recognitionRef.current === recognition) {
          restartTimerRef.current = setTimeout(() => {
            if (recognitionRef.current === recognition) {
              try {
                recognition.start()
              } catch {
                recognitionRef.current = null
                setListening(false)
              }
            }
          }, 250)
        }
      }

      recognitionRef.current = recognition
      recognition.start()
      setListening(true)
    } catch {
      recognitionRef.current = null
      setListening(false)
      setError('Could not start voice recognition.')
    }
  }, [lang, stop])

  const toggle = useCallback(() => {
    if (listening) stop()
    else start()
  }, [listening, start, stop])

  useEffect(() => stop, [stop])

  return { supported, listening, lastHeard, error, toggle, start, stop }
}
