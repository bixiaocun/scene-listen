import { useState, useEffect } from 'react'

// 轻量 toast 提示组件
export default function Toast({ message, duration = 1500, onDone }) {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false)
      setTimeout(() => onDone?.(), 300) // 等退出动画结束
    }, duration)
    return () => clearTimeout(timer)
  }, [duration, onDone])

  return (
    <div className={`fixed top-16 left-1/2 -translate-x-1/2 z-50 transition-all duration-300 ${
      visible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'
    }`}>
      <div className="bg-gray-800 dark:bg-gray-200 text-white dark:text-gray-800 text-sm font-medium px-4 py-2 rounded-full shadow-lg">
        {message}
      </div>
    </div>
  )
}
