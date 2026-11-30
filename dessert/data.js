// Everything in the pantry. Names are [English, Chinese].
window.PANTRY = {
  types: [
    { id: "cake", emoji: "🎂", name: ["Layer cake", "层层蛋糕"], noun: ["Cake", "蛋糕"] },
    { id: "cupcake", emoji: "🧁", name: ["Cupcake", "纸杯蛋糕"], noun: ["Cupcake", "纸杯蛋糕"] },
    { id: "icecream", emoji: "🍦", name: ["Ice cream", "冰淇淋"], noun: ["Ice Cream", "冰淇淋"] },
    { id: "pudding", emoji: "🍮", name: ["Pudding", "布丁"], noun: ["Pudding", "布丁"] },
    { id: "donut", emoji: "🍩", name: ["Donut", "甜甜圈"], noun: ["Donut", "甜甜圈"] },
    { id: "parfait", emoji: "🍨", name: ["Parfait", "芭菲杯"], noun: ["Parfait", "芭菲"] },
  ],

  // Sponge, scoop, pudding and dough flavors. `dark` is the shadow shade.
  flavors: [
    { id: "vanilla", name: ["Vanilla", "香草"], color: "#f7e4b5", dark: "#e3c98a", bits: ["#3a2a1e"], bit: 1.1 },
    { id: "chocolate", name: ["Chocolate", "巧克力"], color: "#7b4a2e", dark: "#5c3520", bits: ["#3e2214", "#2e180e"], bit: 3 },
    { id: "strawberry", name: ["Strawberry", "草莓"], color: "#ffb3c6", dark: "#f08aa5", ribbon: "#e8476b", bits: ["#e8476b", "#ff6b8a"], bit: 3 },
    { id: "matcha", name: ["Matcha", "抹茶"], color: "#a9cc7e", dark: "#86ad5b", bits: ["#6f9a45", "#5d8a3a"], bit: 1.4 },
    { id: "redvelvet", name: ["Red velvet", "红丝绒"], color: "#c43b3b", dark: "#9c2a2a", bits: ["#8a1f1f", "#f3e6d8"], bit: 1.8 },
    { id: "lemon", name: ["Lemon", "柠檬"], color: "#fff07a", dark: "#e8d44e", bits: ["#f2c200", "#ffe35c"], bit: 1.6, zest: true },
    { id: "ube", name: ["Ube", "紫薯"], color: "#b99ae0", dark: "#9879c4", bits: ["#8a62c4"], bit: 2.2 },
    { id: "blueberry", name: ["Blueberry", "蓝莓"], color: "#97ade8", dark: "#7189cc", bits: ["#3b4aa8", "#5b5fc7"], bit: 3.4 },
    { id: "mango", name: ["Mango", "芒果"], color: "#ffc35e", dark: "#eda43a", bits: ["#ff9a1f", "#ffb347"], bit: 3 },
    { id: "mint", name: ["Mint chip", "薄荷巧克力"], color: "#b8f0d6", dark: "#8fd9b8", specks: "#4a3020" },
    { id: "cookies", name: ["Cookies & cream", "奥利奥"], color: "#ece7e1", dark: "#d3ccc3", specks: "#2c2420" },
    { id: "caramel", name: ["Caramel", "焦糖"], color: "#dba05a", dark: "#bf8040", bits: ["#a86a2a"], bit: 2.4, ribbon: "#b8742e" },
    { id: "coffee", name: ["Coffee", "咖啡"], color: "#b08462", dark: "#8f6646", bits: ["#4a2e1e"], bit: 2 },
    { id: "coconut", name: ["Coconut", "椰子"], color: "#fbf8f0", dark: "#e6dfcf", bits: ["#ffffff", "#f1e9d8"], bit: 2.6, zest: true },
    { id: "sesame", name: ["Black sesame", "黑芝麻"], color: "#6b6560", dark: "#4f4a46", specks: "#2a2624" },
    { id: "peach", name: ["Peach", "蜜桃"], color: "#ffcfb0", dark: "#f5ad84", bits: ["#ff9a6a", "#ffb48a"], bit: 3 },
  ],

  // Frosting, cream, glaze and liner colors.
  creams: [
    { id: "white", name: ["Whipped white", "白色奶油"], color: "#ffffff" },
    { id: "pink", name: ["Bubblegum pink", "泡泡糖粉"], color: "#ffc2d6" },
    { id: "choc", name: ["Chocolate", "巧克力"], color: "#6e3f25" },
    { id: "matcha", name: ["Matcha", "抹茶绿"], color: "#b9d98f" },
    { id: "lavender", name: ["Lavender", "薰衣草紫"], color: "#d6c2f2" },
    { id: "sky", name: ["Sky blue", "天空蓝"], color: "#b6dcff" },
    { id: "butter", name: ["Butter yellow", "奶油黄"], color: "#fff1a8" },
    { id: "mint", name: ["Mint", "薄荷绿"], color: "#bff2df" },
    { id: "peach", name: ["Peach", "蜜桃橙"], color: "#ffd2b8" },
    { id: "berry", name: ["Berry red", "莓果红"], color: "#e8476b" },
    { id: "caramel", name: ["Caramel", "焦糖色"], color: "#d9a066" },
    { id: "night", name: ["Midnight", "午夜蓝"], color: "#3b3f8f" },
  ],

  fillings: [
    { id: "cream", name: ["Fresh cream", "鲜奶油"], color: "#fffaf0" },
    { id: "jam", name: ["Strawberry jam", "草莓酱"], color: "#e8476b" },
    { id: "ganache", name: ["Chocolate ganache", "巧克力甘纳许"], color: "#4a2a18" },
    { id: "curd", name: ["Lemon curd", "柠檬酱"], color: "#ffe04d" },
    { id: "custard", name: ["Custard", "卡仕达"], color: "#ffe9a8" },
    { id: "blueberry", name: ["Blueberry jam", "蓝莓酱"], color: "#5b5fc7" },
  ],

  frostStyles: [
    { id: "smooth", name: ["Smooth", "光滑抹面"] },
    { id: "drip", name: ["Drippy", "淋面"] },
    { id: "rosette", name: ["Rosettes", "裱花"] },
    { id: "seminaked", name: ["Semi-naked", "半裸"] },
    { id: "naked", name: ["Naked", "裸蛋糕"] },
  ],

  sauces: [
    { id: "none", name: ["No sauce", "不要酱"], color: null },
    { id: "chocolate", name: ["Chocolate", "巧克力酱"], color: "#4a2a18" },
    { id: "caramel", name: ["Caramel", "焦糖酱"], color: "#c8822f" },
    { id: "strawberry", name: ["Strawberry", "草莓酱"], color: "#e0344f" },
    { id: "honey", name: ["Honey", "蜂蜜"], color: "#f2b632" },
    { id: "matcha", name: ["Matcha", "抹茶酱"], color: "#7fae4f" },
    { id: "white", name: ["White chocolate", "白巧克力"], color: "#fff7e8" },
  ],

  sprinkles: [
    { id: "none", name: ["No sprinkles", "不要糖粒"] },
    { id: "rainbow", name: ["Rainbow", "彩虹糖针"], colors: ["#ff5d8f", "#ffd84d", "#5dbbe8", "#7bd36b", "#b38cff", "#ff8a3d"] },
    { id: "choc", name: ["Chocolate", "巧克力碎"], colors: ["#4a2a18", "#6e3f25"] },
    { id: "pearls", name: ["Sugar pearls", "糖珠"], colors: ["#ffffff", "#ffe9f1", "#f3e7ff"], round: true },
    { id: "stars", name: ["Gold stars", "金色星星"], colors: ["#ffcf33", "#ffe27a"], star: true },
    { id: "hearts", name: ["Tiny hearts", "小爱心"], colors: ["#ff5d8f", "#ff9ab8"], heart: true },
  ],

  liners: [
    { id: "pinkstripe", name: ["Pink stripes", "粉色条纹"], a: "#ffc2d6", b: "#ffffff" },
    { id: "mintdot", name: ["Mint", "薄荷绿"], a: "#bff2df", b: "#e9fff6" },
    { id: "gold", name: ["Gold", "金色"], a: "#f2c94c", b: "#ffe38a" },
    { id: "sky", name: ["Sky", "天蓝"], a: "#9fcfff", b: "#e1f0ff" },
    { id: "kraft", name: ["Kraft paper", "牛皮纸"], a: "#c9a27a", b: "#ddbd98" },
    { id: "lilac", name: ["Lilac", "丁香紫"], a: "#c9b2f0", b: "#efe6ff" },
  ],

  cones: [
    { id: "waffle", name: ["Waffle cone", "华夫甜筒"] },
    { id: "choccone", name: ["Chocolate cone", "巧克力甜筒"] },
    { id: "cup", name: ["Cute cup", "小纸杯"] },
  ],

  puddingKinds: [
    { id: "flan", name: ["Caramel flan", "焦糖布丁"] },
    { id: "jelly", name: ["Wobbly jelly", "果冻"] },
    { id: "pannacotta", name: ["Panna cotta", "意式奶冻"] },
  ],

  parfaitLayers: [
    { id: "yogurt", name: ["Yogurt", "酸奶"], color: "#fbf7ef" },
    { id: "granola", name: ["Granola", "燕麦脆"], color: "#c9934f", texture: "granola" },
    { id: "berries", name: ["Mixed berries", "混合莓果"], color: "#c7334f", texture: "berries" },
    { id: "jelly", name: ["Strawberry jelly", "草莓果冻"], color: "#ff6b8a" },
    { id: "mango", name: ["Mango cubes", "芒果丁"], color: "#ffbf47", texture: "cubes" },
    { id: "cream", name: ["Whipped cream", "打发奶油"], color: "#ffffff" },
    { id: "crumbs", name: ["Cookie crumbs", "饼干碎"], color: "#5a3a26", texture: "crumbs" },
    { id: "matcha", name: ["Matcha mousse", "抹茶慕斯"], color: "#b9d98f" },
    { id: "choc", name: ["Chocolate pudding", "巧克力布丁"], color: "#6e3f25" },
    { id: "ube", name: ["Ube cream", "紫薯奶油"], color: "#c7aef0" },
  ],

  // Toppings you can place and drag around.
  toppings: [
    { id: "strawberry", name: ["Strawberry", "草莓"] },
    { id: "cherry", name: ["Cherry", "樱桃"] },
    { id: "blueberry", name: ["Blueberries", "蓝莓"] },
    { id: "raspberry", name: ["Raspberry", "树莓"] },
    { id: "kiwi", name: ["Kiwi slice", "猕猴桃片"] },
    { id: "orange", name: ["Orange slice", "橙子片"] },
    { id: "banana", name: ["Banana slice", "香蕉片"] },
    { id: "mint", name: ["Mint leaf", "薄荷叶"] },
    { id: "macaron", name: ["Macaron", "马卡龙"] },
    { id: "chocbar", name: ["Chocolate square", "巧克力块"] },
    { id: "cookie", name: ["Cookie", "曲奇"] },
    { id: "wafer", name: ["Wafer stick", "威化棒"] },
    { id: "candle", name: ["Candle", "蜡烛"] },
    { id: "dollop", name: ["Cream dollop", "奶油花"] },
    { id: "marshmallow", name: ["Marshmallow", "棉花糖"] },
    { id: "gummy", name: ["Gummy bear", "小熊软糖"] },
    { id: "heart", name: ["Candy heart", "爱心糖"] },
    { id: "star", name: ["Star candy", "星星糖"] },
    { id: "flower", name: ["Sugar flower", "糖花"] },
    { id: "candycane", name: ["Candy cane", "拐杖糖"] },
    { id: "lollipop", name: ["Lollipop", "棒棒糖"] },
    { id: "crown", name: ["Little crown", "小皇冠"] },
    { id: "bunny", name: ["Bunny cookie", "兔子饼干"] },
    { id: "flag", name: ["Party flag", "派对小旗"] },
  ],

  plates: [
    { id: "white", name: ["White plate", "白瓷盘"], color: "#ffffff", rim: "#e6e1da" },
    { id: "pink", name: ["Pink plate", "粉色盘"], color: "#ffd9e6", rim: "#f5b3c9" },
    { id: "mint", name: ["Mint plate", "薄荷盘"], color: "#d4f5e8", rim: "#a9e3cd" },
    { id: "stand", name: ["Cake stand", "蛋糕架"], color: "#ffffff", rim: "#e6e1da", stand: true },
    { id: "gold", name: ["Gold stand", "金色蛋糕架"], color: "#f7dc7a", rim: "#e0bb3e", stand: true },
    { id: "wood", name: ["Wooden board", "木板"], color: "#d6a46e", rim: "#b8834f" },
  ],

  backgrounds: [
    { id: "pink", name: ["Strawberry milk", "草莓牛奶"], a: "#ffe3ec", b: "#ffd0df", table: "#f7b9cd" },
    { id: "mint", name: ["Mint café", "薄荷咖啡馆"], a: "#e2f7ee", b: "#cdeee0", table: "#a9dcc6" },
    { id: "sky", name: ["Cloud nine", "云朵"], a: "#e6f2ff", b: "#d2e7ff", table: "#b3d3f5" },
    { id: "lemon", name: ["Lemonade", "柠檬水"], a: "#fff9db", b: "#fff0b3", table: "#f2d982" },
    { id: "night", name: ["Starry night", "星空"], a: "#2b2f6b", b: "#1f2252", table: "#4a4f9e", night: true },
    { id: "lilac", name: ["Lilac dream", "紫丁香"], a: "#f2eaff", b: "#e4d6ff", table: "#cdb8f2" },
  ],

  // Word bits for dessert names.
  adjectives: [
    ["Dreamy", "梦幻"], ["Fluffy", "松软"], ["Sparkly", "闪亮"], ["Royal", "皇家"], ["Cozy", "暖暖"],
    ["Magic", "魔法"], ["Cloud", "云朵"], ["Sunny", "阳光"], ["Midnight", "午夜"], ["Happy", "开心"],
    ["Tiny", "迷你"], ["Giant", "超大"], ["Bouncy", "弹弹"], ["Secret", "秘密"], ["Lucky", "幸运"],
  ],
};
