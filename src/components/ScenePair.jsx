import { useState } from 'react'
import SceneCard from './SceneCard'

// 各遍回答的得分
const roundScoreMap = { 1: 3, 2: 2, 3: 1 }

// 双图选择组件：展示两张细节不同的场景图片
// sceneA / sceneB: { image: string, label?: string }
export default function ScenePair({ sceneA, sceneB, correctIndex, currentRound, onResult }) {
  const [selectedIndex, setSelectedIndex] = useState(null)
  const [showResult, setShowResult] = useState(false)
  // 锁定答题时的遍数和分数，避免后续遍数推进时显示漂移
  const [lockedRound, setLockedRound] = useState(null)
  const [lockedScore, setLockedScore] = useState(0)

  // 第 1-3 遍可以答题，第 4 遍超时不可答
  const canAnswer = selectedIndex === null && !showResult && currentRound <= 3

  const handleSelect = (index) => {
    if (!canAnswer) return
    setSelectedIndex(index)
    setShowResult(true)
    const isCorrect = index === correctIndex
    const score = isCorrect ? (roundScoreMap[currentRound] || 0) : 0
    setLockedRound(currentRound)
    setLockedScore(score)
    onResult?.({ isCorrect, score, answeredAtRound: currentRound })
  }

  // 第 4 遍且未答题 → 超时
  const isTimeout = currentRound >= 4 && selectedIndex === null

  return (
    <div className="space-y-2">
      {/* 提示文字 */}
      {!showResult && !isTimeout && canAnswer && (
        <p className="text-center text-sm text-blue-500 dark:text-blue-400 font-medium animate-pulse">
          👆 随时可以选择！第 {currentRound} 遍答对得 {roundScoreMap[currentRound]} 分
        </p>
      )}
      {isTimeout && (
        <p className="text-center text-sm text-gray-400 dark:text-gray-500">
          ⏰ 答题已超时（第4遍不可作答）
        </p>
      )}

      {/* 两张卡片并排 */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <SceneCard
            image={sceneA?.image}
            label={sceneA?.label}
            selected={selectedIndex === 0}
            correct={correctIndex === 0}
            showResult={showResult || isTimeout}
            onClick={() => handleSelect(0)}
          />
          <p className="text-center text-xs text-gray-400 mt-1">A</p>
        </div>
        <div>
          <SceneCard
            image={sceneB?.image}
            label={sceneB?.label}
            selected={selectedIndex === 1}
            correct={correctIndex === 1}
            showResult={showResult || isTimeout}
            onClick={() => handleSelect(1)}
          />
          <p className="text-center text-xs text-gray-400 mt-1">B</p>
        </div>
      </div>

      {/* 结果反馈 */}
      {showResult && (
        <div className={`text-center py-2 rounded-xl ${
          selectedIndex === correctIndex
            ? 'bg-green-50 dark:bg-green-900/20'
            : 'bg-red-50 dark:bg-red-900/20'
        }`}>
          {selectedIndex === correctIndex ? (
            <p className="text-green-600 dark:text-green-400 font-medium">
              ✅ 正确！第 {lockedRound} 遍答对 +{lockedScore} 分
            </p>
          ) : (
            <p className="text-red-500 dark:text-red-400 font-medium">
              ❌ 不对哦，正确的是 {correctIndex === 0 ? 'A' : 'B'}
            </p>
          )}
        </div>
      )}
      {isTimeout && (
        <div className="text-center py-2 rounded-xl bg-gray-100 dark:bg-gray-800">
          <p className="text-gray-500 dark:text-gray-400 font-medium">
            超时未答，正确答案是 {correctIndex === 0 ? 'A' : 'B'} · 本题 0 分
          </p>
        </div>
      )}
    </div>
  )
}
