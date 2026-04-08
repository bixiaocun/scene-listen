import { useEffect, useRef } from 'react'

// 字幕渲染组件
export default function SubtitleDisplay({ sentences, currentIndex, mode, onSentenceClick }) {
  const containerRef = useRef(null)
  const activeRef = useRef(null)

  // 当前句自动滚动到可视区域
  useEffect(() => {
    if (activeRef.current && containerRef.current) {
      activeRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  }, [currentIndex])

  if (mode === 'none') {
    // 占位 div 保持布局稳定
    return (
      <div className="min-h-[60px] flex items-center justify-center">
        <p className="text-gray-400 dark:text-gray-500 text-sm">
          👂 仔细听...
        </p>
      </div>
    )
  }

  if (!sentences || sentences.length === 0) return null

  return (
    <div
      ref={containerRef}
      className="min-h-[60px] max-h-[200px] overflow-y-auto space-y-2 px-2"
    >
      {sentences.map((s, i) => {
        const isActive = i === currentIndex
        return (
          <div
            key={i}
            ref={isActive ? activeRef : null}
            onClick={() => onSentenceClick?.(i)}
            className={`cursor-pointer rounded-lg px-3 py-2 transition-all duration-200 ${
              isActive
                ? 'bg-blue-50 dark:bg-blue-900/30 scale-[1.02]'
                : 'hover:bg-gray-50 dark:hover:bg-gray-800'
            }`}
          >
            <p className={`transition-all ${
              isActive
                ? 'text-blue-600 dark:text-blue-400 font-bold text-lg'
                : 'text-gray-700 dark:text-gray-300 font-medium text-lg'
            }`}>
              {s.en}
            </p>
            {mode === 'en_zh' && (
              <p className={`text-sm mt-0.5 ${
                isActive
                  ? 'text-blue-400 dark:text-blue-300'
                  : 'text-gray-500 dark:text-gray-500'
              }`}>
                {s.zh}
              </p>
            )}
          </div>
        )
      })}
    </div>
  )
}
