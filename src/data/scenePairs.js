// 真实图片场景对 — 每组包含一张正确图、一张有细节差异的干扰图，
// 以及一份 fallback 故事文本（无 API key 或 Vision 调用失败时使用）。
// 新增图片只需在 public/scenes/ 放入 {id}-1.{ext} / {id}-2.{ext}，然后在此处 append 一条。
//
// 当前策略：无 API key，完全依赖手写 fallback 故事。
// 故事要求：CEFR A1-A2，40-80 词，4-8 句，必须包含能区分正确图和错误图的细节。

export const scenePairs = [
  {
    id: 1,
    theme: '咖啡店约会',
    correctImage: '/scenes/1-1.png',
    wrongImage: '/scenes/1-2.png',
    differences: [
      '女生毛衣：1-1 素色米黄 / 1-2 袖口有深色条纹',
      '男生马克杯：1-1 纯深色 / 1-2 有心形图案',
      '桌上物品：1-1 翻开的纸笔记本 / 1-2 深色平板电脑',
    ],
    fallbackStory: {
      sentences: [
        { en: 'Emma meets her boyfriend at the coffee shop.', zh: '艾玛在咖啡店和男朋友见面。' },
        { en: 'She wears a plain beige sweater with no stripes.', zh: '她穿着一件没有条纹的素色米黄毛衣。' },
        { en: 'They both hold warm coffee mugs.', zh: '他们都捧着温暖的咖啡杯。' },
        { en: 'His mug is dark and has no picture on it.', zh: '他的杯子是深色的，上面没有图案。' },
        { en: 'An open paper notebook sits on the wooden table.', zh: '一本翻开的纸笔记本放在木桌上。' },
        { en: 'A small croissant is next to a vase of flowers.', zh: '一个小牛角包放在一束花旁边。' },
        { en: 'They smile and talk happily.', zh: '他们微笑着开心地聊天。' },
      ],
    },
  },
  {
    id: 2,
    theme: '机场候机',
    correctImage: '/scenes/2-1.png',
    wrongImage: '/scenes/2-2.png',
    differences: [
      '手中物品：2-1 纸质书 / 2-2 手机',
      '两图都是 Gate C23，背景有一架大型白色飞机',
    ],
    fallbackStory: {
      sentences: [
        { en: 'Sophia waits at Gate C23 for her flight.', zh: '索菲亚在 C23 登机口等候她的航班。' },
        { en: 'She sits on a long bench near the big window.', zh: '她坐在大窗户旁的长椅上。' },
        { en: 'A large white airplane is parked outside.', zh: '一架大型白色飞机停在外面。' },
        { en: 'She is reading a paperback book in her hands.', zh: '她手里捧着一本平装书在阅读。' },
        { en: 'Her brown tote bag is on the seat next to her.', zh: '她的棕色手提包放在旁边的座位上。' },
        { en: 'The waiting area is quiet and bright.', zh: '候机区安静又明亮。' },
      ],
    },
  },
  {
    id: 3,
    theme: '果昔店点单',
    correctImage: '/scenes/3-1.png',
    wrongImage: '/scenes/3-2.png',
    differences: [
      '差异非常细微（缩略图难辨），按 3-1 的可见元素撰写 fallback',
      '可能差异：柜台前是否有 "PICK YOUR BOWL" 小牌',
    ],
    fallbackStory: {
      sentences: [
        { en: 'Mia walks up to the counter of a small bowl shop.', zh: '米娅走到一家小果昔店的柜台前。' },
        { en: 'A friendly barista in a black cap greets her.', zh: '一位戴着黑色帽子的友善店员招呼她。' },
        { en: 'She orders a fresh green smoothie bowl.', zh: '她点了一份新鲜的绿色果昔碗。' },
        { en: 'Her beige tote bag hangs on her left shoulder.', zh: '她的米色手提包挂在左肩上。' },
        { en: 'There is no small sign on the front of the counter.', zh: '柜台前面没有小牌子。' },
        { en: 'He hands her the bowl with a warm smile.', zh: '他微笑着把碗递给她。' },
      ],
    },
  },
  {
    id: 4,
    theme: '情侣黄昏慢跑',
    correctImage: '/scenes/4-1.jpg',
    wrongImage: '/scenes/4-2.jpg',
    differences: [
      '女生球鞋颜色：4-1 深色（黑/灰）/ 4-2 蓝绿色',
      '两图都是日落时分的城市河边，远处有高楼天际线',
    ],
    fallbackStory: {
      sentences: [
        { en: 'Tom and Lily run together along the river at sunset.', zh: '汤姆和莉莉在日落时沿着河边一起跑步。' },
        { en: 'Tom wears a blue T-shirt and gray shorts.', zh: '汤姆穿着蓝色 T 恤和灰色短裤。' },
        { en: 'Lily wears a pink tank top and black leggings.', zh: '莉莉穿着粉色背心和黑色紧身裤。' },
        { en: 'Her running shoes are dark, almost black.', zh: '她的跑鞋是深色的，几乎是黑色。' },
        { en: 'The tall city buildings glow in the orange light.', zh: '远处高大的城市建筑在橙色的阳光里发光。' },
        { en: 'They both smile and keep a steady pace.', zh: '他们都微笑着，保持稳定的节奏。' },
      ],
    },
  },
  {
    id: 5,
    theme: '会议室数据汇报',
    correctImage: '/scenes/5-1.jpg',
    wrongImage: '/scenes/5-2.jpg',
    differences: [
      '屏幕上的饼图颜色：5-1 彩色（蓝、红、黄切片）/ 5-2 灰色单调',
      '两图都是四人会议，男士在做手势讲解',
    ],
    fallbackStory: {
      sentences: [
        { en: 'Four people sit around a long table in a meeting room.', zh: '四个人围坐在会议室的长桌旁。' },
        { en: 'A man in a dark suit stands and explains the numbers.', zh: '一位穿深色西装的男士站着讲解数据。' },
        { en: 'On the big screen, a bright pie chart shows blue, red, and yellow.', zh: '大屏幕上有一张彩色的饼图，显示蓝色、红色和黄色。' },
        { en: 'Next to the pie chart is a bar chart with tall red bars.', zh: '饼图旁边是一张柱状图，上面有高高的红色柱子。' },
        { en: 'A laptop and a coffee cup sit on the wooden table.', zh: '木桌上放着一台笔记本电脑和一杯咖啡。' },
        { en: 'His colleagues listen carefully and take notes.', zh: '他的同事们认真地听着并做笔记。' },
      ],
    },
  },
  {
    id: 6,
    theme: '情侣超市采购',
    correctImage: '/scenes/6-1.jpg',
    wrongImage: '/scenes/6-2.jpg',
    differences: [
      '男生右手：6-1 一串车钥匙 / 6-2 一支细长物品（可能是笔或手机）',
      '两图都是生鲜区，女生穿橙色毛衣，男生穿米色外套',
    ],
    fallbackStory: {
      sentences: [
        { en: 'Jack and Anna go shopping at a small market.', zh: '杰克和安娜在一家小超市购物。' },
        { en: 'Jack wears a tan jacket over a light blue shirt.', zh: '杰克在浅蓝色衬衫外穿着一件米色外套。' },
        { en: 'Anna wears a warm orange sweater.', zh: '安娜穿着一件温暖的橙色毛衣。' },
        { en: 'Jack holds a green pepper in his left hand.', zh: '杰克左手拿着一个青椒。' },
        { en: 'In his right hand, he holds a set of car keys.', zh: '他的右手握着一串车钥匙。' },
        { en: 'They look at the fresh vegetables and talk happily.', zh: '他们看着新鲜的蔬菜，开心地聊天。' },
      ],
    },
  },
  {
    id: 7,
    theme: '三人市场选购',
    correctImage: '/scenes/7-1.jpg',
    wrongImage: '/scenes/7-2.jpg',
    differences: [
      '右侧女生手中物品：7-1 一个圆圆的青苹果 / 7-2 一把绿色香草',
      '两图都是三人（两男一女）在超市挑选食材',
    ],
    fallbackStory: {
      sentences: [
        { en: 'Three friends go shopping at the supermarket together.', zh: '三个朋友一起去超市购物。' },
        { en: 'The man on the left holds a small tablet.', zh: '左边的男生拿着一个小平板。' },
        { en: 'The man in the middle wears a dark blazer and shows his phone.', zh: '中间的男生穿着深色西装外套，正在给大家看手机。' },
        { en: 'The woman on the right wears an orange sweater.', zh: '右边的女生穿着橙色毛衣。' },
        { en: 'She holds up a round green apple in her hand.', zh: '她手里举着一个圆圆的青苹果。' },
        { en: 'Their baskets are full of colorful fruits and vegetables.', zh: '他们的篮子里装满了五颜六色的水果和蔬菜。' },
      ],
    },
  },
  {
    id: 8,
    theme: '图书馆自习',
    correctImage: '/scenes/8-1.jpg',
    wrongImage: '/scenes/8-2.jpg',
    differences: [
      '差异较微：书桌上两台电脑之间是否有一盆小绿植',
      '两图都是图书馆场景，男生穿深蓝色连帽衫背黑书包，女生穿灰色毛衣带米色布包',
    ],
    fallbackStory: {
      sentences: [
        { en: 'Leo and Nina study together in the quiet library.', zh: '利奥和妮娜在安静的图书馆一起学习。' },
        { en: 'Leo wears a dark blue hoodie and carries a black backpack.', zh: '利奥穿着深蓝色的连帽衫，背着黑色书包。' },
        { en: 'Nina wears a light gray sweater and holds a beige tote bag.', zh: '妮娜穿着浅灰色毛衣，拿着米色手提袋。' },
        { en: 'Two open laptops sit side by side on the long desk.', zh: '长桌上并排放着两台打开的笔记本电脑。' },
        { en: 'A small green plant stands between the two laptops.', zh: '两台电脑之间放着一盆小小的绿植。' },
        { en: 'Tall bookshelves and a big window are behind them.', zh: '他们身后是高大的书架和一扇大窗户。' },
      ],
    },
  },
]

// 随机挑一组（避开上一组）
export function pickRandomPair(excludeId) {
  const candidates = scenePairs.filter((p) => p.id !== excludeId)
  const pool = candidates.length > 0 ? candidates : scenePairs
  return pool[Math.floor(Math.random() * pool.length)]
}
