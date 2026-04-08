// 场景标签池（30 个），覆盖三类：日常生活、工作学习、出行社交
const scenes = [
  // 日常生活（10个）
  { tag: "grocery_shopping", label_zh: "超市购物", label_en: "Grocery Shopping", emoji: "🛒", color: "green" },
  { tag: "cooking_dinner", label_zh: "做晚餐", label_en: "Cooking Dinner", emoji: "🍳", color: "orange" },
  { tag: "morning_routine", label_zh: "早晨日常", label_en: "Morning Routine", emoji: "🌅", color: "amber" },
  { tag: "visiting_doctor", label_zh: "看医生", label_en: "Visiting the Doctor", emoji: "🏥", color: "red" },
  { tag: "pet_care", label_zh: "照顾宠物", label_en: "Taking Care of Pets", emoji: "🐕", color: "yellow" },
  { tag: "home_cleaning", label_zh: "打扫房间", label_en: "Cleaning the House", emoji: "🧹", color: "cyan" },
  { tag: "laundry", label_zh: "洗衣服", label_en: "Doing Laundry", emoji: "👕", color: "sky" },
  { tag: "ordering_food", label_zh: "点外卖", label_en: "Ordering Food Delivery", emoji: "📱", color: "rose" },
  { tag: "exercising", label_zh: "健身运动", label_en: "Working Out", emoji: "💪", color: "lime" },
  { tag: "haircut", label_zh: "理发", label_en: "Getting a Haircut", emoji: "💇", color: "violet" },

  // 工作学习（10个）
  { tag: "job_interview", label_zh: "工作面试", label_en: "Job Interview", emoji: "💼", color: "blue" },
  { tag: "team_meeting", label_zh: "团队会议", label_en: "Team Meeting", emoji: "🤝", color: "indigo" },
  { tag: "classroom", label_zh: "课堂学习", label_en: "In the Classroom", emoji: "📚", color: "purple" },
  { tag: "library", label_zh: "图书馆", label_en: "At the Library", emoji: "📖", color: "teal" },
  { tag: "presentation", label_zh: "做演讲", label_en: "Giving a Presentation", emoji: "🎤", color: "fuchsia" },
  { tag: "office_lunch", label_zh: "办公室午餐", label_en: "Office Lunch Break", emoji: "🥪", color: "emerald" },
  { tag: "email_writing", label_zh: "写邮件", label_en: "Writing an Email", emoji: "✉️", color: "slate" },
  { tag: "online_class", label_zh: "在线课程", label_en: "Online Class", emoji: "💻", color: "blue" },
  { tag: "bookstore", label_zh: "逛书店", label_en: "At the Bookstore", emoji: "📕", color: "amber" },
  { tag: "coworking", label_zh: "共享办公", label_en: "Coworking Space", emoji: "🏢", color: "gray" },

  // 出行社交（10个）
  { tag: "airport_checkin", label_zh: "机场值机", label_en: "Airport Check-in", emoji: "✈️", color: "sky" },
  { tag: "hotel_checkin", label_zh: "酒店入住", label_en: "Hotel Check-in", emoji: "🏨", color: "indigo" },
  { tag: "restaurant", label_zh: "餐厅点餐", label_en: "Ordering at a Restaurant", emoji: "🍽️", color: "red" },
  { tag: "asking_directions", label_zh: "问路", label_en: "Asking for Directions", emoji: "🗺️", color: "green" },
  { tag: "taxi_ride", label_zh: "打车出行", label_en: "Taking a Taxi", emoji: "🚕", color: "yellow" },
  { tag: "coffee_shop", label_zh: "咖啡店", label_en: "At the Coffee Shop", emoji: "☕", color: "orange" },
  { tag: "birthday_party", label_zh: "生日派对", label_en: "Birthday Party", emoji: "🎂", color: "pink" },
  { tag: "movie_theater", label_zh: "看电影", label_en: "At the Movie Theater", emoji: "🎬", color: "purple" },
  { tag: "train_station", label_zh: "火车站", label_en: "At the Train Station", emoji: "🚆", color: "cyan" },
  { tag: "shopping_mall", label_zh: "逛商场", label_en: "At the Shopping Mall", emoji: "🛍️", color: "rose" },
]

export default scenes
