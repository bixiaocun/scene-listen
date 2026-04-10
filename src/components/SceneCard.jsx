// 单张场景卡片 — 直接展示 public/scenes/ 下的真实图片
export default function SceneCard({ image, label, isLoading, selected, correct, showResult, onClick }) {
  if (isLoading || !image) {
    return (
      <div className="aspect-[3/4] rounded-2xl bg-gray-200 dark:bg-gray-700 animate-pulse flex items-center justify-center">
        <div className="text-4xl opacity-30">🎧</div>
      </div>
    )
  }

  // 选中/结果边框样式
  let borderStyle = 'border-2 border-transparent'
  if (selected) {
    borderStyle = 'border-[3px] border-blue-500 ring-2 ring-blue-300'
  }
  if (showResult && selected) {
    borderStyle = correct
      ? 'border-[3px] border-green-500 ring-2 ring-green-300'
      : 'border-[3px] border-red-500 ring-2 ring-red-300'
  }
  if (showResult && correct && !selected) {
    borderStyle = 'border-[3px] border-green-500 ring-2 ring-green-200'
  }

  return (
    <div
      onClick={onClick}
      className={`aspect-[3/4] rounded-2xl relative overflow-hidden cursor-pointer transition-all duration-300 hover:scale-[1.02] shadow-lg bg-gray-100 dark:bg-gray-800 ${borderStyle}`}
    >
      <img
        src={image}
        alt={label || 'scene'}
        draggable={false}
        className="absolute inset-0 w-full h-full object-cover select-none"
      />

      {/* 选择结果标记 */}
      {showResult && selected && (
        <div className="absolute top-2 right-2 text-2xl drop-shadow-lg">
          {correct ? '✅' : '❌'}
        </div>
      )}
      {showResult && correct && !selected && (
        <div className="absolute top-2 right-2 text-2xl drop-shadow-lg">✅</div>
      )}
    </div>
  )
}
