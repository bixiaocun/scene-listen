# CLAUDE.md — SceneListen 项目规范

## 项目简介
英语场景化听力学习应用。随机场景 → AI 生成故事 → 浏览器 TTS 朗读 → 四遍渐进字幕。

## 技术栈
- React 18 + Vite + Tailwind CSS 3
- 浏览器原生 SpeechSynthesis API（TTS）
- Anthropic Claude API via fetch（故事生成，model: claude-sonnet-4-20250514）
- 无后端，纯前端 SPA

## 项目结构
src/
├── App.jsx                  # 主应用壳
├── main.jsx                 # 入口
├── index.css                # Tailwind 入口
├── components/
│   ├── SceneCard.jsx        # 场景视觉卡片
│   ├── SubtitleDisplay.jsx  # 字幕渲染（支持 none/en/en_zh 三种模式）
│   ├── PlaybackControls.jsx # 播放/暂停/上一遍/下一遍/声音切换
│   └── RoundIndicator.jsx   # 遍数指示器 ●●○○
├── hooks/
│   ├── useTTS.js            # SpeechSynthesis 封装
│   ├── useStoryGenerator.js # Claude API 调用
│   └── usePlaybackLoop.js   # 四遍播放状态机
├── data/
│   └── scenes.js            # 场景标签池（30 个）
└── utils/
    └── voiceSelector.js     # 挑选男/女英文语音

## 关键设计约束
1. TTS 必须逐句播放（非整段），通过 utterance.onend 事件驱动切换下一句 + 字幕高亮
2. 四遍播放状态机：round 1-2 subtitle=none, round 3 subtitle=en, round 4 subtitle=en_zh
3. 故事生成 prompt 约束：40-80 词，CEFR A1-A2，4-8 句，JSON 输出
4. 声音切换只更换 voice 对象，从当前遍重新开始
5. 不使用 localStorage（V1），所有状态用 React state

## 编码规范
- 函数组件 + Hooks，不用 class 组件
- Tailwind utility class，不写自定义 CSS（除非 Tailwind 无法实现）
- 组件文件用 PascalCase，hooks 用 camelCase
- API key 通过 .env 注入（VITE_ANTHROPIC_API_KEY）
- 中文注释，英文代码
