// 遍数指示器 ●●○○
export default function RoundIndicator({ currentRound, totalRounds = 4 }) {
  const roundLabels = ['盲听', '盲听', '英文字幕', '中英字幕']

  return (
    <div className="flex items-center justify-center gap-3">
      <div className="flex gap-1.5">
        {Array.from({ length: totalRounds }, (_, i) => (
          <span
            key={i}
            className={`w-2.5 h-2.5 rounded-full transition-colors ${
              i < currentRound
                ? 'bg-blue-500'
                : 'bg-gray-300 dark:bg-gray-600'
            }`}
          />
        ))}
      </div>
      <span className="text-sm text-gray-500 dark:text-gray-400">
        第 {currentRound} 遍 / 共 {totalRounds} 遍
        <span className="ml-1 text-xs opacity-70">({roundLabels[currentRound - 1]})</span>
      </span>
    </div>
  )
}
