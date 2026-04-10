import { useState, useCallback } from 'react'

// 说明：本项目暂无可用的 Claude API key，因此完全依赖 scenePairs.js 中
// 手写的 fallbackStory 文本。新增图片时，请在开发阶段让 Claude 看图写故事，
// 并把结果作为 fallbackStory 固化到 scenePairs.js 中。
//
// 如果以后接入 API key，可以在这里加入 Vision 调用的分支，
// key 缺失时继续走 fallback。

export default function useStoryGenerator() {
  const [story, setStory] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)

  // 入参是整组 pair 元数据对象（来自 scenePairs.js）
  const generateStory = useCallback(async (pair) => {
    if (!pair) return null
    setIsLoading(true)
    setError(null)
    setStory(null)

    // 随机决定正确图在 A 还是 B
    const correctIndex = Math.random() < 0.5 ? 0 : 1
    const correctScene = { image: pair.correctImage, label: pair.theme }
    const wrongScene = { image: pair.wrongImage, label: pair.theme }
    const sceneA = correctIndex === 0 ? correctScene : wrongScene
    const sceneB = correctIndex === 1 ? correctScene : wrongScene

    // 保留一点"加载感"让用户感知到切换在发生
    await new Promise((r) => setTimeout(r, 600))

    const result = {
      sentences: pair.fallbackStory.sentences,
      sceneA,
      sceneB,
      correctIndex,
      source: 'fallback',
    }
    setStory(result)
    setIsLoading(false)
    return result
  }, [])

  return { generateStory, story, isLoading, error }
}
