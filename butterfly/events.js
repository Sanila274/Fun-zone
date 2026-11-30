// Event pools for the Butterfly Effect Chain Reactor.
// Each entry is [English, Chinese]. Step 1 depends on the starting action;
// steps 2 to 5 get steadily more improbable.

window.BUTTERFLY_EVENTS = {
  actions: {
    coin: {
      emoji: "🪙",
      label: ["Drop a coin", "掉一枚硬币"],
      step1: [
        ["The coin rolls under the vending machine", "硬币滚进了自动售货机底下"],
        ["A pigeon mistakes the coin for a snack", "一只鸽子把硬币当成了零食"],
        ["The clink startles a man mid-sneeze", "叮的一声吓得一个人把喷嚏憋了回去"],
        ["The coin lands perfectly on its edge", "硬币稳稳地立在了边上"],
        ["A kid sees it and makes a wish out loud", "一个小孩看到后大声许了个愿"],
        ["The coin bounces into a busker's hat", "硬币弹进了街头艺人的帽子里"],
      ],
    },
    window: {
      emoji: "🪟",
      label: ["Open a window", "打开一扇窗"],
      step1: [
        ["A breeze flips the page of a stranger's novel", "一阵风吹翻了陌生人小说的一页"],
        ["The smell of your toast drifts down the street", "你的吐司香味飘到了街上"],
        ["A moth flies in and settles on the lamp", "一只飞蛾飞进来停在了台灯上"],
        ["Your neighbour hears you humming and joins in", "邻居听到你哼歌也跟着哼了起来"],
        ["A paper receipt flutters out and away", "一张小票飘出窗外不见了"],
        ["The curtain knocks a pencil off the desk", "窗帘把一支铅笔扫下了桌子"],
      ],
    },
    shadow: {
      emoji: "🌑",
      label: ["Notice a shadow", "注意到一个影子"],
      step1: [
        ["You stop walking, and a cyclist swerves around you", "你停下脚步，一个骑车的人绕开了你"],
        ["You realise the shadow looks exactly like a duck", "你发现那影子长得和鸭子一模一样"],
        ["You point at it, and three people look up", "你一指，三个路人都抬起了头"],
        ["A cat pounces on the shadow and misses", "一只猫扑向影子，扑了个空"],
        ["You take a photo, and it goes slightly viral", "你拍了张照片，结果小火了一把"],
        ["You wonder what's casting it and miss your bus", "你好奇是什么投下的影子，错过了公交"],
      ],
    },
  },

  // Used when the person types their own action.
  customStep1: [
    ["Someone nearby notices and raises an eyebrow", "旁边有人注意到了，挑了挑眉"],
    ["A dog barks exactly once in response", "一只狗回应似的叫了一声"],
    ["The air shifts by roughly 0.0001 degrees", "空气温度变化了大约0.0001度"],
    ["A passing child copies you perfectly", "一个路过的小孩完美地模仿了你"],
    ["A sparrow takes it as a personal sign", "一只麻雀把这当成了给它的暗示"],
    ["Your phone buzzes at that exact moment", "就在那一刻，你的手机震了一下"],
  ],

  steps: [
    // Step 2: still believable
    [
      ["A delivery driver takes a wrong turn", "一位外卖员拐错了弯"],
      ["A barista spells every name backwards for the rest of the day", "一位咖啡师这一整天都把名字倒着写"],
      ["Two strangers reach for the same umbrella and fall in love", "两个陌生人同时伸手拿同一把伞，然后坠入了爱河"],
      ["A traffic light gets stuck on yellow for an hour", "一个红绿灯卡在黄灯上整整一小时"],
      ["The local radio host loses their train of thought live on air", "本地电台主持人在直播中突然忘词了"],
      ["A squirrel buries an acorn in a slightly different spot", "一只松鼠把橡果埋在了稍微不同的地方"],
      ["A bakery accidentally makes 400 extra croissants", "一家面包店不小心多烤了400个可颂"],
      ["Someone's grandma finally learns to use emoji", "某人的奶奶终于学会了用表情包"],
      ["A lost tourist asks for directions in rhyme", "一位迷路的游客用押韵的话问路"],
      ["A bus is exactly on time, shocking everyone", "公交车居然准时到站，所有人都惊呆了"],
      ["A chess player in the park makes a bold, terrible move", "公园里的棋手走了一步大胆又糟糕的棋"],
    ],
    // Step 3: odd
    [
      ["All the town's ducks start walking in a single line", "全镇的鸭子开始排成一列走路"],
      ["A cooking show is cancelled after a soufflé gains sentience", "一个舒芙蕾有了意识，美食节目因此停播"],
      ["Every clock in the city runs four minutes fast", "全城所有的钟都快了四分钟"],
      ["A man wins the lottery using his cat's birthday", "一个人用他家猫的生日中了彩票"],
      ["A flash mob forms and nobody knows who planned it", "一场快闪突然出现，没人知道是谁策划的"],
      ["A library book is returned 87 years late, with interest paid in jam", "一本图书馆的书晚还了87年，罚款用果酱支付"],
      ["The mayor declares Tuesday a nap day", "市长宣布星期二为午睡日"],
      ["Croissant prices crash and pastry chefs panic", "可颂价格暴跌，糕点师们慌了"],
      ["A parrot learns the national anthem in three languages", "一只鹦鹉学会了用三种语言唱国歌"],
      ["The world's longest conga line breaks a record by accident", "世界上最长的康加舞队意外破了纪录"],
      ["A goat is elected head of a book club", "一只山羊被选为读书会会长"],
      ["A whole neighbourhood starts speaking only in questions", "整个街区的人开始只用问句说话"],
      ["A runaway shopping trolley wins a marathon", "一辆失控的购物车赢得了马拉松"],
      ["Pigeons start delivering mail again, out of nostalgia", "鸽子们出于怀旧又开始送信了"],
    ],
    // Step 4: absurd
    [
      ["The moon is spotted wearing a tiny hat", "有人看到月亮戴了一顶小帽子"],
      ["Gravity takes a five-second lunch break", "重力休息了五秒钟去吃午饭"],
      ["Penguins open a diplomatic embassy", "企鹅们开设了一个外交大使馆"],
      ["Every cat on Earth sits down at the same time", "地球上所有的猫同时坐了下来"],
      ["A volcano erupts, but only confetti comes out", "一座火山喷发了，但喷出来的全是彩色纸屑"],
      ["Whales begin publishing poetry", "鲸鱼开始出版诗集"],
      ["The ocean briefly tastes like lemonade", "大海短暂地变成了柠檬水的味道"],
      ["Clouds start forming in the shape of apologies", "云朵开始变成道歉的形状"],
      ["A houseplant runs for prime minister and polls well", "一盆绿植竞选首相，民调还不错"],
      ["The Eiffel Tower leans politely to let a bird pass", "埃菲尔铁塔礼貌地侧身让一只鸟飞过"],
      ["All socks are reunited with their lost partners", "所有走丢的袜子都和另一半团聚了"],
      ["Time runs backwards for one very confused Tuesday", "时间在一个非常困惑的星期二倒流了"],
      ["Snails win the Olympic 100 metre final", "蜗牛赢得了奥运会100米决赛"],
      ["The world's Wi-Fi password changes to 'butterfly'", "全世界的Wi-Fi密码变成了“butterfly”"],
    ],
    // Step 5: cosmic
    [
      ["Earth is invited to join a galactic book club", "地球受邀加入银河系读书会"],
      ["The Sun winks, and everyone sees it", "太阳眨了眨眼，所有人都看见了"],
      ["Aliens arrive, but only to ask for the croissant recipe", "外星人来了，但只是来要可颂的配方"],
      ["A new constellation appears, shaped exactly like you", "天上出现了一个新星座，长得和你一模一样"],
      ["The universe hiccups and everything shifts left by one inch", "宇宙打了个嗝，所有东西都往左挪了一英寸"],
      ["Saturn quietly gives one of its rings to Mars", "土星悄悄把一个光环送给了火星"],
      ["Dinosaurs return, but they're very polite about it", "恐龙回来了，不过它们非常有礼貌"],
      ["The Milky Way is renamed after a pigeon", "银河系被改用一只鸽子的名字命名"],
      ["Black holes start returning things they borrowed", "黑洞开始归还它们借走的东西"],
      ["Every star in the sky plays the same note at once", "天上所有的星星同时奏响了同一个音符"],
      ["Reality is patched to version 2.0, now with fewer Mondays", "现实世界升级到2.0版，星期一变少了"],
      ["A butterfly somewhere flaps its wings, and the whole thing starts again", "某处一只蝴蝶扇了扇翅膀，一切又重新开始了"],
      ["The Moon finally gets a pet", "月亮终于养了一只宠物"],
      ["Gravity decides to be optional on weekends", "重力决定周末可以不上班"],
    ],
  ],

  // Connectors shown on the links between steps.
  connectors: [
    ["which means", "于是"],
    ["so naturally", "所以自然而然"],
    ["causing", "导致"],
    ["and somehow", "然后不知怎的"],
    ["which leads to", "进而"],
    ["meanwhile", "与此同时"],
  ],
};
