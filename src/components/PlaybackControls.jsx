import { useEffect } from 'react'

const SPEED_OPTIONS = [
  { label: '×0.7', value: 0.7 },
  { label: '×0.9', value: 0.9 },
  { label: '×1.0', value: 1.0 },
]

// 播放控制栏
export default function PlaybackControls({
  isPlaying,
  isPaused,
  onPlay,
  onPause,
  onResume,
  onPrevRound,
  onNextRound,
  voiceGender,
  onVoiceChange,
  playbackRate,
  onRateChange,
  disabled,
}) {
  // 键盘快捷键
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (disabled) return
      if (e.code === 'Space') {
        e.preventDefault()
        if (!isPlaying) onPlay?.()
        else if (isPaused) onResume?.()
        else onPause?.()
      } else if (e.code === 'ArrowLeft') {
        e.preventDefault()
        onPrevRound?.()
      } else if (e.code === 'ArrowRight') {
        e.preventDefault()
        onNextRound?.()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isPlaying, isPaused, disabled, onPlay, onPause, onResume, onPrevRound, onNextRound])

  return (
    <div className="space-y-3">
      {/* 主控制行：上一遍、播放/暂停、下一遍 */}
      <div className="flex items-center justify-center gap-3">
        <button
          onClick={onPrevRound}
          disabled={disabled}
          className="w-10 h-10 rounded-full bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 disabled:opacity-40 transition flex items-center justify-center text-sm"
          title="上一遍 (←)"
        >
          ◀◀
        </button>

        <button
          onClick={() => {
            if (!isPlaying) onPlay?.()
            else if (isPaused) onResume?.()
            else onPause?.()
          }}
          disabled={disabled}
          className="w-12 h-12 rounded-full bg-blue-500 hover:bg-blue-600 disabled:opacity-40 text-white transition flex items-center justify-center text-lg"
          title="播放/暂停 (空格)"
        >
          {!isPlaying || isPaused ? '▶' : '⏸'}
        </button>

        <button
          onClick={onNextRound}
          disabled={disabled}
          className="w-10 h-10 rounded-full bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 disabled:opacity-40 transition flex items-center justify-center text-sm"
          title="下一遍 (→)"
        >
          ▶▶
        </button>
      </div>

      {/* 倍速 + 声音切换行 */}
      <div className="flex items-center justify-center gap-3">
        {/* 倍速选择 */}
        <div className="flex rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden">
          {SPEED_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              onClick={() => onRateChange?.(opt.value)}
              className={`px-2.5 py-1 text-xs font-medium transition ${
                playbackRate === opt.value
                  ? 'bg-orange-500 text-white'
                  : 'hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-600 dark:text-gray-300'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {/* 声音切换 */}
        <div className="flex rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden">
          <button
            onClick={() => onVoiceChange?.('male')}
            className={`px-2.5 py-1 text-xs font-medium transition ${
              voiceGender === 'male'
                ? 'bg-blue-500 text-white'
                : 'hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-600 dark:text-gray-300'
            }`}
          >
            👨 男声
          </button>
          <button
            onClick={() => onVoiceChange?.('female')}
            className={`px-2.5 py-1 text-xs font-medium transition ${
              voiceGender === 'female'
                ? 'bg-blue-500 text-white'
                : 'hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-600 dark:text-gray-300'
            }`}
          >
            👩 女声
          </button>
        </div>
      </div>
    </div>
  )
}
