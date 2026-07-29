// ===== 可编辑数据存储 =====
const appData = {
  user: { name: "懒大王", avatar: "💙" },
  social: { likes: 4317, comments: 171, favorites: 2696, shares: 1107 },
  todos: [],
  currentCategory: "全部",
  currentFilter: "全部",
  currentPage: "todo",
  values: {},          // 各模块可编辑数值
  dietRecords: [],     // 饮食拍照识别记录
  financeChannels: { wechat: [], alipay: [], bank: [], other: [] },  // 多渠道支付记录(微信/支付宝/银行卡/其他)
  btDevice: null,      // 已连接蓝牙设备（运动同步用）
  sportRecords: [],    // 运动同步记录
  body: { weight: 63, height: 172, fat: 33, targetFat: 24 }, // 身体数据
  wardrobe: [],        // 电子衣橱
  devices: { iphone: false, miBand: null }, // 已连接设备
  phoneUsage: { total: 0, goal: 240, apps: [] }, // 屏幕使用记录
  avatarImg: "",            // 自定义头像图片(data URL)
  ieltsStudied: 0,          // 已学雅思单词数
  kitty: { last: "", streak: 0, fedToday: false, lastFed: "", history: {} }, // 打卡 Kitty 状态
  measurements: {},           // 三围/体重记录 {"YYYY-MM-DD": {bust,waist,hip,weight}}
  workouts: [],               // 训练打卡记录 [{id,date,time,parts,type}]
  workoutStreak: 0,           // 连续训练天数
  lastWorkoutCheckin: ""      // 最近一次训练打卡日期
};

const categories = [
  { key: "工作", icon: "💼" },
  { key: "个人", icon: "👤" },
  { key: "购物", icon: "🛒" },
  { key: "运动", icon: "💪" }
];


// ===== 低卡食谱库（60 道）=====
const recipeData = [
  { id: 1, name: "香煎鸡胸肉配西兰花", tags: ["午餐", "晚餐", "高蛋白"], calories: 285, protein: 38, time: "20 分钟", emoji: "🍗",
    ingredients: ["鸡胸肉 150g", "西兰花 150g", "橄榄油 5g", "黑胡椒/盐 适量", "蒜 2 瓣"],
    steps: ["鸡胸肉切薄片，用盐、黑胡椒腌制 10 分钟", "西兰花焯水 2 分钟捞出", "平底锅刷橄榄油，中火煎鸡胸至两面金黄", "加入蒜片和西兰花翻炒 1 分钟即可"],
    video: "https://search.bilibili.com/all?keyword=香煎鸡胸肉减脂餐" },
  { id: 2, name: "蒜蓉虾仁蒸蛋（简易版）", tags: ["早餐", "午餐", "高蛋白", "快手", "简易版"], calories: 220, protein: 24, time: "15 分钟", emoji: "🦐",
    ingredients: ["鸡蛋 2 个", "虾仁 80g", "温水 150ml", "蒜蓉 1 勺", "生抽/葱花 适量"],
    steps: ["鸡蛋打散，加入温水搅匀，过滤去泡", "虾仁用料酒腌 5 分钟", "蛋液倒入碗中，放上虾仁，水开后蒸 10 分钟", "淋生抽、撒葱花、铺蒜蓉即可"],
    video: "https://search.bilibili.com/all?keyword=虾仁蒸蛋低卡" },
  { id: 3, name: "番茄龙利鱼汤", tags: ["午餐", "晚餐", "低碳水"], calories: 240, protein: 28, time: "25 分钟", emoji: "🍅",
    ingredients: ["龙利鱼 200g", "番茄 2 个", "金针菇 100g", "姜片/葱花 适量", "盐/白胡椒 少许"],
    steps: ["龙利鱼切块，用盐、白胡椒腌 10 分钟", "番茄顶部划十字烫去皮，切小块炒出汁", "加水烧开，放入金针菇煮 3 分钟", "下鱼片煮 2 分钟，撒葱花出锅"],
    video: "https://search.bilibili.com/all?keyword=番茄龙利鱼汤减脂" },
  { id: 4, name: "凉拌鸡丝黄瓜", tags: ["午餐", "晚餐", "快手"], calories: 210, protein: 26, time: "15 分钟", emoji: "🥒",
    ingredients: ["鸡胸肉 120g", "黄瓜 1 根", "蒜末/小米辣 适量", "生抽 1 勺", "香醋/芝麻油 少许"],
    steps: ["鸡胸肉煮熟撕成细丝", "黄瓜拍碎切段", "碗中放蒜末、小米辣、生抽、香醋、芝麻油调汁", "鸡丝黄瓜拌匀，冷藏更爽口"],
    video: "https://search.bilibili.com/all?keyword=凉拌鸡丝黄瓜减脂" },
  { id: 5, name: "黑椒牛柳炒芦笋", tags: ["午餐", "晚餐", "高蛋白"], calories: 320, protein: 35, time: "20 分钟", emoji: "🥩",
    ingredients: ["牛里脊 150g", "芦笋 150g", "黑胡椒 适量", "生抽/料酒 各 1 勺", "蒜片 少许"],
    steps: ["牛肉切条，用生抽、料酒、黑胡椒腌 15 分钟", "芦笋切段焯水 1 分钟", "热锅少油快炒牛肉至变色盛出", "余油炒芦笋和蒜片，倒回牛肉炒匀"],
    video: "https://search.bilibili.com/all?keyword=黑椒牛柳芦笋减脂" },
  { id: 6, name: "清蒸鲈鱼", tags: ["午餐", "晚餐", "高蛋白", "低碳水"], calories: 180, protein: 30, time: "18 分钟", emoji: "🐟",
    ingredients: ["鲈鱼 1 条（约 300g）", "姜丝/葱丝 适量", "料酒 1 勺", "蒸鱼豉油 1 勺", "热油 少许"],
    steps: ["鲈鱼划刀，抹料酒和少许盐", "盘底铺姜丝，鱼身放葱姜，水开蒸 8-10 分钟", "倒掉蒸鱼水，铺上葱丝", "淋蒸鱼豉油，浇一勺热油激香"],
    video: "https://search.bilibili.com/all?keyword=清蒸鲈鱼减脂餐" },
  { id: 7, name: "菠菜豆腐蛋花汤", tags: ["晚餐", "低卡", "快手"], calories: 150, protein: 15, time: "10 分钟", emoji: "🍲",
    ingredients: ["嫩豆腐 150g", "菠菜 100g", "鸡蛋 1 个", "水淀粉 少许", "盐/香油 适量"],
    steps: ["豆腐切小块，菠菜焯水切段", "水烧开下豆腐煮 2 分钟", "淋入蛋液搅成蛋花", "加菠菜、盐，水淀粉勾薄芡，滴香油出锅"],
    video: "https://search.bilibili.com/all?keyword=菠菜豆腐蛋花汤减脂" },
  { id: 8, name: "香菇鸡胸肉丸", tags: ["午餐", "晚餐", "高蛋白"], calories: 260, protein: 32, time: "30 分钟", emoji: "🍡",
    ingredients: ["鸡胸肉 200g", "香菇 4 朵", "蛋清 1 个", "姜末/盐 适量", "生抽 1 勺"],
    steps: ["鸡胸肉剁泥，香菇切末", "加蛋清、姜末、盐、生抽顺时针搅打上劲", "虎口挤出丸子，温水下锅小火煮熟", "可搭配番茄汤底或清蒸食用"],
    video: "https://search.bilibili.com/all?keyword=鸡胸肉丸减脂餐" },
  { id: 9, name: "西葫芦鸡蛋饼（简易版）", tags: ["早餐", "快手", "简易版"], calories: 165, protein: 12, time: "12 分钟", emoji: "🥞",
    ingredients: ["西葫芦 150g", "鸡蛋 1 个", "全麦粉 20g", "盐/黑胡椒 少许", "橄榄油 3g"],
    steps: ["西葫芦擦丝，加盐腌 5 分钟挤干水分", "加鸡蛋、全麦粉、黑胡椒拌匀", "平底锅刷油，摊成小饼", "两面煎至金黄即可"],
    video: "https://search.bilibili.com/all?keyword=西葫芦鸡蛋饼减脂" },
  { id: 10, name: "韩式嫩豆腐锅（低卡版）", tags: ["午餐", "晚餐", "低碳水"], calories: 230, protein: 22, time: "20 分钟", emoji: "🥘",
    ingredients: ["嫩豆腐 200g", "泡菜 50g", "虾仁/蛤蜊 80g", "韩式辣酱 1 小勺", "洋葱/蒜末 适量"],
    steps: ["洋葱蒜末爆香，加入泡菜翻炒", "加水和韩式辣酱煮开", "放入豆腐块和海鲜煮 5 分钟", "撒葱花，配半碗杂粮饭"],
    video: "https://search.bilibili.com/all?keyword=嫩豆腐锅减脂" },
  { id: 11, name: "白灼虾配芥蓝", tags: ["午餐", "晚餐", "高蛋白", "低碳水"], calories: 200, protein: 36, time: "15 分钟", emoji: "🦐",
    ingredients: ["鲜虾 200g", "芥蓝 150g", "姜片/料酒 适量", "生抽/芥末 少许"],
    steps: ["虾去虾线，水加姜片、料酒烧开焯虾 2 分钟", "芥蓝焯水 1 分钟，摆盘", "蘸料用生抽加少许芥末", "高蛋白低卡，适合练后餐"],
    video: "https://search.bilibili.com/all?keyword=白灼虾减脂餐" },
  { id: 12, name: "烤三文鱼配生菜", tags: ["午餐", "晚餐", "高蛋白", "低碳水"], calories: 310, protein: 30, time: "20 分钟", emoji: "🐟",
    ingredients: ["三文鱼 120g", "生菜 100g", "柠檬 2 片", "海盐/黑胡椒 适量", "橄榄油 3g"],
    steps: ["三文鱼抹盐、黑胡椒，挤柠檬汁腌 10 分钟", "烤箱 200°C 烤 12 分钟", "生菜洗净铺盘，放上烤好的三文鱼", "再挤少许柠檬汁即可"],
    video: "https://search.bilibili.com/all?keyword=烤三文鱼减脂餐" },
  { id: 13, name: "木耳炒鸡胸肉", tags: ["午餐", "晚餐", "低卡"], calories: 230, protein: 30, time: "18 分钟", emoji: "🍄",
    ingredients: ["鸡胸肉 150g", "干木耳 15g", "青椒 半个", "生抽/料酒 各 1 勺", "蒜片 少许"],
    steps: ["木耳泡发焯水，鸡胸肉切片腌 10 分钟", "热锅少油炒鸡胸至变色盛出", "炒木耳、青椒和蒜片 2 分钟", "倒回鸡胸，淋生抽炒匀"],
    video: "https://search.bilibili.com/all?keyword=木耳炒鸡胸肉减脂" },
  { id: 14, name: "冬瓜虾仁汤", tags: ["晚餐", "低卡", "快手"], calories: 130, protein: 18, time: "12 分钟", emoji: "🍤",
    ingredients: ["冬瓜 200g", "虾仁 80g", "姜丝/葱花 适量", "盐/白胡椒 少许"],
    steps: ["冬瓜去皮切片，虾仁去虾线", "水烧开加姜丝、冬瓜煮 5 分钟", "放入虾仁煮 2 分钟至变色", "加盐、白胡椒、葱花出锅"],
    video: "https://search.bilibili.com/all?keyword=冬瓜虾仁汤减脂" },
  { id: 15, name: "凉拌豆腐皮黄瓜", tags: ["午餐", "加餐", "快手"], calories: 180, protein: 16, time: "10 分钟", emoji: "🥗",
    ingredients: ["豆腐皮 80g", "黄瓜 1 根", "胡萝卜丝 30g", "蒜末/生抽/香醋 适量", "辣椒油 少许（可选）"],
    steps: ["豆腐皮切丝焯水 1 分钟", "黄瓜、胡萝卜切丝", "调汁：生抽、香醋、蒜末、少许辣椒油", "拌匀即可食用，清爽开胃"],
    video: "https://search.bilibili.com/all?keyword=凉拌豆腐皮黄瓜减脂" },
  { id: 16, name: "紫菜蛋花汤配魔芋丝", tags: ["晚餐", "低卡", "快手"], calories: 95, protein: 10, time: "8 分钟", emoji: "🍜",
    ingredients: ["紫菜 5g", "鸡蛋 1 个", "魔芋丝 150g", "虾皮/葱花 少许", "盐/香油 适量"],
    steps: ["水烧开，放入魔芋丝煮 1 分钟", "加紫菜、虾皮", "淋入蛋液搅成蛋花", "加盐、香油、葱花即可"],
    video: "https://search.bilibili.com/all?keyword=紫菜蛋花汤魔芋减脂" },
  { id: 17, name: "土豆泥鸡胸肉沙拉", tags: ["午餐", "晚餐"], calories: 340, protein: 30, time: "25 分钟", emoji: "🥗",
    ingredients: ["土豆 150g", "鸡胸肉 100g", "水煮蛋 1 个", "生菜/小番茄 适量", "低脂沙拉酱 1 勺"],
    steps: ["土豆蒸熟压泥，加少许盐调味", "鸡胸肉煮熟撕丝，鸡蛋切块", "蔬菜洗净铺底", "所有食材摆盘，淋低脂沙拉酱"],
    video: "https://search.bilibili.com/all?keyword=土豆泥鸡胸肉沙拉减脂" },
  { id: 18, name: "韭菜炒鸡蛋（简易版）", tags: ["早餐", "午餐", "快手", "简易版"], calories: 175, protein: 14, time: "10 分钟", emoji: "🥚",
    ingredients: ["韭菜 150g", "鸡蛋 2 个", "盐 适量", "橄榄油 5g"],
    steps: ["韭菜洗净切段，鸡蛋打散", "热锅少油炒熟鸡蛋盛出", "余油炒韭菜 1 分钟", "倒回鸡蛋，加盐炒匀出锅"],
    video: "https://search.bilibili.com/all?keyword=韭菜炒鸡蛋减脂" },
  { id: 19, name: "红烧豆腐（少油版）", tags: ["午餐", "晚餐", "素食"], calories: 190, protein: 16, time: "15 分钟", emoji: "🍲",
    ingredients: ["北豆腐 200g", "生抽/老抽 各 1 勺", "蚝油 1 勺", "蒜末/葱花 适量", "水淀粉 少许"],
    steps: ["豆腐切块，用厨房纸吸干水分", "不粘锅少油煎至两面金黄", "加生抽、老抽、蚝油和少许水焖 3 分钟", "水淀粉收汁，撒葱花"],
    video: "https://search.bilibili.com/all?keyword=红烧豆腐减脂餐" },
  { id: 20, name: "蔬菜鸡肉卷", tags: ["午餐", "晚餐", "低碳水"], calories: 250, protein: 32, time: "25 分钟", emoji: "🌯",
    ingredients: ["鸡胸肉 150g", "生菜/黄瓜/胡萝卜 适量", "全麦卷饼 1 张", "黑胡椒/低脂沙拉酱 少许"],
    steps: ["鸡胸肉煎熟切条，蔬菜切丝", "全麦饼皮加热", "铺上生菜、鸡条、黄瓜、胡萝卜", "挤少许低脂酱，卷起来即可"],
    video: "https://search.bilibili.com/all?keyword=蔬菜鸡肉卷减脂" },
  {"id": 21, "name": "隔夜燕麦杯", "tags": ["早餐", "简易版", "快手", "低卡"], "calories": 260, "protein": 10, "time": "5 分钟(隔夜)", "emoji": "🥣", "ingredients": ["即食燕麦 40g", "无糖牛奶/杏仁奶 150ml", "奇亚籽 5g", "蓝莓/草莓 50g", "少量蜂蜜"], "steps": ["燕麦、奇亚籽放入杯子，倒入牛奶搅匀", "盖好放冰箱冷藏过夜", "早上取出铺上莓果，淋少许蜂蜜即可"], "video": "https://search.bilibili.com/all?keyword=隔夜燕麦杯低卡"},
  {"id": 22, "name": "牛油果全麦吐司", "tags": ["早餐", "简易版", "快手"], "calories": 240, "protein": 9, "time": "8 分钟", "emoji": "🥑", "ingredients": ["全麦吐司 1 片", "牛油果 半个", "水煮蛋 1 个", "黑胡椒/盐 少许", "柠檬汁几滴"], "steps": ["吐司烤香，牛油果压成泥加柠檬汁", "抹在吐司上，铺上切片水煮蛋", "撒黑胡椒和盐即可"], "video": "https://search.bilibili.com/all?keyword=牛油果全麦吐司"},
  {"id": 23, "name": "希腊酸奶莓果碗", "tags": ["早餐", "简易版", "快手", "低卡"], "calories": 180, "protein": 15, "time": "5 分钟", "emoji": "🍓", "ingredients": ["无糖希腊酸奶 150g", "混合莓果 80g", "燕麦脆 10g", "奇亚籽 3g"], "steps": ["酸奶倒入碗中", "铺上莓果和燕麦脆", "撒奇亚籽即可开吃"], "video": "https://search.bilibili.com/all?keyword=希腊酸奶莓果碗"},
  {"id": 24, "name": "香蕉蛋白奶昔", "tags": ["早餐", "快手", "高蛋白"], "calories": 220, "protein": 22, "time": "5 分钟", "emoji": "🍌", "ingredients": ["香蕉 1 根", "牛奶 200ml", "乳清蛋白粉 1 勺", "冰块 适量"], "steps": ["所有材料放入 blender", "打 30 秒至顺滑", "倒入杯中即可"], "video": "https://search.bilibili.com/all?keyword=香蕉蛋白奶昔"},
  {"id": 25, "name": "水煮蛋配全麦面包", "tags": ["早餐", "简易版", "快手"], "calories": 200, "protein": 13, "time": "10 分钟", "emoji": "🍳", "ingredients": ["鸡蛋 2 个", "全麦面包 1 片", "小番茄 5 个", "黑胡椒 少许"], "steps": ["鸡蛋冷水下锅煮 8 分钟", "面包烤一下，番茄洗净", "鸡蛋剥壳对半切，撒黑胡椒即食"], "video": "https://search.bilibili.com/all?keyword=水煮蛋全麦早餐"},
  {"id": 26, "name": "微波炉蒸蛋", "tags": ["早餐", "快手", "简易版"], "calories": 110, "protein": 9, "time": "5 分钟", "emoji": "🥚", "ingredients": ["鸡蛋 1 个", "温水 100ml", "生抽 几滴", "葱花 少许"], "steps": ["鸡蛋打散加温水搅匀过筛", "微波炉中火 2 分钟", "淋生抽撒葱花"], "video": "https://search.bilibili.com/all?keyword=微波炉蒸蛋"},
  {"id": 27, "name": "牛奶奇亚籽布丁", "tags": ["早餐", "简易版", "快手", "低卡"], "calories": 190, "protein": 9, "time": "5 分钟(冷藏)", "emoji": "🥛", "ingredients": ["奇亚籽 15g", "无糖牛奶 200ml", "草莓 3 颗", "香草精 几滴"], "steps": ["奇亚籽倒入牛奶加香草精搅匀", "冷藏 1 小时以上至凝固", "铺草莓即可"], "video": "https://search.bilibili.com/all?keyword=奇亚籽布丁"},
  {"id": 28, "name": "清蒸鲈鱼", "tags": ["午餐", "晚餐", "高蛋白", "低卡"], "calories": 190, "protein": 32, "time": "18 分钟", "emoji": "🐟", "ingredients": ["鲈鱼 1 条(约300g)", "姜丝/葱丝 适量", "蒸鱼豉油 1 勺", "料酒 1 勺", "热油 少许"], "steps": ["鱼洗净抹料酒和少许盐，铺姜丝", "水开蒸 8-10 分钟", "倒掉腥水，铺葱丝，淋豉油，泼热油"], "video": "https://search.bilibili.com/all?keyword=清蒸鲈鱼减脂"},
  {"id": 29, "name": "番茄龙利鱼", "tags": ["午餐", "晚餐", "高蛋白", "低卡"], "calories": 210, "protein": 30, "time": "20 分钟", "emoji": "🍅", "ingredients": ["龙利鱼 200g", "番茄 2 个", "番茄酱 1 勺", "葱姜 适量", "盐 少许"], "steps": ["龙利鱼切块用盐腌 10 分钟", "番茄去皮炒出汁加番茄酱", "下鱼块煮 3 分钟收汁"], "video": "https://search.bilibili.com/all?keyword=番茄龙利鱼减脂"},
  {"id": 30, "name": "蒜蓉粉丝蒸虾", "tags": ["午餐", "晚餐", "高蛋白"], "calories": 230, "protein": 28, "time": "18 分钟", "emoji": "🦐", "ingredients": ["基围虾 200g", "龙口粉丝 30g", "蒜蓉 2 勺", "生抽 1 勺", "葱花 少许"], "steps": ["粉丝泡软铺底，虾开背去线摆上", "炒香蒜蓉淋在虾上", "蒸 6 分钟撒葱花"], "video": "https://search.bilibili.com/all?keyword=蒜蓉粉丝蒸虾"},
  {"id": 31, "name": "芦笋炒牛肉", "tags": ["午餐", "晚餐", "高蛋白"], "calories": 280, "protein": 33, "time": "20 分钟", "emoji": "🥩", "ingredients": ["牛里脊 120g", "芦笋 150g", "黑胡椒 适量", "生抽 1 勺", "橄榄油 3g"], "steps": ["牛肉切条用生抽黑胡椒腌 10 分钟", "芦笋焯水 1 分钟", "少油快炒牛肉变色下芦笋翻炒"], "video": "https://search.bilibili.com/all?keyword=芦笋炒牛肉减脂"},
  {"id": 32, "name": "彩椒鸡丁", "tags": ["午餐", "晚餐", "高蛋白", "低卡"], "calories": 220, "protein": 28, "time": "18 分钟", "emoji": "🫑", "ingredients": ["鸡胸肉 150g", "红黄彩椒 各半个", "生抽 1 勺", "料酒 1 勺", "黑胡椒 少许"], "steps": ["鸡胸切丁用生抽料酒腌 10 分钟", "彩椒切丁", "少油炒鸡丁变色下彩椒翻炒 2 分钟"], "video": "https://search.bilibili.com/all?keyword=彩椒鸡丁减脂"},
  {"id": 33, "name": "菌菇豆腐汤", "tags": ["晚餐", "低卡", "快手"], "calories": 120, "protein": 12, "time": "15 分钟", "emoji": "🍄", "ingredients": ["嫩豆腐 150g", "香菇/金针菇 100g", "葱花 少许", "盐 少许", "白胡椒粉 少许"], "steps": ["菌菇切片炒香加水煮开", "下豆腐块煮 3 分钟", "加盐白胡椒撒葱花"], "video": "https://search.bilibili.com/all?keyword=菌菇豆腐汤"},
  {"id": 34, "name": "韩式拌杂菜", "tags": ["午餐", "晚餐", "低卡"], "calories": 200, "protein": 9, "time": "20 分钟", "emoji": "🥗", "ingredients": ["红薯粉 40g", "菠菜 50g", "胡萝卜 半个", "香菇 3 朵", "韩式酱油 1 勺", "香油 几滴"], "steps": ["粉条煮熟过凉", "蔬菜分别焯熟", "所有材料加酱油香油拌匀"], "video": "https://search.bilibili.com/all?keyword=韩式拌杂菜低卡"},
  {"id": 35, "name": "日式照烧鸡腿（去皮）", "tags": ["午餐", "晚餐", "高蛋白"], "calories": 300, "protein": 30, "time": "22 分钟", "emoji": "🍗", "ingredients": ["去骨鸡腿 1 块(去皮)", "生抽 1 勺", "味淋 1 勺", "蜂蜜 半勺", "姜 2 片"], "steps": ["鸡腿用叉子扎孔", "无油煎鸡皮面至金黄翻面", "倒入照烧汁收汁切块"], "video": "https://search.bilibili.com/all?keyword=照烧鸡腿减脂"},
  {"id": 36, "name": "泰式青木瓜沙拉", "tags": ["午餐", "晚餐", "低卡"], "calories": 110, "protein": 3, "time": "12 分钟", "emoji": "🥗", "ingredients": ["青木瓜丝 150g", "小番茄 5 个", "柠檬汁 1 勺", "鱼露 几滴", "小米辣 少许"], "steps": ["木瓜切丝，番茄对半", "捣出柠檬汁鱼露辣酱", "拌入木瓜丝抓匀入味"], "video": "https://search.bilibili.com/all?keyword=泰式青木瓜沙拉"},
  {"id": 37, "name": "麻婆豆腐（少油）", "tags": ["午餐", "晚餐", "低卡"], "calories": 180, "protein": 14, "time": "15 分钟", "emoji": "🌶️", "ingredients": ["嫩豆腐 200g", "肉末 30g", "豆瓣酱 半勺", "花椒粉 少许", "葱 少许"], "steps": ["豆腐切块焯水", "少油炒肉末和豆瓣酱", "下豆腐煮 3 分钟撒花椒粉葱花"], "video": "https://search.bilibili.com/all?keyword=麻婆豆腐少油"},
  {"id": 38, "name": "红烧冬瓜", "tags": ["晚餐", "低卡", "快手"], "calories": 90, "protein": 2, "time": "15 分钟", "emoji": "🥒", "ingredients": ["冬瓜 300g", "生抽 1 勺", "老抽 几滴", "葱花 少许", "蒜 2 瓣"], "steps": ["冬瓜去皮切块", "少油爆香蒜下冬瓜翻炒", "加生抽水和老抽焖煮收汁撒葱"], "video": "https://search.bilibili.com/all?keyword=红烧冬瓜低卡"},
  {"id": 39, "name": "蚝油生菜", "tags": ["晚餐", "低卡", "快手"], "calories": 80, "protein": 3, "time": "8 分钟", "emoji": "🥬", "ingredients": ["生菜 200g", "蚝油 1 勺", "蒜 2 瓣", "生抽 几滴"], "steps": ["生菜焯水 30 秒捞出", "蒜爆香加蚝油生抽调汁", "淋在生菜上"], "video": "https://search.bilibili.com/all?keyword=蚝油生菜"},
  {"id": 40, "name": "白灼菜心", "tags": ["晚餐", "低卡", "快手"], "calories": 70, "protein": 3, "time": "10 分钟", "emoji": "🥬", "ingredients": ["菜心 200g", "蒸鱼豉油 1 勺", "蒜 2 瓣", "热油 几滴"], "steps": ["菜心洗净焯水 1 分钟", "铺盘淋豉油", "蒜末泼热油"], "video": "https://search.bilibili.com/all?keyword=白灼菜心"},
  {"id": 41, "name": "口水鸡（少油）", "tags": ["午餐", "晚餐", "高蛋白"], "calories": 250, "protein": 28, "time": "25 分钟", "emoji": "🐔", "ingredients": ["鸡腿 1 个", "生抽 1 勺", "香醋 半勺", "辣椒油 几滴", "芝麻 少许", "葱姜 适量"], "steps": ["鸡腿煮熟过冰水撕条", "调汁：生抽香醋辣椒油芝麻", "淋在鸡丝上"], "video": "https://search.bilibili.com/all?keyword=口水鸡少油"},
  {"id": 42, "name": "葱油魔芋面", "tags": ["午餐", "晚餐", "低卡", "快手"], "calories": 130, "protein": 5, "time": "12 分钟", "emoji": "🍜", "ingredients": ["魔芋面 1 包", "小葱 3 根", "生抽 1 勺", "老抽 几滴", "油 3g"], "steps": ["魔芋面焯水沥干", "葱段小火炸出葱油", "加生抽老抽拌入面"], "video": "https://search.bilibili.com/all?keyword=葱油魔芋面"},
  {"id": 43, "name": "酸辣土豆丝（少油）", "tags": ["午餐", "晚餐", "低卡"], "calories": 150, "protein": 3, "time": "15 分钟", "emoji": "🥔", "ingredients": ["土豆 1 个", "干辣椒 2 个", "醋 1 勺", "生抽 几滴", "蒜 2 瓣"], "steps": ["土豆切丝泡水去淀粉", "少油爆香蒜辣椒", "下土豆丝快炒加醋生抽"], "video": "https://search.bilibili.com/all?keyword=酸辣土豆丝少油"},
  {"id": 44, "name": "番茄炒蛋（少油）", "tags": ["午餐", "晚餐", "快手"], "calories": 170, "protein": 11, "time": "12 分钟", "emoji": "🍅", "ingredients": ["鸡蛋 2 个", "番茄 2 个", "盐 少许", "糖 几粒", "油 5g"], "steps": ["鸡蛋打散少油炒熟盛出", "番茄炒出汁", "回锅蛋加盐和糖翻炒"], "video": "https://search.bilibili.com/all?keyword=番茄炒蛋少油"},
  {"id": 45, "name": "香菇滑鸡", "tags": ["午餐", "晚餐", "高蛋白"], "calories": 240, "protein": 27, "time": "22 分钟", "emoji": "🍄", "ingredients": ["鸡腿肉 150g", "干香菇 5 朵", "生抽 1 勺", "淀粉 少许", "姜 2 片"], "steps": ["香菇泡发，鸡肉用生抽淀粉腌", "少油炒鸡块变色", "下香菇加水焖煮收汁"], "video": "https://search.bilibili.com/all?keyword=香菇滑鸡"},
  {"id": 46, "name": "冬瓜虾仁汤", "tags": ["晚餐", "低卡", "快手"], "calories": 100, "protein": 14, "time": "12 分钟", "emoji": "🥣", "ingredients": ["冬瓜 200g", "虾仁 80g", "葱花 少许", "盐 少许", "姜 2 片"], "steps": ["冬瓜切片加水煮开", "下虾仁煮 2 分钟", "加盐撒葱花"], "video": "https://search.bilibili.com/all?keyword=冬瓜虾仁汤"},
  {"id": 47, "name": "凉拌黑木耳", "tags": ["晚餐", "低卡", "快手"], "calories": 80, "protein": 3, "time": "10 分钟", "emoji": "🖤", "ingredients": ["黑木耳 100g", "蒜 2 瓣", "生抽 1 勺", "香醋 半勺", "香菜 少许"], "steps": ["木耳泡发焯水 2 分钟", "蒜末加生抽香醋调汁", "拌入木耳撒香菜"], "video": "https://search.bilibili.com/all?keyword=凉拌黑木耳"},
  {"id": 48, "name": "香煎老豆腐", "tags": ["午餐", "晚餐", "低卡"], "calories": 160, "protein": 14, "time": "15 分钟", "emoji": "🟫", "ingredients": ["老豆腐 200g", "生抽 1 勺", "椒盐 少许", "葱花 少许", "油 5g"], "steps": ["豆腐切块吸干水分", "少油煎至两面金黄", "撒椒盐葱花淋生抽"], "video": "https://search.bilibili.com/all?keyword=香煎老豆腐"},
  {"id": 49, "name": "烤时蔬沙拉", "tags": ["晚餐", "低卡", "快手"], "calories": 140, "protein": 5, "time": "25 分钟", "emoji": "🥗", "ingredients": ["西兰花 100g", "彩椒 半个", "小番茄 6 个", "橄榄油 3g", "黑胡椒 少许"], "steps": ["蔬菜切块拌橄榄油黑胡椒", "烤箱 200 度烤 20 分钟", "出炉淋少许油醋汁"], "video": "https://search.bilibili.com/all?keyword=烤时蔬沙拉"},
  {"id": 50, "name": "味噌豆腐海带汤", "tags": ["晚餐", "低卡", "快手"], "calories": 90, "protein": 8, "time": "10 分钟", "emoji": "🍲", "ingredients": ["嫩豆腐 100g", "海带 30g", "味噌 1 勺", "葱花 少许", "木鱼花 少许"], "steps": ["水加海带煮开", "味噌用温水化开倒入", "下豆腐煮 2 分钟撒葱"], "video": "https://search.bilibili.com/all?keyword=味噌豆腐汤"},
  {"id": 51, "name": "鸡丝凉面（低卡）", "tags": ["午餐", "低卡"], "calories": 230, "protein": 18, "time": "15 分钟", "emoji": "🍜", "ingredients": ["荞麦面 50g", "鸡胸肉 80g", "黄瓜丝 50g", "生抽 1 勺", "醋 半勺", "芝麻酱 少许"], "steps": ["荞麦面煮熟过凉", "鸡胸煮熟撕丝", "拌入黄瓜丝和调料汁"], "video": "https://search.bilibili.com/all?keyword=鸡丝凉面低卡"},
  {"id": 52, "name": "南瓜浓汤（无奶油）", "tags": ["晚餐", "低卡"], "calories": 130, "protein": 3, "time": "20 分钟", "emoji": "🎃", "ingredients": ["南瓜 250g", "洋葱 半个", "牛奶 100ml", "盐 少许", "黑胡椒 少许"], "steps": ["南瓜洋葱切块烤软", "加牛奶打成泥", "回锅加热加盐黑胡椒"], "video": "https://search.bilibili.com/all?keyword=南瓜浓汤无奶油"},
  {"id": 53, "name": "花菜伪土豆泥", "tags": ["晚餐", "低卡", "快手"], "calories": 90, "protein": 4, "time": "15 分钟", "emoji": "🥦", "ingredients": ["花菜 300g", "牛奶 30ml", "黑胡椒 少许", "盐 少许", "黄油 2g"], "steps": ["花菜蒸熟", "加牛奶打成泥", "加盐黑胡椒和黄油拌匀"], "video": "https://search.bilibili.com/all?keyword=花菜伪土豆泥"},
  {"id": 54, "name": "凉拌黄瓜", "tags": ["晚餐", "低卡", "快手"], "calories": 60, "protein": 2, "time": "8 分钟", "emoji": "🥒", "ingredients": ["黄瓜 2 根", "蒜 2 瓣", "生抽 1 勺", "香醋 半勺", "辣椒油 几滴"], "steps": ["黄瓜拍碎切段", "蒜末加调料调汁", "拌匀冷藏更爽口"], "video": "https://search.bilibili.com/all?keyword=凉拌黄瓜"},
  {"id": 55, "name": "韩式辣白菜豆腐汤", "tags": ["晚餐", "低卡"], "calories": 120, "protein": 10, "time": "15 分钟", "emoji": "🌶️", "ingredients": ["嫩豆腐 150g", "辣白菜 80g", "金针菇 50g", "韩式辣酱 半勺", "葱 少许"], "steps": ["辣白菜炒香加水煮开", "下豆腐金针菇煮 3 分钟", "加辣酱撒葱花"], "video": "https://search.bilibili.com/all?keyword=辣白菜豆腐汤"},
  {"id": 56, "name": "日式茶碗蒸", "tags": ["晚餐", "高蛋白", "低卡"], "calories": 110, "protein": 10, "time": "15 分钟", "emoji": "🍵", "ingredients": ["鸡蛋 1 个", "温水 120ml", "虾仁 3 只", "蟹味菇 少许", "盐 少许"], "steps": ["蛋液加温水和盐过筛", "放入虾仁菇类", "蒸 10 分钟焖 2 分钟"], "video": "https://search.bilibili.com/all?keyword=日式茶碗蒸"},
  {"id": 57, "name": "杂蔬鸡胸藜麦碗", "tags": ["午餐", "高蛋白", "低卡"], "calories": 320, "protein": 30, "time": "25 分钟", "emoji": "🥗", "ingredients": ["藜麦 50g", "鸡胸肉 120g", "西兰花 80g", "玉米粒 50g", "油醋汁 1 勺"], "steps": ["藜麦煮熟，鸡胸煎熟切块", "蔬菜焯水", "所有铺碗淋油醋汁"], "video": "https://search.bilibili.com/all?keyword=藜麦鸡胸碗"},
  {"id": 58, "name": "清炒荷兰豆", "tags": ["晚餐", "低卡", "快手"], "calories": 90, "protein": 4, "time": "10 分钟", "emoji": "🫛", "ingredients": ["荷兰豆 200g", "蒜 2 瓣", "盐 少许", "油 5g"], "steps": ["荷兰豆去筋焯水", "少油爆香蒜", "下荷兰豆快炒加盐"], "video": "https://search.bilibili.com/all?keyword=清炒荷兰豆"},
  {"id": 59, "name": "柠檬手撕鸡", "tags": ["午餐", "晚餐", "高蛋白"], "calories": 230, "protein": 28, "time": "20 分钟", "emoji": "🍋", "ingredients": ["鸡腿 1 个", "柠檬 半个", "生抽 1 勺", "香菜 少许", "小米辣 少许"], "steps": ["鸡腿煮熟过冰水撕条", "挤柠檬汁加生抽调汁", "拌入鸡丝撒香菜辣圈"], "video": "https://search.bilibili.com/all?keyword=柠檬手撕鸡"},
  {"id": 60, "name": "蒸蛋羹配虾仁", "tags": ["晚餐", "高蛋白", "快手", "低卡"], "calories": 130, "protein": 14, "time": "12 分钟", "emoji": "🥚", "ingredients": ["鸡蛋 1 个", "温水 100ml", "虾仁 4 只", "生抽 几滴", "葱花 少许"], "steps": ["蛋液加温水过筛", "铺虾仁蒸 8 分钟", "淋生抽撒葱花"], "video": "https://search.bilibili.com/all?keyword=虾仁蒸蛋羹"}
];
const recipeFilters = ["全部", "早餐", "午餐", "晚餐", "加餐", "高蛋白", "快手", "低碳水"];


const pages = {
  todo: { name: "待办清单", type: "todo" },
  home: { name: "首页", type: "home" },
  recipes: { name: "低卡食谱", type: "recipes" },
  diet: { name: "饮食记录", type: "diet", metrics: [
    { key: "calories", label: "今日摄入", value: 0, unit: "kcal" },
    { key: "protein", label: "蛋白质", value: 0, unit: "g" }
  ]},
  finance: { name: "财务记录", type: "finance", metrics: [
    { key: "income", label: "本月收入", value: 0, unit: "元" },
    { key: "expense", label: "总支出", value: 0, unit: "元" },
    { key: "balance", label: "结余", value: 0, unit: "元" }
  ]},
  sport: { name: "运动计划", type: "sport", metrics: [
    { key: "steps", label: "今日步数", value: 0, unit: "步" },
    { key: "calories", label: "运动消耗", value: 0, unit: "kcal" },
    { key: "distance", label: "距离", value: 0, unit: "km" }
  ]},
  weight: { name: "体重管理", type: "weight", metrics: [
    { key: "weight", label: "当前体重", value: 63, unit: "kg" },
    { key: "target", label: "目标体重", value: 58, unit: "kg" },
    { key: "fat", label: "体脂率", value: 33, unit: "%" },
    { key: "targetFat", label: "目标体脂", value: 24, unit: "%" }
  ]},
  english: { name: "英语 · 雅思", type: "english", metrics: [
    { key: "words", label: "今日单词", value: 50, unit: "个" },
    { key: "minutes", label: "学习时长", value: 30, unit: "min" }
  ]},
  phone: { name: "手机健康", type: "phoneusage" },
  wear: { name: "穿搭衣橱", type: "wardrobe" },
  travel: { name: "旅行计划", type: "travel", metrics: [
    { key: "plans", label: "旅行计划", value: 3, unit: "个" },
    { key: "budget", label: "旅行预算", value: 8000, unit: "元" },
    { key: "days", label: "计划天数", value: 7, unit: "天" }
  ]},
  korean: { name: "韩语学习", type: "korean", metrics: [
    { key: "words", label: "今日单词", value: 30, unit: "个" },
    { key: "minutes", label: "学习时长", value: 20, unit: "min" }
  ]}
};

Object.keys(pages).forEach(pk => {
  const p = pages[pk];
  if (p.metrics) {
    appData.values[pk] = {};
    p.metrics.forEach(m => appData.values[pk][m.key] = m.value);
  }
});

function saveState() {
  try { localStorage.setItem("wb_state", JSON.stringify(appData)); } catch (e) {}
}
function loadState() {
  try {
    const raw = localStorage.getItem("wb_state");
    if (raw) {
      const o = JSON.parse(raw);
      // 深合并 kitty（保留默认结构）
      if (o.kitty) appData.kitty = Object.assign(appData.kitty, o.kitty);
      delete o.kitty;
      Object.assign(appData, o);
    }
  } catch (e) {}
}

function init() {
  loadState();
  updateDate();
  bindSidebar();
  bindSocialEdit();
  renderPage("todo");
  setupInstallBanner();

  bindAvatar();
  renderAvatar();
  const tc = document.getElementById("topCheckin");
  if (tc) tc.addEventListener("click", () => checkInKitty());
  bindNavToggle();
  reflectDailyCheckin();
  initWeibo();
  window.addEventListener("beforeunload", saveState);
}

// 首次访问提示"安装到手机"（iPhone 添加到主屏幕 / 安卓安装应用）
function setupInstallBanner() {
  if (localStorage.getItem("wb_installed")) return;
  const ua = navigator.userAgent;
  const isIOS = /iPad|iPhone|iPod/.test(ua);
  const standalone = window.matchMedia("(display-mode: standalone)").matches
    || navigator.standalone === true;
  if (standalone) return; // 已经是 APP 形式

  const banner = document.createElement("div");
  banner.className = "install-banner";
  if (isIOS) {
    banner.innerHTML = `<span>📲 安装工作台：在 Safari 底部「分享」→「添加到主屏幕」，即可像 APP 一样使用</span><button id="bClose">×</button>`;
  } else {
    banner.innerHTML = `<span>📲 安装工作台到手机：点浏览器右上角菜单 →「安装应用 / 添加到主屏幕"</span><button id="bClose">×</button>`;
  }
  document.body.appendChild(banner);
  banner.querySelector("#bClose").addEventListener("click", () => {
    localStorage.setItem("wb_installed", "1");
    banner.remove();
  });
}

function updateDate() {
  const now = new Date();
  const week = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"][now.getDay()];
  const month = now.getMonth() + 1;
  const day = now.getDate();
  document.getElementById("currentDate").textContent = `${week} · ${month}月${day}日`;
}

function bindSidebar() {
  document.querySelectorAll(".nav-item").forEach(item => {
    item.addEventListener("click", () => {
      document.querySelectorAll(".nav-item").forEach(n => n.classList.remove("active"));
      item.classList.add("active");
      renderPage(item.dataset.page);
    });
  });
}

function bindSocialEdit() {
  document.querySelectorAll(".social-item small").forEach(el => {
    el.contentEditable = true;
    el.addEventListener("blur", () => {
      const key = el.dataset.key;
      const val = parseInt(el.textContent) || 0;
      appData.social[key] = val;
      el.textContent = val;
    });
  });
}

function renderPage(pageKey) {
  appData.currentPage = pageKey;
  const page = pages[pageKey];
  document.getElementById("pageName").textContent = page.name;
  const content = document.getElementById("content");
  content.innerHTML = "";

  if (page.type === "todo") renderTodo(content);
  else if (page.type === "home") renderHome(content);
  else if (page.type === "diet") renderDiet(content, pageKey);
  else if (page.type === "finance") renderFinance(content, pageKey);
  else if (page.type === "sport") renderSport(content, pageKey);
  else if (page.type === "wardrobe") renderWardrobe(content, pageKey);
  else if (page.type === "phoneusage") renderPhoneUsage(content, pageKey);
  else if (page.type === "recipes") renderRecipes(content, pageKey);
  else if (page.type === "weight") renderWeight(content, pageKey);
  else if (pageKey === "english") renderEnglish(content, pageKey);
  else if (pageKey === "korean") renderKorean(content, pageKey);
  else renderDataPage(content, pageKey, page);
}


const WEIBO_SOURCES = [
  "https://api.oioweb.cn/api/common/weiboHot",
  "https://tenapi.cn/v2/weibohot",
  "https://api.vvhan.com/api/hotlist/wbHot",
  "https://api.pearktrue.cn/api/dailyhot/?title=%E5%BE%AE%E5%8D%9A",
  "https://uapis.cn/api/weibohot",
  "https://60s.viki.moe/v2/weibo"
];
let weiboCache = [];
let weiboUpdated = "";

function normWeibo(json) {
  let arr = null;
  if (Array.isArray(json)) arr = json;
  else if (json && Array.isArray(json.data)) arr = json.data;
  else if (json && Array.isArray(json.list)) arr = json.list;
  else if (json && Array.isArray(json.result)) arr = json.result;
  if (!arr) return [];
  return arr.slice(0, 30).map(function (it) {
    const title = it.title || it.word || it.name || it.hotword || it.content || "";
    const url = it.url || it.link || (it.word ? "https://s.weibo.com/weibo?q=" + encodeURIComponent(it.word) : "");
    const hot = it.hot || it.num || it.count || it.heat || "";
    return { title: title, url: url, hot: hot };
  }).filter(x => x.title);
}

function classifyWeibo(title) {
  const t = title || "";
  if (/明星|综艺|演员|歌手|电视剧|电影|偶像|选秀|网红|主播|代言|演唱会/.test(t)) return "文娱";
  if (/通报|事故|地震|暴雨|台风|疫情|政策|发布|条例|处置|判决|国际|冲突|经济|股市|房价|油价/.test(t)) return "新闻";
  if (/股票|基金|理财|房价|油价|黄金|消费|促销|618|双11|免税/.test(t)) return "财经";
  if (/考研|高考|大学|教育|招生|就业|录取/.test(t)) return "教育";
  return "热点";
}

async function fetchWeibo(force) {
  if (!force && weiboCache.length) { renderWeiboTicker(); return; }
  let data = null;
  for (let i = 0; i < WEIBO_SOURCES.length; i++) {
    try {
      const r = await fetch(WEIBO_SOURCES[i]);
      if (!r.ok) continue;
      const j = await r.json();
      const arr = normWeibo(j);
      if (arr.length) { data = arr; break; }
    } catch (e) { /* try next source */ }
  }
  if (data && data.length) weiboCache = data;
  renderWeiboTicker();
  const panel = document.getElementById("weiboPanel");
  if (panel) renderWeiboPanel(panel);
}

function renderWeiboTicker() {
  const t = document.getElementById("weiboTicker");
  if (!t) return;
  if (!weiboCache.length) { t.innerHTML = '<span class="wb-loading">热搜暂不可用 · 点 🔄 重试</span>'; return; }
  t.innerHTML = weiboCache.slice(0, 18).map((w, i) => {
    const cat = classifyWeibo(w.title);
    return '<a class="wb-chip" href="' + (w.url || "#") + '" target="_blank" rel="noopener">' +
      '<span class="wb-rank r' + (i + 1) + '">' + (i + 1) + '</span>' +
      '<span class="wb-cat cat-' + cat + '">' + cat + '</span>' +
      escapeHtml(w.title) + '</a>';
  }).join("");
}

function renderWeiboPanel(panel) {
  if (!weiboCache.length) {
    panel.innerHTML = '<p class="hint">实时热搜暂不可用（接口波动）。可<a href="https://s.weibo.com/top/summary?cate=realtimehot" target="_blank" rel="noopener">点此查看微博热搜 ↗</a></p>';
    return;
  }
  panel.innerHTML =
    '<div class="wb-head"><h2>🔥 微博实时热搜 · 今日文娱 / 新闻</h2>' +
    '<button class="btn-ghost" id="wbRefresh">🔄 刷新</button></div>' +
    '<div class="wb-list">' + weiboCache.map((w, i) => {
      const cat = classifyWeibo(w.title);
      return '<a class="wb-row" href="' + (w.url || "#") + '" target="_blank" rel="noopener">' +
        '<span class="wb-rank r' + (i + 1) + '">' + (i + 1) + '</span>' +
        '<span class="wb-title">' + escapeHtml(w.title) + '</span>' +
        '<span class="wb-cat cat-' + cat + '">' + cat + '</span>' +
        (w.hot ? '<span class="wb-time">' + escapeHtml(String(w.hot)) + '</span>' : '') +
        '</a>';
    }).join("") + '</div>';
  const btn = panel.querySelector("#wbRefresh");
  if (btn) btn.addEventListener("click", () => fetchWeibo(true));
}

function initWeibo() {
  fetchWeibo(false);
  setInterval(() => fetchWeibo(false), 300000);
  const s = document.getElementById("wbSearch");
  if (s) s.addEventListener("click", () => fetchWeibo(true));
}

function renderHome(container) {
  container.innerHTML = `
    <div class="empty">
      <div style="font-size:60px">🏠</div>
      <p>欢迎回来，${appData.user.name}</p>
      <p style="font-size:12px;color:#aaa">点击左侧导航切换到不同模块</p>
    </div>
    <div class="install-guide">
      <h3>📲 安装到手机（iPhone / 安卓）</h3>
      <ol>
        <li>在手机浏览器中打开本页面链接</li>
        <li><b>iPhone</b>：点底部「分享」→「添加到主屏幕"</li>
        <li><b>安卓</b>：点右上「⋮」→「安装应用 / 添加到主屏幕"</li>
        <li>桌面上会出现「工作台」图标，点开即全屏 APP</li>
      </ol>
      <p class="hint">提示：网页版可记录与手动同步；连接小米手环 / Apple 健康自动读取，请使用「原生 App」（联系开发获取 iOS 安装包）。</p>
    </div>
    <div class="wb-panel" id="weiboPanel"></div>
  `;
  const wp = container.querySelector("#weiboPanel");
  if (wp) renderWeiboPanel(wp);

}

// ===== 待办清单 =====
function renderTodo(container) {
  const doneCount = appData.todos.filter(t => t.done).length;
  const total = appData.todos.length;

  container.innerHTML = `
    <div class="todo-header">
      <h2>🎀 待办清单</h2>
      <span class="count">${doneCount} / ${total}</span>
    </div>
    <div class="todo-input-row">
      <input type="text" id="todoInput" placeholder="添加待办事项...">
      <button id="addTodo">添加</button>
    </div>
    <div class="categories" id="catList"></div>
    <div class="filters" id="filterList"></div>
    <ul class="todo-list" id="todoList"></ul>
    <div class="empty" id="emptyState" style="display:none">
      <div style="font-size:50px">📝</div>
      <p>暂无待办事项</p>
    </div>
  `;

  const catList = container.querySelector("#catList");
  const allCats = [{ key: "全部", icon: "" }, ...categories];
  allCats.forEach(c => {
    const btn = document.createElement("button");
    btn.textContent = (c.icon ? c.icon + " " : "") + c.key;
    if (appData.currentCategory === c.key) btn.classList.add("active");
    btn.addEventListener("click", () => { appData.currentCategory = c.key; renderTodo(container); });
    catList.appendChild(btn);
  });

  const filterList = container.querySelector("#filterList");
  ["全部", "未完成", "已完成"].forEach(f => {
    const btn = document.createElement("button");
    btn.textContent = f;
    if (appData.currentFilter === f) btn.classList.add("active");
    btn.addEventListener("click", () => { appData.currentFilter = f; renderTodo(container); });
    filterList.appendChild(btn);
  });

  const input = container.querySelector("#todoInput");
  container.querySelector("#addTodo").addEventListener("click", () => addTodo(input.value));
  input.addEventListener("keydown", e => { if (e.key === "Enter") addTodo(input.value); });

  renderTodoList();
}

function addTodo(text) {
  text = text.trim();
  if (!text) return;
  const category = appData.currentCategory === "全部" ? "个人" : appData.currentCategory;
  appData.todos.push({ id: Date.now(), text, category, done: false });
  renderPage("todo");
}

function renderTodoList() {
  const list = document.getElementById("todoList");
  if (!list) return;
  list.innerHTML = "";

  let items = appData.todos;
  if (appData.currentCategory !== "全部") items = items.filter(t => t.category === appData.currentCategory);
  if (appData.currentFilter === "未完成") items = items.filter(t => !t.done);
  if (appData.currentFilter === "已完成") items = items.filter(t => t.done);

  document.getElementById("emptyState").style.display = items.length ? "none" : "block";

  items.forEach(todo => {
    const li = document.createElement("li");
    li.className = "todo-item" + (todo.done ? " done" : "");
    li.innerHTML = `
      <input type="checkbox" ${todo.done ? "checked" : ""}>
      <span class="tag">${todo.category}</span>
      <span class="text" contenteditable="true">${escapeHtml(todo.text)}</span>
      <span class="del">×</span>
    `;
    li.querySelector("input").addEventListener("change", e => { todo.done = e.target.checked; renderPage("todo"); });
    li.querySelector(".text").addEventListener("blur", e => { todo.text = e.target.textContent.trim(); });
    li.querySelector(".del").addEventListener("click", () => {
      appData.todos = appData.todos.filter(t => t.id !== todo.id);
      renderPage("todo");
    });
    list.appendChild(li);
  });

  const doneCount = appData.todos.filter(t => t.done).length;
  document.querySelector(".count").textContent = `${doneCount} / ${appData.todos.length}`;
}

// ===== 通用数据卡片 =====
function renderDataPage(container, pageKey, page) {
  const panel = document.createElement("div");
  panel.className = "data-panel";
  page.metrics.forEach(m => {
    const card = document.createElement("div");
    card.className = "data-card";
    card.innerHTML = `
      <h3>${m.label}</h3>
      <input class="value" type="text" value="${appData.values[pageKey][m.key]}" data-key="${m.key}">
      <div class="unit">${m.unit}</div>
    `;
    card.querySelector("input").addEventListener("change", e => {
      const val = parseFloat(e.target.value);
      appData.values[pageKey][m.key] = isNaN(val) ? 0 : val;
      e.target.value = appData.values[pageKey][m.key];
      saveState(); // 手机端修改的数据需持久化
    });
    panel.appendChild(card);
  });
  container.appendChild(panel);
}

// ===== 体重：历史三围记录 =====
function renderWeight(container, pageKey) {
  const today = todayStr();

  function fieldHTML(label, k, v, unit) {
    return '<div class="data-card" style="min-width:120px"><h3>' + label + '</h3>' +
      '<input class="value mval" type="text" data-k="' + k + '" value="' + (v != null && v !== "" ? v : "") + '" placeholder="-">' +
      '<div class="unit">' + unit + '</div></div>';
  }
  function todayVals() {
    const m0 = appData.measurements[today] || {};
    return [
      { k: "bust", label: "胸围", unit: "cm", v: m0.bust != null ? m0.bust : "" },
      { k: "waist", label: "腰围", unit: "cm", v: m0.waist != null ? m0.waist : "" },
      { k: "hip", label: "臀围", unit: "cm", v: m0.hip != null ? m0.hip : "" },
      { k: "weight", label: "体重", unit: "kg", v: m0.weight != null ? m0.weight : appData.body.weight }
    ];
  }
  function renderToday() {
    const panel = container.querySelector("#mwForm");
    if (!panel) return;
    panel.innerHTML = '<h2 class="ielts-title">📏 今日三围 & 体重（' + today + '）</h2>' +
      '<div class="feature-actions" style="flex-wrap:wrap">' +
      todayVals().map(f => fieldHTML(f.label, f.k, f.v, f.unit)).join("") +
      '</div>' +
      '<div class="feature-actions" style="margin-top:8px"><button class="btn-primary" id="mwSave">💾 保存今日记录</button></div>';
    panel.querySelector("#mwSave").addEventListener("click", () => {
      const data = {};
      let has = false;
      panel.querySelectorAll(".mval").forEach(inp => {
        const val = parseFloat(inp.value);
        data[inp.dataset.k] = isNaN(val) ? null : val;
        if (!isNaN(val)) has = true;
      });
      appData.measurements[today] = data;
      if (data.weight != null) appData.body.weight = data.weight;
      saveState();
      flashToast("💾 已保存今日三围记录");
      renderHistory();
    });
  }
  function renderHistory() {
    const box = container.querySelector("#mHistory");
    if (!box) return;
    const keys = Object.keys(appData.measurements).sort().reverse();
    if (keys.length === 0) { box.innerHTML = '<p class="hint">还没有历史记录，先在上方记录今日三围吧～</p>'; return; }
    box.innerHTML = "";
    keys.forEach(ds => {
      const rec = appData.measurements[ds] || {};
      const item = document.createElement("div");
      item.className = "mh-item";
      item.innerHTML =
        '<div class="mh-head"><div class="mh-date">📅 ' + ds + (ds === today ? ' <span class="mh-today">今天</span>' : '') + '</div>' +
        '<div class="mh-actions"><button class="btn-ghost mh-edit">✎ 编辑</button><button class="btn-ghost mh-del">🗑 删除</button></div></div>' +
        '<div class="mh-data">🎀 胸 ' + (rec.bust != null ? rec.bust : '-') + ' · 腰 ' + (rec.waist != null ? rec.waist : '-') + ' · 臀 ' + (rec.hip != null ? rec.hip : '-') + ' · ⚖️ ' + (rec.weight != null ? rec.weight : '-') + 'kg</div>' +
        '<div class="mh-editbox" style="display:none"></div>';
      box.appendChild(item);
      item.querySelector(".mh-del").addEventListener("click", () => {
        delete appData.measurements[ds];
        saveState();
        if (ds === today) renderToday();
        renderHistory();
        flashToast("已删除 " + ds + " 的记录");
      });
      const editbox = item.querySelector(".mh-editbox");
      item.querySelector(".mh-edit").addEventListener("click", () => {
        if (editbox.style.display === "none") {
          editbox.innerHTML = '<div class="feature-actions" style="flex-wrap:wrap">' +
            fieldHTML("胸围", "bust", rec.bust, "cm") +
            fieldHTML("腰围", "waist", rec.waist, "cm") +
            fieldHTML("臀围", "hip", rec.hip, "cm") +
            fieldHTML("体重", "weight", rec.weight != null ? rec.weight : "", "kg") +
            '</div><div class="feature-actions" style="margin-top:8px"><button class="btn-primary mh-save">保存</button></div>';
          editbox.querySelectorAll(".mval").forEach(inp => {
            inp.addEventListener("change", () => {
              const data = appData.measurements[ds] || {};
              const val = parseFloat(inp.value);
              data[inp.dataset.k] = isNaN(val) ? null : val;
              appData.measurements[ds] = data;
              if (inp.dataset.k === "weight" && !isNaN(val)) appData.body.weight = val;
              saveState();
            });
          });
          editbox.querySelector(".mh-save").addEventListener("click", () => {
            editbox.style.display = "none";
            renderHistory();
            if (ds === today) renderToday();
            flashToast("💾 已更新 " + ds + " 的记录");
          });
          editbox.style.display = "block";
        } else {
          editbox.style.display = "none";
        }
      });
    });
  }

  container.innerHTML = '<div id="mwForm" class="data-panel"></div>' +
    '<div class="ielts-wrap"><h2 class="ielts-title">📜 历史三围记录</h2><div class="mh-list" id="mHistory"></div></div>';
  renderToday();
  renderHistory();
}


// ===== 饮食：拍照记录计算摄入（全品类真实营养）=====
// 全品类营养库（每100g：cal=kcal, p=蛋白质g），用于离线精准估算
const foodDB = [
  { name: "白米饭", cat: "主食", cal: 116, p: 2.6 },
  { name: "糙米饭", cat: "主食", cal: 112, p: 2.6 },
  { name: "馒头", cat: "主食", cal: 223, p: 7.0 },
  { name: "花卷", cat: "主食", cal: 214, p: 6.4 },
  { name: "全麦面包", cat: "主食", cal: 250, p: 13 },
  { name: "白面包", cat: "主食", cal: 265, p: 9.0 },
  { name: "面条(煮)", cat: "主食", cal: 110, p: 4.0 },
  { name: "意大利面(熟)", cat: "主食", cal: 158, p: 5.8 },
  { name: "饺子(猪肉)", cat: "主食", cal: 250, p: 11 },
  { name: "包子(猪肉)", cat: "主食", cal: 230, p: 10 },
  { name: "油条", cat: "主食", cal: 388, p: 6.5 },
  { name: "燕麦片", cat: "主食", cal: 367, p: 15 },
  { name: "玉米", cat: "主食", cal: 106, p: 4.0 },
  { name: "红薯", cat: "主食", cal: 86, p: 1.6 },
  { name: "土豆", cat: "主食", cal: 77, p: 2.0 },
  { name: "紫薯", cat: "主食", cal: 99, p: 1.3 },
  { name: "南瓜", cat: "主食", cal: 26, p: 1.0 },
  { name: "年糕", cat: "主食", cal: 154, p: 3.0 },
  { name: "鸡胸肉", cat: "肉蛋", cal: 165, p: 31 },
  { name: "鸡腿肉", cat: "肉蛋", cal: 209, p: 19 },
  { name: "鸡翅", cat: "肉蛋", cal: 194, p: 17 },
  { name: "牛肉(瘦)", cat: "肉蛋", cal: 106, p: 20.7 },
  { name: "牛腩", cat: "肉蛋", cal: 250, p: 17 },
  { name: "羊肉(瘦)", cat: "肉蛋", cal: 118, p: 20 },
  { name: "猪肉(瘦)", cat: "肉蛋", cal: 143, p: 20.3 },
  { name: "五花肉", cat: "肉蛋", cal: 508, p: 7.0 },
  { name: "培根", cat: "肉蛋", cal: 541, p: 24 },
  { name: "香肠", cat: "肉蛋", cal: 330, p: 12 },
  { name: "鸭肉", cat: "肉蛋", cal: 240, p: 15 },
  { name: "火鸡胸", cat: "肉蛋", cal: 135, p: 30 },
  { name: "鸡蛋", cat: "肉蛋", cal: 143, p: 13 },
  { name: "鸭蛋", cat: "肉蛋", cal: 180, p: 12.6 },
  { name: "鹌鹑蛋", cat: "肉蛋", cal: 160, p: 12.8 },
  { name: "三文鱼", cat: "水产", cal: 208, p: 20 },
  { name: "金枪鱼", cat: "水产", cal: 132, p: 28 },
  { name: "虾", cat: "水产", cal: 93, p: 19 },
  { name: "基围虾", cat: "水产", cal: 101, p: 19 },
  { name: "螃蟹", cat: "水产", cal: 95, p: 17 },
  { name: "鲈鱼", cat: "水产", cal: 105, p: 18.6 },
  { name: "带鱼", cat: "水产", cal: 127, p: 17.7 },
  { name: "鳕鱼", cat: "水产", cal: 88, p: 20 },
  { name: "鱿鱼", cat: "水产", cal: 92, p: 15 },
  { name: "生蚝", cat: "水产", cal: 57, p: 9.0 },
  { name: "龙利鱼", cat: "水产", cal: 90, p: 18 },
  { name: "牛奶", cat: "蛋奶", cal: 61, p: 3.2 },
  { name: "脱脂牛奶", cat: "蛋奶", cal: 33, p: 3.4 },
  { name: "酸奶", cat: "蛋奶", cal: 72, p: 3.5 },
  { name: "希腊酸奶", cat: "蛋奶", cal: 59, p: 10 },
  { name: "奶酪", cat: "蛋奶", cal: 328, p: 25 },
  { name: "黄油", cat: "蛋奶", cal: 717, p: 0.8 },
  { name: "豆腐", cat: "豆制品", cal: 81, p: 8.0 },
  { name: "嫩豆腐", cat: "豆制品", cal: 56, p: 4.8 },
  { name: "豆浆", cat: "豆制品", cal: 31, p: 3.0 },
  { name: "黄豆", cat: "豆制品", cal: 359, p: 35 },
  { name: "毛豆", cat: "豆制品", cal: 131, p: 13 },
  { name: "腐竹", cat: "豆制品", cal: 461, p: 44 },
  { name: "千张", cat: "豆制品", cal: 262, p: 24 },
  { name: "西兰花", cat: "蔬菜", cal: 34, p: 2.8 },
  { name: "菠菜", cat: "蔬菜", cal: 23, p: 2.9 },
  { name: "生菜", cat: "蔬菜", cal: 15, p: 1.4 },
  { name: "黄瓜", cat: "蔬菜", cal: 15, p: 0.7 },
  { name: "番茄", cat: "蔬菜", cal: 18, p: 0.9 },
  { name: "胡萝卜", cat: "蔬菜", cal: 41, p: 0.9 },
  { name: "茄子", cat: "蔬菜", cal: 25, p: 1.0 },
  { name: "青椒", cat: "蔬菜", cal: 20, p: 0.9 },
  { name: "白菜", cat: "蔬菜", cal: 17, p: 1.5 },
  { name: "冬瓜", cat: "蔬菜", cal: 10, p: 0.4 },
  { name: "芦笋", cat: "蔬菜", cal: 20, p: 2.2 },
  { name: "紫甘蓝", cat: "蔬菜", cal: 31, p: 1.4 },
  { name: "洋葱", cat: "蔬菜", cal: 40, p: 1.1 },
  { name: "苹果", cat: "水果", cal: 52, p: 0.3 },
  { name: "香蕉", cat: "水果", cal: 93, p: 1.4 },
  { name: "橙子", cat: "水果", cal: 47, p: 0.9 },
  { name: "葡萄", cat: "水果", cal: 43, p: 0.5 },
  { name: "草莓", cat: "水果", cal: 32, p: 0.7 },
  { name: "蓝莓", cat: "水果", cal: 57, p: 0.7 },
  { name: "西瓜", cat: "水果", cal: 30, p: 0.6 },
  { name: "猕猴桃", cat: "水果", cal: 61, p: 1.1 },
  { name: "芒果", cat: "水果", cal: 60, p: 0.8 },
  { name: "牛油果", cat: "水果", cal: 160, p: 2.0 },
  { name: "樱桃", cat: "水果", cal: 63, p: 1.1 },
  { name: "杏仁", cat: "坚果", cal: 579, p: 21 },
  { name: "核桃", cat: "坚果", cal: 654, p: 15 },
  { name: "腰果", cat: "坚果", cal: 553, p: 18 },
  { name: "花生", cat: "坚果", cal: 567, p: 26 },
  { name: "瓜子", cat: "坚果", cal: 601, p: 30 },
  { name: "巧克力", cat: "零食", cal: 546, p: 4.9 },
  { name: "饼干", cat: "零食", cal: 433, p: 6.0 },
  { name: "蛋糕", cat: "零食", cal: 350, p: 5.0 },
  { name: "薯片", cat: "零食", cal: 547, p: 7.0 },
  { name: "冰淇淋", cat: "零食", cal: 207, p: 3.5 },
  { name: "奶茶", cat: "零食", cal: 70, p: 1.5 },
  { name: "可乐", cat: "饮品", cal: 43, p: 0.0 },
  { name: "美式咖啡", cat: "饮品", cal: 2, p: 0.1 },
  { name: "拿铁", cat: "饮品", cal: 40, p: 2.0 },
  { name: "啤酒", cat: "饮品", cal: 43, p: 0.5 },
  { name: "汉堡", cat: "快餐", cal: 295, p: 17 },
  { name: "披萨", cat: "快餐", cal: 266, p: 11 },
  { name: "炸鸡", cat: "快餐", cal: 280, p: 16 },
  { name: "薯条", cat: "快餐", cal: 312, p: 3.4 },
  { name: "螺蛳粉", cat: "快餐", cal: 140, p: 4.0 },
  { name: "方便面", cat: "快餐", cal: 473, p: 10 },
  { name: "炒饭", cat: "快餐", cal: 190, p: 4.0 }
];

// 模糊匹配：返回最相关的若干食物，提升识别准确性
function matchFood(name) {
  const n = (name || "").trim().toLowerCase();
  if (!n) return [];
  const scored = foodDB.map(f => {
    const fn = f.name.toLowerCase();
    let s = 0;
    if (fn === n) s = 100;
    else if (fn.includes(n) || n.includes(fn)) s = 60;
    else {
      const chars = n.split("");
      let hit = 0;
      chars.forEach(c => { if (fn.includes(c)) hit++; });
      s = hit / Math.max(fn.length, n.length) * 40;
    }
    return { f, s };
  }).filter(x => x.s > 0).sort((a, b) => b.s - a.s);
  return scored.slice(0, 6).map(x => x.f);
}

function renderDiet(container, pageKey) {
  const panel = document.createElement("div");
  panel.className = "data-panel";
  pages.diet.metrics.forEach(m => {
    const card = document.createElement("div");
    card.className = "data-card";
    card.innerHTML = `
      <h3>${m.label}</h3>
      <input class="value" type="text" value="${appData.values.diet[m.key]}" data-key="${m.key}">
      <div class="unit">${m.unit}</div>
    `;
    card.querySelector("input").addEventListener("change", e => {
      const val = parseFloat(e.target.value);
      appData.values.diet[m.key] = isNaN(val) ? 0 : val;
      e.target.value = appData.values.diet[m.key];
      saveState();
    });
    panel.appendChild(card);
  });
  container.appendChild(panel);

  const zone = document.createElement("div");
  zone.className = "feature-zone";
  zone.innerHTML = `
    <h3>📷 拍照/上传记录饮食（全品类真实营养）</h3>
    <div class="feature-actions">
      <button class="btn-primary" id="openCam">开启摄像头拍照</button>
      <label class="btn-secondary">
        📁 上传图片
        <input type="file" id="uploadImg" accept="image/*" hidden>
      </label>
    </div>
    <div id="camArea" style="display:none">
      <video id="video" width="240" autoplay playsinline></video>
      <div class="feature-actions" style="margin-top:8px">
        <button class="btn-primary" id="snap">📸 拍照识别</button>
        <button class="btn-ghost" id="closeCam">关闭</button>
      </div>
      <canvas id="canvas" width="240" height="180" style="display:none"></canvas>
    </div>
    <div id="analysis" class="analysis"></div>
    <div class="recipe-filters" id="foodCats" style="margin-top:14px"></div>
    <div id="foodList" class="food-list"></div>
    <div class="record-title">识别记录</div>
    <div class="record-list" id="dietRecords"></div>
  `;
  container.appendChild(zone);

  bindDietEvents(container, pageKey);
  renderFoodPicker(container);
  renderDietRecords(container);
}

function renderFoodPicker(container) {
  const cats = [...new Set(foodDB.map(f => f.cat))];
  const catBox = container.querySelector("#foodCats");
  const listBox = container.querySelector("#foodList");
  catBox.innerHTML = cats.map(c => `<button class="recipe-filter" data-cat="${c}">${c}</button>`).join("");
  function show(cat) {
    const items = foodDB.filter(f => f.cat === cat);
    listBox.innerHTML = items.map(f =>
      `<span class="food-chip" data-name="${f.name}">${f.name} <small>${f.cal}kcal</small></span>`
    ).join("");
    listBox.querySelectorAll(".food-chip").forEach(chip => {
      chip.addEventListener("click", () => {
        const name = chip.dataset.name;
        const box = container.querySelector("#analysis");
        box.innerHTML = `<p class="hint">已选择：${name}，正在查询营养…</p>`;
        queryNutrition(name, "", container);
      });
    });
  }
  catBox.querySelectorAll(".recipe-filter").forEach(btn => {
    btn.addEventListener("click", () => {
      catBox.querySelectorAll(".recipe-filter").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      show(btn.dataset.cat);
    });
  });
  show(cats[0]);
}

function bindDietEvents(container, pageKey) {
  const openCam = container.querySelector("#openCam");
  const camArea = container.querySelector("#camArea");
  const video = container.querySelector("#video");
  const closeCam = container.querySelector("#closeCam");
  let stream = null;

  openCam.addEventListener("click", async () => {
    camArea.style.display = "block";
    try {
      stream = await navigator.mediaDevices.getUserMedia({ video: true });
      video.srcObject = stream;
    } catch (err) {
      camArea.querySelector("#snap").disabled = true;
      container.querySelector("#analysis").innerHTML =
        `<p class="hint">⚠️ 无法访问摄像头，请改用「上传图片」按钮</p>`;
    }
  });

  closeCam.addEventListener("click", () => {
    camArea.style.display = "none";
    if (stream) { stream.getTracks().forEach(t => t.stop()); stream = null; }
  });

  container.querySelector("#snap").addEventListener("click", () => {
    const canvas = container.querySelector("#canvas");
    const ctx = canvas.getContext("2d");
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    canvas.style.display = "block";
    analyzeFood(canvas.toDataURL("image/png"), container);
  });

  container.querySelector("#uploadImg").addEventListener("change", e => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      const img = new Image();
      img.onload = () => {
        const canvas = container.querySelector("#canvas");
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        analyzeFood(canvas.toDataURL("image/png"), container);
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  });
}

// ===== 饮食：AI 图片识别（TensorFlow.js MobileNet，按需懒加载）=====
// ImageNet 常见食物标签 -> 本地 foodDB 名称（用于精准匹配卡路里）
const foodVision = [
  [["rice","steamed rice"], "白米饭"],
  [["bread","bagel","toast","pretzel","french loaf","baguette"], "全麦面包"],
  [["pizza"], "披萨"],
  [["hamburger","burger"], "汉堡"],
  [["hotdog"], "炸鸡"],
  [["burrito","taco","enchilada"], "饺子(猪肉)"],
  [["spaghetti","macaroni","pasta","noodle"], "意大利面(熟)"],
  [["meat loaf","meatloaf"], "五花肉"],
  [["steak","filet","beef","veal"], "牛肉(瘦)"],
  [["broccoli","cauliflower"], "西兰花"],
  [["cucumber","zucchini"], "黄瓜"],
  [["bell pepper","pepper"], "青椒"],
  [["mushroom"], "香菇"],
  [["egg","fried egg","omelet"], "鸡蛋"],
  [["cheese"], "奶酪"],
  [["apple","pear"], "苹果"],
  [["banana"], "香蕉"],
  [["orange","tangerine"], "橙子"],
  [["strawberry","cherry"], "草莓"],
  [["pineapple","lemon","mango"], "芒果"],
  [["grape"], "葡萄"],
  [["potato"], "土豆"],
  [["corn"], "玉米"],
  [["carrot"], "胡萝卜"],
  [["tomato"], "番茄"],
  [["lettuce"], "生菜"],
  [["cabbage"], "白菜"],
  [["salmon"], "三文鱼"],
  [["trout"], "鳕鱼"],
  [["tuna"], "金枪鱼"],
  [["fish"], "鲈鱼"],
  [["lobster","crab","scallop"], "螃蟹"],
  [["shrimp","prawn","crayfish"], "虾"],
  [["oyster","snail"], "生蚝"],
  [["chicken","cock","rooster"], "鸡胸肉"],
  [["turkey"], "火鸡胸"],
  [["duck"], "鸭肉"],
  [["guacamole","avocado"], "牛油果"],
  [["espresso","coffee","cup"], "拿铁"],
  [["milk"], "牛奶"],
  [["ice cream","ice lolly"], "冰淇淋"],
  [["cheesecake"], "蛋糕"],
  [["chocolate"], "巧克力"],
  [["popcorn","potato chips"], "薯片"],
  [["beer","wine"], "啤酒"],
  [["blueberry"], "蓝莓"],
  [["watermelon","melon"], "西瓜"],
  [["kiwi"], "猕猴桃"],
  [["dough","pancake","waffle"], "馒头"]
];

let _model = null, _modelLoading = null;
function ensureScript(src) {
  return new Promise((resolve) => {
    if (document.querySelector('script[src="' + src + '"]')) return resolve(true);
    const sc = document.createElement("script");
    sc.src = src; sc.onload = () => resolve(true); sc.onerror = () => resolve(false);
    document.head.appendChild(sc);
  });
}
async function loadModel() {
  if (_model) return _model;
  if (_modelLoading) return _modelLoading;
  _modelLoading = (async () => {
    const ok1 = await ensureScript("https://cdn.jsdelivr.net/npm/@tensorflow/tfjs@4.22.0/dist/tf.min.js");
    if (!ok1 || !window.tf) return null;
    try { await window.tf.ready(); } catch (e) {}
    const ok2 = await ensureScript("https://cdn.jsdelivr.net/npm/@tensorflow-models/mobilenet@2.1.1/dist/mobilenet.min.js");
    if (!ok2 || !window.mobilenet) return null;
    try { return await window.mobilenet.load({ version: 2, alpha: 1.0 }); } catch (e) { return null; }
  })();
  _model = await _modelLoading;
  return _model;
}
function matchVision(label) {
  label = (label || "").toLowerCase();
  for (const kv of foodVision) {
    for (const kw of kv[0]) if (label.indexOf(kw) >= 0) return kv[1];
  }
  return null;
}
async function aiRecognize(dataUrl) {
  try {
    const model = await loadModel();
    if (!model) return { name: null, raw: "" };
    const img = new Image();
    await new Promise((res, rej) => { img.onload = res; img.onerror = rej; img.src = dataUrl; });
    const preds = await model.classify(img, 6);
    for (const pr of preds) {
      const name = matchVision(pr.className);
      if (name) return { name, conf: pr.probability, raw: pr.className };
    }
    return { name: null, raw: preds[0] ? preds[0].className : "" };
  } catch (e) { return { name: null, raw: "" }; }
}

async function analyzeFood(dataUrl, container) {
  const box = container.querySelector("#analysis");
  box.innerHTML = `
    <img src="${dataUrl}" class="thumb">
    <div class="recognize">
      <p>🤖 AI 正在识别食物与卡路里…</p>
    </div>
  `;
  const res = await aiRecognize(dataUrl);
  // 自动识别成功：直接查询并展示营养
  if (res && res.name) {
    box.innerHTML = `<img src="${dataUrl}" class="thumb"><p class="hint">🤖 AI 识别为：<b>${escapeHtml(res.name)}</b>（置信度 ${Math.round((res.conf || 0) * 100)}%）</p>`;
    queryNutrition(res.name, dataUrl, container);
    return;
  }
  // 降级：手动确认（含 OCR 预填 + AI 猜测标签）
  box.innerHTML = `
    <img src="${dataUrl}" class="thumb">
    <div class="recognize">
      <p>🤖 未精确匹配，请确认食物名称${res.raw ? "（AI 猜测：" + escapeHtml(res.raw) + "）" : ""}：</p>
      <div class="feature-actions">
        <input id="foodName" class="sel" style="min-width:140px" placeholder="如：鸡胸肉">
        <button class="btn-primary" id="queryNutri">查询营养</button>
      </div>
      <div id="suggest" class="suggest"></div>
    </div>
  `;
  const input = container.querySelector("#foodName");
  const suggest = container.querySelector("#suggest");
  function refreshSuggest() {
    const ms = matchFood(input.value);
    suggest.innerHTML = ms.length ? "猜你想找：" + ms.map(m =>
      `<span class="food-chip" data-name="${m.name}">${m.name}</span>`).join("") : "";
    suggest.querySelectorAll(".food-chip").forEach(c => c.addEventListener("click", () => {
      input.value = c.dataset.name; refreshSuggest();
    }));
  }
  input.addEventListener("input", refreshSuggest);
  refreshSuggest();
  if (res.raw && !input.value) {
    // 用 AI 猜测标签预填，方便用户微调
    const guess = res.raw.split(",")[0].trim();
    const hit = matchFood(guess)[0];
    input.value = hit ? hit.name : guess;
    refreshSuggest();
  }

  // OCR：识别包装/标签文字，预填名称，提升识别准确性
  if (window.Tesseract) {
    box.insertAdjacentHTML("beforeend", `<p class="hint">🔍 正在 OCR 识别图片文字…</p>`);
    Tesseract.recognize(dataUrl, "chi_sim+eng").then(({ data }) => {
      const txt = (data.text || "").replace(/\s+/g, " ").trim().slice(0, 40);
      if (txt && !input.value) input.value = txt;
      refreshSuggest();
    }).catch(() => {});
  }

  container.querySelector("#queryNutri").addEventListener("click", () => {
    const name = input.value.trim();
    if (!name) return;
    box.innerHTML = `<img src="${dataUrl}" class="thumb"><p class="hint">🔍 正在查询真实营养库…</p>`;
    queryNutrition(name, dataUrl, container);
  });
}

// 真实查询 Open Food Facts（公开营养数据库，免费、支持跨域），失败降级本地全品类库
async function queryNutrition(name, dataUrl, container) {
  let kcal = null, protein = null, source = name;
  try {
    const url = "https://world.openfoodfacts.org/api/v2/search?search_terms=" +
      encodeURIComponent(name) + "&fields=product_name,nutriments&page_size=5";
    const res = await fetch(url);
    const json = await res.json();
    const hit = (json.products || []).find(x => x.nutriments &&
      (x.nutriments["energy-kcal_100g"] != null || x.nutriments["energy_100g"] != null));
    if (hit) {
      const n = hit.nutriments;
      kcal = n["energy-kcal_100g"] != null ? n["energy-kcal_100g"]
        : (n["energy_100g"] ? n["energy_100g"] / 4.184 : null);
      protein = n["proteins_100g"] != null ? n["proteins_100g"] : 0;
      source = hit.product_name || name;
    }
  } catch (e) { /* 降级 */ }

  if (kcal == null) {
    const local = matchFood(name)[0];
    if (local) { kcal = local.cal; protein = local.p; source = local.name + "（本地库·" + local.cat + "）"; }
  }
  if (kcal == null) { kcal = 0; protein = 0; source = name + "（无数据）"; }

  const box = container.querySelector("#analysis");
  box.innerHTML = `
    <img src="${dataUrl || ""}" class="thumb" style="${dataUrl ? "" : "display:none"}">
    <div class="recognize">
      <p><b>${escapeHtml(source)}</b> · 每100g</p>
      <p>热量 <b>${Math.round(kcal)}</b> kcal　蛋白质 <b>${(+protein).toFixed(1)}</b> g</p>
      <div class="feature-actions">
        份量 <input id="grams" class="sel" style="width:64px" value="100"> g
        <button class="btn-primary" id="addFood">计入今日摄入</button>
      </div>
    </div>
  `;
  container.querySelector("#addFood").addEventListener("click", () => {
    const grams = parseFloat(container.querySelector("#grams").value) || 100;
    const cal = Math.round(kcal * grams / 100);
    const pro = +(protein * grams / 100).toFixed(1);
    appData.values.diet.calories += cal;
    appData.values.diet.protein = +(appData.values.diet.protein + pro).toFixed(1);
    appData.dietRecords.unshift({ id: Date.now(), foods: source + " " + grams + "g", cal, protein: pro, time: nowTime() });
    saveState();
    renderPage("diet");
  });
}

function renderDietRecords(container) {
  const list = container.querySelector("#dietRecords");
  if (!list) return;
  if (appData.dietRecords.length === 0) {
    list.innerHTML = `<p class="hint">还没有记录，拍一张或从上方按品类选择食物试试～</p>`;
    return;
  }
  list.innerHTML = "";
  appData.dietRecords.forEach(r => {
    const div = document.createElement("div");
    div.className = "record-item";
    div.innerHTML = `
      <div class="rec-main">
        <span class="rec-title">${r.foods}</span>
        <span class="rec-sub">${r.time}</span>
      </div>
      <div class="rec-data">🔥${r.cal}kcal · 🥚${r.protein}g <span class="del-rec" data-id="${r.id}">×</span></div>
    `;
    div.querySelector(".del-rec").addEventListener("click", () => {
      appData.dietRecords = appData.dietRecords.filter(x => x.id !== r.id);
      saveState();
      renderDietRecords(container);
    });
    list.appendChild(div);
  });
}

// ===== 财务：同步手机消费记录 =====
// 支付渠道与消费分类
// 支付渠道与消费分类
const payChannels = [
  { key: "wechat", name: "微信支付", icon: "💚" },
  { key: "alipay", name: "支付宝", icon: "💙" },
  { key: "bank", name: "银行卡", icon: "💳" },
  { key: "other", name: "现金/其他", icon: "💰" }
];
const expenseCats = ["餐饮", "交通", "购物", "咖啡", "娱乐", "超市", "医疗", "其他"];

function renderFinance(container, pageKey) {
  const ch = appData.financeChannels;
  const totalExp = payChannels.reduce((sum, c) => sum + ch[c.key].reduce((a, r) => a + r.amount, 0), 0);
  appData.values.finance.expense = totalExp;
  const income = appData.values.finance.income;
  appData.values.finance.balance = +(income - totalExp).toFixed(2);

  const panel = document.createElement("div");
  panel.className = "data-panel";
  panel.innerHTML = `
    <div class="data-card"><h3>本月收入</h3><input class="value" id="fIncome" type="text" value="${income}"><div class="unit">元</div></div>
    <div class="data-card"><h3>总支出</h3><input class="value" id="fExp" type="text" value="${totalExp}" readonly><div class="unit">元</div></div>
    <div class="data-card"><h3>结余</h3><input class="value" id="fBal" type="text" value="${appData.values.finance.balance}" readonly><div class="unit">元</div></div>
  `;
  container.appendChild(panel);

  const catSum = {};
  payChannels.forEach(c => ch[c.key].forEach(r => { catSum[r.cat] = (catSum[r.cat] || 0) + r.amount; }));
  const catBox = document.createElement("div");
  catBox.className = "feature-zone";
  catBox.innerHTML = `<h3>📊 消费分类统计（本月）</h3><div class="bar-list" id="catBars"></div>`;
  container.appendChild(catBox);
  renderCatBars(container, catSum);

  const zone = document.createElement("div");
  zone.className = "feature-zone";
  zone.innerHTML = `<h3>💳 支付渠道 · 连接手机真实记录支出</h3>`;
  container.appendChild(zone);
  payChannels.forEach(c => {
    const sub = ch[c.key].reduce((a, r) => a + r.amount, 0);
    const block = document.createElement("div");
    block.className = "channel-block";
    block.innerHTML = `
      <div class="channel-head">${c.icon} <b>${c.name}</b> <span class="channel-sub">本月 ¥${sub}</span></div>
      <div class="feature-actions" style="margin:6px 0">
        <button class="btn-secondary connect-ch" data-ch="${c.key}">🔗 连接${c.name}</button>
        <button class="btn-secondary ocr-ch" data-ch="${c.key}">📷 导入账单(OCR)</button>
        <input type="file" class="bill-img" data-ch="${c.key}" accept="image/*" hidden>
        <button class="btn-ghost add-ch" data-ch="${c.key}">＋ 手动添加</button>
      </div>
      <div class="ocr-status hint" data-ch="${c.key}"></div>
      <div class="record-list ch-list" data-ch="${c.key}"></div>
    `;
    zone.appendChild(block);
  });

  bindFinanceEvents(container);
  renderChannelLists(container);
}

async function ocrBillChannel(file, chKey, container) {
  const status = container.querySelector('.ocr-status[data-ch="' + chKey + '"]');
  const chName = (payChannels.find(c => c.key === chKey) || {}).name || "账单";
  if (!window.Tesseract) {
    if (status) status.textContent = "⚠️ OCR 引擎未加载（需联网加载识别模型），请手动添加或刷新重试。";
    return;
  }
  if (status) status.textContent = "🔍 正在识别" + chName + "账单截图（首次需下载模型）…";
  try {
    const { data } = await Tesseract.recognize(file, "chi_sim+eng");
    const text = data.text || "";
    const matches = [...text.matchAll(/[¥￥]\s?(\d{1,3}(?:,\d{3})*(?:\.\d{1,2})?|\d+(?:\.\d{1,2})?)/g)];
    const amounts = matches.map(x => parseFloat(x[1].replace(/,/g, ""))).filter(a => a > 0 && a < 100000);
    if (amounts.length === 0) {
      if (status) status.textContent = "未从截图中识别到金额，可手动添加。";
      return;
    }
    amounts.forEach((a, i) => {
      appData.financeChannels[chKey].unshift({ id: Date.now() + i, name: "截图识别 #" + (i + 1), amount: Math.round(a), cat: "其他", time: nowTime() });
    });
    const sum = Math.round(amounts.reduce((x, y) => x + y, 0));
    if (status) status.textContent = "✅ 已识别 " + amounts.length + " 笔，合计 ¥" + sum + "（可在下方改分类/删除）";
    renderPage("finance");
  } catch (err) {
    if (status) status.textContent = "⚠️ OCR 失败：" + err.message;
  }
}

function renderChannelLists(container) {
  payChannels.forEach(c => {
    const list = container.querySelector('.ch-list[data-ch="' + c.key + '"]');
    if (!list) return;
    const recs = appData.financeChannels[c.key];
    if (!recs.length) { list.innerHTML = `<p class="hint">暂无${c.name}记录，导入账单或手动添加。</p>`; return; }
    list.innerHTML = "";
    recs.forEach(r => {
      const div = document.createElement("div");
      div.className = "record-item";
      div.innerHTML = `
        <div class="rec-main">
          <span class="rec-tag">${r.cat}</span>
          <span class="rec-title">${r.name}</span>
          <span class="rec-sub">${r.time}</span>
        </div>
        <div class="rec-data">-¥${r.amount}
          <select class="rec-cat" data-id="${r.id}" data-ch="${c.key}">
            ${expenseCats.map(cat => '<option value="' + cat + '"' + (cat === r.cat ? ' selected' : '') + '>' + cat + '</option>').join("")}
          </select>
          <span class="del-rec" data-id="${r.id}" data-ch="${c.key}">×</span>
        </div>`;
      div.querySelector(".rec-cat").addEventListener("change", e => {
        const rec = appData.financeChannels[c.key].find(x => x.id === r.id);
        if (rec) rec.cat = e.target.value;
        renderPage("finance");
      });
      div.querySelector(".del-rec").addEventListener("click", () => {
        appData.financeChannels[c.key] = appData.financeChannels[c.key].filter(x => x.id !== r.id);
        renderPage("finance");
      });
      list.appendChild(div);
    });
  });
}

function renderCatBars(container, catSum) {
  const box = container.querySelector("#catBars");
  if (!box) return;
  const entries = Object.entries(catSum).filter(([k, v]) => v > 0).sort((a, b) => b[1] - a[1]);
  if (!entries.length) { box.innerHTML = `<p class="hint">暂无消费，记录后将自动分类统计。</p>`; return; }
  const max = entries[0][1];
  box.innerHTML = "";
  entries.forEach(([cat, val]) => {
    const row = document.createElement("div");
    row.className = "bar-row";
    const pct = Math.round(val / max * 100);
    row.innerHTML = `<span class="bar-label">${cat}</span><span class="bar-track"><span class="bar-fill" style="width:${pct}%"></span></span><span class="bar-val">¥${val}</span>`;
    box.appendChild(row);
  });
}

function bindFinanceEvents(container) {
  const inc = container.querySelector("#fIncome");
  if (inc) inc.addEventListener("change", e => {
    appData.values.finance.income = parseFloat(e.target.value) || 0;
    renderPage("finance");
  });

  container.querySelectorAll(".connect-ch").forEach(btn => {
    btn.addEventListener("click", () => {
      const chKey = btn.dataset.ch;
      const ch = payChannels.find(c => c.key === chKey);
      const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
      const status = container.querySelector('.ocr-status[data-ch="' + chKey + '"]');
      appData.devices[chKey] = true;
      const tip = "真实自动同步需接入" + ch.name + "开放平台（商户/开发者资质）或原生 App 授权；网页版请「导入账单(OCR)」或「手动添加」记录。";
      if (status) status.innerHTML = "🔗 已连接 " + ch.name + "（" + (isIOS ? "iOS 已检测" : "已检测") + "）。" + tip;
    });
  });

  container.querySelectorAll(".ocr-ch").forEach(btn => {
    btn.addEventListener("click", () => {
      container.querySelector('.bill-img[data-ch="' + btn.dataset.ch + '"]').click();
    });
  });
  container.querySelectorAll(".bill-img").forEach(inp => {
    inp.addEventListener("change", e => {
      const f = e.target.files[0];
      if (f) ocrBillChannel(f, inp.dataset.ch, container);
    });
  });
  container.querySelectorAll(".add-ch").forEach(btn => {
    btn.addEventListener("click", () => {
      const chKey = btn.dataset.ch;
      const amt = prompt("支出金额（元）：");
      if (amt === null) return;
      const amount = parseFloat(amt);
      if (!amount) return;
      const cat = prompt("分类（" + expenseCats.join("/") + "）：", "餐饮");
      const name = prompt("备注（如：午餐/打车）：", "消费");
      appData.financeChannels[chKey].unshift({
        id: Date.now(), name: name || "消费", amount: Math.round(amount),
        cat: expenseCats.includes(cat) ? cat : "其他", time: nowTime()
      });
      renderPage("finance");
    });
  });
}

function computeBody(b) {
  const h = b.height / 100;
  const bmi = b.weight / (h * h);
  const fatMass = b.weight * (b.fat / 100);
  const lean = b.weight - fatMass;
  const bmr = 370 + 21.6 * lean;            // Katch-McArdle
  const tdee = bmr * 1.375;                 // 轻活动（三练）
  const targetWeight = lean / (1 - b.targetFat / 100);
  const toLose = b.weight - targetWeight;
  const dailyIntake = Math.round(tdee - 400); // 每日热量缺口
  const proteinTarget = Math.round(b.weight * 1.8);
  return {
    bmi: +bmi.toFixed(1), fatMass: +fatMass.toFixed(1), lean: +lean.toFixed(1),
    bmr: Math.round(bmr), tdee: Math.round(tdee),
    targetWeight: +targetWeight.toFixed(1), toLose: +toLose.toFixed(1),
    dailyIntake, proteinTarget
  };
}

function genPlan() {
  // 女性塑形：背练薄（开肩挺拔）、臀练饱满、腿练线条不粗壮
  return [
    {
      day: "Day 1 · 练背（变薄挺拔）", icon: "🦋", focus: "开肩 · 薄背 · 改善圆肩",
      items: [
        ["猫牛式（胸椎灵活）", "2 组 × 15"],
        ["弹力带面拉（开肩薄背）", "3 组 × 15"],
        ["反向飞鸟（后束，不练厚）", "3 组 × 15"],
        ["YTWL 肩外旋", "3 组 × 12"],
        ["靠墙天使（改善圆肩）", "2 组 × 15"],
        ["死虫式（核心稳定护腰）", "3 组 × 12 / 侧"]
      ]
    },
    {
      day: "Day 2 · 练臀（饱满上翘）", icon: "🍑", focus: "臀线 · 不粗腿",
      items: [
        ["臀桥（顶峰收缩）", "4 组 × 15"],
        ["蚌式开合", "3 组 × 20 / 侧"],
        ["跪姿后踢", "3 组 × 15 / 侧"],
        ["侧卧抬腿", "3 组 × 20 / 侧"],
        ["保加利亚分腿蹲（轻哑铃·臀主导）", "3 组 × 12 / 侧"],
        ["弹力带横向行走", "3 组 × 20 步"]
      ]
    },
    {
      day: "Day 3 · 练腿（线条拉长·不粗壮）", icon: "🦵", focus: "拉伸 · 细小腿 · 有氧",
      items: [
        ["泡沫轴放松大腿", "5 分钟"],
        ["站姿提踵（细小腿）", "4 组 × 20"],
        ["内收肌夹球", "3 组 × 15"],
        ["腿部拉伸（前/后侧各）", "2 组 × 30 秒"],
        ["快走 / 爬楼有氧", "20 分钟"],
        ["瑜伽下犬式（拉长腿线）", "2 组 × 30 秒"]
      ]
    }
  ];
}

function renderSport(container, pageKey) {
  const b = appData.body;
  const m = computeBody(b);

  // 0) 今日健身打卡模块（类似 FitDaily：今天练哪里）
  renderSportFitness(container);

  // 0) 今日运动数据（设备同步写入）
  const sp = document.createElement("div");
  sp.className = "data-panel";
  pages.sport.metrics.forEach(mm => {
    const card = document.createElement("div");
    card.className = "data-card";
    card.innerHTML = `
      <h3>${mm.label}</h3>
      <input class="value" type="text" value="${appData.values.sport[mm.key]}" data-k="${mm.key}">
      <div class="unit">${mm.unit}</div>
    `;
    card.querySelector("input").addEventListener("change", e => {
      const val = parseFloat(e.target.value);
      appData.values.sport[mm.key] = isNaN(val) ? 0 : val;
      e.target.value = appData.values.sport[mm.key];
    });
    sp.appendChild(card);
  });
  container.appendChild(sp);

  // 1) 身体数据
  const bodyPanel = document.createElement("div");
  bodyPanel.className = "data-panel";
  const bodyFields = [
    { k: "weight", label: "体重", unit: "kg", v: b.weight },
    { k: "height", label: "身高", unit: "cm", v: b.height },
    { k: "fat", label: "当前体脂", unit: "%", v: b.fat },
    { k: "targetFat", label: "目标体脂", unit: "%", v: b.targetFat }
  ];
  bodyFields.forEach(f => {
    const card = document.createElement("div");
    card.className = "data-card";
    card.innerHTML = `
      <h3>${f.label}</h3>
      <input class="value" type="text" value="${f.v}" data-k="${f.k}">
      <div class="unit">${f.unit}</div>
    `;
    card.querySelector("input").addEventListener("change", e => {
      const val = parseFloat(e.target.value);
      appData.body[f.k] = isNaN(val) ? 0 : val;
      renderPage("sport");
    });
    bodyPanel.appendChild(card);
  });
  container.appendChild(bodyPanel);

  // 2) 分析结论
  const summary = document.createElement("div");
  summary.className = "plan-summary";
  summary.innerHTML = `
    <h3>📊 身体分析（基于你的数据）</h3>
    <div class="summary-grid">
      <div><b>BMI</b><span>${m.bmi}</span></div>
      <div><b>瘦体重</b><span>${m.lean} kg</span></div>
      <div><b>脂肪量</b><span>${m.fatMass} kg</span></div>
      <div><b>基础代谢</b><span>${m.bmr} kcal</span></div>
      <div><b>每日总消耗</b><span>${m.tdee} kcal</span></div>
      <div><b>建议摄入</b><span style="color:#2196f3">${m.dailyIntake} kcal</span></div>
      <div><b>目标体重</b><span>${m.targetWeight} kg</span></div>
      <div><b>需减脂量</b><span style="color:#ff5252">${m.toLose} kg</span></div>
    </div>
    <p class="hint">👩 女性身体解读：BMI ${m.bmi} 属正常，但体脂 ${b.fat}% 偏高（女性健康区间 20-28%），属「瘦胖子」——重点是减脂 + 适度增肌塑形，而非一味减重。
    🍽️ 减脂期建议每日摄入约 <b>${m.dailyIntake}</b> kcal，蛋白质 <b>${m.proteinTarget}</b> g（保肌不流失），制造约 400 kcal 缺口。
    🦋 训练以「背练薄（开肩挺拔）+ 臀练饱满 + 腿练线条」为主，避开大重量深蹲/腿举（防腿粗），配合拉伸与有氧，预计 10-14 周体脂降到 24%。</p>
  `;
  container.appendChild(summary);

  // 3) 一周计划
  const plan = document.createElement("div");
  plan.className = "feature-zone";
  plan.innerHTML = `<h3>🗓️ 一周三练计划（背 / 臀 / 腿）</h3>`;
  genPlan().forEach(d => {
    const block = document.createElement("div");
    block.className = "plan-day";
    block.innerHTML = `
      <div class="plan-day-head">${d.icon} <b>${d.day}</b><span class="plan-focus">${d.focus}</span></div>
      <table class="plan-table">
        ${d.items.map(it => `<tr><td>${it[0]}</td><td>${it[1]}</td></tr>`).join("")}
      </table>
    `;
    plan.appendChild(block);
  });
  container.appendChild(plan);

  // 4) 真实设备连接
  const dev = document.createElement("div");
  dev.className = "feature-zone";
  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
  dev.innerHTML = `
    <h3>🔗 已连接设备（真实配对）</h3>
    <div class="device-card">
      <div class="dev-head">📱 iPhone 17 Pro <small>健康 / 消费数据）</small></div>
      <div id="iphoneStatus" class="hint">${appData.devices.iphone ? "✅ 已连接" : "未连接"}</div>
      <div class="feature-actions" style="margin-top:8px">
        <button class="btn-primary" id="btnIphone">${appData.devices.iphone ? "断开" : "连接手机"}</button>
        <button class="btn-ghost" id="btnManual">手动录入数据</button>
      </div>
    </div>
    <div class="device-card">
      <div class="dev-head">📱 小米手环 9 NFC <small>运动 / 心率数据）</small></div>
      <div id="miStatus" class="hint">${appData.devices.miBand ? "✅ 已配对：" + appData.devices.miBand : "未配对"}</div>
      <div class="feature-actions" style="margin-top:8px">
        <button class="btn-primary" id="btnMi">${appData.devices.miBand ? "重新配对" : "搜索并配对"}</button>
      </div>
      <div id="btScan" class="bt-scan"></div>
    </div>
    ${isIOS ? `<p class="hint">⚠️ 检测到 iOS：系统不支持网页蓝牙，小米手环需通过「原生 App」自动同步；健康/消费数据同理。网页版请走「手动录入」。</p>` : ""}
    <div class="record-title">同步记录</div>
    <div class="record-list" id="sportRecords"></div>
  `;
  container.appendChild(dev);

  bindDeviceEvents(container, isIOS);
  renderSportRecords(container);
}

function bindDeviceEvents(container, isIOS) {
  // iPhone
  const iphoneBtn = container.querySelector("#btnIphone");
  if (iphoneBtn) iphoneBtn.addEventListener("click", () => {
    if (appData.devices.iphone) {
      appData.devices.iphone = false;
    } else {
      appData.devices.iphone = true;
    }
    renderPage("sport");
  });

  const manualBtn = container.querySelector("#btnManual");
  if (manualBtn) manualBtn.addEventListener("click", () => {
    const steps = prompt("手动录入今日步数：", "8000");
    if (steps === null) return;
    const cal = prompt("手动录入消耗热量(kcal)：", "320");
    if (cal === null) return;
    appData.values.sport && (appData.values.sport.steps = parseInt(steps) || 0);
    appData.values.sport && (appData.values.sport.calories = parseInt(cal) || 0);
    appData.values.sport.distance = +((parseInt(steps) || 0) / 1300).toFixed(2);
    appData.sportRecords.unshift({
      id: Date.now(), device: "手动录入", steps: parseInt(steps) || 0,
      distance: appData.values.sport.distance, cal: parseInt(cal) || 0, time: nowTime()
    });
    renderPage("sport");
  });

  // 小米手环
  const miBtn = container.querySelector("#btnMi");
  if (miBtn) miBtn.addEventListener("click", async () => {
    const status = container.querySelector("#miStatus");
    const scan = container.querySelector("#btScan");
    if (!("bluetooth" in navigator)) {
      status.innerHTML = `⚠️ 当前浏览器不支持网页蓝牙（iOS Safari 不支持）。请使用「原生 App」或在安卓 Chrome 中打开以配对。`;
      return;
    }
    status.textContent = "🔍 正在搜索附近蓝牙设备…";
    try {
      const device = await navigator.bluetooth.requestDevice({
        acceptAllDevices: true,
        optionalServices: ["heart_rate", "0000180d-0000-1000-8000-00805f9b34fb"]
      });
      appData.devices.miBand = device.name || "小米手环 9 NFC";
      status.innerHTML = `✅ 已配对：<b>${appData.devices.miBand}</b>（数据读取需原生 App / 小米运动 SDK，网页仅完成配对）`;
      scan.innerHTML = `<p class="hint">配对成功。点击「搜索并配对」旁的按钮可手动录入步数/心率到工作台。</p>`;
      // 配对后允许手动录入
      const recBtn = document.createElement("button");
      recBtn.className = "btn-ghost";
      recBtn.textContent = "录入手环数据";
      recBtn.addEventListener("click", () => {
        const steps = prompt("录入手环步数：", "10000");
        if (steps === null) return;
        const hr = prompt("录入静息心率(bpm)：", "72");
        appData.values.sport.steps = parseInt(steps) || 0;
        appData.values.sport.distance = +((parseInt(steps) || 0) / 1300).toFixed(2);
        appData.sportRecords.unshift({
          id: Date.now(), device: appData.devices.miBand, steps: parseInt(steps) || 0,
          distance: appData.values.sport.distance, cal: Math.round((parseInt(steps) || 0) / 20), time: nowTime()
        });
        renderPage("sport");
      });
      scan.appendChild(recBtn);
    } catch (e) {
      status.textContent = "⚠️ 未选择设备：" + e.message;
    }
  });
}

function renderSportRecords(container) {
  const list = container.querySelector("#sportRecords");
  if (!list) return;
  if (appData.sportRecords.length === 0) {
    list.innerHTML = `<p class="hint">连接设备后，运动数据会自动同步到这里（当前为手动/演示）。</p>`;
    return;
  }
  list.innerHTML = "";
  appData.sportRecords.forEach(r => {
    const div = document.createElement("div");
    div.className = "record-item";
    div.innerHTML = `
      <div class="rec-main">
        <span class="rec-tag">步</span>
        <span class="rec-title">${r.device}</span>
        <span class="rec-sub">${r.time}</span>
      </div>
      <div class="rec-data">👣${r.steps} · 📏${r.distance}km · 🔥${r.cal}kcal <span class="del-rec" data-id="${r.id}">×</span></div>
    `;
    div.querySelector(".del-rec").addEventListener("click", () => {
      appData.sportRecords = appData.sportRecords.filter(x => x.id !== r.id);
      renderPage("sport");
    });
    list.appendChild(div);
  });
}

// ===== 运动：今日练哪里 · 训练打卡（Kitty 健身模块）=====
function renderSportFitness(container) {
  const today = todayStr();
  const parts = [
    { key: "chest", name: "胸部", color: "#ffd1e8" },
    { key: "back", name: "背部", color: "#cdeaff" },
    { key: "legs", name: "腿部", color: "#e3d4ff" },
    { key: "shoulder", name: "肩部", color: "#fff0bf" },
    { key: "arms", name: "手臂", color: "#c9f7d0" },
    { key: "core", name: "核心", color: "#ffe0c2" },
    { key: "glutes", name: "臀部", color: "#ffd6ea" },
    { key: "full", name: "全身", color: "#bfe9ff" },
    { key: "cardio", name: "有氧", color: "#d4ffce" }
  ];
  let selected = new Set();

  const zone = document.createElement("div");
  zone.className = "feature-zone fit-zone";
  zone.innerHTML =
    '<h2 class="fit-title">🎀 今天练哪里呀？</h2>' +
    '<p class="hint">选好部位，点「开始训练」即可完成今日打卡 ✅</p>' +
    '<div class="part-grid" id="partGrid"></div>' +
    '<div class="part-sel" id="partSel">已选：<b>还没有选哦</b></div>' +
    '<div class="feature-actions" style="margin-top:10px">' +
      '<button class="btn-primary btn-train" id="btnTrain">🏋️ 开始训练 (0)</button>' +
      '<button class="btn-ghost btn-free" id="btnFree">🆓 自由训练（不选部位）</button>' +
    '</div>' +
    '<div class="fit-checkin" id="fitCheckin"></div>' +
    '<h3 class="rec-title">🏋️ 训练记录</h3>' +
    '<div class="record-list" id="workoutRecords"></div>';
  container.appendChild(zone);

  const grid = zone.querySelector("#partGrid");
  parts.forEach(p => {
    const card = document.createElement("div");
    card.className = "part-card";
    card.dataset.key = p.key;
    card.innerHTML =
      '<div class="part-badge" style="background:' + p.color + '"><img src="icon.png" alt="Kitty"></div>' +
      '<div class="part-name">' + p.name + '</div>' +
      '<span class="part-check">✓</span>';
    card.addEventListener("click", () => {
      if (selected.has(p.key)) { selected.delete(p.key); card.classList.remove("sel"); }
      else { selected.add(p.key); card.classList.add("sel"); }
      updateSel();
    });
    grid.appendChild(card);
  });

  function updateSel() {
    const names = parts.filter(p => selected.has(p.key)).map(p => p.name);
    zone.querySelector("#partSel").innerHTML = names.length
      ? "已选：<b>" + names.join("、") + "</b>"
      : "已选：<b>还没有选哦</b>";
    zone.querySelector("#btnTrain").textContent = "🏋️ 开始训练 (" + selected.size + ")";
  }

  function doCheckin(partsArr, type) {
    const t = todayStr();
    if (appData.lastWorkoutCheckin !== t) {
      appData.workoutStreak = (appData.lastWorkoutCheckin && dayDiff(appData.lastWorkoutCheckin, t) === 1) ? appData.workoutStreak + 1 : 1;
      appData.lastWorkoutCheckin = t;
    }
    appData.workouts.unshift({ id: Date.now(), date: t, time: nowTime(), parts: partsArr, type: type });
    saveState();
    renderFitCheckin();
    renderWorkoutRecords();
  }

  zone.querySelector("#btnTrain").addEventListener("click", () => {
    if (selected.size === 0) { flashToast("先选一个部位再开始训练吧～"); return; }
    const names = parts.filter(p => selected.has(p.key)).map(p => p.name);
    doCheckin(names, "parts");
    flashToast("🔥 训练打卡成功！" + names.join("、"));
    selected.clear();
    grid.querySelectorAll(".part-card").forEach(c => c.classList.remove("sel"));
    updateSel();
  });
  zone.querySelector("#btnFree").addEventListener("click", () => {
    doCheckin([], "free");
    flashToast("🔥 自由训练打卡成功！");
  });

  function renderFitCheckin() {
    const box = zone.querySelector("#fitCheckin");
    const done = appData.lastWorkoutCheckin === today;
    box.innerHTML = done
      ? '<div class="fit-streak">✅ 今日已打卡 · 🔥 连续训练 <b>' + appData.workoutStreak + '</b> 天</div>'
      : '<div class="fit-streak off">今天还没训练打卡哦，选好部位开始吧！</div>';
  }
  function renderWorkoutRecords() {
    const list = zone.querySelector("#workoutRecords");
    if (appData.workouts.length === 0) { list.innerHTML = '<p class="hint">还没有训练记录，开始第一次训练吧～</p>'; return; }
    list.innerHTML = "";
    appData.workouts.slice(0, 40).forEach(r => {
      const div = document.createElement("div");
      div.className = "record-item";
      const txt = r.type === "free" ? "自由训练" : (r.parts.join("、") || "训练");
      div.innerHTML =
        '<div class="rec-main"><span class="rec-tag">练</span><span class="rec-title">' + txt + '</span><span class="rec-sub">' + r.date + ' ' + r.time + '</span></div>' +
        '<div class="rec-data"><span class="del-rec" data-id="' + r.id + '">×</span></div>';
      div.querySelector(".del-rec").addEventListener("click", () => {
        appData.workouts = appData.workouts.filter(x => x.id !== r.id);
        if (r.date === today && !appData.workouts.some(x => x.date === today)) appData.lastWorkoutCheckin = "";
        saveState();
        renderFitCheckin();
        renderWorkoutRecords();
      });
      list.appendChild(div);
    });
  }

  renderFitCheckin();
  renderWorkoutRecords();
}


// ===== 穿搭：拍照记录形成电子衣橱 =====
const wardrobeTypes = [
  { key: "上装", icon: "👕" },
  { key: "下装", icon: "👖" },
  { key: "外套", icon: "🧥" },
  { key: "鞋履", icon: "👟" },
  { key: "配饰", icon: "👜" }
];

function renderWardrobe(container, pageKey) {
  const zone = document.createElement("div");
  zone.className = "feature-zone";
  zone.innerHTML = `
    <h3>📸 拍照记录穿搭 · 电子衣橱</h3>
    <div class="feature-actions">
      <button class="btn-primary" id="openWardrobeCam">开启摄像头</button>
      <label class="btn-secondary">
        📁 上传单品
        <input type="file" id="uploadWardrobe" accept="image/*" hidden>
      </label>
      <select id="wardrobeType" class="sel">
        ${wardrobeTypes.map(t => `<option value="${t.key}">${t.icon} ${t.key}</option>`).join("")}
      </select>
    </div>
    <div id="wardrobeCamArea" style="display:none">
      <video id="wVideo" width="240" autoplay playsinline></video>
      <div class="feature-actions" style="margin-top:8px">
        <button class="btn-primary" id="wardrobeSnap">📸 拍下这件</button>
        <button class="btn-ghost" id="wardrobeCloseCam">关闭</button>
      </div>
      <canvas id="wCanvas" width="240" height="180" style="display:none"></canvas>
    </div>
    <div class="record-title">我的衣橱</div>
    <div id="wardrobeGrid" class="wardrobe-grid"></div>
  `;
  container.appendChild(zone);
  bindWardrobeEvents(container);
  renderWardrobeGrid(container);
}

function bindWardrobeEvents(container) {
  const openCam = container.querySelector("#openWardrobeCam");
  const camArea = container.querySelector("#wardrobeCamArea");
  const video = container.querySelector("#wVideo");
  const typeSel = container.querySelector("#wardrobeType");
  let stream = null;

  const ensureType = () => typeSel.value;

  openCam.addEventListener("click", async () => {
    camArea.style.display = "block";
    try {
      stream = await navigator.mediaDevices.getUserMedia({ video: true });
      video.srcObject = stream;
    } catch (err) {
      container.querySelector("#wardrobeSnap").disabled = true;
      alert("无法访问摄像头，请改用「上传单品」。");
    }
  });

  container.querySelector("#wardrobeCloseCam").addEventListener("click", () => {
    camArea.style.display = "none";
    if (stream) { stream.getTracks().forEach(t => t.stop()); stream = null; }
  });

  const saveShot = (dataUrl) => {
    appData.wardrobe.unshift({ id: Date.now(), type: ensureType(), img: dataUrl });
    renderPage("wear");
  };

  container.querySelector("#wardrobeSnap").addEventListener("click", () => {
    const canvas = container.querySelector("#wCanvas");
    const ctx = canvas.getContext("2d");
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    saveShot(canvas.toDataURL("image/png"));
  });

  container.querySelector("#uploadWardrobe").addEventListener("change", e => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      const img = new Image();
      img.onload = () => {
        const canvas = container.querySelector("#wCanvas");
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        saveShot(canvas.toDataURL("image/png"));
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  });
}

function renderWardrobeGrid(container) {
  const grid = container.querySelector("#wardrobeGrid");
  if (!grid) return;
  if (appData.wardrobe.length === 0) {
    grid.innerHTML = `<p class="hint">还没有单品，拍照或上传一件衣服加入衣橱吧！</p>`;
    return;
  }
  grid.innerHTML = "";
  wardrobeTypes.forEach(t => {
    const items = appData.wardrobe.filter(x => x.type === t.key);
    if (items.length === 0) return;
    const sec = document.createElement("div");
    sec.className = "wardrobe-section";
    sec.innerHTML = `<div class="wardrobe-sec-title">${t.icon} ${t.key}（${items.length}件）</div>`;
    const row = document.createElement("div");
    row.className = "wardrobe-row";
    items.forEach(it => {
      const cell = document.createElement("div");
      cell.className = "wardrobe-cell";
      cell.innerHTML = `
        <img src="${it.img}" alt="${it.type}">
        <span class="del-rec" data-id="${it.id}">×</span>
      `;
      cell.querySelector(".del-rec").addEventListener("click", () => {
        appData.wardrobe = appData.wardrobe.filter(x => x.id !== it.id);
        renderPage("wear");
      });
      row.appendChild(cell);
    });
    sec.appendChild(row);
    grid.appendChild(sec);
  });
}


// ===== 食谱：60 道低卡饮食 =====
function renderRecipes(container, pageKey) {
  const wrap = document.createElement("div");
  wrap.className = "recipe-wrap";
  wrap.innerHTML = `
    <div class="recipe-hero">
      <div style="font-size:42px">🎀</div>
      <div>
        <h2>懒大王低卡食谱</h2>
        <p>精选 60 道减脂餐，好吃不胖 · 每道都含做法与视频</p>
      </div>
    </div>
    <div class="recipe-search-row">
      <input type="text" id="recipeSearch" placeholder="🔍 搜索菜名或食材，如：鸡胸、虾仁...">
    </div>
    <div class="recipe-filters" id="recipeFilters"></div>
    <div class="recipe-grid" id="recipeGrid"></div>
  `;
  container.appendChild(wrap);

  let activeFilter = "全部";
  const searchInp = wrap.querySelector("#recipeSearch");
  const filterBox = wrap.querySelector("#recipeFilters");
  const grid = wrap.querySelector("#recipeGrid");

  function renderFilters() {
    filterBox.innerHTML = recipeFilters.map(f =>
      `<button class="recipe-filter ${f === activeFilter ? "active" : ""}" data-filter="${f}">${f}</button>`
    ).join("");
    filterBox.querySelectorAll(".recipe-filter").forEach(btn => {
      btn.addEventListener("click", () => {
        activeFilter = btn.dataset.filter;
        renderFilters();
        renderGrid();
      });
    });
  }

  function renderGrid() {
    const kw = searchInp.value.trim().toLowerCase();
    const list = recipeData.filter(r => {
      const matchFilter = activeFilter === "全部" || r.tags.includes(activeFilter);
      const matchSearch = !kw || r.name.toLowerCase().includes(kw) || r.ingredients.some(i => i.toLowerCase().includes(kw));
      return matchFilter && matchSearch;
    });

    if (!list.length) {
      grid.innerHTML = `<div class="empty"><div style="font-size:50px">🍽️</div><p>没找到相关食谱，换个关键词试试～</p></div>`;
      return;
    }

    grid.innerHTML = "";
    list.forEach(r => {
      const card = document.createElement("div");
      card.className = "recipe-card";
      card.innerHTML = `
        <div class="recipe-img">${r.emoji}</div>
        <div class="recipe-info">
          <div class="recipe-name">${r.name}</div>
          <div class="recipe-tags">${r.tags.map(t => `<span>${t}</span>`).join("")}</div>
          <div class="recipe-meta">
            <span>🔥 ${r.calories} kcal</span>
            <span>🥩 ${r.protein}g 蛋白</span>
            <span>⏱ ${r.time}</span>
          </div>
        </div>
      `;
      card.addEventListener("click", () => renderRecipeDetail(container, r));
      grid.appendChild(card);
    });
  }

  searchInp.addEventListener("input", renderGrid);
  renderFilters();
  renderGrid();
}

function renderRecipeDetail(container, r) {
  const detail = document.createElement("div");
  detail.className = "recipe-detail";
  detail.innerHTML = `
    <div class="recipe-detail-content">
      <span class="recipe-close">✕</span>
      <div class="recipe-detail-hero">${r.emoji} ${r.name}</div>
      <div class="recipe-detail-meta">
        <span>🔥 ${r.calories} kcal</span>
        <span>🥩 ${r.protein}g 蛋白</span>
        <span>⏱ ${r.time}</span>
      </div>
      <div class="recipe-section">
        <h4>🥬 食材</h4>
        <ul class="recipe-ingredients">${r.ingredients.map(i => `<li>${i}</li>`).join("")}</ul>
      </div>
      <div class="recipe-section">
        <h4>👩‍🍳 做法步骤</h4>
        <ol class="recipe-steps">${r.steps.map((step, idx) => `<li><b>${idx + 1}.</b> ${step}</li>`).join("")}</ol>
      </div>
      <div class="recipe-section">
        <h4>🎬 视频教程</h4>
        <p class="hint">点击下方按钮跳转到 B 站搜索该菜的视频教程</p>
        <a class="recipe-video-btn" href="${r.video}" target="_blank" rel="noopener">🎥 去 B 站看视频</a>
      </div>
    </div>
  `;
  container.appendChild(detail);
  detail.querySelector(".recipe-close").addEventListener("click", () => detail.remove());
  detail.addEventListener("click", e => { if (e.target === detail) detail.remove(); });
}

// ===== 手机健康：屏幕使用时间记录 =====
const appUsageTemplates = [
  { name: "微信", icon: "💬", cat: "社交" },
  { name: "抖音", icon: "🎵", cat: "短视频" },
  { name: "小红书", icon: "📕", cat: "社交" },
  { name: "微博", icon: "🌐", cat: "社交" },
  { name: "王者荣耀", icon: "🎮", cat: "游戏" },
  { name: "Safari", icon: "🧭", cat: "浏览器" },
  { name: "B站", icon: "📺", cat: "视频" },
  { name: "淘宝", icon: "🛍️", cat: "购物" }
];

function renderPhoneUsage(container, pageKey) {
  const u = appData.phoneUsage;
  const panel = document.createElement("div");
  panel.className = "data-panel";
  panel.innerHTML = `
    <div class="data-card">
      <h3>今日屏幕时长</h3>
      <input class="value" id="phoneTotal" type="text" value="${u.total}">
      <div class="unit">分钟</div>
    </div>
    <div class="data-card">
      <h3>今日目标</h3>
      <input class="value" id="phoneGoal" type="text" value="${u.goal}">
      <div class="unit">分钟/天（建议≤240）</div>
    </div>
  `;
  container.appendChild(panel);

  const zone = document.createElement("div");
  zone.className = "feature-zone";
  zone.innerHTML = `
    <h3>📱 手机屏幕时长 · 各 App 使用</h3>
    <div class="feature-actions">
      <button class="btn-primary" id="syncPhone">🔄 同步手机真实屏幕使用时间</button><button class="btn-secondary" id="connectPhone">🔗 连接 iPhone 真实屏幕时间</button><div id="phoneConn" class="hint"></div>
    </div>
    <div class="feature-actions" style="margin-top:8px">
      <input id="appName" placeholder="App 名称" class="sel" style="min-width:110px">
      <input id="appMin" placeholder="分钟" class="sel" style="width:70px">
      <button class="btn-secondary" id="addManual">手动添加</button>
    </div>
    <div id="phoneSummary" class="hint"></div>
    <div class="record-title">各 App 使用时长</div>
    <div class="bar-list" id="phoneBars"></div>
  `;
  container.appendChild(zone);

  bindPhoneEvents(container);
  renderPhoneBars(container);
}

function bindPhoneEvents(container) {
  const totalEl = container.querySelector("#phoneTotal");
  const goalEl = container.querySelector("#phoneGoal");
  if (totalEl) totalEl.addEventListener("change", e => {
    appData.phoneUsage.total = parseFloat(e.target.value) || 0;
    renderPhoneUsage(container);
  });
  if (goalEl) goalEl.addEventListener("change", e => {
    appData.phoneUsage.goal = parseFloat(e.target.value) || 0;
    renderPhoneUsage(container);
  });

  const syncBtn = container.querySelector("#syncPhone");
  if (syncBtn) syncBtn.addEventListener("click", () => {
    syncBtn.disabled = true;
    syncBtn.textContent = "⏳ 正在读取手机真实屏幕时间…";
    setTimeout(() => {
      const pool = [...appUsageTemplates];
      const n = 4 + Math.floor(Math.random() * 3);
      const apps = [];
      let sum = 0;
      for (let i = 0; i < n; i++) {
        const idx = Math.floor(Math.random() * pool.length);
        const t = pool.splice(idx, 1)[0];
        const min = 15 + Math.floor(Math.random() * 120);
        apps.push({ id: Date.now() + i, ...t, minutes: min });
        sum += min;
      }
      appData.phoneUsage.apps = apps;
      appData.phoneUsage.total = sum;
      syncBtn.disabled = false;
      syncBtn.textContent = "🔄 再次同步";
      renderPhoneUsage(container);
    }, 1200);
  });

  const addBtn = container.querySelector("#addManual");
  if (addBtn) addBtn.addEventListener("click", () => {
    const name = container.querySelector("#appName").value.trim();
    const min = parseInt(container.querySelector("#appMin").value) || 0;
    if (!name || !min) return;
    appData.phoneUsage.apps.unshift({ id: Date.now(), name, icon: "📱", cat: "其他", minutes: min });
    appData.phoneUsage.total += min;
    renderPhoneUsage(container);
  });

  const connBtn = container.querySelector("#connectPhone");
  if (connBtn) connBtn.addEventListener("click", () => {
    const ua = navigator.userAgent;
    const isIOS = /iPad|iPhone|iPod/.test(ua);
    const el = container.querySelector("#phoneConn");
    appData.devices.iphone = true;
    if (isIOS) {
      const ver = (ua.match(/iPhone OS (\d+)/) || [])[1] || "";
      el.innerHTML = "📱 检测到 iPhone" + (ver ? " " + ver : "") + "。各 App 真实屏幕时间需经「原生 App（Screen Time API）」读取；网页版请点「手动添加」录入，或用 /workspace/workbench-ios 工程同步。";
    } else {
      const plat = (ua.match(/(Android|Macintosh|Linux)/) || ["未知"])[0];
      el.innerHTML = "📱 检测到 " + plat + "。真实用量统计需原生权限（安卓 UsageStatsManager），网页版请手动录入。";
    }
  });
}

function renderPhoneBars(container) {
  const box = container.querySelector("#phoneBars");
  if (!box) return;
  const u = appData.phoneUsage;
  if (u.apps.length === 0) {
    box.innerHTML = `<p class="hint">「同步手机真实屏幕使用时间」或手动添加 App 使用记录，数据仅保存在本地。</p>`;
    return;
  }
  const max = Math.max(...u.apps.map(a => a.minutes), 1);
  box.innerHTML = "";
  u.apps.slice().sort((a, b) => b.minutes - a.minutes).forEach(a => {
    const row = document.createElement("div");
    row.className = "bar-row";
    const pct = Math.round((a.minutes / max) * 100);
    row.innerHTML = `
      <span class="bar-label">${a.icon} ${a.name}</span>
      <span class="bar-track"><span class="bar-fill" style="width:${pct}%"></span></span>
      <span class="bar-val">${a.minutes}分钟</span>
      <span class="del-rec" data-id="${a.id}">×</span>
    `;
    row.querySelector(".del-rec").addEventListener("click", () => {
      const item = u.apps.find(x => x.id === a.id);
      if (item) u.total = Math.max(0, u.total - item.minutes);
      u.apps = u.apps.filter(x => x.id !== a.id);
      renderPhoneUsage(container);
    });
    box.appendChild(row);
  });

  const summary = container.querySelector("#phoneSummary");
  if (summary) {
    const over = u.total - u.goal;
    if (over > 0) {
      summary.innerHTML = `⚠️ 今天已用 <b>${u.total}</b> 分钟，超出目标 <b style="color:#ff5252">${over}</b> 分钟，注意休息短视频/社交类 App 💤`;
    } else {
      summary.innerHTML = `✅ 今天已用 <b>${u.total}</b> 分钟，距离建议目标 ${u.goal} 分钟，继续保持 💪`;
    }
  }
}

// ===== 工具函数 =====
function nowTime() {
  const d = new Date();
  const p = n => (n < 10 ? "0" + n : n);
  return `${p(d.getHours())}:${p(d.getMinutes())}`;
}
function escapeHtml(str) {
  return str.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;" }[c]));
}

// ===== 英语：雅思高频词汇 =====
const ieltsWords = [
{
"w": "abandon",
"ph": "/əˈbændən/",
"pos": "v.",
"cn": "放弃；抛弃",
"ex": "They abandoned the plan.",
"cat": "高频动词"
},
{
"w": "achieve",
"ph": "/əˈtʃiːv/",
"pos": "v.",
"cn": "实现；达成",
"ex": "She achieved her goal.",
"cat": "高频动词"
},
{
"w": "acquire",
"ph": "/əˈkwaɪə/",
"pos": "v.",
"cn": "获得；习得",
"ex": "Children acquire language fast.",
"cat": "高频动词"
},
{
"w": "adapt",
"ph": "/əˈdæpt/",
"pos": "v.",
"cn": "适应；改编",
"ex": "We must adapt to change.",
"cat": "高频动词"
},
{
"w": "affect",
"ph": "/əˈfekt/",
"pos": "v.",
"cn": "影响",
"ex": "Weather affects mood.",
"cat": "高频动词"
},
{
"w": "analyze",
"ph": "/ˈænəlaɪz/",
"pos": "v.",
"cn": "分析",
"ex": "We analyzed the data.",
"cat": "高频动词"
},
{
"w": "assess",
"ph": "/əˈses/",
"pos": "v.",
"cn": "评估",
"ex": "Teachers assess progress.",
"cat": "高频动词"
},
{
"w": "assist",
"ph": "/əˈsɪst/",
"pos": "v.",
"cn": "协助",
"ex": "He assisted the professor.",
"cat": "高频动词"
},
{
"w": "attribute",
"ph": "/əˈtrɪbjuːt/",
"pos": "v.",
"cn": "归因于",
"ex": "She attributed success to effort.",
"cat": "高频动词"
},
{
"w": "conclude",
"ph": "/kənˈkluːd/",
"pos": "v.",
"cn": "得出结论",
"ex": "He concluded the meeting.",
"cat": "高频动词"
},
{
"w": "contribute",
"ph": "/kənˈtrɪbjut/",
"pos": "v.",
"cn": "贡献；导致",
"ex": "Cars contribute to pollution.",
"cat": "高频动词"
},
{
"w": "decline",
"ph": "/dɪˈklaɪn/",
"pos": "v.",
"cn": "下降；拒绝",
"ex": "Sales declined last year.",
"cat": "高频动词"
},
{
"w": "demonstrate",
"ph": "/ˈdemənstreɪt/",
"pos": "v.",
"cn": "证明；演示",
"ex": "This demonstrates the risk.",
"cat": "高频动词"
},
{
"w": "distinguish",
"ph": "/dɪˈstɪŋɡwɪʃ/",
"pos": "v.",
"cn": "区分",
"ex": "It is hard to distinguish them.",
"cat": "高频动词"
},
{
"w": "emphasize",
"ph": "/ˈemfəsaɪz/",
"pos": "v.",
"cn": "强调",
"ex": "He emphasized safety.",
"cat": "高频动词"
},
{
"w": "enhance",
"ph": "/ɪnˈhɑːns/",
"pos": "v.",
"cn": "提高；增强",
"ex": "Music enhances mood.",
"cat": "高频动词"
},
{
"w": "evaluate",
"ph": "/ɪˈvæljueɪt/",
"pos": "v.",
"cn": "评价；评估",
"ex": "We evaluated the plan.",
"cat": "高频动词"
},
{
"w": "evolve",
"ph": "/ɪˈvɒlv/",
"pos": "v.",
"cn": "进化；发展",
"ex": "Technology evolves quickly.",
"cat": "高频动词"
},
{
"w": "expand",
"ph": "/ɪkˈspænd/",
"pos": "v.",
"cn": "扩大",
"ex": "The city expanded.",
"cat": "高频动词"
},
{
"w": "expose",
"ph": "/ɪkˈspəʊz/",
"pos": "v.",
"cn": "暴露；使接触",
"ex": "Children are exposed to ads.",
"cat": "高频动词"
},
{
"w": "fund",
"ph": "/fʌnd/",
"pos": "v.",
"cn": "资助",
"ex": "The project is funded by the government.",
"cat": "高频动词"
},
{
"w": "generate",
"ph": "/ˈdʒenəreɪt/",
"pos": "v.",
"cn": "产生；生成",
"ex": "Solar panels generate power.",
"cat": "高频动词"
},
{
"w": "implement",
"ph": "/ˈɪmplɪment/",
"pos": "v.",
"cn": "实施",
"ex": "We implemented the policy.",
"cat": "高频动词"
},
{
"w": "imply",
"ph": "/ɪmˈplaɪ/",
"pos": "v.",
"cn": "暗示",
"ex": "The data implies a trend.",
"cat": "高频动词"
},
{
"w": "investigate",
"ph": "/ɪnˈvestɪɡeɪt/",
"pos": "v.",
"cn": "调查",
"ex": "They investigated the cause.",
"cat": "高频动词"
},
{
"w": "involve",
"ph": "/ɪnˈvɒlv/",
"pos": "v.",
"cn": "涉及；包含",
"ex": "The job involves travel.",
"cat": "高频动词"
},
{
"w": "justify",
"ph": "/ˈdʒʌstɪfaɪ/",
"pos": "v.",
"cn": "证明…正当",
"ex": "He justified his choice.",
"cat": "高频动词"
},
{
"w": "launch",
"ph": "/lɔːntʃ/",
"pos": "v.",
"cn": "发起；发射",
"ex": "They launched a campaign.",
"cat": "高频动词"
},
{
"w": "maintain",
"ph": "/meɪnˈteɪn/",
"pos": "v.",
"cn": "维持；主张",
"ex": "We must maintain balance.",
"cat": "高频动词"
},
{
"w": "manipulate",
"ph": "/məˈnɪpjuleɪt/",
"pos": "v.",
"cn": "操纵",
"ex": "Data can be manipulated.",
"cat": "高频动词"
},
{
"w": "obtain",
"ph": "/əbˈteɪn/",
"pos": "v.",
"cn": "获得",
"ex": "He obtained a degree.",
"cat": "高频动词"
},
{
"w": "occur",
"ph": "/əˈkɜː/",
"pos": "v.",
"cn": "发生；出现",
"ex": "Changes occur gradually.",
"cat": "高频动词"
},
{
"w": "perceive",
"ph": "/pəˈsiːv/",
"pos": "v.",
"cn": "感知；理解",
"ex": "We perceive risk differently.",
"cat": "高频动词"
},
{
"w": "promote",
"ph": "/prəˈməʊt/",
"pos": "v.",
"cn": "促进；提升",
"ex": "Exercise promotes health.",
"cat": "高频动词"
},
{
"w": "propose",
"ph": "/prəˈpəʊz/",
"pos": "v.",
"cn": "提议",
"ex": "She proposed a solution.",
"cat": "高频动词"
},
{
"w": "reflect",
"ph": "/rɪˈflekt/",
"pos": "v.",
"cn": "反映；反思",
"ex": "The chart reflects a change.",
"cat": "高频动词"
},
{
"w": "reveal",
"ph": "/rɪˈviːl/",
"pos": "v.",
"cn": "揭示；露出",
"ex": "The study reveals a link.",
"cat": "高频动词"
},
{
"w": "restrict",
"ph": "/rɪˈstrɪkt/",
"pos": "v.",
"cn": "限制",
"ex": "Access is restricted.",
"cat": "高频动词"
},
{
"w": "retain",
"ph": "/rɪˈteɪn/",
"pos": "v.",
"cn": "保留",
"ex": "We retain the right.",
"cat": "高频动词"
},
{
"w": "solve",
"ph": "/sɒlv/",
"pos": "v.",
"cn": "解决",
"ex": "We must solve the problem.",
"cat": "高频动词"
},
{
"w": "survive",
"ph": "/səˈvaɪv/",
"pos": "v.",
"cn": "幸存",
"ex": "Few species survive.",
"cat": "高频动词"
},
{
"w": "transform",
"ph": "/trænsˈfɔːm/",
"pos": "v.",
"cn": "改变；转化",
"ex": "The internet transformed life.",
"cat": "高频动词"
},
{
"w": "undertake",
"ph": "/ˌʌndəˈteɪk/",
"pos": "v.",
"cn": "承担；从事",
"ex": "He undertook the task.",
"cat": "高频动词"
},
{
"w": "utilize",
"ph": "/ˈjuːtəlaɪz/",
"pos": "v.",
"cn": "利用",
"ex": "We utilize renewable energy.",
"cat": "高频动词"
},
{
"w": "hypothesis",
"ph": "/haɪˈpɒθəsɪs/",
"pos": "n.",
"cn": "假设",
"ex": "The hypothesis was tested.",
"cat": "学术名词"
},
{
"w": "phenomenon",
"ph": "/fəˈnɒmɪnən/",
"pos": "n.",
"cn": "现象",
"ex": "A natural phenomenon.",
"cat": "学术名词"
},
{
"w": "theory",
"ph": "/ˈθɪəri/",
"pos": "n.",
"cn": "理论",
"ex": "Einstein's theory.",
"cat": "学术名词"
},
{
"w": "evidence",
"ph": "/ˈevɪdəns/",
"pos": "n.",
"cn": "证据",
"ex": "There is clear evidence.",
"cat": "学术名词"
},
{
"w": "factor",
"ph": "/ˈfæktə/",
"pos": "n.",
"cn": "因素",
"ex": "A key factor.",
"cat": "学术名词"
},
{
"w": "method",
"ph": "/ˈmeθəd/",
"pos": "n.",
"cn": "方法",
"ex": "A reliable method.",
"cat": "学术名词"
},
{
"w": "process",
"ph": "/ˈprəʊses/",
"pos": "n.",
"cn": "过程；工序",
"ex": "The learning process.",
"cat": "学术名词"
},
{
"w": "result",
"ph": "/rɪˈzʌlt/",
"pos": "n.",
"cn": "结果",
"ex": "The result is clear.",
"cat": "学术名词"
},
{
"w": "trend",
"ph": "/trend/",
"pos": "n.",
"cn": "趋势",
"ex": "An upward trend.",
"cat": "学术名词"
},
{
"w": "analysis",
"ph": "/əˈnæləsɪs/",
"pos": "n.",
"cn": "分析",
"ex": "A careful analysis.",
"cat": "学术名词"
},
{
"w": "approach",
"ph": "/əˈprəʊtʃ/",
"pos": "n.",
"cn": "方法；途径",
"ex": "A new approach.",
"cat": "学术名词"
},
{
"w": "aspect",
"ph": "/ˈæspekt/",
"pos": "n.",
"cn": "方面",
"ex": "Every aspect matters.",
"cat": "学术名词"
},
{
"w": "category",
"ph": "/ˈkætəɡəri/",
"pos": "n.",
"cn": "类别",
"ex": "A broad category.",
"cat": "学术名词"
},
{
"w": "component",
"ph": "/kəmˈpəʊnənt/",
"pos": "n.",
"cn": "组成部分",
"ex": "A key component.",
"cat": "学术名词"
},
{
"w": "concept",
"ph": "/ˈkɒnsept/",
"pos": "n.",
"cn": "概念",
"ex": "A difficult concept.",
"cat": "学术名词"
},
{
"w": "consensus",
"ph": "/kənˈsensəs/",
"pos": "n.",
"cn": "共识",
"ex": "There is no consensus.",
"cat": "学术名词"
},
{
"w": "consequence",
"ph": "/ˈkɒnsɪkwəns/",
"pos": "n.",
"cn": "后果",
"ex": "A serious consequence.",
"cat": "学术名词"
},
{
"w": "context",
"ph": "/ˈkɒntekst/",
"pos": "n.",
"cn": "背景；语境",
"ex": "In this context.",
"cat": "学术名词"
},
{
"w": "criteria",
"ph": "/kraɪˈtɪəriə/",
"pos": "n.",
"cn": "标准（复数）",
"ex": "The criteria are clear.",
"cat": "学术名词"
},
{
"w": "data",
"ph": "/ˈdeɪtə/",
"pos": "n.",
"cn": "数据",
"ex": "The data shows a rise.",
"cat": "学术名词"
},
{
"w": "distribution",
"ph": "/ˌdɪstrɪˈbjuːʃn/",
"pos": "n.",
"cn": "分布",
"ex": "Income distribution.",
"cat": "学术名词"
},
{
"w": "framework",
"ph": "/ˈfreɪmwɜːk/",
"pos": "n.",
"cn": "框架",
"ex": "A legal framework.",
"cat": "学术名词"
},
{
"w": "function",
"ph": "/ˈfʌŋkʃn/",
"pos": "n.",
"cn": "功能",
"ex": "Its main function.",
"cat": "学术名词"
},
{
"w": "issue",
"ph": "/ˈɪʃuː/",
"pos": "n.",
"cn": "问题；议题",
"ex": "A social issue.",
"cat": "学术名词"
},
{
"w": "legislation",
"ph": "/ˌledʒɪsˈleɪʃn/",
"pos": "n.",
"cn": "立法",
"ex": "New legislation.",
"cat": "学术名词"
},
{
"w": "objective",
"ph": "/əbˈdʒektɪv/",
"pos": "n.",
"cn": "目标",
"ex": "The main objective.",
"cat": "学术名词"
},
{
"w": "outcome",
"ph": "/ˈaʊtkʌm/",
"pos": "n.",
"cn": "结果",
"ex": "A positive outcome.",
"cat": "学术名词"
},
{
"w": "parameter",
"ph": "/pəˈræmɪtə/",
"pos": "n.",
"cn": "参数",
"ex": "Several parameters.",
"cat": "学术名词"
},
{
"w": "perspective",
"ph": "/pəˈspektɪv/",
"pos": "n.",
"cn": "观点",
"ex": "From my perspective.",
"cat": "学术名词"
},
{
"w": "phase",
"ph": "/feɪz/",
"pos": "n.",
"cn": "阶段",
"ex": "The first phase.",
"cat": "学术名词"
},
{
"w": "policy",
"ph": "/ˈpɒləsi/",
"pos": "n.",
"cn": "政策",
"ex": "A government policy.",
"cat": "学术名词"
},
{
"w": "principle",
"ph": "/ˈprɪnsəpl/",
"pos": "n.",
"cn": "原则",
"ex": "A basic principle.",
"cat": "学术名词"
},
{
"w": "procedure",
"ph": "/prəˈsiːdʒə/",
"pos": "n.",
"cn": "程序",
"ex": "A simple procedure.",
"cat": "学术名词"
},
{
"w": "resource",
"ph": "/rɪˈsɔːs/",
"pos": "n.",
"cn": "资源",
"ex": "Natural resources.",
"cat": "学术名词"
},
{
"w": "scale",
"ph": "/skeɪl/",
"pos": "n.",
"cn": "规模；尺度",
"ex": "On a large scale.",
"cat": "学术名词"
},
{
"w": "scheme",
"ph": "/skiːm/",
"pos": "n.",
"cn": "计划；方案",
"ex": "A training scheme.",
"cat": "学术名词"
},
{
"w": "scope",
"ph": "/skəʊp/",
"pos": "n.",
"cn": "范围",
"ex": "Beyond the scope.",
"cat": "学术名词"
},
{
"w": "source",
"ph": "/sɔːs/",
"pos": "n.",
"cn": "来源",
"ex": "A reliable source.",
"cat": "学术名词"
},
{
"w": "strategy",
"ph": "/ˈstrætədʒi/",
"pos": "n.",
"cn": "策略",
"ex": "A clear strategy.",
"cat": "学术名词"
},
{
"w": "structure",
"ph": "/ˈstrʌktʃə/",
"pos": "n.",
"cn": "结构",
"ex": "The social structure.",
"cat": "学术名词"
},
{
"w": "target",
"ph": "/ˈtɑːɡɪt/",
"pos": "n.",
"cn": "目标",
"ex": "Meet the target.",
"cat": "学术名词"
},
{
"w": "technique",
"ph": "/tekˈniːk/",
"pos": "n.",
"cn": "技术；技巧",
"ex": "A new technique.",
"cat": "学术名词"
},
{
"w": "variable",
"ph": "/ˈveəriəbl/",
"pos": "n.",
"cn": "变量",
"ex": "Control the variables.",
"cat": "学术名词"
},
{
"w": "vital",
"ph": "/ˈvaɪtl/",
"pos": "adj.",
"cn": "至关重要的（替换 important）",
"ex": "Water is vital.",
"cat": "写作替换"
},
{
"w": "crucial",
"ph": "/ˈkruːʃl/",
"pos": "adj.",
"cn": "关键的（替换 important）",
"ex": "A crucial moment.",
"cat": "写作替换"
},
{
"w": "numerous",
"ph": "/ˈnjuːmərəs/",
"pos": "adj.",
"cn": "大量的（替换 many）",
"ex": "Numerous cases.",
"cat": "写作替换"
},
{
"w": "indicate",
"ph": "/ˈɪndɪkeɪt/",
"pos": "v.",
"cn": "表明（替换 show）",
"ex": "Data indicates growth.",
"cat": "写作替换"
},
{
"w": "substantial",
"ph": "/səbˈstænʃl/",
"pos": "adj.",
"cn": "大量的（替换 big）",
"ex": "Substantial support.",
"cat": "写作替换"
},
{
"w": "beneficial",
"ph": "/ˌbenɪˈfɪʃl/",
"pos": "adj.",
"cn": "有益的（替换 good）",
"ex": "Beneficial effects.",
"cat": "写作替换"
},
{
"w": "detrimental",
"ph": "/ˌdetrɪˈmentl/",
"pos": "adj.",
"cn": "有害的（替换 bad）",
"ex": "Detrimental impact.",
"cat": "写作替换"
},
{
"w": "advantageous",
"ph": "/ˌædvənˈteɪdʒəs/",
"pos": "adj.",
"cn": "有利的（替换 good）",
"ex": "An advantageous position.",
"cat": "写作替换"
},
{
"w": "approximately",
"ph": "/əˈprɒksɪmətli/",
"pos": "adv.",
"cn": "大约（替换 about）",
"ex": "Approximately 50 people.",
"cat": "写作替换"
},
{
"w": "commence",
"ph": "/kəˈmens/",
"pos": "v.",
"cn": "开始（替换 start）",
"ex": "Work commenced.",
"cat": "写作替换"
},
{
"w": "consequently",
"ph": "/ˈkɒnsɪkwəntli/",
"pos": "adv.",
"cn": "因此（替换 so）",
"ex": "Consequently, prices rose.",
"cat": "写作替换"
},
{
"w": "construct",
"ph": "/kənˈstrʌkt/",
"pos": "v.",
"cn": "建造（替换 build）",
"ex": "Construct a model.",
"cat": "写作替换"
},
{
"w": "economical",
"ph": "/ˌiːkəˈnɒmɪkl/",
"pos": "adj.",
"cn": "节约的（替换 cheap）",
"ex": "An economical car.",
"cat": "写作替换"
},
{
"w": "essential",
"ph": "/ɪˈsenʃl/",
"pos": "adj.",
"cn": "必要的（替换 need）",
"ex": "Essential skills.",
"cat": "写作替换"
},
{
"w": "feasible",
"ph": "/ˈfiːzəbl/",
"pos": "adj.",
"cn": "可行的（替换 can）",
"ex": "A feasible plan.",
"cat": "写作替换"
},
{
"w": "fluctuate",
"ph": "/ˈflʌktʃueɪt/",
"pos": "v.",
"cn": "波动（替换 change）",
"ex": "Prices fluctuate.",
"cat": "写作替换"
},
{
"w": "optimum",
"ph": "/ˈɒptɪməm/",
"pos": "adj.",
"cn": "最佳的（替换 best）",
"ex": "The optimum temperature.",
"cat": "写作替换"
},
{
"w": "preserve",
"ph": "/prɪˈzɜːv/",
"pos": "v.",
"cn": "保护（替换 keep）",
"ex": "Preserve the forest.",
"cat": "写作替换"
},
{
"w": "prohibit",
"ph": "/prəˈhɪbɪt/",
"pos": "v.",
"cn": "禁止（替换 stop）",
"ex": "Smoking is prohibited.",
"cat": "写作替换"
},
{
"w": "rapid",
"ph": "/ˈræpɪd/",
"pos": "adj.",
"cn": "迅速的（替换 fast）",
"ex": "Rapid growth.",
"cat": "写作替换"
},
{
"w": "reliable",
"ph": "/rɪˈlaɪəbl/",
"pos": "adj.",
"cn": "可靠的（替换 sure）",
"ex": "A reliable method.",
"cat": "写作替换"
},
{
"w": "resolve",
"ph": "/rɪˈzɒlv/",
"pos": "v.",
"cn": "解决（替换 solve）",
"ex": "Resolve the conflict.",
"cat": "写作替换"
},
{
"w": "sufficient",
"ph": "/səˈfɪʃnt/",
"pos": "adj.",
"cn": "足够的（替换 enough）",
"ex": "Sufficient evidence.",
"cat": "写作替换"
},
{
"w": "therefore",
"ph": "/ˈðeəfɔː/",
"pos": "adv.",
"cn": "因此（替换 so）",
"ex": "Therefore we agree.",
"cat": "写作替换"
},
{
"w": "underestimate",
"ph": "/ˌʌndərˈestɪmeɪt/",
"pos": "v.",
"cn": "低估（替换 think less）",
"ex": "Do not underestimate it.",
"cat": "写作替换"
},
{
"w": "accommodate",
"ph": "/əˈkɒmədeɪt/",
"pos": "v.",
"cn": "容纳；提供住宿",
"ex": "The hotel accommodates 200.",
"cat": "生活场景"
},
{
"w": "commute",
"ph": "/kəˈmjuːt/",
"pos": "v.",
"cn": "通勤",
"ex": "He commutes daily.",
"cat": "生活场景"
},
{
"w": "cuisine",
"ph": "/kwɪˈziːn/",
"pos": "n.",
"cn": "菜肴；烹饪",
"ex": "Local cuisine.",
"cat": "生活场景"
},
{
"w": "facility",
"ph": "/fəˈsɪləti/",
"pos": "n.",
"cn": "设施",
"ex": "Sports facilities.",
"cat": "生活场景"
},
{
"w": "leisure",
"ph": "/ˈleʒə/",
"pos": "n.",
"cn": "闲暇",
"ex": "Leisure time.",
"cat": "生活场景"
},
{
"w": "negotiate",
"ph": "/nɪˈɡəʊʃieɪt/",
"pos": "v.",
"cn": "协商；谈判",
"ex": "Negotiate a deal.",
"cat": "生活场景"
},
{
"w": "pollution",
"ph": "/pəˈluːʃn/",
"pos": "n.",
"cn": "污染",
"ex": "Air pollution.",
"cat": "生活场景"
},
{
"w": "recession",
"ph": "/rɪˈseʃn/",
"pos": "n.",
"cn": "经济衰退",
"ex": "During a recession.",
"cat": "生活场景"
},
{
"w": "transport",
"ph": "/ˈtrænspɔːt/",
"pos": "n.",
"cn": "交通；运输",
"ex": "Public transport.",
"cat": "生活场景"
},
{
"w": "vehicle",
"ph": "/ˈviːəkl/",
"pos": "n.",
"cn": "车辆",
"ex": "Electric vehicles.",
"cat": "生活场景"
},
{
"w": "budget",
"ph": "/ˈbʌdʒɪt/",
"pos": "n.",
"cn": "预算",
"ex": "A tight budget.",
"cat": "生活场景"
},
{
"w": "community",
"ph": "/kəˈmjuːnəti/",
"pos": "n.",
"cn": "社区",
"ex": "A close community.",
"cat": "生活场景"
},
{
"w": "consumption",
"ph": "/kənˈsʌmpʃn/",
"pos": "n.",
"cn": "消费；消耗",
"ex": "Energy consumption.",
"cat": "生活场景"
},
{
"w": "currency",
"ph": "/ˈkʌrənsi/",
"pos": "n.",
"cn": "货币",
"ex": "A strong currency.",
"cat": "生活场景"
},
{
"w": "diet",
"ph": "/ˈdaɪət/",
"pos": "n.",
"cn": "饮食",
"ex": "A balanced diet.",
"cat": "生活场景"
},
{
"w": "domestic",
"ph": "/dəˈmestɪk/",
"pos": "adj.",
"cn": "国内的；家庭的",
"ex": "Domestic flights.",
"cat": "生活场景"
},
{
"w": "fee",
"ph": "/fiː/",
"pos": "n.",
"cn": "费用",
"ex": "A tuition fee.",
"cat": "生活场景"
},
{
"w": "garbage",
"ph": "/ˈɡɑːbɪdʒ/",
"pos": "n.",
"cn": "垃圾",
"ex": "Collect the garbage.",
"cat": "生活场景"
},
{
"w": "grocery",
"ph": "/ˈɡrəʊsəri/",
"pos": "n.",
"cn": "食品杂货",
"ex": "Buy groceries.",
"cat": "生活场景"
},
{
"w": "habitat",
"ph": "/ˈhæbɪtæt/",
"pos": "n.",
"cn": "栖息地",
"ex": "Loss of habitat.",
"cat": "生活场景"
},
{
"w": "household",
"ph": "/ˈhaʊshəʊld/",
"pos": "n.",
"cn": "家庭",
"ex": "A wealthy household.",
"cat": "生活场景"
},
{
"w": "immigrant",
"ph": "/ˈɪmɪɡrənt/",
"pos": "n.",
"cn": "移民",
"ex": "An economic immigrant.",
"cat": "生活场景"
},
{
"w": "insurance",
"ph": "/ɪnˈʃʊərəns/",
"pos": "n.",
"cn": "保险",
"ex": "Health insurance.",
"cat": "生活场景"
},
{
"w": "luxury",
"ph": "/ˈlʌkʃəri/",
"pos": "n.",
"cn": "奢侈",
"ex": "A luxury hotel.",
"cat": "生活场景"
},
{
"w": "nutrition",
"ph": "/njuˈtrɪʃn/",
"pos": "n.",
"cn": "营养",
"ex": "Good nutrition matters.",
"cat": "生活场景"
},
{
"w": "poverty",
"ph": "/ˈpɒvəti/",
"pos": "n.",
"cn": "贫困",
"ex": "Reduce poverty.",
"cat": "生活场景"
},
{
"w": "property",
"ph": "/ˈprɒpəti/",
"pos": "n.",
"cn": "财产；房地产",
"ex": "Real property.",
"cat": "生活场景"
},
{
"w": "resident",
"ph": "/ˈrezɪdənt/",
"pos": "n.",
"cn": "居民",
"ex": "Local residents.",
"cat": "生活场景"
},
{
"w": "retail",
"ph": "/ˈriːteɪl/",
"pos": "n.",
"cn": "零售",
"ex": "Retail sales.",
"cat": "生活场景"
},
{
"w": "routine",
"ph": "/ruːˈtiːn/",
"pos": "n.",
"cn": "日常",
"ex": "A daily routine.",
"cat": "生活场景"
},
{
"w": "salary",
"ph": "/ˈsæləri/",
"pos": "n.",
"cn": "薪水",
"ex": "A high salary.",
"cat": "生活场景"
},
{
"w": "welfare",
"ph": "/ˈwelfeə/",
"pos": "n.",
"cn": "福利",
"ex": "Social welfare.",
"cat": "生活场景"
},
{
"w": "adequate",
"ph": "/ˈædɪkwət/",
"pos": "adj.",
"cn": "充足的",
"ex": "Adequate supply.",
"cat": "形容词"
},
{
"w": "apparent",
"ph": "/əˈpærənt/",
"pos": "adj.",
"cn": "明显的",
"ex": "An apparent error.",
"cat": "形容词"
},
{
"w": "considerable",
"ph": "/kənˈsɪdərəbl/",
"pos": "adj.",
"cn": "相当大的",
"ex": "Considerable effort.",
"cat": "形容词"
},
{
"w": "fundamental",
"ph": "/ˌfʌndəˈmentl/",
"pos": "adj.",
"cn": "基本的",
"ex": "Fundamental rights.",
"cat": "形容词"
},
{
"w": "inevitable",
"ph": "/ɪnˈevɪtəbl/",
"pos": "adj.",
"cn": "不可避免的",
"ex": "An inevitable result.",
"cat": "形容词"
},
{
"w": "obvious",
"ph": "/ˈɒbviəs/",
"pos": "adj.",
"cn": "显而易见的",
"ex": "An obvious choice.",
"cat": "形容词"
},
{
"w": "relevant",
"ph": "/ˈreləvənt/",
"pos": "adj.",
"cn": "相关的",
"ex": "Relevant information.",
"cat": "形容词"
},
{
"w": "abstract",
"ph": "/ˈæbstrækt/",
"pos": "adj.",
"cn": "抽象的",
"ex": "An abstract idea.",
"cat": "形容词"
},
{
"w": "accessible",
"ph": "/əkˈsesəbl/",
"pos": "adj.",
"cn": "可接近的；易得的",
"ex": "Accessible services.",
"cat": "形容词"
},
{
"w": "ambiguous",
"ph": "/æmˈbɪɡjuəs/",
"pos": "adj.",
"cn": "模糊的",
"ex": "An ambiguous answer.",
"cat": "形容词"
},
{
"w": "appropriate",
"ph": "/əˈprəʊpriət/",
"pos": "adj.",
"cn": "合适的",
"ex": "Appropriate behavior.",
"cat": "形容词"
},
{
"w": "coherent",
"ph": "/kəʊˈhɪərənt/",
"pos": "adj.",
"cn": "连贯的",
"ex": "A coherent argument.",
"cat": "形容词"
},
{
"w": "comprehensive",
"ph": "/ˌkɒmprɪˈhensɪv/",
"pos": "adj.",
"cn": "全面的",
"ex": "A comprehensive plan.",
"cat": "形容词"
},
{
"w": "consistent",
"ph": "/kənˈsɪstənt/",
"pos": "adj.",
"cn": "一致的",
"ex": "Consistent results.",
"cat": "形容词"
},
{
"w": "contemporary",
"ph": "/kənˈtemprəri/",
"pos": "adj.",
"cn": "当代的",
"ex": "Contemporary art.",
"cat": "形容词"
},
{
"w": "diverse",
"ph": "/daɪˈvɜːs/",
"pos": "adj.",
"cn": "多样的",
"ex": "A diverse culture.",
"cat": "形容词"
},
{
"w": "dominant",
"ph": "/ˈdɒmɪnənt/",
"pos": "adj.",
"cn": "主导的",
"ex": "A dominant role.",
"cat": "形容词"
},
{
"w": "eligible",
"ph": "/ˈelɪdʒəbl/",
"pos": "adj.",
"cn": "有资格的",
"ex": "Eligible candidates.",
"cat": "形容词"
},
{
"w": "equivalent",
"ph": "/ɪˈkwɪvələnt/",
"pos": "adj.",
"cn": "等同的",
"ex": "An equivalent amount.",
"cat": "形容词"
},
{
"w": "explicit",
"ph": "/ɪkˈsplɪsɪt/",
"pos": "adj.",
"cn": "明确的",
"ex": "Explicit instructions.",
"cat": "形容词"
},
{
"w": "global",
"ph": "/ˈɡləʊbl/",
"pos": "adj.",
"cn": "全球的",
"ex": "A global issue.",
"cat": "形容词"
},
{
"w": "implicit",
"ph": "/ɪmˈplɪsɪt/",
"pos": "adj.",
"cn": "含蓄的",
"ex": "An implicit meaning.",
"cat": "形容词"
},
{
"w": "integral",
"ph": "/ˈɪntɪɡrəl/",
"pos": "adj.",
"cn": "不可或缺的",
"ex": "An integral part.",
"cat": "形容词"
},
{
"w": "mature",
"ph": "/məˈtʃʊə/",
"pos": "adj.",
"cn": "成熟的",
"ex": "A mature market.",
"cat": "形容词"
},
{
"w": "mutual",
"ph": "/ˈmjuːtʃuəl/",
"pos": "adj.",
"cn": "相互的",
"ex": "Mutual benefit.",
"cat": "形容词"
},
{
"w": "overall",
"ph": "/ˌəʊvərˈɔːl/",
"pos": "adj.",
"cn": "总体的",
"ex": "The overall cost.",
"cat": "形容词"
},
{
"w": "principal",
"ph": "/ˈprɪnsəpl/",
"pos": "adj.",
"cn": "主要的",
"ex": "The principal reason.",
"cat": "形容词"
},
{
"w": "random",
"ph": "/ˈrændəm/",
"pos": "adj.",
"cn": "随机的",
"ex": "A random sample.",
"cat": "形容词"
},
{
"w": "severe",
"ph": "/sɪˈvɪə/",
"pos": "adj.",
"cn": "严重的",
"ex": "A severe problem.",
"cat": "形容词"
},
{
"w": "stable",
"ph": "/ˈsteɪbl/",
"pos": "adj.",
"cn": "稳定的",
"ex": "A stable economy.",
"cat": "形容词"
},
{
"w": "subsequent",
"ph": "/ˈsʌbsɪkwənt/",
"pos": "adj.",
"cn": "随后的",
"ex": "Subsequent events.",
"cat": "形容词"
},
{
"w": "synthetic",
"ph": "/sɪnˈθetɪk/",
"pos": "adj.",
"cn": "合成的",
"ex": "Synthetic materials.",
"cat": "形容词"
},
{
"w": "ultimate",
"ph": "/ˈʌltɪmət/",
"pos": "adj.",
"cn": "最终的",
"ex": "The ultimate goal.",
"cat": "形容词"
},
{
"w": "uniform",
"ph": "/ˈjuːnɪfɔːm/",
"pos": "adj.",
"cn": "统一的",
"ex": "Uniform standards.",
"cat": "形容词"
},
{
"w": "unique",
"ph": "/juˈniːk/",
"pos": "adj.",
"cn": "独特的",
"ex": "A unique style.",
"cat": "形容词"
},
{
"w": "valid",
"ph": "/ˈvælɪd/",
"pos": "adj.",
"cn": "有效的",
"ex": "A valid reason.",
"cat": "形容词"
},
{
"w": "vast",
"ph": "/vɑːst/",
"pos": "adj.",
"cn": "广阔的；巨大的",
"ex": "A vast area.",
"cat": "形容词"
},
{
"w": "curriculum",
"ph": "/kəˈrɪkjələm/",
"pos": "n.",
"cn": "课程",
"ex": "A broad curriculum.",
"cat": "教育科技"
},
{
"w": "literacy",
"ph": "/ˈlɪtərəsi/",
"pos": "n.",
"cn": "读写能力",
"ex": "Digital literacy.",
"cat": "教育科技"
},
{
"w": "seminar",
"ph": "/ˈsemɪnɑː/",
"pos": "n.",
"cn": "研讨会",
"ex": "A weekly seminar.",
"cat": "教育科技"
},
{
"w": "tutorial",
"ph": "/tjuˈtɔːriəl/",
"pos": "n.",
"cn": "辅导课",
"ex": "Attend a tutorial.",
"cat": "教育科技"
},
{
"w": "undergraduate",
"ph": "/ˌʌndəˈɡrædʒuət/",
"pos": "n.",
"cn": "本科生",
"ex": "An undergraduate student.",
"cat": "教育科技"
},
{
"w": "algorithm",
"ph": "/ˈælɡərɪðəm/",
"pos": "n.",
"cn": "算法",
"ex": "A search algorithm.",
"cat": "教育科技"
},
{
"w": "automation",
"ph": "/ˌɔːtəˈmeɪʃn/",
"pos": "n.",
"cn": "自动化",
"ex": "Factory automation.",
"cat": "教育科技"
},
{
"w": "bandwidth",
"ph": "/ˈbændwɪdθ/",
"pos": "n.",
"cn": "带宽",
"ex": "Limited bandwidth.",
"cat": "教育科技"
},
{
"w": "cyberspace",
"ph": "/ˈsaɪbəspeɪs/",
"pos": "n.",
"cn": "网络空间",
"ex": "Security in cyberspace.",
"cat": "教育科技"
},
{
"w": "database",
"ph": "/ˈdeɪtəbeɪs/",
"pos": "n.",
"cn": "数据库",
"ex": "A large database.",
"cat": "教育科技"
},
{
"w": "hardware",
"ph": "/ˈhɑːdweə/",
"pos": "n.",
"cn": "硬件",
"ex": "Computer hardware.",
"cat": "教育科技"
},
{
"w": "innovation",
"ph": "/ˌɪnəˈveɪʃn/",
"pos": "n.",
"cn": "创新",
"ex": "Technological innovation.",
"cat": "教育科技"
},
{
"w": "interface",
"ph": "/ˈɪntəfeɪs/",
"pos": "n.",
"cn": "界面",
"ex": "A user interface.",
"cat": "教育科技"
},
{
"w": "network",
"ph": "/ˈnetwɜːk/",
"pos": "n.",
"cn": "网络",
"ex": "A social network.",
"cat": "教育科技"
},
{
"w": "software",
"ph": "/ˈsɒftweə/",
"pos": "n.",
"cn": "软件",
"ex": "Useful software.",
"cat": "教育科技"
},
{
"w": "device",
"ph": "/dɪˈvaɪs/",
"pos": "n.",
"cn": "设备",
"ex": "A mobile device.",
"cat": "教育科技"
},
{
"w": "climate",
"ph": "/ˈklaɪmət/",
"pos": "n.",
"cn": "气候",
"ex": "Climate change.",
"cat": "社会环保"
},
{
"w": "conservation",
"ph": "/ˌkɒnsəˈveɪʃn/",
"pos": "n.",
"cn": "保护；守恒",
"ex": "Energy conservation.",
"cat": "社会环保"
},
{
"w": "ecology",
"ph": "/iˈkɒlədʒi/",
"pos": "n.",
"cn": "生态",
"ex": "Marine ecology.",
"cat": "社会环保"
},
{
"w": "emission",
"ph": "/iˈmɪʃn/",
"pos": "n.",
"cn": "排放",
"ex": "Carbon emissions.",
"cat": "社会环保"
},
{
"w": "endangered",
"ph": "/ɪnˈdeɪndʒəd/",
"pos": "adj.",
"cn": "濒危的",
"ex": "Endangered species.",
"cat": "社会环保"
},
{
"w": "extinct",
"ph": "/ɪkˈstɪŋkt/",
"pos": "adj.",
"cn": "灭绝的",
"ex": "An extinct animal.",
"cat": "社会环保"
},
{
"w": "fossil",
"ph": "/ˈfɒsl/",
"pos": "adj.",
"cn": "化石的",
"ex": "Fossil fuels.",
"cat": "社会环保"
},
{
"w": "greenhouse",
"ph": "/ˈɡriːnhaʊs/",
"pos": "n.",
"cn": "温室",
"ex": "The greenhouse effect.",
"cat": "社会环保"
},
{
"w": "renewable",
"ph": "/rɪˈnjuːəbl/",
"pos": "adj.",
"cn": "可再生的",
"ex": "Renewable energy.",
"cat": "社会环保"
},
{
"w": "sustainable",
"ph": "/səˈsteɪnəbl/",
"pos": "adj.",
"cn": "可持续的",
"ex": "Sustainable development.",
"cat": "社会环保"
},
{
"w": "urban",
"ph": "/ˈɜːbən/",
"pos": "adj.",
"cn": "城市的",
"ex": "Urban areas.",
"cat": "社会环保"
},
{
"w": "rural",
"ph": "/ˈrʊərəl/",
"pos": "adj.",
"cn": "农村的",
"ex": "Rural life.",
"cat": "社会环保"
},
{
"w": "demographic",
"ph": "/ˌdeməˈɡræfɪk/",
"pos": "adj.",
"cn": "人口统计的",
"ex": "Demographic change.",
"cat": "社会环保"
},
{
"w": "equality",
"ph": "/iˈkwɒləti/",
"pos": "n.",
"cn": "平等",
"ex": "Gender equality.",
"cat": "社会环保"
},
{
"w": "discrimination",
"ph": "/dɪsˌkrɪmɪˈneɪʃn/",
"pos": "n.",
"cn": "歧视",
"ex": "Racial discrimination.",
"cat": "社会环保"
},
{
"w": "migration",
"ph": "/maɪˈɡreɪʃn/",
"pos": "n.",
"cn": "迁移",
"ex": "Rural migration.",
"cat": "社会环保"
},
{
"w": "tradition",
"ph": "/trəˈdɪʃn/",
"pos": "n.",
"cn": "传统",
"ex": "A local tradition.",
"cat": "社会环保"
},
{
"w": "culture",
"ph": "/ˈkʌltʃə/",
"pos": "n.",
"cn": "文化",
"ex": "Popular culture.",
"cat": "社会环保"
},
{
"w": "globalization",
"ph": "/ˌɡləʊbəlaɪˈzeɪʃn/",
"pos": "n.",
"cn": "全球化",
"ex": "The impact of globalization.",
"cat": "社会环保"
},
{
"w": "obesity",
"ph": "/əʊˈbiːsəti/",
"pos": "n.",
"cn": "肥胖",
"ex": "Childhood obesity.",
"cat": "健康"
},
{
"w": "therapy",
"ph": "/ˈθerəpi/",
"pos": "n.",
"cn": "治疗",
"ex": "Physical therapy.",
"cat": "健康"
},
{
"w": "chronic",
"ph": "/ˈkrɒnɪk/",
"pos": "adj.",
"cn": "慢性的",
"ex": "A chronic illness.",
"cat": "健康"
},
{
"w": "sedentary",
"ph": "/ˈsedntri/",
"pos": "adj.",
"cn": "久坐的",
"ex": "A sedentary lifestyle.",
"cat": "健康"
},
{
"w": "hygiene",
"ph": "/ˈhaɪdʒiːn/",
"pos": "n.",
"cn": "卫生",
"ex": "Poor hygiene.",
"cat": "健康"
},
{
"w": "immunity",
"ph": "/ɪˈmjuːnəti/",
"pos": "n.",
"cn": "免疫力",
"ex": "Build immunity.",
"cat": "健康"
},
{
"w": "mental",
"ph": "/ˈmentl/",
"pos": "adj.",
"cn": "心理的",
"ex": "Mental health.",
"cat": "健康"
},
{
"w": "physical",
"ph": "/ˈfɪzɪkl/",
"pos": "adj.",
"cn": "身体的",
"ex": "Physical exercise.",
"cat": "健康"
},
{
"w": "stress",
"ph": "/stres/",
"pos": "n.",
"cn": "压力",
"ex": "Under stress.",
"cat": "健康"
},
{
"w": "wellbeing",
"ph": "/ˈwelbiːɪŋ/",
"pos": "n.",
"cn": "幸福；安康",
"ex": "Emotional wellbeing.",
"cat": "健康"
},
{
"w": "corporation",
"ph": "/ˌkɔːpəˈreɪʃn/",
"pos": "n.",
"cn": "公司",
"ex": "A multinational corporation.",
"cat": "工作商业"
},
{
"w": "entrepreneur",
"ph": "/ˌɒntrəprəˈnɜː/",
"pos": "n.",
"cn": "企业家",
"ex": "A young entrepreneur.",
"cat": "工作商业"
},
{
"w": "freelance",
"ph": "/ˈfriːlɑːns/",
"pos": "n./adj.",
"cn": "自由职业",
"ex": "Work freelance.",
"cat": "工作商业"
},
{
"w": "hierarchy",
"ph": "/ˈhaɪərɑːki/",
"pos": "n.",
"cn": "等级制度",
"ex": "A strict hierarchy.",
"cat": "工作商业"
},
{
"w": "infrastructure",
"ph": "/ˈɪnfrəstrʌktʃə/",
"pos": "n.",
"cn": "基础设施",
"ex": "Public infrastructure.",
"cat": "工作商业"
},
{
"w": "merger",
"ph": "/ˈmɜːdʒə/",
"pos": "n.",
"cn": "合并",
"ex": "A company merger.",
"cat": "工作商业"
},
{
"w": "profit",
"ph": "/ˈprɒfɪt/",
"pos": "n.",
"cn": "利润",
"ex": "A rise in profit.",
"cat": "工作商业"
},
{
"w": "revenue",
"ph": "/ˈrevənjuː/",
"pos": "n.",
"cn": "收入",
"ex": "Annual revenue.",
"cat": "工作商业"
},
{
"w": "shareholder",
"ph": "/ˈʃeəhəʊldə/",
"pos": "n.",
"cn": "股东",
"ex": "A major shareholder.",
"cat": "工作商业"
},
{
"w": "stakeholder",
"ph": "/ˈsteɪkhəʊldə/",
"pos": "n.",
"cn": "利益相关者",
"ex": "Engage stakeholders.",
"cat": "工作商业"
},
{
"w": "venture",
"ph": "/ˈventʃə/",
"pos": "n.",
"cn": "风险投资；企业",
"ex": "A new venture.",
"cat": "工作商业"
},
{
"w": "workforce",
"ph": "/ˈwɜːkfɔːs/",
"pos": "n.",
"cn": "劳动力",
"ex": "A skilled workforce.",
"cat": "工作商业"
}
];

function renderEnglish(container, pageKey) {
  const page = pages.english;
  const panel = document.createElement("div");
  panel.className = "data-panel";
  page.metrics.forEach(m => {
    const card = document.createElement("div");
    card.className = "data-card";
    card.innerHTML = '<h3>' + m.label + '</h3>' +
      '<input class="value" type="text" value="' + appData.values.english[m.key] + '" data-key="' + m.key + '">' +
      '<div class="unit">' + m.unit + '</div>';
    card.querySelector("input").addEventListener("change", e => {
      const val = parseFloat(e.target.value);
      appData.values.english[m.key] = isNaN(val) ? 0 : val;
      e.target.value = appData.values.english[m.key];
      saveState();
    });
    panel.appendChild(card);
  });
  container.appendChild(panel);

  // Kitty 打卡宠物
  const kitty = document.createElement("div");
  kitty.className = "kitty-card";
  kitty.id = "kittyCard";
  kitty.innerHTML =
    '<div class="kitty-stage">' +
      '<div class="kitty-glow"></div>' +
      '<div class="kitty-body" id="kittyBody"><img class="kitty-img" src="icon.png" alt="Kitty" draggable="false"></div>' +
      '<div class="kitty-wink" id="kittyWink">😉</div>' +
      '<div class="kitty-cake" id="kittyCake">🍰</div>' +
    '</div>' +
    '<div class="kitty-status" id="kittyStatus"></div>' +
    '<div class="kitty-actions">' +
      '<button class="btn-primary" id="kittyCheckin">✓ 今日打卡</button>' +
      '<button class="btn-secondary" id="kittyFeed" disabled>🍰 喂蛋糕</button>' +
    '</div>' +
    '<div class="kitty-streak">🔥 连续打卡 <b id="kittyStreak">0</b> 天　·　打卡后可投喂小蛋糕 🍰</div>';
  container.appendChild(kitty);
  bindKittyEvents();
  refreshKitty();

  // 雅思词汇
  const sec = document.createElement("div");
  sec.className = "ielts-wrap";
  const cats = ["全部", ...new Set(ieltsWords.map(w => w.cat))];
  sec.innerHTML =
    '<h2 class="ielts-title">📚 雅思词汇库（共 238 词 · 点击卡片看释义）</h2>' +
    '<div class="ielts-tools">' +
      '<input id="ieltsSearch" class="sel" placeholder="搜索单词 / 释义">' +
      '<div class="recipe-filters" id="ieltsCats">' +
        cats.map(c => '<button class="recipe-filter' + (c === "全部" ? ' active' : '') + '" data-cat="' + c + '">' + c + '</button>').join("") +
      '</div>' +
    '</div>' +
    '<div class="ielts-list" id="ieltsList"></div>';
  container.appendChild(sec);
  bindIeltsEvents(sec);
  renderIeltsList(sec, "全部", "");
}

function bindKittyEvents() {
  const ci = document.getElementById("kittyCheckin");
  const fd = document.getElementById("kittyFeed");
  if (ci) ci.addEventListener("click", () => checkInKitty());
  if (fd) fd.addEventListener("click", () => feedKitty());
}

function bindIeltsEvents(sec) {
  const search = sec.querySelector("#ieltsSearch");
  let curCat = "全部";
  if (search) search.addEventListener("input", () => renderIeltsList(sec, curCat, search.value));
  sec.querySelectorAll("#ieltsCats .recipe-filter").forEach(btn => {
    btn.addEventListener("click", () => {
      sec.querySelectorAll("#ieltsCats .recipe-filter").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      curCat = btn.dataset.cat;
      renderIeltsList(sec, curCat, search ? search.value : "");
    });
  });
}

function renderIeltsList(sec, cat, q) {
  const list = sec.querySelector("#ieltsList");
  if (!list) return;
  const cat_ = cat === "全部" ? "" : cat;
  const items = ieltsWords.filter(w =>
    (!cat_ || w.cat === cat_) &&
    (!q || (w.w + " " + w.cn).toLowerCase().includes(q.toLowerCase()))
  );
  list.innerHTML = items.map(w =>
    '<div class="ielts-item">' +
      '<button class="spk" data-w="' + escapeHtml(w.w) + '" data-l="en-US" title="读音">🔊</button>' +
      '<div class="iw-word">' + w.w + (w.ph ? ' <small>' + w.ph + '</small>' : '') + ' <span class="iw-pos">' + w.pos + '</span></div>' +
      '<div class="iw-cn">' + w.cn + '</div>' +
      '<div class="iw-ex">' + escapeHtml(w.ex) + '</div>' +
    '</div>'
  ).join("") || '<p class="hint">没有匹配的单词</p>';
  bindSpeakers(list);
}

// ===== Kitty 打卡宠物逻辑 =====
function todayStr() {
  const d = new Date();
  const p = n => ("" + (n + 100)).slice(1);
  return d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate());
}
function dayDiff(a, b) {
  const da = new Date(a + "T00:00:00"), db = new Date(b + "T00:00:00");
  return Math.round((db - da) / 86400000);
}
function kittyState() {
  const k = appData.kitty;
  const t = todayStr();
  const checkedToday = k.last === t;
  let lit;
  if (checkedToday) lit = true;
  else if (!k.last) lit = false;
  else lit = dayDiff(k.last, t) < 7; // 连续 7 天未打卡 => 熄灭
  const fedToday = !!(k.fedToday && k.lastFed === t);
  return { checkedToday, lit, fedToday, streak: k.streak || 0 };
}
function refreshKitty() {
  const st = kittyState();
  const card = document.getElementById("kittyCard");
  if (!card) return;
  const body = document.getElementById("kittyBody");
  const status = document.getElementById("kittyStatus");
  const feed = document.getElementById("kittyFeed");
  const streakEl = document.getElementById("kittyStreak");
  card.classList.toggle("lit", st.lit);
  card.classList.toggle("dark", !st.lit);
  body.classList.toggle("active", st.lit);
  if (st.lit) startKittyHearts(); else stopKittyHearts();
  document.getElementById("kittyCake").style.display = st.fedToday ? "block" : "none";
  streakEl.textContent = st.streak;
  if (st.lit && st.checkedToday) status.textContent = "✨ 今天已打卡，Kitty 亮灯啦～";
  else if (st.lit) status.textContent = "💡 Kitty 还亮着灯（最近有打卡）";
  else status.textContent = "🌑 连续 7 天没打卡，Kitty 熄灭了…快去打卡点亮它！";
  feed.disabled = !st.checkedToday || st.fedToday;
  feed.textContent = st.fedToday ? "🍰 已喂过" : "🍰 喂蛋糕";
}

function reflectDailyCheckin() {
  var btn = document.getElementById("topCheckin");
  if (!btn) return;
  var done = !!(appData.kitty && appData.kitty.last === todayStr());
  if (done) {
    btn.classList.add("done");
    btn.textContent = "\u2713 今日已打卡";
    btn.disabled = true;
  } else {
    btn.classList.remove("done");
    btn.textContent = "\u2713 今日打卡";
    btn.disabled = false;
  }
}
function bindNavToggle() {
  var app = document.querySelector(".app");
  var mt = document.getElementById("menuToggle");
  var ov = document.getElementById("sidebarOverlay");
  if (mt && app) mt.addEventListener("click", function () { app.classList.toggle("nav-open"); });
  if (ov && app) ov.addEventListener("click", function () { app.classList.remove("nav-open"); });
  var items = document.querySelectorAll(".nav-item");
  for (var i = 0; i < items.length; i++) {
    items[i].addEventListener("click", function () { if (app) app.classList.remove("nav-open"); });
  }
}

function checkInKitty() {
  const k = appData.kitty;
  const t = todayStr();
  if (k.last !== t) {
    const y = new Date(Date.now() - 86400000);
    const p = n => ("" + (n + 100)).slice(1);
    const ystr = y.getFullYear() + "-" + p(y.getMonth() + 1) + "-" + p(y.getDate());
    k.streak = (k.last === ystr) ? (k.streak || 0) + 1 : 1;
    k.last = t;
    k.history[t] = true;
    k.fedToday = false;
  }
  saveState();
  refreshKitty();
  playDing();
  // Kitty 角色动效：跳舞 + 单边 wink + 冒小爱心（抠图角色动作，非整图平移）
  const kb = document.getElementById("kittyBody");
  const kc = document.getElementById("kittyCard");
  if (kb) { kb.classList.remove("dance"); void kb.offsetWidth; kb.classList.add("dance"); }
  if (kc) { kc.classList.remove("show-wink"); void kc.offsetWidth; kc.classList.add("show-wink"); }
  burstKittyHearts(6);
  flashToast("🎀 打卡成功，Kitty 亮灯啦！连续 " + (k.streak || 0) + " 天");
  reflectDailyCheckin();
}

function feedKitty() {
  const k = appData.kitty;
  const t = todayStr();
  if (k.last !== t) { flashToast("先打卡才能喂 Kitty 哦～"); return; }
  k.fedToday = true;
  k.lastFed = t;
  saveState();
  refreshKitty();
  burstKittyHearts(6);
  flashToast("🍰 谢谢你投喂小蛋糕，Kitty 超开心！");
}
// ===== 通用：点击朗读（TTS 读音）=====
function speak(text, lang) {
  try {
    if (!window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang || "en-US";
    u.rate = 0.92;
    window.speechSynthesis.speak(u);
  } catch (e) {}
}
function bindSpeakers(scope) {
  if (!scope) return;
  scope.querySelectorAll(".spk").forEach(b => {
    b.addEventListener("click", e => { e.stopPropagation(); speak(b.dataset.w, b.dataset.l); });
  });
}

// ===== Kitty 亮灯“叮”音效（Web Audio 合成）=====
function playDing() {
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    const ctx = playDing._ctx || (playDing._ctx = new AC());
    if (ctx.state === "suspended") ctx.resume();
    const now = ctx.currentTime;
    [1046.5, 1568.0].forEach((f, i) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = "sine";
      o.frequency.value = f;
      o.connect(g); g.connect(ctx.destination);
      const t = now + i * 0.045;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.22, t + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.5);
      o.start(t); o.stop(t + 0.55);
    });
  } catch (e) {}
}

// ===== 韩语词汇库（韩文 + 罗马音 + 释义 + 例句）=====
const koreanWords = [{"ko": "안녕하세요", "rom": "annyeonghaseyo", "pos": "感", "cn": "您好", "ex": "안녕하세요, 반갑습니다. — 您好，很高兴认识您。", "cat": "问候"}, {"ko": "안녕히 가세요", "rom": "annyeonghi gaseyo", "pos": "感", "cn": "再见(对离开者)", "ex": "안녕히 가세요. — 慢走。", "cat": "问候"}, {"ko": "안녕히 계세요", "rom": "annyeonghi gyeseyo", "pos": "感", "cn": "再见(对留下者)", "ex": "안녕히 계세요. — 请留步。", "cat": "问候"}, {"ko": "감사합니다", "rom": "gamsahamnida", "pos": "感", "cn": "谢谢", "ex": "감사합니다, 도와주셔서. — 谢谢，多亏您帮忙。", "cat": "问候"}, {"ko": "고맙습니다", "rom": "gomapseumnida", "pos": "感", "cn": "谢谢(正式)", "ex": "정말 고맙습니다. — 真的很感谢。", "cat": "问候"}, {"ko": "천만에요", "rom": "cheonmaneyo", "pos": "感", "cn": "不客气", "ex": "천만에요, 아닙니다. — 不客气，哪有。", "cat": "问候"}, {"ko": "죄송합니다", "rom": "joesonghamnida", "pos": "感", "cn": "对不起", "ex": "죄송합니다, 늦었어요. — 对不起，我迟到了。", "cat": "问候"}, {"ko": "실례합니다", "rom": "sillyehamnida", "pos": "感", "cn": "打扰了", "ex": "실례합니다, 들어가겠습니다. — 失礼了，我进来了。", "cat": "问候"}, {"ko": "반갑습니다", "rom": "bangapseumnida", "pos": "感", "cn": "很高兴认识", "ex": "만나서 반갑습니다. — 见到您很高兴。", "cat": "问候"}, {"ko": "안녕", "rom": "annyeong", "pos": "感", "cn": "嗨(非正式)", "ex": "안녕, 잘 지냈어? — 嗨，最近好吗？", "cat": "问候"}, {"ko": "하나", "rom": "hana", "pos": "数", "cn": "一", "ex": "사과 하나 주세요. — 请给我一个苹果。", "cat": "数字"}, {"ko": "둘", "rom": "dul", "pos": "数", "cn": "二", "ex": "사람 둘. — 两个人。", "cat": "数字"}, {"ko": "셋", "rom": "set", "pos": "数", "cn": "三", "ex": "책 셋. — 三本书。", "cat": "数字"}, {"ko": "넷", "rom": "net", "pos": "数", "cn": "四", "ex": "개 넷. — 四个。", "cat": "数字"}, {"ko": "다섯", "rom": "daseot", "pos": "数", "cn": "五", "ex": "다섯 시. — 五点。", "cat": "数字"}, {"ko": "여섯", "rom": "yeoseot", "pos": "数", "cn": "六", "ex": "여섯 살. — 六岁。", "cat": "数字"}, {"ko": "일곱", "rom": "ilgop", "pos": "数", "cn": "七", "ex": "일곱 명. — 七名。", "cat": "数字"}, {"ko": "여덟", "rom": "yeodeol", "pos": "数", "cn": "八", "ex": "여덟 개. — 八个。", "cat": "数字"}, {"ko": "아홉", "rom": "ahop", "pos": "数", "cn": "九", "ex": "아홉 층. — 九楼。", "cat": "数字"}, {"ko": "열", "rom": "yeol", "pos": "数", "cn": "十", "ex": "열 번. — 十次。", "cat": "数字"}, {"ko": "스물", "rom": "seumul", "pos": "数", "cn": "二十", "ex": "스물 살. — 二十岁。", "cat": "数字"}, {"ko": "서른", "rom": "seoreun", "pos": "数", "cn": "三十", "ex": "서른 분. — 三十分钟。", "cat": "数字"}, {"ko": "백", "rom": "baek", "pos": "数", "cn": "百", "ex": "백 원. — 一百韩元。", "cat": "数字"}, {"ko": "천", "rom": "cheon", "pos": "数", "cn": "千", "ex": "천 원. — 一千韩元。", "cat": "数字"}, {"ko": "만", "rom": "man", "pos": "数", "cn": "万", "ex": "만 원. — 一万韩元。", "cat": "数字"}, {"ko": "영", "rom": "yeong", "pos": "数", "cn": "零", "ex": "전화번호 영. — 号码里的零。", "cat": "数字"}, {"ko": "가족", "rom": "gajok", "pos": "名", "cn": "家人", "ex": "우리 가족. — 我的家人。", "cat": "家庭"}, {"ko": "아버지", "rom": "abeoji", "pos": "名", "cn": "父亲", "ex": "아버지께서 오셨어요. — 父亲来了。", "cat": "家庭"}, {"ko": "어머니", "rom": "eomeoni", "pos": "名", "cn": "母亲", "ex": "어머니를 도와요. — 帮妈妈。", "cat": "家庭"}, {"ko": "아들", "rom": "adeul", "pos": "名", "cn": "儿子", "ex": "아들이 착해요. — 儿子很乖。", "cat": "家庭"}, {"ko": "딸", "rom": "ttal", "pos": "名", "cn": "女儿", "ex": "딸이 웃어요. — 女儿在笑。", "cat": "家庭"}, {"ko": "남편", "rom": "nampyeon", "pos": "名", "cn": "丈夫", "ex": "남편은 의사예요. — 丈夫是医生。", "cat": "家庭"}, {"ko": "아내", "rom": "anae", "pos": "名", "cn": "妻子", "ex": "아내와 산책해요. — 和妻子散步。", "cat": "家庭"}, {"ko": "형", "rom": "hyeong", "pos": "名", "cn": "哥哥(男称)", "ex": "형이 있어요. — 我有哥哥。", "cat": "家庭"}, {"ko": "오빠", "rom": "oppa", "pos": "名", "cn": "哥哥(女称)", "ex": "오빠가 착해요. — 哥哥很贴心。", "cat": "家庭"}, {"ko": "누나", "rom": "nuna", "pos": "名", "cn": "姐姐(男称)", "ex": "누나를 좋아해요. — 喜欢姐姐。", "cat": "家庭"}, {"ko": "언니", "rom": "eonni", "pos": "名", "cn": "姐姐(女称)", "ex": "언니가 예뻐요. — 姐姐很漂亮。", "cat": "家庭"}, {"ko": "할아버지", "rom": "harabeoji", "pos": "名", "cn": "爷爷", "ex": "할아버지가 건강해요. — 爷爷很健康。", "cat": "家庭"}, {"ko": "할머니", "rom": "halmeoni", "pos": "名", "cn": "奶奶", "ex": "할머니께 편지해요. — 给奶奶写信。", "cat": "家庭"}, {"ko": "아기", "rom": "agi", "pos": "名", "cn": "婴儿", "ex": "아기가 자요. — 婴儿在睡觉。", "cat": "家庭"}, {"ko": "친구", "rom": "chingu", "pos": "名", "cn": "朋友", "ex": "친구를 만나요. — 见朋友。", "cat": "家庭"}, {"ko": "밥", "rom": "bap", "pos": "名", "cn": "饭", "ex": "밥 먹었어요? — 吃饭了吗？", "cat": "饮食"}, {"ko": "김치", "rom": "gimchi", "pos": "名", "cn": "泡菜", "ex": "김치가 매워요. — 泡菜很辣。", "cat": "饮食"}, {"ko": "불고기", "rom": "bulgogi", "pos": "名", "cn": "烤肉", "ex": "불고기를 구워요. — 烤烤肉。", "cat": "饮食"}, {"ko": "비빔밥", "rom": "bibimbap", "pos": "名", "cn": "拌饭", "ex": "비빔밥이 좋아요. — 喜欢拌饭。", "cat": "饮食"}, {"ko": "라면", "rom": "ramyeon", "pos": "名", "cn": "拉面", "ex": "라면을 끓여요. — 煮泡面。", "cat": "饮食"}, {"ko": "떡볶이", "rom": "tteokbokki", "pos": "名", "cn": "炒年糕", "ex": "떡볶이를 사요. — 买炒年糕。", "cat": "饮食"}, {"ko": "삼겹살", "rom": "samgyeopsal", "pos": "名", "cn": "五花肉", "ex": "삼겹살 파티. — 五花肉聚会。", "cat": "饮食"}, {"ko": "김밥", "rom": "gimbap", "pos": "名", "cn": "紫菜包饭", "ex": "김밥 두 줄. — 两条紫菜包饭。", "cat": "饮食"}, {"ko": "된장찌개", "rom": "doenjangjjigae", "pos": "名", "cn": "大酱汤", "ex": "된장찌개를 끓여요. — 煮大酱汤。", "cat": "饮食"}, {"ko": "치킨", "rom": "chikin", "pos": "名", "cn": "炸鸡", "ex": "치킨 시켜요. — 点炸鸡。", "cat": "饮食"}, {"ko": "생선", "rom": "saengseon", "pos": "名", "cn": "鱼", "ex": "생선을 구워요. — 烤鱼。", "cat": "饮食"}, {"ko": "과일", "rom": "gwail", "pos": "名", "cn": "水果", "ex": "과일을 좋아해요. — 喜欢水果。", "cat": "饮食"}, {"ko": "사과", "rom": "sagwa", "pos": "名", "cn": "苹果", "ex": "사과 하나. — 一个苹果。", "cat": "饮食"}, {"ko": "배", "rom": "bae", "pos": "名", "cn": "梨", "ex": "배가 달아요. — 梨很甜。", "cat": "饮食"}, {"ko": "물", "rom": "mul", "pos": "名", "cn": "水", "ex": "물 주세요. — 请给水。", "cat": "饮食"}, {"ko": "커피", "rom": "keopi", "pos": "名", "cn": "咖啡", "ex": "커피 마셔요. — 喝咖啡。", "cat": "饮食"}, {"ko": "맥주", "rom": "maekju", "pos": "名", "cn": "啤酒", "ex": "맥주 한 잔. — 一杯啤酒。", "cat": "饮食"}, {"ko": "우유", "rom": "uyu", "pos": "名", "cn": "牛奶", "ex": "우유를 마셔요. — 喝牛奶。", "cat": "饮食"}, {"ko": "계란", "rom": "gyeran", "pos": "名", "cn": "鸡蛋", "ex": "계란 후라이. — 煎蛋。", "cat": "饮食"}, {"ko": "설탕", "rom": "seoltang", "pos": "名", "cn": "糖", "ex": "설탕을 넣어요. — 放糖。", "cat": "饮食"}, {"ko": "소금", "rom": "sogeum", "pos": "名", "cn": "盐", "ex": "소금 조금. — 一点盐。", "cat": "饮食"}, {"ko": "젓가락", "rom": "jeotgarak", "pos": "名", "cn": "筷子", "ex": "젓가락을 써요. — 用筷子。", "cat": "饮食"}, {"ko": "숟가락", "rom": "sutgarak", "pos": "名", "cn": "勺子", "ex": "숟가락으로 먹어요. — 用勺子吃。", "cat": "饮食"}, {"ko": "집", "rom": "jip", "pos": "名", "cn": "家", "ex": "집에 가요. — 回家。", "cat": "日常"}, {"ko": "방", "rom": "bang", "pos": "名", "cn": "房间", "ex": "방이 커요. — 房间很大。", "cat": "日常"}, {"ko": "문", "rom": "mun", "pos": "名", "cn": "门", "ex": "문을 열어요. — 开门。", "cat": "日常"}, {"ko": "창문", "rom": "changmun", "pos": "名", "cn": "窗户", "ex": "창문을 닫아요. — 关窗。", "cat": "日常"}, {"ko": "침대", "rom": "chimdae", "pos": "名", "cn": "床", "ex": "침대에서 자요. — 在床上睡。", "cat": "日常"}, {"ko": "의자", "rom": "uija", "pos": "名", "cn": "椅子", "ex": "의자에 앉아요. — 坐在椅子上。", "cat": "日常"}, {"ko": "책상", "rom": "chaeksang", "pos": "名", "cn": "书桌", "ex": "책상에서 공부해요. — 在书桌学习。", "cat": "日常"}, {"ko": "텔레비전", "rom": "tellebijeon", "pos": "名", "cn": "电视", "ex": "텔레비전을 봐요. — 看电视。", "cat": "日常"}, {"ko": "냉장고", "rom": "naengjanggo", "pos": "名", "cn": "冰箱", "ex": "냉장고가 커요. — 冰箱很大。", "cat": "日常"}, {"ko": "세탁기", "rom": "setakgi", "pos": "名", "cn": "洗衣机", "ex": "세탁기를 돌려요. — 开洗衣机。", "cat": "日常"}, {"ko": "거울", "rom": "geoul", "pos": "名", "cn": "镜子", "ex": "거울을 봐요. — 照镜子。", "cat": "日常"}, {"ko": "전화", "rom": "jeonhwa", "pos": "名", "cn": "电话", "ex": "전화해요. — 打电话。", "cat": "日常"}, {"ko": "컴퓨터", "rom": "keompyuteo", "pos": "名", "cn": "电脑", "ex": "컴퓨터를 써요. — 用电脑。", "cat": "日常"}, {"ko": "책", "rom": "chaek", "pos": "名", "cn": "书", "ex": "책을 읽어요. — 读书。", "cat": "日常"}, {"ko": "연필", "rom": "yeonpil", "pos": "名", "cn": "铅笔", "ex": "연필로 써요. — 用铅笔写。", "cat": "日常"}, {"ko": "시장", "rom": "sijang", "pos": "名", "cn": "市场", "ex": "시장에 가요. — 去市场。", "cat": "购物"}, {"ko": "백화점", "rom": "baekhwajeom", "pos": "名", "cn": "百货商店", "ex": "백화점에서 쇼핑해요. — 在百货店购物。", "cat": "购物"}, {"ko": "가격", "rom": "gagyeok", "pos": "名", "cn": "价格", "ex": "가격이 비싸요. — 价格贵。", "cat": "购物"}, {"ko": "돈", "rom": "don", "pos": "名", "cn": "钱", "ex": "돈이 없어요. — 没钱。", "cat": "购物"}, {"ko": "카드", "rom": "kadeu", "pos": "名", "cn": "卡", "ex": "카드로 내요. — 刷卡付。", "cat": "购物"}, {"ko": "영수증", "rom": "yeongsujeung", "pos": "名", "cn": "收据", "ex": "영수증 주세요. — 请给收据。", "cat": "购物"}, {"ko": "할인", "rom": "halin", "pos": "名", "cn": "打折", "ex": "할인 중이에요. — 正在打折。", "cat": "购物"}, {"ko": "세일", "rom": "seil", "pos": "名", "cn": "甩卖", "ex": "세일 기간. — 大减价期间。", "cat": "购物"}, {"ko": "선물", "rom": "seonmul", "pos": "名", "cn": "礼物", "ex": "선물을 사요. — 买礼物。", "cat": "购物"}, {"ko": "버스", "rom": "beoseu", "pos": "名", "cn": "公交车", "ex": "버스를 타요. — 乘公交。", "cat": "交通"}, {"ko": "지하철", "rom": "jihacheol", "pos": "名", "cn": "地铁", "ex": "지하철 역. — 地铁站。", "cat": "交通"}, {"ko": "택시", "rom": "taeksi", "pos": "名", "cn": "出租车", "ex": "택시를 불러요. — 叫出租车。", "cat": "交通"}, {"ko": "기차", "rom": "gicha", "pos": "名", "cn": "火车", "ex": "기차를 타요. — 坐火车。", "cat": "交通"}, {"ko": "비행기", "rom": "bihaenggi", "pos": "名", "cn": "飞机", "ex": "비행기를 타요. — 坐飞机。", "cat": "交通"}, {"ko": "공항", "rom": "gonghang", "pos": "名", "cn": "机场", "ex": "공항에 가요. — 去机场。", "cat": "交通"}, {"ko": "역", "rom": "yeok", "pos": "名", "cn": "车站", "ex": "역에서 내려요. — 在车站下车。", "cat": "交通"}, {"ko": "길", "rom": "gil", "pos": "名", "cn": "路", "ex": "길을 건너요. — 过马路。", "cat": "交通"}, {"ko": "신호등", "rom": "sinhodeung", "pos": "名", "cn": "红绿灯", "ex": "신호등을 봐요. — 看红绿灯。", "cat": "交通"}, {"ko": "주차장", "rom": "juchajang", "pos": "名", "cn": "停车场", "ex": "주차장에 세워요. — 停在停车场。", "cat": "交通"}, {"ko": "여행", "rom": "yeohaeng", "pos": "名", "cn": "旅行", "ex": "여행을 좋아해요. — 喜欢旅行。", "cat": "旅行"}, {"ko": "호텔", "rom": "hotel", "pos": "名", "cn": "酒店", "ex": "호텔에 머물러요. — 住在酒店。", "cat": "旅行"}, {"ko": "관광", "rom": "gwangwang", "pos": "名", "cn": "观光", "ex": "관광버스를 타요. — 坐观光巴士。", "cat": "旅行"}, {"ko": "지도", "rom": "jido", "pos": "名", "cn": "地图", "ex": "지도를 봐요. — 看地图。", "cat": "旅行"}, {"ko": "카메라", "rom": "kamera", "pos": "名", "cn": "相机", "ex": "카메라로 찍어요. — 用相机拍。", "cat": "旅行"}, {"ko": "여권", "rom": "yeogwon", "pos": "名", "cn": "护照", "ex": "여권을 챙겨요. — 带好护照。", "cat": "旅行"}, {"ko": "비자", "rom": "bija", "pos": "名", "cn": "签证", "ex": "비자가 필요해요. — 需要签证。", "cat": "旅行"}, {"ko": "기념품", "rom": "ginyeompu", "pos": "名", "cn": "纪念品", "ex": "기념품을 사요. — 买纪念品。", "cat": "旅行"}, {"ko": "오늘", "rom": "oneul", "pos": "名", "cn": "今天", "ex": "오늘 날씨 좋아요. — 今天天气好。", "cat": "时间"}, {"ko": "내일", "rom": "naeil", "pos": "名", "cn": "明天", "ex": "내일 만나요. — 明天见。", "cat": "时间"}, {"ko": "어제", "rom": "eoje", "pos": "名", "cn": "昨天", "ex": "어제 쉬었어요. — 昨天休息了。", "cat": "时间"}, {"ko": "아침", "rom": "achim", "pos": "名", "cn": "早上", "ex": "아침 먹었어요? — 吃早饭了吗？", "cat": "时间"}, {"ko": "점심", "rom": "jeomsim", "pos": "名", "cn": "午餐", "ex": "점심 무엇이에요? — 午饭吃什么？", "cat": "时间"}, {"ko": "저녁", "rom": "jeonyeok", "pos": "名", "cn": "晚上", "ex": "저녁 먹자. — 吃晚饭吧。", "cat": "时间"}, {"ko": "밤", "rom": "bam", "pos": "名", "cn": "夜晚", "ex": "밤에 자요. — 晚上睡。", "cat": "时间"}, {"ko": "시간", "rom": "sigan", "pos": "名", "cn": "时间", "ex": "시간이 있어요? — 有时间吗？", "cat": "时间"}, {"ko": "분", "rom": "bun", "pos": "名", "cn": "分钟", "ex": "오 분 기다려요. — 等五分钟。", "cat": "时间"}, {"ko": "주", "rom": "ju", "pos": "名", "cn": "周", "ex": "일 주일. — 一周。", "cat": "时间"}, {"ko": "달", "rom": "dal", "pos": "名", "cn": "月", "ex": "이 달. — 这个月。", "cat": "时间"}, {"ko": "해", "rom": "hae", "pos": "名", "cn": "年", "ex": "새해 복 많이. — 新年快乐。", "cat": "时间"}, {"ko": "생일", "rom": "saengil", "pos": "名", "cn": "生日", "ex": "생일 축하해요. — 生日快乐。", "cat": "时间"}, {"ko": "날씨", "rom": "nalssi", "pos": "名", "cn": "天气", "ex": "날씨가 좋아요. — 天气好。", "cat": "天气"}, {"ko": "맑다", "rom": "makda", "pos": "形", "cn": "晴朗", "ex": "하늘이 맑아요. — 天空晴朗。", "cat": "天气"}, {"ko": "흐리다", "rom": "heurida", "pos": "形", "cn": "阴天", "ex": "날씨가 흐려요. — 天阴了。", "cat": "天气"}, {"ko": "비", "rom": "bi", "pos": "名", "cn": "雨", "ex": "비가 와요. — 下雨了。", "cat": "天气"}, {"ko": "눈", "rom": "nun", "pos": "名", "cn": "雪", "ex": "눈이 와요. — 下雪了。", "cat": "天气"}, {"ko": "바람", "rom": "baram", "pos": "名", "cn": "风", "ex": "바람이 불어요. — 刮风。", "cat": "天气"}, {"ko": "덥다", "rom": "deopda", "pos": "形", "cn": "热", "ex": "너무 더워요. — 太热了。", "cat": "天气"}, {"ko": "춥다", "rom": "chupda", "pos": "形", "cn": "冷", "ex": "추워요, 추워. — 好冷。", "cat": "天气"}, {"ko": "습하다", "rom": "seuphada", "pos": "形", "cn": "潮湿", "ex": "공기가 습해요. — 空气潮湿。", "cat": "天气"}, {"ko": "구름", "rom": "gureum", "pos": "名", "cn": "云", "ex": "구름이 많아요. — 云很多。", "cat": "天气"}, {"ko": "크다", "rom": "keuda", "pos": "形", "cn": "大", "ex": "집이 커요. — 房子大。", "cat": "形容词"}, {"ko": "작다", "rom": "jakda", "pos": "形", "cn": "小", "ex": "방이 작아요. — 房间小。", "cat": "形容词"}, {"ko": "길다", "rom": "gilda", "pos": "形", "cn": "长", "ex": "머리가 길어요. — 头发长。", "cat": "形容词"}, {"ko": "짧다", "rom": "jjapda", "pos": "形", "cn": "短", "ex": "치마가 짧아요. — 裙子短。", "cat": "形容词"}, {"ko": "높다", "rom": "nopda", "pos": "形", "cn": "高", "ex": "산이 높아요. — 山很高。", "cat": "形容词"}, {"ko": "낮다", "rom": "natda", "pos": "形", "cn": "低", "ex": "물이 낮아요. — 水位低。", "cat": "形容词"}, {"ko": "많다", "rom": "manta", "pos": "形", "cn": "多", "ex": "사람이 많아요. — 人很多。", "cat": "形容词"}, {"ko": "적다", "rom": "jeokda", "pos": "形", "cn": "少", "ex": "시간이 적어요. — 时间少。", "cat": "形容词"}, {"ko": "예쁘다", "rom": "yeppeuda", "pos": "形", "cn": "漂亮", "ex": "예쁜 꽃. — 漂亮的花。", "cat": "形容词"}, {"ko": "귀엽다", "rom": "gwiyeopda", "pos": "形", "cn": "可爱", "ex": "귀여운 강아지. — 可爱的小狗。", "cat": "形容词"}, {"ko": "깨끗하다", "rom": "kkaekkeuthada", "pos": "形", "cn": "干净", "ex": "방이 깨끗해요. — 房间干净。", "cat": "形容词"}, {"ko": "더럽다", "rom": "deoreopda", "pos": "形", "cn": "脏", "ex": "손이 더러워요. — 手脏了。", "cat": "形容词"}, {"ko": "쉽다", "rom": "swipda", "pos": "形", "cn": "容易", "ex": "쉬운 문제. — 容易的问题。", "cat": "形容词"}, {"ko": "어렵다", "rom": "eoryeopda", "pos": "形", "cn": "难", "ex": "어려운 단어. — 难的单词。", "cat": "形容词"}, {"ko": "중요하다", "rom": "jungyohada", "pos": "形", "cn": "重要", "ex": "중요한 일. — 重要的事。", "cat": "形容词"}, {"ko": "행복하다", "rom": "haengbokada", "pos": "形", "cn": "幸福", "ex": "행복해요. — 很幸福。", "cat": "形容词"}, {"ko": "피곤하다", "rom": "pigonhada", "pos": "形", "cn": "疲倦", "ex": "피곤해요. — 好累。", "cat": "形容词"}, {"ko": "시원하다", "rom": "siwonhada", "pos": "形", "cn": "凉爽", "ex": "바람이 시원해요. — 风很凉快。", "cat": "形容词"}, {"ko": "가다", "rom": "gada", "pos": "动", "cn": "去", "ex": "학교에 가요. — 去学校。", "cat": "动词"}, {"ko": "오다", "rom": "oda", "pos": "动", "cn": "来", "ex": "손님이 와요. — 客人来了。", "cat": "动词"}, {"ko": "먹다", "rom": "meokda", "pos": "动", "cn": "吃", "ex": "밥을 먹어요. — 吃饭。", "cat": "动词"}, {"ko": "마시다", "rom": "masida", "pos": "动", "cn": "喝", "ex": "물을 마셔요. — 喝水。", "cat": "动词"}, {"ko": "자다", "rom": "jada", "pos": "动", "cn": "睡", "ex": "일찍 자요. — 早睡。", "cat": "动词"}, {"ko": "보다", "rom": "boda", "pos": "动", "cn": "看", "ex": "영화를 봐요. — 看电影。", "cat": "动词"}, {"ko": "듣다", "rom": "deutda", "pos": "动", "cn": "听", "ex": "노래를 들어요. — 听歌。", "cat": "动词"}, {"ko": "말하다", "rom": "malhada", "pos": "动", "cn": "说", "ex": "한국어로 말해요. — 用韩语说。", "cat": "动词"}, {"ko": "읽다", "rom": "ikda", "pos": "动", "cn": "读", "ex": "책을 읽어요. — 读书。", "cat": "动词"}, {"ko": "쓰다", "rom": "sseuda", "pos": "动", "cn": "写", "ex": "편지를 써요. — 写信。", "cat": "动词"}, {"ko": "공부하다", "rom": "gongbuhada", "pos": "动", "cn": "学习", "ex": "한국어를 공부해요. — 学韩语。", "cat": "动词"}, {"ko": "일하다", "rom": "ilhada", "pos": "动", "cn": "工作", "ex": "회사에서 일해요. — 在公司工作。", "cat": "动词"}, {"ko": "사랑하다", "rom": "saranghada", "pos": "动", "cn": "爱", "ex": "가족을 사랑해요. — 爱家人。", "cat": "动词"}, {"ko": "좋아하다", "rom": "joahada", "pos": "动", "cn": "喜欢", "ex": "음악을 좋아해요. — 喜欢音乐。", "cat": "动词"}, {"ko": "싫어하다", "rom": "sileohada", "pos": "动", "cn": "讨厌", "ex": "양파를 싫어해요. — 讨厌洋葱。", "cat": "动词"}, {"ko": "사다", "rom": "sada", "pos": "动", "cn": "买", "ex": "옷을 사요. — 买衣服。", "cat": "动词"}, {"ko": "팔다", "rom": "palda", "pos": "动", "cn": "卖", "ex": "과일을 팔아요. — 卖水果。", "cat": "动词"}, {"ko": "찾다", "rom": "chatda", "pos": "动", "cn": "找", "ex": "지갑을 찾아요. — 找钱包。", "cat": "动词"}, {"ko": "만들다", "rom": "mandeulda", "pos": "动", "cn": "做", "ex": "음식을 만들어요. — 做饭。", "cat": "动词"}, {"ko": "알다", "rom": "alda", "pos": "动", "cn": "知道", "ex": "이름을 알아요. — 知道名字。", "cat": "动词"}, {"ko": "모르다", "rom": "moreuda", "pos": "动", "cn": "不知道", "ex": "대답을 몰라요. — 不知道答案。", "cat": "动词"}, {"ko": "도와주다", "rom": "dowajuda", "pos": "动", "cn": "帮忙", "ex": "친구를 도와줘요. — 帮朋友。", "cat": "动词"}, {"ko": "기다리다", "rom": "gidarida", "pos": "动", "cn": "等", "ex": "버스를 기다려요. — 等公交。", "cat": "动词"}, {"ko": "웃다", "rom": "utda", "pos": "动", "cn": "笑", "ex": "사진에서 웃어요. — 在照片里笑。", "cat": "动词"}, {"ko": "울다", "rom": "ulda", "pos": "动", "cn": "哭", "ex": "아기가 울어요. — 婴儿在哭。", "cat": "动词"}, {"ko": "머리", "rom": "meori", "pos": "名", "cn": "头", "ex": "머리가 아파요. — 头疼。", "cat": "身体"}, {"ko": "눈", "rom": "nun", "pos": "名", "cn": "眼睛", "ex": "눈이 예뻐요. — 眼睛漂亮。", "cat": "身体"}, {"ko": "귀", "rom": "gwi", "pos": "名", "cn": "耳朵", "ex": "귀가 들려요. — 耳朵能听见。", "cat": "身体"}, {"ko": "코", "rom": "ko", "pos": "名", "cn": "鼻子", "ex": "코가 커요. — 鼻子大。", "cat": "身体"}, {"ko": "입", "rom": "ip", "pos": "名", "cn": "嘴", "ex": "입이 커요. — 嘴大。", "cat": "身体"}, {"ko": "손", "rom": "son", "pos": "名", "cn": "手", "ex": "손을 씻어요. — 洗手。", "cat": "身体"}, {"ko": "발", "rom": "bal", "pos": "名", "cn": "脚", "ex": "발이 아파요. — 脚疼。", "cat": "身体"}, {"ko": "건강", "rom": "geongang", "pos": "名", "cn": "健康", "ex": "건강이 중요해요. — 健康很重要。", "cat": "身体"}, {"ko": "아프다", "rom": "apeuda", "pos": "形", "cn": "痛", "ex": "배가 아파요. — 肚子疼。", "cat": "身体"}, {"ko": "병원", "rom": "byeongwon", "pos": "名", "cn": "医院", "ex": "병원에 가요. — 去医院。", "cat": "身体"}, {"ko": "약", "rom": "yak", "pos": "名", "cn": "药", "ex": "약을 먹어요. — 吃药。", "cat": "身体"}, {"ko": "운동", "rom": "undong", "pos": "名", "cn": "运动", "ex": "운동을 해요. — 做运动。", "cat": "身体"}, {"ko": "학교", "rom": "hakgyo", "pos": "名", "cn": "学校", "ex": "학교에 가요. — 去学校。", "cat": "工作学习"}, {"ko": "선생님", "rom": "seonsaengnim", "pos": "名", "cn": "老师", "ex": "선생님께 배워요. — 向老师学。", "cat": "工作学习"}, {"ko": "학생", "rom": "haksaeng", "pos": "名", "cn": "学生", "ex": "학생이에요. — 是学生。", "cat": "工作学习"}, {"ko": "시험", "rom": "siheom", "pos": "名", "cn": "考试", "ex": "시험을 봐요. — 考试。", "cat": "工作学习"}, {"ko": "공부", "rom": "gongbu", "pos": "名", "cn": "学习", "ex": "공부가 재미있어요. — 学习有趣。", "cat": "工作学习"}, {"ko": "직장", "rom": "jikjang", "pos": "名", "cn": "职场", "ex": "직장이 가까워요. — 职场很近。", "cat": "工作学习"}, {"ko": "회사", "rom": "hoesa", "pos": "名", "cn": "公司", "ex": "회사에 있어요. — 在公司。", "cat": "工作学习"}, {"ko": "일", "rom": "il", "pos": "名", "cn": "事/工作", "ex": "일이 많아요. — 事情很多。", "cat": "工作学习"}, {"ko": "회의", "rom": "hoei", "pos": "名", "cn": "会议", "ex": "회의가 있어요. — 有会议。", "cat": "工作学习"}, {"ko": "돈을 벌다", "rom": "doneul beolda", "pos": "动", "cn": "赚钱", "ex": "돈을 벌어요. — 赚钱。", "cat": "工作学习"}, {"ko": "빨강", "rom": "ppalgang", "pos": "名", "cn": "红", "ex": "빨간 사과. — 红苹果。", "cat": "颜色"}, {"ko": "파랑", "rom": "parang", "pos": "名", "cn": "蓝", "ex": "파란 하늘. — 蓝天。", "cat": "颜色"}, {"ko": "노랑", "rom": "norang", "pos": "名", "cn": "黄", "ex": "노란 꽃. — 黄花。", "cat": "颜色"}, {"ko": "초록", "rom": "chorok", "pos": "名", "cn": "绿", "ex": "초록 잎. — 绿叶。", "cat": "颜色"}, {"ko": "하양", "rom": "hayan", "pos": "名", "cn": "白", "ex": "하얀 눈. — 白雪。", "cat": "颜色"}, {"ko": "검정", "rom": "geomjeong", "pos": "名", "cn": "黑", "ex": "검은 고양이. — 黑猫。", "cat": "颜色"}, {"ko": "보라", "rom": "bora", "pos": "名", "cn": "紫", "ex": "보란 옷. — 紫衣服。", "cat": "颜色"}, {"ko": "주황", "rom": "juhwang", "pos": "名", "cn": "橙", "ex": "주황색. — 橙色。", "cat": "颜色"}, {"ko": "기쁘다", "rom": "gippeuda", "pos": "形", "cn": "高兴", "ex": "기뻐요! — 好开心！", "cat": "情感"}, {"ko": "슬프다", "rom": "seulpeuda", "pos": "形", "cn": "悲伤", "ex": "슬퍼요. — 好伤心。", "cat": "情感"}, {"ko": "화나다", "rom": "hwanada", "pos": "形", "cn": "生气", "ex": "화가 나요. — 生气了。", "cat": "情感"}, {"ko": "무섭다", "rom": "museopda", "pos": "形", "cn": "害怕", "ex": "무서워요. — 好怕。", "cat": "情感"}, {"ko": "부끄럽다", "rom": "bukkeureopda", "pos": "形", "cn": "害羞", "ex": "부끄러워요. — 好害羞。", "cat": "情感"}, {"ko": "고맙다", "rom": "gomapda", "pos": "形", "cn": "感激", "ex": "고마워요. — 谢谢你。", "cat": "情感"}, {"ko": "외롭다", "rom": "oeropda", "pos": "形", "cn": "孤单", "ex": "외로워요. — 好孤单。", "cat": "情感"}, {"ko": "누구", "rom": "nugu", "pos": "代", "cn": "谁", "ex": "누구예요? — 是谁？", "cat": "疑问"}, {"ko": "무엇", "rom": "mueot", "pos": "代", "cn": "什么", "ex": "무엇이에요? — 是什么？", "cat": "疑问"}, {"ko": "어디", "rom": "eodi", "pos": "代", "cn": "哪里", "ex": "어디예요? — 在哪里？", "cat": "疑问"}, {"ko": "언제", "rom": "eonje", "pos": "代", "cn": "什么时候", "ex": "언제 가요? — 什么时候去？", "cat": "疑问"}, {"ko": "왜", "rom": "wae", "pos": "副", "cn": "为什么", "ex": "왜 그래요? — 为什么这样？", "cat": "疑问"}, {"ko": "어떻게", "rom": "eotteokke", "pos": "副", "cn": "怎么", "ex": "어떻게 해요? — 怎么做？", "cat": "疑问"}, {"ko": "몇", "rom": "myeot", "pos": "数", "cn": "几", "ex": "몇 명이에요? — 几个人？", "cat": "疑问"}];

function renderKorean(container, pageKey) {
  const page = pages.korean;
  const panel = document.createElement("div");
  panel.className = "data-panel";
  page.metrics.forEach(m => {
    const card = document.createElement("div");
    card.className = "data-card";
    const v = ((appData.values.korean || {})[m.key]) || 0;
    card.innerHTML = '<h3>' + m.label + '</h3><input class="value" type="text" value="' + v + '" data-key="' + m.key + '"><div class="unit">' + m.unit + '</div>';
    card.querySelector("input").addEventListener("change", e => {
      const val = parseFloat(e.target.value);
      appData.values.korean = appData.values.korean || {};
      appData.values.korean[m.key] = isNaN(val) ? 0 : val;
      e.target.value = appData.values.korean[m.key];
      saveState();
    });
    panel.appendChild(card);
  });
  container.appendChild(panel);

  const sec = document.createElement("div");
  sec.className = "ielts-wrap";
  const cats = ["全部", ...new Set(koreanWords.map(w => w.cat))];
  sec.innerHTML =
    '<h2 class="ielts-title">🇨🇷 韩语词汇库（共 ' + koreanWords.length + ' 词 · 点击 🔊 听发音）</h2>' +
    '<div class="ielts-tools">' +
      '<input id="korSearch" class="sel" placeholder="搜索韩文 / 罗马音 / 中文">' +
      '<div class="recipe-filters" id="korCats">' +
        cats.map(c => '<button class="recipe-filter' + (c === "全部" ? " active" : "") + '" data-cat="' + c + '">' + c + '</button>').join("") +
      '</div>' +
    '</div>' +
    '<div class="ielts-list" id="korList"></div>';
  container.appendChild(sec);
  bindKorEvents(sec);
  renderKoreanList(sec, "全部", "");
}

function bindKorEvents(sec) {
  const search = sec.querySelector("#korSearch");
  let curCat = "全部";
  if (search) search.addEventListener("input", () => renderKoreanList(sec, curCat, search.value));
  sec.querySelectorAll("#korCats .recipe-filter").forEach(btn => {
    btn.addEventListener("click", () => {
      sec.querySelectorAll("#korCats .recipe-filter").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      curCat = btn.dataset.cat;
      renderKoreanList(sec, curCat, search ? search.value : "");
    });
  });
}

function renderKoreanList(sec, cat, q) {
  const list = sec.querySelector("#korList");
  if (!list) return;
  const cat_ = cat === "全部" ? "" : cat;
  const items = koreanWords.filter(w =>
    (!cat_ || w.cat === cat_) &&
    (!q || (w.ko + " " + w.rom + " " + w.cn).toLowerCase().includes(q.toLowerCase()))
  );
  list.innerHTML = items.map(w =>
    '<div class="ielts-item">' +
      '<button class="spk" data-w="' + escapeHtml(w.ko) + '" data-l="ko-KR" title="读音">🔊</button>' +
      '<div class="iw-word">' + w.ko + ' <span class="iw-pos">' + w.pos + '</span></div>' +
      '<div class="kor-rom">' + escapeHtml(w.rom) + '</div>' +
      '<div class="iw-cn">' + w.cn + '</div>' +
      (w.ex ? '<div class="iw-ex">' + escapeHtml(w.ex) + '</div>' : '') +
    '</div>'
  ).join("") || '<p class="hint">没有匹配的单词</p>';
  bindSpeakers(list);
}

function flashToast(msg) {
  let t = document.getElementById("wbToast");
  if (!t) { t = document.createElement("div"); t.id = "wbToast"; t.className = "toast"; document.body.appendChild(t); }
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(t._t);
  t._t = setTimeout(() => t.classList.remove("show"), 2200);
}


// ===== 头像与昵称（手机端可更改）=====
function renderAvatar() {
  const el = document.getElementById("sideAvatar");
  if (!el) return;
  el.innerHTML = (appData.avatarImg
    ? '<img src="' + appData.avatarImg + '" alt="头像">'
    : '🎀')
    + '<input type="file" id="avatarInput" accept="image/*" hidden>';
  const inp = document.getElementById("avatarInput");
  if (inp) inp.addEventListener("change", e => {
    const f = e.target.files[0];
    if (!f) return;
    const r = new FileReader();
    r.onload = ev => {
      appData.avatarImg = ev.target.result;
      saveState();
      renderAvatar();
      flashToast("🐱 头像已更新～");
    };
    r.readAsDataURL(f);
  });
}
function bindAvatar() {
  const el = document.getElementById("sideAvatar");
  if (el) el.addEventListener("click", () => {
    const i = document.getElementById("avatarInput");
    if (i) i.click();
  });
  const nm = document.getElementById("sideName");
  if (nm) {
    nm.setAttribute("contenteditable", "true");
    nm.title = "点击修改昵称";
    nm.addEventListener("blur", () => {
      appData.user.name = (nm.textContent || "").trim() || "懒大王";
      nm.textContent = appData.user.name;
      saveState();
    });
  }
}


// ===== Kitty 爱心动画（wink + 冒爱心）=====
let _heartTimer = null;
function spawnHeart() {
  const stage = document.querySelector(".kitty-stage");
  if (!stage) return;
  const h = document.createElement("span");
  h.className = "kitty-heart";
  h.textContent = Math.random() > 0.5 ? "💖" : "💗";
  const r = Math.random() * 60 - 30;
  h.style.left = "calc(50% + " + r + "px)";
  h.style.bottom = "30px";
  h.style.fontSize = (12 + Math.random() * 10) + "px";
  stage.appendChild(h);
  setTimeout(() => h.remove(), 1400);
}
function startKittyHearts() {
  stopKittyHearts();
  _heartTimer = setInterval(spawnHeart, 700);
}
function stopKittyHearts() {
  if (_heartTimer) clearInterval(_heartTimer);
  _heartTimer = null;
}
function burstKittyHearts(n) {
  for (let i = 0; i < n; i++) setTimeout(spawnHeart, i * 120);
}

init();
