// 单张场景插画卡片 — 用 emoji + CSS 组合成丰富的场景
const bgMap = {
  morning: "from-amber-200 via-orange-100 to-sky-200",
  afternoon: "from-sky-300 via-blue-200 to-cyan-100",
  evening: "from-orange-400 via-rose-300 to-purple-400",
  night: "from-indigo-900 via-purple-900 to-slate-900",
  indoor: "from-amber-100 via-orange-50 to-yellow-100",
  rainy: "from-slate-400 via-gray-300 to-blue-200",
  sunny: "from-sky-200 via-cyan-100 to-yellow-100",
  snowy: "from-slate-200 via-blue-100 to-white",
}

export default function SceneCard({ scene, isLoading, selected, correct, showResult, onClick }) {
  if (isLoading || !scene) {
    return (
      <div className="aspect-[4/5] rounded-2xl bg-gray-200 dark:bg-gray-700 animate-pulse flex items-center justify-center">
        <div className="text-4xl opacity-30">🎧</div>
      </div>
    )
  }

  const bg = bgMap[scene.bg] || bgMap.sunny
  const isNight = scene.bg === 'night' || scene.bg === 'evening'

  // 选中后的边框样式
  let borderStyle = 'border-2 border-transparent'
  if (selected) {
    borderStyle = 'border-3 border-blue-500 ring-2 ring-blue-300'
  }
  if (showResult && selected) {
    borderStyle = correct
      ? 'border-3 border-green-500 ring-2 ring-green-300'
      : 'border-3 border-red-500 ring-2 ring-red-300'
  }

  return (
    <div
      onClick={onClick}
      className={`aspect-[4/5] rounded-2xl bg-gradient-to-b ${bg} relative overflow-hidden cursor-pointer transition-all duration-300 hover:scale-[1.02] shadow-lg ${borderStyle}`}
    >
      {/* 天空区域 */}
      <div className="absolute top-3 left-0 right-0 flex justify-center gap-3 text-4xl">
        {scene.sky?.map((emoji, i) => (
          <span key={i} className="drop-shadow-lg">{emoji}</span>
        ))}
      </div>

      {/* 主场景区域 */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="flex items-end gap-1 text-4xl">
          {scene.left?.map((emoji, i) => (
            <span key={`l${i}`} className="drop-shadow-lg">{emoji}</span>
          ))}
          <span className="text-5xl drop-shadow-lg mx-1">{scene.center}</span>
          {scene.right?.map((emoji, i) => (
            <span key={`r${i}`} className="drop-shadow-lg">{emoji}</span>
          ))}
        </div>
      </div>

      {/* 地面/环境装饰 */}
      <div className="absolute bottom-10 left-0 right-0 flex justify-center gap-3 text-3xl">
        {scene.ground?.map((emoji, i) => (
          <span key={i} className="drop-shadow-lg">{emoji}</span>
        ))}
      </div>

      {/* 场景标签 */}
      <div className={`absolute bottom-0 left-0 right-0 px-2 py-1.5 text-center ${
        isNight ? 'bg-black/30 text-white' : 'bg-white/40 text-gray-800'
      }`}>
        <p className="text-xs font-medium truncate">{scene.label}</p>
      </div>

      {/* 选择结果标记 */}
      {showResult && selected && (
        <div className="absolute top-2 right-2 text-2xl">
          {correct ? '✅' : '❌'}
        </div>
      )}
      {showResult && correct && !selected && (
        <div className="absolute top-2 right-2 text-2xl">✅</div>
      )}
    </div>
  )
}
