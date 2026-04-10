import { useState, useCallback, useRef, useEffect } from 'react'
import ScenePair from './components/ScenePair'
import RoundIndicator from './components/RoundIndicator'
import SubtitleDisplay from './components/SubtitleDisplay'
import PlaybackControls from './components/PlaybackControls'
import Toast from './components/Toast'
import { pickRandomPair } from './data/scenePairs'
import useStoryGenerator from './hooks/useStoryGenerator'
import useTTS from './hooks/useTTS'
import usePlaybackLoop from './hooks/usePlaybackLoop'

const roundLabels = ['盲听', '盲听', '英文字幕', '中英对照']

function App() {
  const [currentPair, setCurrentPair] = useState(null)
  const [scenesCompleted, setScenesCompleted] = useState(0)
  const [correctCount, setCorrectCount] = useState(0)
  const [totalScore, setTotalScore] = useState(0)
  const [appState, setAppState] = useState('idle') // idle | loading | playing | complete
  const [answered, setAnswered] = useState(false) // 当前题是否已答
  const [playbackRate, setPlaybackRate] = useState(0.7)
  const [toast, setToast] = useState(null)
  const scenePairKey = useRef(0)

  const { generateStory, story } = useStoryGenerator()
  const tts = useTTS()

  // 遍间过渡回调
  const handleRoundChange = useCallback((nextRound) => {
    setToast(`即将进入第 ${nextRound} 遍 · ${roundLabels[nextRound - 1]}`)
  }, [])

  const playback = usePlaybackLoop(story?.sentences, tts, handleRoundChange)

  // playback 的最新引用 — 避免 async 回调里拿到捕获时的旧实例（旧 sentences）
  const playbackRef = useRef(playback)
  playbackRef.current = playback

  // 切换场景时 pending 起一个 "新故事准备好就播放" 标记
  const pendingPlayRef = useRef(false)

  // 当新故事到位且已经进入 playing 状态，真正启动朗读
  useEffect(() => {
    if (pendingPlayRef.current && story && appState === 'playing') {
      pendingPlayRef.current = false
      playbackRef.current.startPlayback()
    }
  }, [story, appState])

  // 开始学习
  const handleStart = useCallback(async () => {
    const pair = pickRandomPair(currentPair?.id)
    setCurrentPair(pair)
    setAppState('loading')
    setAnswered(false)
    setToast(null)
    tts.stop()
    playbackRef.current.reset()
    scenePairKey.current += 1
    pendingPlayRef.current = true

    const result = await generateStory(pair)
    if (result) {
      setAppState('playing')
      // 真正的 startPlayback 交给 useEffect 在新 story 可用时触发，
      // 避免这里拿到旧 playback 闭包（对应的是旧 sentences）
    } else {
      pendingPlayRef.current = false
    }
  }, [currentPair, generateStory, tts])

  // 下一个场景
  const handleNext = useCallback(() => {
    setScenesCompleted(c => c + 1)
    handleStart()
  }, [handleStart])

  // 换一个场景
  const handleSwitch = useCallback(() => {
    handleStart()
  }, [handleStart])

  // 再听一遍
  const handleReplay = useCallback(() => {
    setAppState('playing')
    setAnswered(false)
    scenePairKey.current += 1
    playback.startPlayback()
  }, [playback])

  // 四遍播完 → 完成
  if (playback.isComplete && appState === 'playing') {
    setAppState('complete')
  }

  // 图片选择结果（可在第 1-3 遍随时触发）
  const handleImageResult = useCallback(({ isCorrect, score }) => {
    setAnswered(true)
    if (isCorrect) {
      setCorrectCount(c => c + 1)
      setTotalScore(s => s + score)
    }
  }, [])

  // 声音切换
  const handleVoiceChange = useCallback((gender) => {
    playback.changeVoice(gender)
  }, [playback])

  // 倍速切换
  const handleRateChange = useCallback((rate) => {
    setPlaybackRate(rate)
    tts.setRate(rate)
  }, [tts])

  // 点击字幕单句重放（仅 Round 3/4）
  const handleSentenceClick = useCallback((index) => {
    if (playback.currentRound >= 3 && story?.sentences?.[index]) {
      tts.speakSingle(story.sentences[index].en)
    }
  }, [playback.currentRound, story, tts])

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-4 px-4">
      {/* Toast 提示 */}
      {toast && (
        <Toast
          key={toast}
          message={toast}
          duration={1500}
          onDone={() => setToast(null)}
        />
      )}

      <div className="max-w-lg mx-auto space-y-3">
        {/* 顶栏 */}
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-bold text-gray-800 dark:text-white">
            🎧 SceneListen
          </h1>
          <div className="text-right text-sm text-gray-500 dark:text-gray-400 space-x-2">
            {scenesCompleted > 0 ? (
              <>
                <span>✓ {correctCount}/{scenesCompleted} 题</span>
                <span className="text-orange-500 font-medium">{totalScore} 分</span>
              </>
            ) : (
              <span>已学 0 个</span>
            )}
          </div>
        </div>

        {/* 空状态 / 欢迎界面 */}
        {appState === 'idle' && (
          <div className="text-center py-8">
            <p className="text-5xl mb-4">🎧</p>
            <h2 className="text-lg font-semibold text-gray-700 dark:text-gray-200 mb-2">
              欢迎使用 SceneListen
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
              听英语故事，找出正确的场景图片
            </p>
            <div className="text-xs text-gray-400 dark:text-gray-500 space-y-0.5">
              <p>🔄 四遍渐进听力：盲听 → 盲听 → 英文字幕 → 中英对照</p>
              <p>🖼️ 两张图片有细节差异，越早答对分数越高</p>
              <p className="mt-1">📊 第1遍答对 3分 · 第2遍 2分 · 第3遍 1分 · 第4遍超时 0分</p>
            </div>
          </div>
        )}

        {/* 加载状态 */}
        {appState === 'loading' && (
          <div className="text-center py-8">
            <div className="text-4xl mb-3 animate-bounce">🎲</div>
            <p className="text-sm text-gray-500 dark:text-gray-400 animate-pulse">
              AI 正在编写故事...
            </p>
          </div>
        )}

        {/* 双图选择区域 — 播放中和完成时都显示 */}
        {story && (appState === 'playing' || appState === 'complete') && (
          <ScenePair
            key={scenePairKey.current}
            sceneA={story.sceneA}
            sceneB={story.sceneB}
            correctIndex={story.correctIndex}
            currentRound={playback.currentRound}
            onResult={handleImageResult}
          />
        )}

        {/* 遍数指示器 */}
        {(appState === 'playing' || appState === 'complete') && (
          <RoundIndicator currentRound={playback.currentRound} />
        )}

        {/* 字幕区 */}
        {(appState === 'playing' || appState === 'complete') && story && (
          <SubtitleDisplay
            sentences={story.sentences}
            currentIndex={tts.currentIndex}
            mode={appState === 'complete' ? 'en_zh' : playback.subtitleMode}
            onSentenceClick={handleSentenceClick}
          />
        )}

        {/* 播放控制栏 */}
        {appState === 'playing' && (
          <PlaybackControls
            isPlaying={playback.isPlaying}
            isPaused={playback.isPaused}
            onPlay={() => playback.startPlayback()}
            onPause={() => playback.pausePlayback()}
            onResume={() => playback.resumePlayback()}
            onPrevRound={() => playback.replayCurrentRound()}
            onNextRound={() => playback.skipToNextRound()}
            voiceGender={playback.gender}
            onVoiceChange={handleVoiceChange}
            playbackRate={playbackRate}
            onRateChange={handleRateChange}
            disabled={false}
          />
        )}

        {/* 完成反馈 */}
        {appState === 'complete' && (
          <div className="text-center py-3">
            <div className="text-3xl mb-2 animate-bounce">🎉</div>
            <p className="text-sm font-medium text-green-600 dark:text-green-400">
              本轮学习完成！
            </p>
          </div>
        )}

        {/* 底部操作按钮 */}
        <div className="flex justify-center gap-3 pt-1">
          {appState === 'idle' && (
            <button
              onClick={handleStart}
              className="px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white font-medium rounded-xl text-lg transition shadow-lg shadow-blue-500/25"
            >
              🎲 开始学习
            </button>
          )}

          {appState === 'playing' && (
            <button
              onClick={handleSwitch}
              className="px-4 py-2 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-600 dark:text-gray-300 rounded-xl text-sm transition"
            >
              🔄 换一个场景
            </button>
          )}

          {appState === 'complete' && (
            <>
              <button
                onClick={handleNext}
                className="px-5 py-2.5 bg-blue-500 hover:bg-blue-600 text-white font-medium rounded-xl transition shadow-lg shadow-blue-500/25"
              >
                👉 下一个场景
              </button>
              <button
                onClick={handleReplay}
                className="px-4 py-2.5 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-600 dark:text-gray-300 rounded-xl text-sm transition"
              >
                🔄 再听一遍
              </button>
            </>
          )}
        </div>

        {/* TTS 不可用提示 */}
        {typeof window !== 'undefined' && !('speechSynthesis' in window) && (
          <p className="text-center text-xs text-red-500">
            当前浏览器不支持语音合成，请使用 Chrome 或 Edge 浏览器
          </p>
        )}
      </div>
    </div>
  )
}

export default App
