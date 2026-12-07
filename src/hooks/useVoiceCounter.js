import { useState, useEffect, useRef, useCallback } from 'react'
import { TRANSLATIONS } from '../i18n/translations'

const INCREMENT_WORDS = [
  'plus', 'add', 'next', 'up', 'count', 'one', 'more',
  'زيادة', 'التالي', 'واحد',
  'más', 'mas', 'sumar', 'siguiente', 'uno',
  'mais', 'somar', 'próximo', 'proximo', 'um',
  'artı', 'arti', 'ekle', 'sonraki', 'bir',
  'tambah', 'lanjut', 'satu',
  'プラス', '追加', '次', 'つぎ', 'いち',
]
const DECREMENT_WORDS = [
  'minus', 'subtract', 'back', 'down', 'less',
  'ناقص', 'رجوع',
  'menos', 'restar', 'atrás', 'atras',
  'subtrair', 'voltar',
  'eksi', 'çıkar', 'cikar', 'geri',
  'kurang', 'mundur',
  'マイナス', '引く', 'ひく', '戻る', 'もどる',
]
const RESET_WORDS = [
  'reset', 'zero', 'clear',
  'صفر', 'إعادة',
  'reiniciar', 'cero', 'borrar',
  'zerar',
  'sıfırla', 'sifirla', 'sıfır', 'sifir',
  'ulang', 'nol',
  'リセット', 'ゼロ', 'ぜろ',
]

const VOICE_LOCALES = {
  en: 'en-US',
  ar: 'ar-SA',
  es: 'es-MX',
  pt: 'pt-BR',
  tr: 'tr-TR',
  id: 'id-ID',
  ja: 'ja-JP',
}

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

    const dict = TRANSLATIONS[lang] || TRANSLATIONS.en
    stop()
    setError('')
    try {
      const recognition = new SR()
      recognition.continuous = true
      recognition.interimResults = false
      recognition.lang = VOICE_LOCALES[lang] || 'en-US'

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
          recognitionRef.current = null
          setListening(false)
          setError(
            code === 'not-allowed' || code === 'service-not-allowed'
              ? dict.voiceErrDenied
              : code === 'audio-capture'
              ? dict.voiceErrNoMic
              : `${dict.voiceErrPrefix} ${code}`
          )
        }
      }

      recognition.onend = () => {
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
      setError(dict.voiceErrStart)
    }
  }, [lang, stop])

  const toggle = useCallback(() => {
    if (listening) stop()
    else start()
  }, [listening, start, stop])

  useEffect(() => stop, [stop])

  return { supported, listening, lastHeard, error, toggle, start, stop }
}
