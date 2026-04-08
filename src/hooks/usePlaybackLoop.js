import { useState, useCallback, useRef, useEffect } from 'react'

// 四遍播放状态机
// Round 1: 盲听 (none) → Round 2: 盲听 (none) → Round 3: 英文字幕 (en) → Round 4: 中英字幕 (en_zh)
const roundSubtitleMap = {
  1: 'none',
  2: 'none',
  3: 'en',
  4: 'en_zh',
}

export default function usePlaybackLoop(sentences, tts, onRoundChange) {
  const [currentRound, setCurrentRound] = useState(1)
  const [isComplete, setIsComplete] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  const [gender, setGender] = useState('female')
  const timerRef = useRef(null)
  const roundRef = useRef(1)
  const onRoundChangeRef = useRef(onRoundChange)
  onRoundChangeRef.current = onRoundChange

  const subtitleMode = roundSubtitleMap[currentRound] || 'none'

  // 清理定时器
  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [])

  // 播放当前遍
  const playRound = useCallback((round, voiceGender) => {
    if (!sentences || sentences.length === 0) return
    roundRef.current = round
    setCurrentRound(round)
    setIsPlaying(true)
    setIsPaused(false)
    setIsComplete(false)

    const g = voiceGender || gender
    tts.speak(sentences, g, () => {
      // 当前遍朗读完毕
      if (roundRef.current >= 4) {
        // 四遍全部完成
        setIsComplete(true)
        setIsPlaying(false)
      } else {
        // 通知即将进入下一遍
        const nextRound = roundRef.current + 1
        onRoundChangeRef.current?.(nextRound)
        // 等 1.5 秒自动进入下一遍
        timerRef.current = setTimeout(() => {
          playRound(nextRound, g)
        }, 1500)
      }
    })
  }, [sentences, tts, gender])

  // 开始播放（从第 1 遍）
  const startPlayback = useCallback((voiceGender) => {
    if (timerRef.current) clearTimeout(timerRef.current)
    const g = voiceGender || gender
    setGender(g)
    playRound(1, g)
  }, [playRound, gender])

  // 跳到下一遍
  const skipToNextRound = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current)
    tts.stop()
    const next = Math.min(roundRef.current + 1, 4)
    playRound(next)
  }, [tts, playRound])

  // 重播当前遍
  const replayCurrentRound = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current)
    tts.stop()
    playRound(roundRef.current)
  }, [tts, playRound])

  // 跳到指定遍
  const jumpToRound = useCallback((n) => {
    if (n < 1 || n > 4) return
    if (timerRef.current) clearTimeout(timerRef.current)
    tts.stop()
    playRound(n)
  }, [tts, playRound])

  // 暂停
  const pausePlayback = useCallback(() => {
    tts.pause()
    setIsPaused(true)
  }, [tts])

  // 继续
  const resumePlayback = useCallback(() => {
    tts.resume()
    setIsPaused(false)
  }, [tts])

  // 更换声音（重播当前遍）
  const changeVoice = useCallback((newGender) => {
    setGender(newGender)
    if (isPlaying) {
      if (timerRef.current) clearTimeout(timerRef.current)
      tts.stop()
      playRound(roundRef.current, newGender)
    }
  }, [isPlaying, tts, playRound])

  // 重置状态
  const reset = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current)
    tts.stop()
    setCurrentRound(1)
    setIsComplete(false)
    setIsPlaying(false)
    setIsPaused(false)
    roundRef.current = 1
  }, [tts])

  return {
    currentRound,
    subtitleMode,
    isComplete,
    isPlaying,
    isPaused,
    startPlayback,
    skipToNextRound,
    replayCurrentRound,
    jumpToRound,
    pausePlayback,
    resumePlayback,
    changeVoice,
    gender,
    reset,
  }
}
