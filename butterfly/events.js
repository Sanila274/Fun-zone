// Story pieces for the Butterfly Effect Chain Reactor. Every entry is [English, Chinese].
// The chain grows out of what you type: we spot themes (money, water, animals…) and an
// object to carry forward ({thing}), then each step picks events from those themes at a
// bigger scale: home, street, city, world, space. {who} and {place} change with the scale.

window.BUTTERFLY = {
  presets: [
    { emoji: "🪙", text: ["drop a coin", "掉了一枚硬币"] },
    { emoji: "🪟", text: ["open a window", "打开一扇窗"] },
    { emoji: "🌑", text: ["notice a shadow", "注意到一个影子"] },
    { emoji: "🤧", text: ["sneeze loudly", "大声打了个喷嚏"] },
    { emoji: "🍞", text: ["burn the toast", "把吐司烤焦了"] },
    { emoji: "🦆", text: ["feed a duck", "喂了一只鸭子"] },
  ],

  // keyword → [theme, English noun, Chinese noun]. English keywords match the start of a word.
  keywords: {
    coin: ["money", "coin", "硬币"], penny: ["money", "penny", "硬币"], money: ["money", "money", "钱"], cash: ["money", "cash", "现金"], dollar: ["money", "dollar", "美元"], wallet: ["money", "wallet", "钱包"], 硬币: ["money", "coin", "硬币"], 钱: ["money", "money", "钱"],
    water: ["water", "water", "水"], splash: ["water", "splash", "水花"], puddle: ["water", "puddle", "水坑"], rain: ["water", "raindrop", "雨滴"], cup: ["water", "cup", "杯子"], drink: ["water", "drink", "饮料"], bath: ["water", "bath", "洗澡水"], river: ["water", "river", "小河"], tea: ["water", "tea", "茶"], 水: ["water", "water", "水"], 雨: ["water", "raindrop", "雨滴"], 杯: ["water", "cup", "杯子"], 茶: ["water", "tea", "茶"],
    cat: ["animal", "cat", "猫"], dog: ["animal", "dog", "狗"], bird: ["animal", "bird", "鸟"], pigeon: ["animal", "pigeon", "鸽子"], duck: ["animal", "duck", "鸭子"], fish: ["animal", "fish", "鱼"], hamster: ["animal", "hamster", "仓鼠"], bee: ["animal", "bee", "蜜蜂"], ant: ["animal", "ant", "蚂蚁"], frog: ["animal", "frog", "青蛙"], pet: ["animal", "pet", "宠物"], 猫: ["animal", "cat", "猫"], 狗: ["animal", "dog", "狗"], 鸟: ["animal", "bird", "鸟"], 鸭: ["animal", "duck", "鸭子"], 鱼: ["animal", "fish", "鱼"],
    wind: ["wind", "breeze", "风"], blow: ["wind", "puff of air", "一口气"], window: ["wind", "window", "窗户"], breeze: ["wind", "breeze", "微风"], kite: ["wind", "kite", "风筝"], balloon: ["wind", "balloon", "气球"], fan: ["wind", "fan", "风扇"], feather: ["wind", "feather", "羽毛"], 风: ["wind", "breeze", "风"], 窗: ["wind", "window", "窗户"], 气球: ["wind", "balloon", "气球"], 风筝: ["wind", "kite", "风筝"],
    light: ["light", "light", "光"], lamp: ["light", "lamp", "台灯"], shadow: ["light", "shadow", "影子"], sun: ["light", "sunbeam", "阳光"], mirror: ["light", "mirror", "镜子"], candle: ["light", "candle", "蜡烛"], torch: ["light", "torch", "手电筒"], flashlight: ["light", "flashlight", "手电筒"], 光: ["light", "light", "光"], 灯: ["light", "lamp", "灯"], 影子: ["light", "shadow", "影子"], 镜子: ["light", "mirror", "镜子"], 蜡烛: ["light", "candle", "蜡烛"],
    toast: ["food", "toast", "吐司"], cake: ["food", "cake", "蛋糕"], bread: ["food", "bread", "面包"], banana: ["food", "banana", "香蕉"], apple: ["food", "apple", "苹果"], cookie: ["food", "cookie", "饼干"], sandwich: ["food", "sandwich", "三明治"], pizza: ["food", "pizza", "披萨"], noodle: ["food", "noodle", "面条"], egg: ["food", "egg", "鸡蛋"], snack: ["food", "snack", "零食"], cook: ["food", "dinner", "晚饭"], eat: ["food", "snack", "零食"], 吐司: ["food", "toast", "吐司"], 面包: ["food", "bread", "面包"], 蛋糕: ["food", "cake", "蛋糕"], 苹果: ["food", "apple", "苹果"], 香蕉: ["food", "banana", "香蕉"], 饭: ["food", "dinner", "饭"], 面条: ["food", "noodle", "面条"], 鸡蛋: ["food", "egg", "鸡蛋"],
    sneeze: ["sound", "sneeze", "喷嚏"], sing: ["sound", "song", "歌声"], song: ["sound", "song", "歌"], shout: ["sound", "shout", "喊声"], yell: ["sound", "yell", "喊声"], whistle: ["sound", "whistle", "口哨"], clap: ["sound", "clap", "掌声"], laugh: ["sound", "laugh", "笑声"], hum: ["sound", "hum", "哼唱"], drum: ["sound", "drumbeat", "鼓声"], bell: ["sound", "bell", "铃声"], burp: ["sound", "burp", "饱嗝"], 喷嚏: ["sound", "sneeze", "喷嚏"], 唱: ["sound", "song", "歌声"], 喊: ["sound", "shout", "喊声"], 笑: ["sound", "laugh", "笑声"], 拍手: ["sound", "clap", "掌声"], 口哨: ["sound", "whistle", "口哨"],
    wave: ["people", "wave", "挥手"], smile: ["people", "smile", "微笑"], hug: ["people", "hug", "拥抱"], friend: ["people", "friend", "朋友"], hello: ["people", "hello", "问候"], help: ["people", "good deed", "好事"], wink: ["people", "wink", "眨眼"], dance: ["people", "dance", "舞步"], 挥手: ["people", "wave", "挥手"], 微笑: ["people", "smile", "微笑"], 拥抱: ["people", "hug", "拥抱"], 朋友: ["people", "friend", "朋友"], 跳舞: ["people", "dance", "舞步"],
    phone: ["tech", "phone", "手机"], text: ["tech", "text message", "短信"], email: ["tech", "email", "邮件"], computer: ["tech", "computer", "电脑"], button: ["tech", "button", "按钮"], robot: ["tech", "robot", "机器人"], photo: ["tech", "photo", "照片"], selfie: ["tech", "selfie", "自拍"], game: ["tech", "video game", "游戏"], 手机: ["tech", "phone", "手机"], 电脑: ["tech", "computer", "电脑"], 按钮: ["tech", "button", "按钮"], 照片: ["tech", "photo", "照片"], 游戏: ["tech", "video game", "游戏"],
    seed: ["plant", "seed", "种子"], flower: ["plant", "flower", "花"], tree: ["plant", "tree", "树"], leaf: ["plant", "leaf", "叶子"], plant: ["plant", "plant", "植物"], grass: ["plant", "grass", "草"], 种子: ["plant", "seed", "种子"], 花: ["plant", "flower", "花"], 树: ["plant", "tree", "树"], 叶: ["plant", "leaf", "叶子"], 草: ["plant", "grass", "草"],
    paper: ["paper", "paper", "纸"], letter: ["paper", "letter", "信"], book: ["paper", "book", "书"], note: ["paper", "note", "纸条"], pencil: ["paper", "pencil", "铅笔"], write: ["paper", "note", "纸条"], draw: ["paper", "drawing", "画"], 纸: ["paper", "paper", "纸"], 信: ["paper", "letter", "信"], 书: ["paper", "book", "书"], 笔: ["paper", "pencil", "笔"], 画: ["paper", "drawing", "画"],
    ball: ["motion", "ball", "球"], sock: ["motion", "sock", "袜子"], shoe: ["motion", "shoe", "鞋"], toy: ["motion", "toy", "玩具"], throw: ["motion", "throw", "扔出去的东西"], kick: ["motion", "kick", "一脚"], roll: ["motion", "roll", "滚动的东西"], marble: ["motion", "marble", "弹珠"], jump: ["motion", "jump", "跳跃"], 球: ["motion", "ball", "球"], 袜子: ["motion", "sock", "袜子"], 鞋: ["motion", "shoe", "鞋"], 扔: ["motion", "throw", "扔出去的东西"], 踢: ["motion", "kick", "一脚"], 跳: ["motion", "jump", "跳跃"],
  },

  themes: {
    money: { emoji: "🪙", name: ["money", "金钱"] },
    water: { emoji: "💧", name: ["water", "水"] },
    animal: { emoji: "🐾", name: ["animals", "动物"] },
    wind: { emoji: "🌬️", name: ["wind", "风"] },
    light: { emoji: "✨", name: ["light", "光"] },
    food: { emoji: "🍩", name: ["food", "食物"] },
    sound: { emoji: "🎵", name: ["sound", "声音"] },
    people: { emoji: "🤝", name: ["people", "人们"] },
    tech: { emoji: "📱", name: ["tech", "科技"] },
    plant: { emoji: "🌱", name: ["plants", "植物"] },
    paper: { emoji: "📜", name: ["paper", "纸"] },
    motion: { emoji: "⚽", name: ["things that roll", "滚来滚去"] },
  },

  scales: [
    { emoji: "🏠", name: ["At home", "在家里"],
      who: [["your cat", "你的猫"], ["your neighbour", "你的邻居"], ["a sleepy grandpa", "一位打瞌睡的爷爷"], ["the mail carrier", "邮递员"], ["a toddler", "一个小宝宝"], ["your landlord", "房东"]],
      place: [["the kitchen", "厨房"], ["the hallway", "走廊"], ["the sofa", "沙发"], ["the balcony", "阳台"]] },
    { emoji: "🛣️", name: ["On the street", "在街上"],
      who: [["a cyclist", "一个骑车的人"], ["a hot-dog seller", "热狗小贩"], ["a street musician", "街头艺人"], ["a jogger", "一个慢跑的人"], ["a gang of pigeons", "一群鸽子"], ["a crossing guard", "交通协管员"]],
      place: [["the bus stop", "公交站"], ["the corner shop", "街角小店"], ["the crossing", "斑马线"], ["the park", "公园"]] },
    { emoji: "🏙️", name: ["Across the city", "全城"],
      who: [["the mayor", "市长"], ["a TV news crew", "电视新闻组"], ["the city orchestra", "城市交响乐团"], ["a celebrity chef", "明星大厨"], ["the fire brigade", "消防队"], ["the zookeeper", "动物园管理员"]],
      place: [["city hall", "市政厅"], ["the stock exchange", "证券交易所"], ["the stadium", "体育场"], ["the big museum", "大博物馆"]] },
    { emoji: "🌍", name: ["Around the world", "全世界"],
      who: [["world leaders", "各国领导人"], ["scientists everywhere", "各地的科学家"], ["Olympic judges", "奥运裁判们"], ["all the grandmas on Earth", "地球上所有的奶奶"], ["pop stars everywhere", "各地的大明星"], ["United Nations delegates", "联合国代表们"]],
      place: [["the Eiffel Tower", "埃菲尔铁塔"], ["the Great Wall", "长城"], ["the Amazon", "亚马逊雨林"], ["Antarctica", "南极洲"]] },
    { emoji: "🚀", name: ["Out in space", "外太空"],
      who: [["astronauts", "宇航员们"], ["friendly aliens", "友好的外星人"], ["tiny moon mice", "月球小老鼠们"], ["comet surfers", "彗星冲浪者"], ["the Mars rovers", "火星车们"], ["beings from a far-away galaxy", "遥远星系的居民"]],
      place: [["the Moon", "月球"], ["the space station", "空间站"], ["Saturn's rings", "土星环"], ["Mars", "火星"]] },
  ],

  // events[theme][scale] — {thing}, {who}, {place}
  events: {
    money: [
      [["The {thing} rolls under the fridge and {who} goes in after it", "{thing}滚到了冰箱底下，{who}钻进去找"], ["{who} finds the {thing} and starts a very serious savings plan", "{who}捡到{thing}，开始了一项非常认真的存钱计划"], ["The {thing} lands heads up three times in a row, and {who} calls it a sign", "{thing}连着三次正面朝上，{who}说这是个征兆"]],
      [["{who} spends the {thing} on the last lemonade at {place}", "{who}用{thing}在{place}买下了最后一杯柠檬水"], ["The {thing} gets stuck in a parking meter, and everyone parks for free", "{thing}卡进了停车计时器，大家都免费停车了"]],
      [["The {thing} becomes a lucky charm, and {who} won't decide anything without it", "{thing}成了幸运符，{who}没有它就不做决定"], ["A rumour says the {thing} is priceless, and {place} starts a bidding war", "传言说{thing}价值连城，{place}掀起了竞拍大战"]],
      [["The {thing} is printed on a new banknote, and {who} must approve the design", "{thing}被印上了新钞票，{who}得亲自审批设计"], ["{who} declare the {thing} the official currency of happiness", "{who}宣布{thing}为快乐的官方货币"]],
      [["{who} trade three moon rocks for the {thing}", "{who}用三块月球岩石换走了{thing}"], ["The {thing} is launched to {place} as Earth's first tip to the universe", "{thing}被发射到{place}，作为地球给宇宙的第一笔小费"]],
    ],
    water: [
      [["The {thing} lands in the goldfish bowl, and the goldfish looks offended", "{thing}掉进了金鱼缸，金鱼一脸被冒犯"], ["A drip from the tap soaks the {thing}, so {who} hangs it up to dry", "水龙头的水滴把{thing}弄湿了，{who}把它挂起来晾干"]],
      [["A puddle splash carries the {thing} down the gutter towards {place}", "一个水坑溅起的水把{thing}冲向了{place}"], ["{who} slips on the wet {thing} and invents a new dance", "{who}踩到湿漉漉的{thing}滑了一跤，发明了一种新舞步"]],
      [["The {thing} blocks a pipe, and every fountain at {place} sprays sky-high", "{thing}堵住了水管，{place}所有喷泉都冲天而起"], ["{who} declares a city-wide Splash Day because of the {thing}", "因为{thing}，{who}宣布全城“泼水日”"]],
      [["The {thing} floats across the ocean and washes up at {place}", "{thing}漂洋过海，被冲到了{place}"], ["{who} name a brand-new wave after the {thing}", "{who}用{thing}给一种新海浪命名"]],
      [["{who} find one drop of water on the {thing} and call it an ocean", "{who}在{thing}上发现一滴水，称之为海洋"], ["The {thing} makes the first-ever splash on {place}", "{thing}在{place}溅起了史上第一朵水花"]],
    ],
    animal: [
      [["Your cat bats the {thing} under the sofa and refuses to give it back", "你的猫把{thing}拍到沙发底下，死活不还"], ["{who} spots a mouse riding the {thing} like a sled", "{who}看见一只老鼠把{thing}当雪橇骑"]],
      [["A pigeon grabs the {thing} and flies off towards {place}", "一只鸽子叼起{thing}飞向了{place}"], ["Every dog on the street starts following the {thing}", "整条街的狗都开始跟着{thing}走"]],
      [["The zoo's penguins break out to look for the {thing}", "动物园的企鹅们逃出来寻找{thing}"], ["{who} hires a squirrel as the official guard of the {thing}", "{who}雇了一只松鼠当{thing}的官方守卫"]],
      [["Migrating geese spell out the word '{thing}' across the sky", "迁徙的大雁在天空中排出了“{thing}”两个字"], ["The animals of {place} hold a big meeting about the {thing}", "{place}的动物们为{thing}开了个大会"]],
      [["A dog in a tiny spacesuit carries the {thing} all the way to {place}", "一只穿着小宇航服的狗把{thing}一路送到了{place}"], ["{who} adopt a space hamster that only eats the {thing}", "{who}收养了一只只吃{thing}的太空仓鼠"]],
    ],
    wind: [
      [["A draught lifts the {thing} and parks it on top of the wardrobe", "一阵穿堂风把{thing}吹到了衣柜顶上"], ["{who} opens a window, and the {thing} sails straight out", "{who}一开窗，{thing}就直接飘了出去"]],
      [["A gust spins the {thing} like a top outside {place}", "一阵风在{place}门口把{thing}吹得像陀螺一样转"], ["{who} chases the windblown {thing} for six whole blocks", "{who}追着被风吹走的{thing}跑了整整六条街"]],
      [["The {thing} tangles itself in a kite and hovers over {place}", "{thing}缠在风筝上，悬在{place}上空"], ["The weather report now tracks the {thing} live", "天气预报开始实时追踪{thing}"]],
      [["A tornado politely picks up the {thing} and sets it down at {place}", "一阵龙卷风礼貌地卷起{thing}，轻轻放在了{place}"], ["{who} blame all the weird weather on the {thing}", "{who}把所有怪天气都怪到了{thing}头上"]],
      [["Solar wind pushes the {thing} right past {place}", "太阳风把{thing}吹过了{place}"], ["{who} fit a tiny sail to the {thing} and start a race", "{who}给{thing}装上小帆，办起了比赛"]],
    ],
    light: [
      [["Sunlight bounces off the {thing} and dazzles {who}", "阳光照在{thing}上反射过去，晃得{who}睁不开眼"], ["The {thing} casts a shadow shaped exactly like a dinosaur", "{thing}投下的影子活像一只恐龙"]],
      [["The {thing} throws a rainbow across {place}, and people stop for selfies", "{thing}把彩虹映在{place}，路人纷纷停下自拍"], ["{who} starts telling the time by the {thing}'s shadow", "{who}开始用{thing}的影子看时间"]],
      [["The {thing} is projected onto the tallest building in the city", "{thing}被投影到了全城最高的楼上"], ["{who} switches off every streetlight to admire the glowing {thing}", "{who}关掉所有路灯，只为欣赏发光的{thing}"]],
      [["The {thing} glows so brightly it can be seen from {place}", "{thing}亮得在{place}都看得见"], ["{who} declare a worldwide Look-at-the-{thing} Minute", "{who}宣布全球“看{thing}一分钟”"]],
      [["The {thing} shines so well that {who} think it's a new star", "{thing}闪闪发亮，{who}以为那是一颗新星"], ["{who} name a constellation after the {thing}", "{who}用{thing}给一个星座命名"]],
    ],
    food: [
      [["The {thing} ends up in the toaster, and it smells amazing", "{thing}被放进了烤面包机，闻起来香极了"], ["{who} spreads jam on the {thing}, just in case", "{who}在{thing}上抹了果酱，以防万一"]],
      [["{place} starts selling {thing}-flavoured ice cream", "{place}开始卖{thing}味冰淇淋"], ["{who} swaps a hot dog for the {thing}", "{who}用一根热狗换走了{thing}"]],
      [["A famous chef cooks a twelve-course feast inspired by the {thing}", "一位名厨以{thing}为灵感做了一桌十二道菜"], ["{who} hosts a {thing} cook-off, and 3,000 people enter", "{who}举办了{thing}烹饪大赛，3000人报名"]],
      [["A giant {thing} pie is baked at {place} and breaks a world record", "{place}烤出一个巨型{thing}派，打破了世界纪录"], ["{who} declare the {thing} the snack of the century", "{who}宣布{thing}为本世纪最佳零食"]],
      [["{who} grow the first {thing} in zero gravity", "{who}在失重环境下种出了第一个{thing}"], ["The {thing} is served as dessert on {place}", "{thing}成了{place}上的甜点"]],
    ],
    sound: [
      [["The {thing} echoes so loudly that {who} drops a teaspoon", "{thing}的回声太大，{who}吓得掉了一把茶匙"], ["The kettle answers the {thing} with a whistle", "水壶用一声鸣叫回应了{thing}"]],
      [["{who} hears the {thing} and turns it into a catchy tune", "{who}听见{thing}，把它变成了一首洗脑小曲"], ["Car alarms at {place} copy the {thing} in perfect harmony", "{place}的汽车警报器跟着{thing}完美合唱"]],
      [["The {thing} becomes the city's new train announcement jingle", "{thing}成了全城地铁报站的新铃声"], ["{who} plays a symphony made entirely of the {thing}", "{who}演奏了一首完全由{thing}组成的交响曲"]],
      [["The {thing} goes to number one in 40 countries", "{thing}登上了40个国家的排行榜第一名"], ["Whales near {place} start singing the {thing}", "{place}附近的鲸鱼开始唱起{thing}"]],
      [["Radio telescopes pick up the {thing} bouncing back from {place}", "射电望远镜接收到从{place}反弹回来的{thing}"], ["{who} reply to the {thing} with one very polite beep", "{who}用一声非常礼貌的“哔”回应了{thing}"]],
    ],
    people: [
      [["{who} sees the {thing} and starts smiling for no reason", "{who}看见{thing}，莫名其妙地笑了起来"], ["The {thing} reminds {who} to call their mum", "{thing}提醒了{who}给妈妈打电话"]],
      [["Strangers at {place} start high-fiving over the {thing}", "{place}的陌生人们因为{thing}互相击掌"], ["{who} starts a queue to see the {thing}, and it grows to 200 people", "{who}排起队来看{thing}，队伍长到了200人"]],
      [["{who} awards the {thing} a medal for kindness", "{who}给{thing}颁发了友善奖章"], ["The whole city holds hands in a ring around the {thing}", "全城的人手拉手围成一圈，围住了{thing}"]],
      [["{who} win a prize for a speech about the {thing}", "{who}凭一篇关于{thing}的演讲获了奖"], ["A worldwide {thing} Day is declared, and everyone gets the day off", "全球“{thing}日”诞生了，所有人放假一天"]],
      [["{who} send back a friendship bracelet for the {thing}", "{who}回赠了一条友谊手链给{thing}"], ["Astronauts on {place} have a group hug in honour of the {thing}", "{place}上的宇航员为了{thing}集体拥抱"]],
    ],
    tech: [
      [["The {thing} accidentally orders 50 rubber ducks online", "{thing}不小心在网上订了50只橡皮鸭"], ["{who} films the {thing}, and it autoplays on every screen in the house", "{who}拍下了{thing}，视频在家里所有屏幕上自动播放"]],
      [["The {thing} confuses a delivery robot, which starts following it", "{thing}把一个送货机器人搞糊涂了，它开始跟着{thing}走"], ["Every phone at {place} buzzes at once because of the {thing}", "因为{thing}，{place}所有手机同时震了一下"]],
      [["The {thing} starts trending, and {who} goes live to talk about it", "{thing}上了热搜，{who}开直播专门讨论"], ["Traffic lights sync up with the {thing}, and the city flashes in rhythm", "红绿灯和{thing}同步，全城跟着节奏闪烁"]],
      [["An app that rates the {thing} gets a billion downloads", "一个给{thing}打分的应用被下载了十亿次"], ["{who} set every clock on Earth to {thing} o'clock", "{who}把地球上所有的钟都调到了“{thing}点”"]],
      [["A satellite changes orbit just to get a better look at the {thing}", "一颗卫星改变了轨道，只为更好地看{thing}"], ["{who} upload the {thing} to the galactic internet", "{who}把{thing}上传到了银河互联网"]],
    ],
    plant: [
      [["The {thing} lands in a flower pot, and something starts to sprout", "{thing}掉进花盆，有东西开始发芽了"], ["{who} waters the {thing}, just to see what happens", "{who}给{thing}浇了水，想看看会怎样"]],
      [["Vines grow round the {thing} overnight and cover {place}", "藤蔓一夜之间缠住{thing}，铺满了{place}"], ["{who} plants the {thing}, and by morning there's a tiny tree", "{who}把{thing}种下，第二天早上长出了一棵小树"]],
      [["The {thing} tree grows taller than city hall", "那棵{thing}树长得比市政厅还高"], ["{who} opens a garden just for the {thing}", "{who}开了一座专门献给{thing}的花园"]],
      [["Forests near {place} bloom in the shape of the {thing}", "{place}附近的森林开出了{thing}形状的花"], ["{who} declare the {thing} protected forever", "{who}宣布{thing}永久受保护"]],
      [["{who} find a {thing} flower blooming on {place}", "{who}在{place}上发现一朵{thing}花"], ["Seeds from the {thing} drift through space and turn a comet green", "{thing}的种子飘过太空，把一颗彗星染绿了"]],
    ],
    paper: [
      [["{who} folds the {thing} into a paper plane", "{who}把{thing}折成了一架纸飞机"], ["A note turns up stuck to the {thing}: 'You're doing great!'", "{thing}上冒出一张纸条：“你做得很棒！”"]],
      [["The {thing} turns out to be the start of a treasure map to {place}", "{thing}原来是一张通往{place}的藏宝图"], ["{who} chalks a poem about the {thing} on the pavement", "{who}用粉笔在人行道上写了一首关于{thing}的诗"]],
      [["The library opens a whole new wing about the {thing}", "图书馆为{thing}开了一整个新展区"], ["{who} runs a front-page story: 'THE {THING} STRIKES AGAIN'", "{who}登出头版新闻：“{thing}又出事了”"]],
      [["A bestselling novel about the {thing} is translated into 90 languages", "一本关于{thing}的畅销小说被翻译成了90种语言"], ["{who} sign a peace treaty on the back of the {thing}", "{who}在{thing}背面签下了一份和平条约"]],
      [["{who} write back, and the letter lands right on the {thing}", "{who}回了一封信，正好落在{thing}上"], ["The {thing} is filed in the Universal Library on {place}", "{thing}被收录进了{place}上的宇宙图书馆"]],
    ],
    motion: [
      [["The {thing} bounces off three walls and lands in a shoe", "{thing}在三面墙之间弹来弹去，落进了一只鞋里"], ["{who} trips over the {thing} and lands perfectly on the sofa", "{who}被{thing}绊了一下，稳稳摔在沙发上"]],
      [["The {thing} rolls downhill all the way to {place}", "{thing}一路滚下坡，滚到了{place}"], ["{who} kicks the {thing}, and it lands in a passing hat", "{who}踢了一脚{thing}，它落进了路人的帽子里"]],
      [["The {thing} bounces onto the pitch at {place} and scores a goal", "{thing}弹进{place}的球场，进了一球"], ["{who} starts a parade that follows the rolling {thing}", "{who}跟着滚动的{thing}办起了游行"]],
      [["The {thing} keeps rolling, all the way round {place}", "{thing}一直滚，绕着{place}转了一大圈"], ["{who} add {thing}-rolling as a new Olympic sport", "{who}把“滚{thing}”列为新的奥运项目"]],
      [["{who} bounce the {thing} off {place}, just to check", "{who}把{thing}往{place}上弹了一下，就为了看看"], ["The {thing} goes into orbit around {place}", "{thing}进入了{place}的轨道"]],
    ],
  },

  // When nothing in the text matches a theme, or for a change of pace.
  generic: [
    [["{who} notices the {thing} and forgets what they were doing", "{who}注意到{thing}，忘了自己在干什么"], ["The {thing} turns up in {place}, and nobody knows how", "{thing}出现在了{place}，没人知道是怎么回事"], ["{who} sticks a note on the {thing}: 'DO NOT TOUCH'", "{who}在{thing}上贴了张纸条：“请勿触摸”"]],
    [["{who} puts up a 'Found: {thing}' sign at {place}", "{who}在{place}贴出了“招领：{thing}”的告示"], ["A crowd gathers at {place} to argue about the {thing}", "一群人聚在{place}争论{thing}"], ["{who} snaps a photo of the {thing}, and it ends up on a postcard", "{who}给{thing}拍了张照，结果印上了明信片"]],
    [["The evening news leads with a story about the {thing}", "晚间新闻的头条是关于{thing}的报道"], ["{who} puts up a statue of the {thing} at {place}", "{who}在{place}立了一座{thing}雕像"], ["{place} is renamed in honour of the {thing}", "{place}为了纪念{thing}改了名"]],
    [["{who} hold an emergency meeting about the {thing}", "{who}为{thing}召开了紧急会议"], ["The {thing} goes into every history book from now on", "从此以后，每本历史书里都写着{thing}"], ["Tour buses of fans travel to {place} just to talk about the {thing}", "一车车粉丝专程去{place}讨论{thing}"]],
    [["{who} land on Earth and ask to meet whoever started the {thing}", "{who}降落地球，要求见一见{thing}的起源人"], ["The {thing} can now be seen from {place}", "现在从{place}也能看见{thing}了"], ["{who} reset their calendar so that year one is the year of the {thing}", "{who}改了历法，把{thing}那年定为元年"]],
  ],

  // Wild cards can pop up at any step.
  wild: [
    ["Suddenly everything turns to jelly for exactly one minute", "突然，所有东西都变成了果冻，整整一分钟"],
    ["A time-travelling duck arrives to stop all of this, and fails", "一只穿越时空的鸭子赶来阻止这一切，失败了"],
    ["Gravity takes a short coffee break", "重力去喝了杯咖啡，休息了一小会儿"],
    ["Every sock ever lost comes back at the same time", "所有丢过的袜子同时回来了"],
    ["The {thing} becomes self-aware and asks for a name", "{thing}有了自我意识，要求给自己起个名字"],
    ["A wizard says 'oops', and the {thing} turns into a tiny dragon", "一位巫师说了声“哎呀”，{thing}变成了一条小龙"],
    ["It starts raining spaghetti, but only on Tuesdays", "天上开始下意大利面，但只在星期二"],
    ["Every cat in the world sits down at the same moment", "全世界的猫在同一时刻坐了下来"],
    ["The {thing} wins an election it never entered", "{thing}赢得了一场它根本没参加的选举"],
    ["A rubber duck army forms, led by the {thing}", "一支橡皮鸭大军组建起来，由{thing}带领"],
    ["Everyone's shoes swap feet, and nobody can explain it", "所有人的鞋子都左右互换了，没人能解释"],
    ["The Moon winks. Just once", "月亮眨了一下眼，只眨了一下"],
    ["A pigeon is elected chair of the {thing} committee", "一只鸽子当选了{thing}委员会主席"],
    ["The {thing} grows tiny legs and walks off on its own", "{thing}长出了小腿，自己走掉了"],
    ["A rainbow appears, then politely apologises for being early", "一道彩虹出现了，还礼貌地为来早了道歉"],
    ["All the clocks agree to run backwards, just for fun", "所有的钟商量好倒着走，就为了好玩"],
  ],
};
