import { useState, useCallback } from 'react'

// Mock 场景对数据 — 每对包含一个正确场景和一个细节不同的错误场景
const mockScenePairs = [
  {
    sentences: [
      { en: "Lisa puts on her headphones and opens the door.", zh: "丽莎戴上耳机，推开门。" },
      { en: "It is early morning and the sun is rising.", zh: "清晨时分，太阳正在升起。" },
      { en: "She runs along a quiet forest path.", zh: "她沿着一条安静的林间小路跑步。" },
      { en: "Birds are singing in the tall trees.", zh: "鸟儿在高高的树上歌唱。" },
      { en: "She feels happy and full of energy.", zh: "她感到快乐，充满活力。" },
      { en: "This is her favorite way to start the day.", zh: "这是她最喜欢的开始新一天的方式。" },
    ],
    correctScene: {
      bg: "morning",
      sky: ["☀️", "🌤️"],
      left: ["🌲", "🌳"],
      center: "🏃‍♀️",
      right: ["🌲", "🎧"],
      ground: ["🌸", "🐦", "🌿", "🌺"],
      label: "清晨林间跑步 · 阳光明媚",
    },
    wrongScene: {
      bg: "evening",
      sky: ["🌙", "⭐"],
      left: ["🌲", "🌳"],
      center: "🏃‍♀️",
      right: ["🌲", "🎧"],
      ground: ["🌸", "🦉", "🌿", "🌺"],
      label: "傍晚林间跑步 · 晚霞满天",
    },
  },
  {
    sentences: [
      { en: "Tom walks into the coffee shop.", zh: "汤姆走进咖啡店。" },
      { en: "He orders a hot latte and a blueberry muffin.", zh: "他点了一杯热拿铁和一个蓝莓玛芬。" },
      { en: "He sits near the big window.", zh: "他坐在大窗户旁边。" },
      { en: "Outside, it is raining softly.", zh: "外面正下着小雨。" },
      { en: "He opens his laptop and starts to work.", zh: "他打开笔记本电脑开始工作。" },
      { en: "The warm coffee makes him feel cozy.", zh: "温暖的咖啡让他感到舒适。" },
    ],
    correctScene: {
      bg: "rainy",
      sky: ["🌧️", "☁️"],
      left: ["🪟"],
      center: "👨‍💻",
      right: ["☕", "🧁"],
      ground: ["💻", "🌧️", "📖"],
      label: "雨天咖啡店 · 热拿铁 + 蓝莓玛芬",
    },
    wrongScene: {
      bg: "sunny",
      sky: ["☀️", "🌈"],
      left: ["🪟"],
      center: "👨‍💻",
      right: ["🧃", "🍩"],
      ground: ["💻", "🌞", "📖"],
      label: "晴天咖啡店 · 果汁 + 甜甜圈",
    },
  },
  {
    sentences: [
      { en: "Amy goes to the supermarket after school.", zh: "艾米放学后去超市。" },
      { en: "She takes a red shopping cart.", zh: "她拿了一辆红色购物车。" },
      { en: "She buys two apples and three bananas.", zh: "她买了两个苹果和三根香蕉。" },
      { en: "She also picks up a bottle of milk.", zh: "她还拿了一瓶牛奶。" },
      { en: "She pays with cash at the counter.", zh: "她在收银台用现金付款。" },
      { en: "She walks home with a big smile.", zh: "她带着灿烂的笑容走回家。" },
    ],
    correctScene: {
      bg: "indoor",
      sky: ["🏪", "💡"],
      left: ["🛒"],
      center: "👧",
      right: ["🍎🍎", "🍌🍌🍌"],
      ground: ["🥛", "💵", "🧾"],
      label: "超市购物 · 苹果×2 + 香蕉×3 + 牛奶",
    },
    wrongScene: {
      bg: "indoor",
      sky: ["🏪", "💡"],
      left: ["🛒"],
      center: "👧",
      right: ["🍊🍊🍊", "🍌🍌"],
      ground: ["🧃", "💳", "🧾"],
      label: "超市购物 · 橘子×3 + 香蕉×2 + 果汁",
    },
  },
  {
    sentences: [
      { en: "David checks in at the airport.", zh: "大卫在机场办理值机。" },
      { en: "He shows his passport and boarding pass.", zh: "他出示护照和登机牌。" },
      { en: "His suitcase is blue and very heavy.", zh: "他的行李箱是蓝色的，非常重。" },
      { en: "He walks to Gate 12 for his flight.", zh: "他走向12号登机口。" },
      { en: "The plane will fly to London.", zh: "飞机将飞往伦敦。" },
      { en: "He feels excited about the trip.", zh: "他对这次旅行感到兴奋。" },
    ],
    correctScene: {
      bg: "indoor",
      sky: ["✈️", "🛫"],
      left: ["🧳"],
      center: "👨",
      right: ["🛂", "🎫"],
      ground: ["🔵", "1️⃣2️⃣", "🇬🇧"],
      label: "机场值机 · 蓝色行李箱 · 12号口 · 伦敦",
    },
    wrongScene: {
      bg: "indoor",
      sky: ["✈️", "🛫"],
      left: ["🧳"],
      center: "👨",
      right: ["🛂", "🎫"],
      ground: ["🔴", "8️⃣", "🇫🇷"],
      label: "机场值机 · 红色行李箱 · 8号口 · 巴黎",
    },
  },
  {
    sentences: [
      { en: "Sarah visits the doctor today.", zh: "莎拉今天去看医生。" },
      { en: "She has a sore throat and a headache.", zh: "她喉咙痛，还头疼。" },
      { en: "The doctor checks her temperature.", zh: "医生给她量了体温。" },
      { en: "It is thirty-eight degrees.", zh: "体温是38度。" },
      { en: "The doctor gives her some medicine.", zh: "医生给了她一些药。" },
      { en: "She needs to rest for two days.", zh: "她需要休息两天。" },
    ],
    correctScene: {
      bg: "indoor",
      sky: ["🏥", "➕"],
      left: ["🌡️", "3️⃣8️⃣"],
      center: "👩‍⚕️",
      right: ["🤒", "💊"],
      ground: ["😷", "🛌", "2️⃣天"],
      label: "看医生 · 38度 · 喉咙痛+头疼 · 休息2天",
    },
    wrongScene: {
      bg: "indoor",
      sky: ["🏥", "➕"],
      left: ["🌡️", "3️⃣7️⃣"],
      center: "👩‍⚕️",
      right: ["🤧", "💉"],
      ground: ["😷", "🛌", "3️⃣天"],
      label: "看医生 · 37度 · 流鼻涕 · 休息3天",
    },
  },
]

export default function useStoryGenerator() {
  const [story, setStory] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)

  const generateStory = useCallback(async (sceneTag, sceneLabelEn) => {
    setIsLoading(true)
    setError(null)
    setStory(null)

    const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY

    // API key 未配置，使用 mock 数据
    if (!apiKey) {
      await new Promise(r => setTimeout(r, 1500))
      const mock = mockScenePairs[Math.floor(Math.random() * mockScenePairs.length)]
      // 随机决定正确图在左还是右
      const correctIndex = Math.random() < 0.5 ? 0 : 1
      const result = {
        sentences: mock.sentences,
        sceneA: correctIndex === 0 ? mock.correctScene : mock.wrongScene,
        sceneB: correctIndex === 1 ? mock.correctScene : mock.wrongScene,
        correctIndex,
      }
      setStory(result)
      setIsLoading(false)
      return result
    }

    try {
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': apiKey,
          'anthropic-version': '2023-06-01',
          'anthropic-dangerous-direct-browser-access': 'true',
        },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 2048,
          system: `You are an English story generator for a listening comprehension app. Return ONLY pure JSON (no markdown, no code blocks).

The app shows two emoji-based scene illustrations. One matches the story (correct), one has subtle differences (wrong). The learner listens and picks the correct image.

Return format:
{
  "sentences": [{"en": "...", "zh": "..."}],
  "correctScene": {
    "bg": "morning|afternoon|evening|night|indoor|rainy|sunny|snowy",
    "sky": ["emoji1", "emoji2"],
    "left": ["emoji1"],
    "center": "main_character_emoji",
    "right": ["emoji1", "emoji2"],
    "ground": ["emoji1", "emoji2", "emoji3"],
    "label": "Chinese description of scene"
  },
  "wrongScene": {
    "bg": "...",
    "sky": [...],
    "left": [...],
    "center": "...",
    "right": [...],
    "ground": [...],
    "label": "Chinese description with wrong details"
  }
}

The wrongScene should differ from correctScene in 2-3 subtle but identifiable details that can be detected from the story (e.g., different weather, different items, different numbers, different time of day).`,
          messages: [{
            role: 'user',
            content: `Generate a short English story about: "${sceneLabelEn}" (tag: ${sceneTag}).
Story requirements: 40-80 words, CEFR A1-A2, 4-8 sentences, simple present/past tense, specific and vivid.
Also generate two scene descriptions (correct + wrong) as emoji compositions. The wrong scene must have 2-3 details that contradict the story.`
          }]
        })
      })

      if (!response.ok) throw new Error(`API error: ${response.status}`)

      const data = await response.json()
      const text = data.content[0].text
      const parsed = JSON.parse(text)

      // 随机决定正确图的位置
      const correctIndex = Math.random() < 0.5 ? 0 : 1
      const result = {
        sentences: parsed.sentences,
        sceneA: correctIndex === 0 ? parsed.correctScene : parsed.wrongScene,
        sceneB: correctIndex === 1 ? parsed.correctScene : parsed.wrongScene,
        correctIndex,
      }
      setStory(result)
      setIsLoading(false)
      return result
    } catch (err) {
      console.error('Story generation failed:', err)
      setError(err.message)
      // 出错时用 mock 数据兜底
      const mock = mockScenePairs[Math.floor(Math.random() * mockScenePairs.length)]
      const correctIndex = Math.random() < 0.5 ? 0 : 1
      const result = {
        sentences: mock.sentences,
        sceneA: correctIndex === 0 ? mock.correctScene : mock.wrongScene,
        sceneB: correctIndex === 1 ? mock.correctScene : mock.wrongScene,
        correctIndex,
      }
      setStory(result)
      setIsLoading(false)
      return result
    }
  }, [])

  return { generateStory, story, isLoading, error }
}
