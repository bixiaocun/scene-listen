// 获取浏览器可用的英文语音列表
export function getEnglishVoices() {
  const voices = speechSynthesis.getVoices()
  return voices.filter(v => v.lang.startsWith('en'))
}

// 按性别挑选英文语音
export function pickVoice(gender) {
  const englishVoices = getEnglishVoices()
  if (englishVoices.length === 0) return null

  // 优先选 Google/Microsoft 语音
  const preferred = englishVoices.filter(v =>
    v.name.includes('Google') || v.name.includes('Microsoft')
  )
  const pool = preferred.length > 0 ? preferred : englishVoices

  // 按性别关键词过滤
  const genderKeyword = gender === 'male' ? 'Male' : 'Female'
  const genderMatch = pool.filter(v => v.name.includes(genderKeyword))

  if (genderMatch.length > 0) return genderMatch[0]

  // 兜底：返回第一个英文语音
  return pool[0]
}
