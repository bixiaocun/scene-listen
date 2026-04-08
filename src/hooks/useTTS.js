import { useState, useRef, useCallback, useEffect } from 'react'
import { pickVoice } from '../utils/voiceSelector'

export default function useTTS() {
  const [currentIndex, setCurrentIndex] = useState(-1)
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  const [voicesReady, setVoicesReady] = useState(false)
  const onCompleteRef = useRef(null)
  const sentencesRef = useRef([])
  const genderRef = useRef('female')
  const rateRef = useRef(0.7)
  const indexRef = useRef(-1)

  // 监听语音列表加载
  useEffect(() => {
    const handleVoicesChanged = () => setVoicesReady(true)
    speechSynthesis.addEventListener('voiceschanged', handleVoicesChanged)
    // 部分浏览器同步返回
    if (speechSynthesis.getVoices().length > 0) setVoicesReady(true)
    return () => speechSynthesis.removeEventListener('voiceschanged', handleVoicesChanged)
  }, [])

  // 设置语速
  const setRate = useCallback((rate) => {
    rateRef.current = rate
  }, [])

  // 朗读单个句子（内部使用）
  const speakOne = useCallback((text, gender, onEnd) => {
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.rate = rateRef.current
    const voice = pickVoice(gender)
    if (voice) utterance.voice = voice
    utterance.onend = onEnd
    utterance.onerror = onEnd
    speechSynthesis.speak(utterance)
  }, [])

  // 逐句朗读，通过 onend 链式驱动
  const speakNext = useCallback((index) => {
    if (index >= sentencesRef.current.length) {
      // 全部朗读完毕
      setIsSpeaking(false)
      setCurrentIndex(-1)
      indexRef.current = -1
      if (onCompleteRef.current) onCompleteRef.current()
      return
    }
    indexRef.current = index
    setCurrentIndex(index)
    speakOne(sentencesRef.current[index].en, genderRef.current, () => {
      speakNext(index + 1)
    })
  }, [speakOne])

  // 开始逐句朗读
  const speak = useCallback((sentences, gender, onComplete) => {
    speechSynthesis.cancel()
    sentencesRef.current = sentences
    genderRef.current = gender || 'female'
    onCompleteRef.current = onComplete || null
    setIsSpeaking(true)
    setIsPaused(false)
    speakNext(0)
  }, [speakNext])

  // 停止
  const stop = useCallback(() => {
    speechSynthesis.cancel()
    setIsSpeaking(false)
    setIsPaused(false)
    setCurrentIndex(-1)
    indexRef.current = -1
  }, [])

  // 暂停
  const pause = useCallback(() => {
    speechSynthesis.pause()
    setIsPaused(true)
  }, [])

  // 继续
  const resume = useCallback(() => {
    speechSynthesis.resume()
    setIsPaused(false)
  }, [])

  // 朗读单个句子（点击字幕用）
  const speakSingle = useCallback((text, gender) => {
    speechSynthesis.cancel()
    speakOne(text, gender || genderRef.current, () => {})
  }, [speakOne])

  return {
    speak,
    stop,
    pause,
    resume,
    currentIndex,
    isSpeaking,
    isPaused,
    speakSingle,
    voicesReady,
    setRate,
  }
}
