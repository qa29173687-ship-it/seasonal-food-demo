/* 當季不踩雷 DEMO — 產季、挑法、保存與烹調為示範資料（台灣常見知識，非官方統計） */
window.DEMO_DATA = (() => {
  const fiber = "fiber";
  const chol = "chol"; // 控制膽固醇：高纖、少油、適宜的魚類與豆類
  const cut = "cut";   // 減脂增肌：高蛋白、少油

  const items = [
    {
      id: "cabbage", name: "高麗菜", cat: "蔬", emoji: "🥬", aliases: ["甘藍"],
      months: [10, 11, 12, 1, 2],
      pick: "葉球結實、拿起來有重量，外葉鮮綠有光澤，切口不要發黑。",
      avoid: "葉片發黃萎凋、球體鬆軟、底部濕黏或有腐味，通常不夠新鮮。",
      store: { way: "冷藏", days: "約 5－7 天", tip: "別先洗。剝掉最外層黃葉，用廚房紙巾包住再放入袋中，放蔬菜室，避免壓傷。" },
      cook: ["少油快炒高麗菜，蒜末起香即可。", "高麗菜雞胸味噌湯，清淡也有蛋白。", "川燙後沥乾，淋醬油與少許香油涼拌。"],
      health: [fiber, chol, cut],
      match: { src: "farm", names: ["甘藍-初秋", "甘藍-改良種", "甘藍-改良尖"], exclude: ["進口"] }
    },
    {
      id: "daikon", name: "白蘿蔔", cat: "蔬", emoji: "🥕", aliases: ["蘿蔔", "矸仔"],
      months: [11, 12, 1, 2],
      pick: "表皮光滑無裂、拿起來沈，頂部堅實，不要有明顯空心或軟斑。",
      avoid: "表面皺縮、頭部空心、摸起來軟，或有深裂和黑斑。",
      store: { way: "冷藏", days: "約 1－2 週", tip: "別先洗。若帶葉，先切掉葉子以免搶水分，用紙巾包住放入袋中再冷藏。" },
      cook: ["白蘿蔔雞胸湯，少油、高蛋白。", "清蒸蘿蔔塊，淋醬油與蔥花。", "蘿蔔絲快炒，加少許醋提味就好。"],
      health: [fiber, chol, cut],
      match: { src: "farm", names: ["蘿蔔-矸仔", "蘿蔔-白玉蘿蔔"], exclude: ["進口", "乾"] }
    },
    {
      id: "spinach", name: "菠菜", cat: "蔬", emoji: "🌿", aliases: [],
      months: [11, 12, 1, 2, 3],
      pick: "葉色深綠、莖部脆嫩，葉面有生氣，根部不要發黑。",
      avoid: "葉片發黃、濕黏或有腐臭，莖軟垂的就不要買。",
      store: { way: "冷藏", days: "約 2－3 天", tip: "別先洗。吸掉表面水分，根部包一點微濕紙巾，再放入袋中直立冷藏，盡快吃完。" },
      cook: ["清燙拌豆腐，少油高纖。", "菠菜蛋花湯，勾薄芡或不勾都可以。", "蒜片少油快炒，快熟即可起鍋。"],
      health: [fiber, chol, cut],
      match: { src: "farm", names: ["菠菜-圓葉", "菠菜-角葉"], exclude: ["進口"] }
    },
    {
      id: "crown-daisy", name: "茼蒿", cat: "蔬", emoji: "🌱", aliases: [],
      months: [11, 12, 1, 2],
      pick: "莖葉鮮嫩、香味明顯，葉片挺直不要發黃。",
      avoid: "葉黃、莖空心老化，或已經濕黏發臭。",
      store: { way: "冷藏", days: "約 2－4 天", tip: "別先洗。用紙巾包住放蔬菜室，吃之前再沖洗，較不容易爛。" },
      cook: ["茼蒿豆腐湯，快煮就起鍋，保留香氣。", "少油快炒，加薑絲去腥。", "汆燙後拌醬油與蒜末。"],
      health: [fiber, chol],
      match: { src: "farm", names: ["茼蒿"], exclude: ["山茼蒿", "其他", "進口"] }
    },
    {
      id: "cauliflower", name: "花椰菜", cat: "蔬", emoji: "🥦", aliases: ["白花椰"],
      months: [11, 12, 1, 2],
      pick: "花蕾緊密、顏色均勻，不要有明顯黑斑或黃化。",
      avoid: "花面發黑、長霉點，或莖切面乾縮變色。",
      store: { way: "冷藏", days: "約 4－7 天", tip: "別先洗、別切小塊。整顆放進透氣袋，放蔬菜室，用前再分開清洗。" },
      cook: ["清蒸花椰菜，灑少許鹽與檸檬。", "花椰菜雞胸一起蒸，少油高蛋白。", "少油快炒，加蒜與一小匙醬油。"],
      health: [fiber, chol, cut],
      match: { src: "farm", names: ["花椰菜-青梗", "花椰菜-白梗"], exclude: ["進口"] }
    },
    {
      id: "broccoli", name: "青花菜", cat: "蔬", emoji: "🥦", aliases: ["綠花椰", "青花苔"],
      months: [11, 12, 1, 2, 3],
      pick: "花蕾緊實墨綠，莖部鮮脆，切口看起來潮濕但不發黑。",
      avoid: "花蕾發黃或鬆散、有小黃花開放，代表偏老。",
      store: { way: "冷藏", days: "約 3－5 天", tip: "別先洗。用微濕紙巾包莖部，放入袋中冷藏，盡快食用。", },
      cook: ["川燙保持脆綠，拌蒜泥醬油。", "和雞胸丁少油快炒。", "清湯涮熟，搭配豆腐。"],
      health: [fiber, chol, cut],
      match: { src: "farm", names: ["青花苔"], exclude: ["進口", "青花筍"] }
    },
    {
      id: "celery", name: "芹菜", cat: "蔬", emoji: "🥬", aliases: [],
      months: [11, 12, 1, 2, 3],
      pick: "莖桿挺直有光澤，葉片鮮綠，折起來要脆。",
      avoid: "莖軟、葉黃或中空老化。",
      store: { way: "冷藏", days: "約 5－7 天", tip: "別先洗。用錫箔或紙巾包住莖部，直立放蔬菜室較耐放。" },
      cook: ["芹菜炒雞絲，少油快炒。", "芹菜豆腐羹，切細煮湯。", "川燙後涼拌，加蒜與醋。"],
      health: [fiber, chol, cut],
      match: { src: "farm", names: ["芹菜-白梗", "芹菜-青梗"], exclude: ["進口", "西洋", "芹菜管"] }
    },
    {
      id: "lotus", name: "蓮藕", cat: "蔬", emoji: "🌸", aliases: [],
      months: [10, 11, 12, 1, 2],
      pick: "藕段肥厚、孔洞乾淨，外皮不要有大面積鏽斑或軟腐。",
      avoid: "切開變色嚴重、有酸味或軟爛。",
      store: { way: "冷藏", days: "整段約 1 週，切開後 2－3 天", tip: "別先洗。帶泥或整段較耐放；切開後浸冷水再冷藏，並換水以免氧化。" },
      cook: ["蓮藕排骨可改成蓮藕雞胸燉湯，撇油。", "薄片川燙涼拌。", "少油清炒蓮藕片，加薑絲。"],
      health: [fiber, chol],
      match: { src: "farm", names: ["蓮藕"], exclude: ["蓮子", "進口"] }
    },
    {
      id: "sweet-potato", name: "地瓜", cat: "蔬", emoji: "🍠", aliases: ["甘薯"],
      months: [10, 11, 12, 1],
      pick: "表皮完整無破、拿起來結實，不要有黑斑或發芽過多。",
      avoid: "軟陷、發霉、或切開有黑心、異味。",
      store: { way: "常溫", days: "約 1－2 週", tip: "放陰涼通風處，不要冰蔬菜室（容易變硬、變質）。不要洗了再存。受損的先吃掉。" },
      cook: ["蒸地瓜當主食，少油高纖。", "地瓜塊加雞胸煮清湯。", "烤地瓜，不加油也香。"],
      health: [fiber, chol],
      match: { src: "farm", prefixes: ["甘薯-"], exclude: ["進口", "甘薯葉"] }
    },
    {
      id: "pumpkin", name: "南瓜", cat: "蔬", emoji: "🎃", aliases: [],
      months: [9, 10, 11, 12],
      pick: "外皮堅硬有分量，蒂頭乾燥，敲起來聲音沈實。",
      avoid: "表皮破損、軟陷或發霉。",
      store: { way: "常溫／切開後冷藏", days: "整顆常溫約 2 週；切開後約 3－4 天", tip: "整顆放陰涼處。切開後去瓤，包保鮮膜冷藏，盡快煮完。" },
      cook: ["清蒸南瓜，可當主食替代部分白米。", "南瓜豆腐湯，少油。", "南瓜塊和雞胸一起燉，不加油。" ],
      health: [fiber, chol],
      match: { src: "farm", prefixes: ["南瓜-"], names: ["南瓜"], exclude: ["進口"] }
    },
    {
      id: "taro", name: "芋頭", cat: "蔬", emoji: "🥔", aliases: [],
      months: [9, 10, 11, 12],
      pick: "外皮乾淨結實，拿起來重，不要有軟斑或發芽孔。",
      avoid: "切開後乾枯、有異味或大面積褐變。",
      store: { way: "常溫／切開後冷藏", days: "整顆陰涼處約 1 週；切開後 2－3 天", tip: "別洗了再放。怕過敏者處理時可戴手套。切開後包好冷藏儘快煮。" },
      cook: ["清蒸芋頭，口感天然。", "芋頭雞胸湯，煮好後撇浮油。", "芋頭塊與青菜一起煮味噌湯。"],
      health: [fiber],
      match: { src: "farm", names: ["芋-檳榔心芋", "芋-里芋", "芋-麵芋"], exclude: ["海芋", "芋角", "芋莖"] }
    },
    {
      id: "garlic-sprout", name: "蒜苗", cat: "蔬", emoji: "🧄", aliases: ["青蒜"],
      months: [11, 12, 1, 2, 3],
      pick: "莖白葉綠分明、挺直，蔥蒜香氣足，不要發黃。",
      avoid: "葉尖乾枯、莖軟或有黏液。",
      store: { way: "冷藏", days: "約 4－6 天", tip: "別先洗。用微濕紙巾包根部，放入袋中冷藏。" },
      cook: ["蒜苗炒雞蛋，少油。", "蒜苗雞絲快炒。", "切段放進豆腐湯裡提香。"],
      health: [fiber, cut],
      match: { src: "farm", names: ["青蒜", "蒜苗", "大蒜-青蒜"], prefixes: ["青蒜-", "蒜苗-"], exclude: ["進口", "蒜頭", "蒜仁", "蒜瓣"] }
    },
    {
      id: "bok-choy", name: "青江菜", cat: "蔬", emoji: "🥬", aliases: ["小白菜", "青江"],
      months: [10, 11, 12, 1, 2, 3],
      pick: "葉片厚實亮綠，莖部飽滿脆嫩，根部清潔。",
      avoid: "葉黃、菜莖空軟，或根部發黑腐爛。",
      store: { way: "冷藏", days: "約 3－5 天", tip: "別先洗。吸乾水分，整株包紙巾放入袋中，放蔬菜室。" },
      cook: ["清燙後拌蒜泥。", "青江菜豆腐湯。", "少油快炒，先炒莖再下葉。" ],
      health: [fiber, chol, cut],
      match: { src: "farm", prefixes: ["青江白菜"], exclude: ["進口"] }
    },
    {
      id: "water-spinach", name: "空心菜", cat: "蔬", emoji: "🌿", aliases: ["蕹菜"],
      months: [5, 6, 7, 8, 9, 10],
      pick: "莖嫩葉鮮、折起來脆，不要太粗老。",
      avoid: "莖中空老化、葉黃或濕黏。",
      store: { way: "冷藏", days: "約 2－3 天", tip: "別先洗。直立浸泡根部或包微濕紙巾，盡快吃完。" },
      cook: ["蒜片少油快炒空心菜。", "清燙拌醬。", "空心菜雞絲湯，快煮。" ],
      health: [fiber, chol, cut],
      match: { src: "farm", names: ["蕹菜-小葉", "蕹菜-水蕹菜"], exclude: ["進口"] }
    },
    {
      id: "luffa", name: "絲瓜", cat: "蔬", emoji: "🥒", aliases: [],
      months: [5, 6, 7, 8, 9],
      pick: "瓜身勻稱、皮色鮮綠，輕輕按不會軟陷，蒂頭新鮮。",
      avoid: "皮黃、籽老、按下去凹陷，或有明顯擦傷腐爛。",
      store: { way: "冷藏", days: "約 3－5 天", tip: "別先削皮。擦乾後放入袋中冷藏，盡快食用。" },
      cook: ["絲瓜蛤蜊或改成絲瓜豆腐湯，少油。", "絲瓜雞胸清湯。", "少油快炒絲瓜，加蒜苗。" ],
      health: [fiber, chol, cut],
      match: { src: "farm", names: ["絲瓜", "絲瓜-長絲瓜"], exclude: ["角瓜", "其他", "進口"] }
    },
    {
      id: "bitter-melon", name: "苦瓜", cat: "蔬", emoji: "🥒", aliases: [],
      months: [5, 6, 7, 8, 9],
      pick: "瘤狀顆粒飽滿、色澤均勻，拿起來結實，蒂頭新鮮。",
      avoid: "瓜身變軟、有爛斑，或過度成熟種子很大。",
      store: { way: "冷藏", days: "約 4－5 天", tip: "別先剖開。整條擦乾放入袋中冷藏。切開後盡快煮完。" },
      cook: ["苦瓜炒蛋，少油。", "苦瓜排骨可改苦瓜雞胸湯。", "薄片鹽抓後沖洗，再涼拌或快炒，苦味會較柔。" ],
      health: [fiber, chol],
      match: { src: "farm", names: ["苦瓜-白大米", "苦瓜-翠綠", "苦瓜-青大米"], exclude: ["進口"] }
    },
    {
      id: "eggplant", name: "茄子", cat: "蔬", emoji: "🍆", aliases: [],
      months: [5, 6, 7, 8, 9],
      pick: "皮色有光澤、按下去有彈性，蒂頭翠綠，不要皺皮。",
      avoid: "表皮皺縮、褐色軟斑，或籽過多偏老。",
      store: { way: "冷藏", days: "約 3－5 天", tip: "怕冷傷，用報紙包了再放蔬菜室較內側。不要洗了再存。" },
      cook: ["蒸茄子淋蒜泥醬油，比油炸清淡。", "茄子雞胸少油干燒，少糖少油。", "切片清蒸後拌醋蒜。" ],
      health: [fiber, chol],
      match: { src: "farm", names: ["茄子"], prefixes: ["茄子-"], exclude: ["進口"] }
    },
    {
      id: "edamame", name: "毛豆", cat: "蔬", emoji: "🟢", aliases: [],
      months: [5, 6, 7, 8],
      pick: "莢飽滿翠綠、豆子明顯填滿，不要乾癟或發黃。",
      avoid: "莢褐斑、乾枯或有異味。",
      store: { way: "冷藏或冷凍", days: "冷藏 2－3 天；燙過可冷凍約 1 個月", tip: "新鮮毛豆盡快煮。要久放可川燙過冷後瀝乾再冷凍。" },
      cook: ["水煮毛豆加少許鹽，當高蛋白小菜。", "毛豆仁炒雞丁，少油。", "毛豆豆腐湯。" ],
      health: [fiber, chol, cut],
      match: { src: "farm", names: ["毛豆-豆莢"], exclude: ["進口", "豆仁"] }
    },
    {
      id: "corn", name: "玉米", cat: "蔬", emoji: "🌽", aliases: [],
      months: [5, 6, 7, 8, 9],
      pick: "外葉新鮮、鬚褐色有彈性，顆粒飽滿排列整齊。",
      avoid: "外葉乾黃、顆粒凹陷或發酸。",
      store: { way: "冷藏", days: "約 2－3 天", tip: "帶殼較耐放。吃不完可蒸熟再冷藏或冷凍。" },
      cook: ["水煮或清蒸玉米，不加油。", "玉米雞胸湯。", "玉米粒炒蛋，少油。" ],
      health: [fiber],
      match: { src: "farm", prefixes: ["玉米-"], exclude: ["進口", "玉米筍", "其他"] }
    },
    {
      id: "asparagus", name: "蘆筍", cat: "蔬", emoji: "🌿", aliases: [],
      months: [2, 3, 4, 5],
      pick: "筍莖挺直、筍尖緊閉，切口潮濕但不空心。",
      avoid: "莖部老化纖維多、筍尖散開或發黏。",
      store: { way: "冷藏", days: "約 2－4 天", tip: "直立、根部包微濕紙巾再套袋，盡快吃。" },
      cook: ["清燙或乾煎少油，灑鹽即可。", "蘆筍炒雞丁。", "和蛋一起蒸，少油高蛋白。" ],
      health: [fiber, chol, cut],
      match: { src: "farm", names: ["蘆筍-綠蘆筍", "蘆筍-白蘆筍"], exclude: ["進口"] }
    },
    {
      id: "pea", name: "甜豌豆", cat: "蔬", emoji: "🟢", aliases: ["豌豆", "甜豆"],
      months: [2, 3, 4],
      pick: "莢翠綠有光澤、飽滿但不鼓到發白，折起來脆。",
      avoid: "莢黃、乾癟或有褐斑。",
      store: { way: "冷藏", days: "約 2－4 天", tip: "別先洗。放入袋中冷藏，盡快料理，較能保持甜度。" },
      cook: ["少油快炒，加蒜。", "甜豆雞丁。", "川燙後涼拌。" ],
      health: [fiber, chol, cut],
      match: { src: "farm", names: ["豌豆-甜豌豆"], exclude: ["進口"] }
    },
    {
      id: "onion", name: "洋蔥", cat: "蔬", emoji: "🧅", aliases: [],
      months: [3, 4, 5],
      pick: "外皮乾燥完整、球體結實，不要發芽或軟濕。",
      avoid: "發霉、出水、或中心已發芽且球體變軟。",
      store: { way: "常溫", days: "約 2－3 週", tip: "放陰涼通風處，不要密封、不要靠近馬鈴薯。切開後包好冷藏，儘快用完。" },
      cook: ["洋蔥雞胸燉湯。", "少油炒洋蔥當配菜。", "洋蔥絲涼拌，用醋和少許醬油。" ],
      health: [fiber, chol],
      match: { src: "farm", names: ["洋蔥-本產"], exclude: ["進口"] }
    },
    {
      id: "water-bamboo", name: "茭白筍", cat: "蔬", emoji: "🎋", aliases: ["茭白"],
      months: [6, 7, 8, 9, 10],
      pick: "筍身潔白或微黃、結實，外葉新鮮，不要黑心。",
      avoid: "切開有明顯黑點、質地綿軟或有酸味。",
      store: { way: "冷藏", days: "約 3－5 天", tip: "帶殼較耐放。去殼後用濕紙巾包住再冷藏，盡快吃。" },
      cook: ["少油快炒茭白筍。", "茭白筍雞絲清炒。", "薄片川燙涼拌。" ],
      health: [fiber, chol, cut],
      match: { src: "farm", names: ["茭白筍"], prefixes: ["茭白"], exclude: ["進口"] }
    },
    {
      id: "okra", name: "秋葵", cat: "蔬", emoji: "🟢", aliases: [],
      months: [6, 7, 8, 9],
      pick: "莢身翠綠有細茸、尖端嫩，輕輕折尖端會脆斷。",
      avoid: "莢粗老、色澤暗、尖端折不斷。",
      store: { way: "冷藏", days: "約 2－4 天", tip: "別先洗。放入紙袋或透氣盒，避免潮濕發黏。" },
      cook: ["川燙秋葵淋醬油與柴魚（可省略）。", "秋葵炒雞蛋，少油。", "和雞胸一起清蒸。" ],
      health: [fiber, chol, cut],
      match: { src: "farm", names: ["黃秋葵", "秋葵"], prefixes: ["秋葵-"], exclude: ["進口"] }
    },

    {
      id: "persimmon", name: "柿子", cat: "果", emoji: "🟠", aliases: ["甜柿", "筆柿"],
      months: [9, 10, 11],
      pick: "甜柿選色澤均勻、果體硬實；軟柿要熟透但不破皮、無酒味。",
      avoid: "有大塊壓傷、發霉，或軟柿已發酵有酒酸味。",
      store: { way: "常溫待熟，熟後冷藏", days: "硬柿常溫數日；熟軟後冷藏約 2－3 天", tip: "硬柿放常溫即可。若要加快變軟，可與蘋果分開放、不要悶壞。熟了再冰，盡快吃完。" },
      cook: ["直接當水果吃。", "切塊配優格（選無糖）。", "成熟軟柿攪成泥，搭配燕麥。" ],
      health: [fiber],
      match: { src: "farm", names: ["柿子-甜柿", "柿子-筆柿", "柿子-紅柿", "柿子-水柿"], exclude: ["進口", "柿餅"] }
    },
    {
      id: "sugar-apple", name: "釋迦", cat: "果", emoji: "🟢", aliases: ["番荔枝", "鳳梨釋迦"],
      months: [11, 12, 1, 2, 3],
      pick: "鱗目略為撐開、輕壓有彈性，帶淡淡果香。",
      avoid: "果體過硬完全不開，或過熟漏汁、發酸、有黑腐。",
      store: { way: "常溫待熟，熟後冷藏", days: "熟後冷藏盡快在 1－2 天內吃完", tip: "未開的放常溫等鱗目張開。不要太早冰，否則不易熟、風味差。" },
      cook: ["直接挖食，最能吃到風味。", "切塊放進無糖優格。", "稍微冰鎮後再吃，口感更清爽。" ],
      health: [fiber],
      match: { src: "farm", names: ["釋迦", "釋迦-鳳梨釋迦"], exclude: ["進口"] }
    },
    {
      id: "jujube", name: "蜜棗", cat: "果", emoji: "🍏", aliases: ["棗子", "印度棗"],
      months: [11, 12, 1, 2],
      pick: "果皮淺綠有光澤、結實，不要軟皺或有明顯褐斑。",
      avoid: "果皮皺縮、軟化或有酒味，通常放太久。",
      store: { way: "冷藏", days: "約 5－7 天", tip: "別先洗。用保鮮袋裝好冷藏，吃前再洗，可減少水分流失。" },
      cook: ["洗净當水果吃。", "切塊配雞胸沙拉。", "切片加進無糖優格。" ],
      health: [fiber],
      match: { src: "farm", names: ["棗子"], prefixes: ["棗子-", "印度棗"], exclude: ["金棗", "進口"] }
    },
    {
      id: "ponkan", name: "椪柑", cat: "果", emoji: "🍊", aliases: ["柑橘"],
      months: [11, 12, 1],
      pick: "果皮有適當重量、色澤金黃，蒂頭新鮮，不要太輕（可能浮水）。",
      avoid: "果皮乾枯鬆軟、發霉，或底部凹陷出水。",
      store: { way: "常溫或冷藏", days: "常溫約 5 天；冷藏約 1－2 週", tip: "別洗了再放。陰涼處攤開，不要密封悶著。要久放再進冰箱。" },
      cook: ["直接剝食。", "果肉放進沙拉，少淋醬。", "榨汁現喝，不要加糖。" ],
      health: [fiber, chol],
      match: { src: "farm", names: ["椪柑"], exclude: ["進口"] }
    },
    {
      id: "orange", name: "柳丁", cat: "果", emoji: "🍊", aliases: ["柳橙", "甜橙"],
      months: [11, 12, 1, 2],
      pick: "果皮薄而有光澤、拿起來沈，輕壓有彈性。",
      avoid: "過輕、乾癟、或有霉點軟陷。",
      store: { way: "常溫或冷藏", days: "常溫約 5－7 天；冷藏約 1－2 週", tip: "別先洗。通風放置，受損的先吃。久放再冷藏。" },
      cook: ["直接剝食或現榨。", "切片配烤鯖魚（酸香去膩）。", "果肉加進菠菜沙拉。" ],
      health: [fiber, chol],
      match: { src: "farm", names: ["甜橙-柳橙", "甜橙-紅肉柳橙"], exclude: ["進口"] }
    },
    {
      id: "strawberry", name: "草莓", cat: "果", emoji: "🍓", aliases: [],
      months: [12, 1, 2, 3],
      pick: "色澤鮮紅均勻、蒂頭翠綠，果粒飽滿，不要有白肩又軟的。",
      avoid: "發霉、出水、潰爛，或過白又沒有香味。",
      store: { way: "冷藏", days: "約 2－3 天", tip: "別先洗。蒂頭朝下攤開或墊紙巾，吃前再沖洗，可減少腐爛。" },
      cook: ["洗净當水果。", "切半拌無糖優格。", "加進燕麥碗，不另加糖。" ],
      health: [fiber],
      match: { src: "farm", names: ["草莓"], exclude: ["進口"] }
    },
    {
      id: "wax-apple", name: "蓮霧", cat: "果", emoji: "🔴", aliases: [],
      months: [12, 1, 2, 3, 4],
      pick: "果皮透亮、蒂頭新鮮，輕彈聲音清脆，不要有軟斑。",
      avoid: "果身皺縮、發綿或有酒味。",
      store: { way: "冷藏", days: "約 3－5 天", tip: "別先洗。用紙巾包住再入袋冷藏，避免碰撞。" },
      cook: ["冰鎮後直接吃。", "切塊配雞絲沙拉。", "加進涼拌小菜提味。" ],
      health: [fiber],
      match: { src: "farm", prefixes: ["蓮霧-"], names: ["蓮霧"], exclude: ["進口"] }
    },
    {
      id: "guava", name: "番石榴", cat: "果", emoji: "🟢", aliases: ["芭樂"],
      months: [10, 11, 12, 1, 2, 3],
      pick: "果皮鮮綠有光澤、摸起來結實，香味清甜。冬天的通常較甜。",
      avoid: "有蟲班、軟陷或過熟發黃且已出水。",
      store: { way: "常溫或冷藏", days: "常溫 2－3 天；冷藏約 5－7 天", tip: "硬實的可常溫。想吃冰脆就洗淨擦乾再冷藏，但不要太早切。" },
      cook: ["切片當水果，高纖。", "配無糖優格。", "切丁加進雞胸沙拉。" ],
      health: [fiber, chol],
      match: { src: "farm", prefixes: ["番石榴-"], names: ["番石榴"], exclude: ["進口"] }
    },
    {
      id: "tankan", name: "桶柑", cat: "果", emoji: "🍊", aliases: [],
      months: [1, 2, 3],
      pick: "果形端正、有重量、皮色橙黃，蒂頭乾燥不發霉。",
      avoid: "過輕、軟腐或果皮發白霉點。",
      store: { way: "常溫或冷藏", days: "常溫約 1 週；冷藏更耐放", tip: "別洗了再存。攤開放，壞的立即拿走以免傳染。" },
      cook: ["直接剝食。", "果肉拌沙拉。", "現榨不加糖。" ],
      health: [fiber, chol],
      match: { src: "farm", names: ["桶柑"], prefixes: ["桶柑-"], exclude: ["進口"] }
    },
    {
      id: "pomelo", name: "文旦", cat: "果", emoji: "🍋", aliases: ["柚子", "白柚"],
      months: [8, 9, 10],
      pick: "拿起來沈、皮有彈性，蒂頭周圍不要塌陷。",
      avoid: "過輕（可能乾燥）、有霉或底部出水。",
      store: { way: "常溫", days: "約 1－2 週", tip: "放陰涼處。剝開後的果肉再進冰箱，儘快吃完。" },
      cook: ["直接剝食。", "果肉涼拌（少油少糖）。", "配雞絲做成涼菜。" ],
      health: [fiber, chol],
      match: { src: "farm", names: ["文旦", "柚子-文旦"], prefixes: ["文旦"], exclude: ["進口", "葡萄柚", "西施", "白柚", "紅柚"] }
    },
    {
      id: "mango", name: "芒果", cat: "果", emoji: "🥭", aliases: ["愛文"],
      months: [5, 6, 7],
      pick: "聞起來有果香、輕壓略有彈性，不要有大面積黑軟。",
      avoid: "発酵味、嚴重壓傷或流汁腐敗。",
      store: { way: "常溫待熟，熟後冷藏", days: "熟後冷藏約 2－3 天", tip: "未熟放常溫。熟了再冰，不要提早冷藏以免風味差。" },
      cook: ["切塊直接吃。", "芒果優格碗，選無糖優格。", "少量配雞胸沙拉，注意總糖量。" ],
      health: [fiber],
      match: { src: "farm", names: ["芒果-愛文", "芒果-金煌", "芒果-芒果青"], prefixes: ["芒果-"], exclude: ["進口", "其他"] }
    },
    {
      id: "lychee", name: "荔枝", cat: "果", emoji: "🔴", aliases: [],
      months: [5, 6, 7],
      pick: "殼色鮮、有彈性，蒂頭新鮮，不要乾褐。",
      avoid: "殼完全轉褐又發黏，或有酒味、流出汁液。",
      store: { way: "冷藏", days: "約 3－5 天", tip: "連殼放入袋中冷藏，不要洗了再存。想久放可去殼冷凍。" },
      cook: ["冷藏後直接吃。", "少量加進涼拌菜。", "當餐後水果，記得適量。" ],
      health: [fiber],
      match: { src: "farm", names: ["荔枝"], prefixes: ["荔枝-"], exclude: ["進口"] }
    },
    {
      id: "longan", name: "龍眼", cat: "果", emoji: "🟡", aliases: [],
      months: [7, 8],
      pick: "殼薄有光澤、顆粒飽滿，蒂頭新，不要乾癟。",
      avoid: "發霉、酒味或殼面嚴重裂開出水。",
      store: { way: "冷藏", days: "約 3－5 天", tip: "別先洗。裝袋冷藏，壞的先挑掉。" },
      cook: ["直接剝食。", "少量加進冰的無糖優格。", "煮甜湯時可減糖或不加糖。" ],
      health: [fiber],
      match: { src: "farm", names: ["龍眼-十月眼"], prefixes: ["龍眼-"], exclude: ["進口", "龍眼乾", "龍眼肉"] }
    },
    {
      id: "watermelon", name: "西瓜", cat: "果", emoji: "🍉", aliases: [],
      months: [5, 6, 7, 8],
      pick: "紋路清楚、拿起來沈，輕敲聲音清脆，蒂頭不要太幹枯。",
      avoid: "有大塊軟陷、裂開滲水，或切開後肉質綿而無香。",
      store: { way: "常溫／切開後冷藏", days: "整顆常溫數日；切開後 2－3 天", tip: "整顆放陰涼處。切開後蓋好冷藏，用乾淨叉匙，盡快吃完。" },
      cook: ["直接切塊，消暑。", "西瓜搭配無鹽雞胸沙拉（正餐控制分量）。", "打成冰沙，不另加糖。" ],
      health: [fiber],
      match: { src: "farm", names: ["西瓜-黃肉", "西瓜-大西瓜", "西瓜-甜美人", "西瓜-黑美人", "西瓜-紅肉"], prefixes: ["西瓜-"], exclude: ["進口", "其他"] }
    },
    {
      id: "pineapple", name: "鳳梨", cat: "果", emoji: "🍍", aliases: ["菠萝"],
      months: [3, 4, 5, 6],
      pick: "底部有香氣、葉冠鮮綠，果身有重量，輕扯底部葉片會稍為鬆動通常較熟。",
      avoid: "嚴重漬傷、發霉或過熟流出發酵味。",
      store: { way: "常溫待熟，切開後冷藏", days: "整顆常溫數日；切開後 3－4 天", tip: "未熟放常溫。切開後密封冷藏，汁液多要儘快吃完。" },
      cook: ["切塊直接吃。", "鳳梨炒雞丁，少油少糖。", "少量加進涼拌菜提味。" ],
      health: [fiber, cut],
      match: { src: "farm", names: ["鳳梨", "鳳梨-金鑽", "鳳梨-開英"], prefixes: ["鳳梨-"], exclude: ["進口"] }
    },
    {
      id: "loquat", name: "枇杷", cat: "果", emoji: "🟡", aliases: [],
      months: [3, 4, 5],
      pick: "果皮橙黃有絨毛光澤、稍有彈性，不要有大壓傷。",
      avoid: "軟爛、發霉或果皮嚴重褐變。",
      store: { way: "冷藏", days: "約 3－5 天", tip: "脆弱易傷，墊紙巾單層放置，吃前再洗。" },
      cook: ["直接剝皮吃。", "切半去籽加進優格。", "少量做成果沙拉。" ],
      health: [fiber],
      match: { src: "farm", names: ["枇杷"], prefixes: ["枇杷-"], exclude: ["進口"] }
    },
    {
      id: "starfruit", name: "楊桃", cat: "果", emoji: "⭐", aliases: [],
      months: [10, 11, 12, 1],
      pick: "稜角飽滿、色澤由綠轉黃、有清香，不要有褐斑軟陷。",
      avoid: "稜線發黑腐爛，或過熟發綿。",
      store: { way: "冷藏", days: "約 4－6 天", tip: "別先切。裝袋冷藏，避免壓到稜角。腎臟不好者要先請教醫師。" },
      cook: ["切片當水果。", "冰鎮後食用更清爽。", "少量加進雞絲涼菜。" ],
      health: [fiber],
      match: { src: "farm", names: ["楊桃"], prefixes: ["楊桃-"], exclude: ["進口"] }
    },
    {
      id: "dragonfruit", name: "火龍果", cat: "果", emoji: "🐉", aliases: [],
      months: [6, 7, 8, 9, 10],
      pick: "鱗片還能挺著、果皮均勻，輕壓略有彈性。",
      avoid: "鱗片乾枯貼平、果皮軟爛或發霉。",
      store: { way: "常溫或冷藏", days: "常溫 2－3 天；冷藏約 5 天", tip: "熟了再進冰箱。切開後包好冷藏，盡快吃完。" },
      cook: ["切塊直接吃。", "拌無糖優格。", "加進沙拉增加纖維。" ],
      health: [fiber],
      match: { src: "farm", names: ["火龍果", "火龍果-紅肉", "火龍果-白肉"], prefixes: ["火龍果-"], exclude: ["進口"] }
    },
    {
      id: "passionfruit", name: "百香果", cat: "果", emoji: "🟣", aliases: ["熱情果"],
      months: [6, 7, 8, 9, 10],
      pick: "果皮稍有皺、搖起來有清楚汁水聲，香味濃。",
      avoid: "過輕全乾、發霉或嚴重潰爛。",
      store: { way: "常溫或冷藏", days: "常溫數日；冷藏約 1 週", tip: "光滑太亮的可能還不夠熟，可放常溫等果皮微皺。熟了再冰。" },
      cook: ["挖食果肉，可加一點水，盡量不加糖。", "拌優格或燕麥。", "淋在切塊水果上提味。" ],
      health: [fiber],
      match: { src: "farm", names: ["百香果"], prefixes: ["百香果-"], exclude: ["進口"] }
    },
    {
      id: "pear", name: "梨", cat: "果", emoji: "🍐", aliases: ["水梨", "雪梨"],
      months: [8, 9, 10],
      pick: "果皮均勻、拿起來沈、蒂頭新鮮，輕壓不要有陷。",
      avoid: "明顯壓傷、出水或酒味。",
      store: { way: "冷藏", days: "約 1－2 週", tip: "不要與已熟的香蕉、蘋果長時間密閉放在一起（較易過熟）。擦乾後冷藏。" },
      cook: ["切片直接吃。", "冰糖燉梨可改清水蒸梨，少糖或不加糖。", "配雞胸沙拉。" ],
      health: [fiber],
      match: { src: "farm", names: ["梨"], prefixes: ["梨-"], exclude: ["進口"] }
    },

    {
      id: "oyster", name: "蚵仔", cat: "海", emoji: "🦪", aliases: ["牡蠣", "生蠔"],
      months: [11, 12, 1, 2, 3],
      pick: "色澤乳白有光、氣味像海水而不是腥臭，顆粒飽滿。帶殼要閉合。",
      avoid: "有氨臭、顏色發灰或發綠、黏液異常，或已經攤太久不冰。",
      store: { way: "冷藏，盡快煮熟", days: "當天至隔日內煮完為宜", tip: "買回來立刻冷藏，不要常溫放。充分煮熟再吃。要久放可快速煮過再冷凍。" },
      cook: ["蚵仔豆腐湯，薑片去腥，少油。", "清湯蚵仔，加蔥與薑。", "蚵仔煎改成不沾鍋少油乾煎，搭配燙青菜。" ],
      health: [cut, chol],
      match: { src: "aqua", names: ["牡蠣養", "牡蠣", "蚵仔", "蚵"], prefixes: ["牡蠣"], exclude: [] }
    },
    {
      id: "hairtail", name: "白帶魚", cat: "海", emoji: "🐟", aliases: ["帶魚"],
      months: [10, 11, 12, 1, 2],
      pick: "魚身銀亮、眼睛清澈、魚肚緊實，不要有明顯黃油或腥臭。",
      avoid: "肉色發黃、黏液多而濁、眼睛混濁或有腐味。",
      store: { way: "冷藏或冷凍", days: "冷藏當日盡快煮；冷凍約 2－3 週", tip: "買回立刻冷藏。若要冷凍，先分份、包緊避免乾燥。解凍後不要再冷凍。" },
      cook: ["清蒸白帶魚，薑蔥去腥，不須多油。", "少油煎一面即可，搭配燙青菜。", "切段煮薑絲湯，撈掉浮油。" ],
      health: [cut, chol],
      match: { src: "aqua", names: ["（日本）白帶魚", "白帶魚", "帶魚"], exclude: ["凍", "罐頭"] }
    },
    {
      id: "mullet", name: "烏魚", cat: "海", emoji: "🐟", aliases: ["鯔魚"],
      months: [11, 12, 1],
      pick: "魚腹飽滿、鰓紅、眼睛清亮，體表有光澤。冬至前後是傳統季節。",
      avoid: "鰓灰、眼濁、腹部破損或有腐味。",
      store: { way: "冷藏或冷凍", days: "冷藏當日盡快煮；冷凍約 2－3 週", tip: "新鮮魚盡快料理。處理乾淨後再冷藏或分份冷凍。" },
      cook: ["清蒸烏魚，薑絲蔥段，少油。", "烏魚味噌湯，撇油。", "少油煎魚腹較薄的部位，配高纖蔬菜。" ],
      health: [cut, chol],
      match: { src: "aqua", names: ["烏仔魚", "烏公", "其他烏魚"], exclude: ["烏魚子", "烏殼", "烏鰡"] }
    },
    {
      id: "mackerel", name: "鯖魚", cat: "海", emoji: "🐟", aliases: ["青花魚", "花飛"],
      months: [10, 11, 12, 1, 2],
      pick: "花紋清楚、魚身結實有光澤，眼睛明亮，腹部不破。",
      avoid: "魚身發軟、有重腥或氨味，或表面黏液混濁。",
      store: { way: "冷藏或冷凍", days: "冷藏當日盡快煮；冷凍約 2－3 週", tip: "鯖魚不新鮮時不要吃。買回立刻冰鎮，盡快煮熟。" },
      cook: ["烤箱或平底鍋少油煎烤鯖魚。", "味噌煮鯖魚，醬汁少糖少鹽。", "搭配燙菠菜或高麗菜，均衡一餐。" ],
      health: [cut, chol],
      match: { src: "aqua", names: ["鯖魚"], exclude: ["凍", "熟", "河魨"] }
    },
    {
      id: "saury", name: "秋刀魚", cat: "海", emoji: "🐟", aliases: [],
      months: [9, 10, 11],
      pick: "魚身有光澤、肚子不破、眼睛明亮，體型勻稱。",
      avoid: "肚子破了流出內臟、魚身乾巴或有重臭。",
      store: { way: "冷藏或冷凍", days: "冷藏當日盡快煮；冷凍約 2－3 週", tip: "秋刀魚油脂多，一定要保持低溫。不吃完就分份冷凍。" },
      cook: ["烤箱烤秋刀魚，不須多油，淋少許檸檬或柚子。", "搭配白蘿蔔泥，清爽解膩。", "配燙青菜，少吃飯也可以很飽。" ],
      health: [cut, chol],
      match: { src: "aqua", names: ["秋刀魚", "秋刀(凍)"], exclude: [] }
    }
  ];

  const solar = [
    { id: "xiaohan", name: "小寒", date: "2026-01-05", foods: ["羊肉爐", "糯米料理", "根莖蔬菜湯"], tip: "一年中偏冷的時節，民間習慣進補，但高油脂湯品記得撇油。" },
    { id: "dahan", name: "大寒", date: "2026-01-20", foods: ["圍爐菜", "年糕（適量）", "當季柑橘"], tip: "大寒過後不久就是立春，仍適合溫熱、清淡的鍋物。" },
    { id: "lichun", name: "立春", date: "2026-02-04", foods: ["春捲", "蘿蔔", "生菜"], tip: "民間有「咬春」的說法，吃脆口蔬菜迎接春天。" },
    { id: "yushui", name: "雨水", date: "2026-02-19", foods: ["當季葉菜", "蘆筍開始上市"], tip: "降雨增多，料理以清淡蔬菜為主即可。" },
    { id: "jingzhe", name: "驚蟄", date: "2026-03-05", foods: ["梨", "春茶", "甜豌豆"], tip: "氣候開始不穩，清甜水果和春蔬都適合。" },
    { id: "chunfen", name: "春分", date: "2026-03-20", foods: ["春菜", "潤餅材料"], tip: "晝夜等長，市場上蘆筍、豌豆會更常見。" },
    { id: "qingming", name: "清明", date: "2026-04-05", foods: ["潤餅", "草仔粿"], tip: "台灣掃墓常見潤餅，裡面多放蔬菜與少油的配料比較清淡。" },
    { id: "guyu", name: "穀雨", date: "2026-04-20", foods: ["新茶", "春蔬", "鳳梨開始盛產"], tip: "穀雨前後春茶上市，也適合多吃高纖春果。" },
    { id: "lixia", name: "立夏", date: "2026-05-05", foods: ["立夏蛋", "麵食", "芒果、荔枝開始"], tip: "天氣轉熱，蛋與豆類能補蛋白，少油最好。" },
    { id: "xiaoman", name: "小滿", date: "2026-05-21", foods: ["苦瓜等苦味蔬菜", "芒果"], tip: "民間有吃苦味蔬菜的習慣，苦瓜炒蛋或苦瓜湯都常見。" },
    { id: "mangzhong", name: "芒種", date: "2026-06-06", foods: ["梅子", "西瓜", "毛豆"], tip: "進入盛夏，高水分水果和毛豆都好入菜。" },
    { id: "xiazhi", name: "夏至", date: "2026-06-21", foods: ["綠豆湯", "涼麵", "西瓜"], tip: "一年白晝最長，清涼、少油的料理比較舒服。" },
    { id: "xiaoshu", name: "小暑", date: "2026-07-07", foods: ["西瓜", "綠豆", "荔枝、芒果"], tip: "暑氣漸盛，注意補充水分，甜品少加糖。" },
    { id: "dashu", name: "大暑", date: "2026-07-23", foods: ["仙草", "芒果", "瓜類湯品"], tip: "一年最熱前後，絲瓜湯、苦瓜湯都很適合。" },
    { id: "liqiu", name: "立秋", date: "2026-08-07", foods: ["當季瓜果", "潤燥湯", "文旦即將上市"], tip: "秋天開始，但仍常很熱，先以清淡瓜果過渡。" },
    { id: "chushu", name: "處暑", date: "2026-08-23", foods: ["鴨肉（傳統習俗）", "文旦", "梨"], tip: "處暑吃鴨是常見習俗；若在控制油脂，可去皮、少油煮湯。" },
    { id: "bailu", name: "白露", date: "2026-09-07", foods: ["梨", "文旦", "白露茶"], tip: "早晚轉涼，潤燥的梨與柚類開始當令。" },
    { id: "qiufen", name: "秋分", date: "2026-09-23", foods: ["秋蟹", "芋頭", "南瓜"], tip: "晝夜再次等長，市場上芋頭、南瓜和秋蟹會變多。" },
    { id: "hanlu", name: "寒露", date: "2026-10-08", foods: ["螃蟹", "秋蔬", "柿子開始"], tip: "露水轉涼，根莖類和秋季水果逐漸盛產。" },
    { id: "shuangjiang", name: "霜降", date: "2026-10-23", foods: ["柿子", "南瓜", "秋刀魚"], tip: "秋意更明顯，柿子是這個時節最典型的水果之一。" },
    { id: "lidong", name: "立冬", date: "2026-11-07", foods: ["薑母鴨", "羊肉爐", "麻油雞"], tip: "台灣立冬進補很常見；控制膽固醇時可選去皮雞肉、少油、多青菜。" },
    { id: "xiaoxue", name: "小雪", date: "2026-11-22", foods: ["鍋物", "燉湯", "白蘿蔔、高麗菜"], tip: "冬季葉菜和根莖類盛產，適合煮成清淡鍋物。" },
    { id: "daxue", name: "大雪", date: "2026-12-07", foods: ["火鍋", "燉補", "柑橘類"], tip: "天氣更冷，火鍋可多放蔬菜，肉類選瘦、湯底少油。" },
    { id: "dongzhi", name: "冬至", date: "2026-12-22", foods: ["湯圓", "烏魚（傳統季節）", "進補鍋物"], tip: "冬至吃湯圓是台灣最普遍的習俗；甜湯圓適量，咸湯圓可搭大量青菜。" }
  ];

  const dishes = [
    {
      id: "mackerel-veg",
      name: "少油烤鯖魚配燙青菜",
      months: [10, 11, 12, 1, 2],
      health: [chol, cut],
      why: "鯖魚是常見的秋冬海魚，搭配高纖青菜，少油烤或煎即可。",
      steps: "鯖魚擦乾，平底鍋或烤箱少油煎烤；青菜川燙瀝乾，淋蒜泥醬油。",
      ingredients: [
        { itemId: "mackerel", name: "鯖魚", qty: "1 片" },
        { itemId: "spinach", name: "菠菜", qty: "1 把" },
        { itemId: null, name: "薑", qty: "少許" },
        { itemId: null, name: "蒜", qty: "1－2 瓣" }
      ]
    },
    {
      id: "daikon-soup",
      name: "白蘿蔔雞胸湯",
      months: [11, 12, 1, 2],
      health: [chol, cut],
      why: "冬令蘿蔔盛產，改用雞胸、煮好撇油，比較符合少油需求。",
      steps: "雞胸先川燙去泡沫，與白蘿蔔塊、薑片一起煮至軟，最後加蔥花，浮油撈掉。",
      ingredients: [
        { itemId: "daikon", name: "白蘿蔔", qty: "半條" },
        { itemId: null, name: "雞胸肉", qty: "1 塊" },
        { itemId: "garlic-sprout", name: "蒜苗或蔥", qty: "少許" },
        { itemId: null, name: "薑", qty: "2 片" }
      ]
    },
    {
      id: "spinach-tofu",
      name: "菠菜豆腐湯",
      months: [11, 12, 1, 2, 3],
      health: [chol, cut],
      why: "高纖葉菜加豆製品，少油、也有植物蛋白。",
      steps: "高湯或清水煮開，下豆腐再下菠菜，快熟即關火，可加少許蒜末。",
      ingredients: [
        { itemId: "spinach", name: "菠菜", qty: "1 把" },
        { itemId: null, name: "豆腐", qty: "1 盒" },
        { itemId: null, name: "蒜", qty: "1 瓣" }
      ]
    },
    {
      id: "cabbage-chicken",
      name: "少油炒高麗菜雞絲",
      months: [10, 11, 12, 1, 2],
      health: [chol, cut],
      why: "高麗菜是冬天最常見的高纖蔬菜之一，配雞絲就有蛋白。",
      steps: "雞絲先快炒盛起，鍋中少油爆香蒜，下高麗菜炒軟再拌回雞絲。",
      ingredients: [
        { itemId: "cabbage", name: "高麗菜", qty: "1/4 顆" },
        { itemId: null, name: "雞胸肉", qty: "1 塊" },
        { itemId: null, name: "蒜", qty: "2 瓣" }
      ]
    },
    {
      id: "cauli-steam",
      name: "清蒸花椰菜雞胸",
      months: [11, 12, 1, 2],
      health: [chol, cut],
      why: "蒸的方式不用額外加油，纖維和蛋白都顧到。",
      steps: "花椰菜切小朵，雞胸切片加薑絲一起蒸熟，起鍋淋少許醬油。",
      ingredients: [
        { itemId: "cauliflower", name: "花椰菜", qty: "半顆" },
        { itemId: null, name: "雞胸肉", qty: "1 塊" },
        { itemId: null, name: "薑", qty: "少許" }
      ]
    },
    {
      id: "oyster-tofu",
      name: "蚵仔豆腐湯",
      months: [11, 12, 1, 2, 3],
      health: [chol, cut],
      why: "冬天蚵仔較肥美，豆腐補蛋白，湯底少油即可。",
      steps: "薑片爆香後加水，先下豆腐再下蚵仔，滾過、蚵仔熟了就關火，撒蔥花。",
      ingredients: [
        { itemId: "oyster", name: "蚵仔", qty: "1 盤" },
        { itemId: null, name: "豆腐", qty: "1 盒" },
        { itemId: null, name: "薑", qty: "3 片" },
        { itemId: null, name: "蔥", qty: "1 支" }
      ]
    },
    {
      id: "luffa-soup",
      name: "絲瓜雞胸湯",
      months: [5, 6, 7, 8, 9],
      health: [chol, cut],
      why: "夏天絲瓜盛產，清湯少油，也有蛋白。",
      steps: "雞胸切薄片，與絲瓜、蒜苗一起煮湯，熟了即可，不勾芡。",
      ingredients: [
        { itemId: "luffa", name: "絲瓜", qty: "1 條" },
        { itemId: null, name: "雞胸肉", qty: "1 塊" },
        { itemId: "garlic-sprout", name: "蒜苗", qty: "少許" }
      ]
    },
    {
      id: "edamame-chicken",
      name: "毛豆雞丁快炒",
      months: [5, 6, 7, 8],
      health: [chol, cut],
      why: "毛豆有植物蛋白和纖維，夏天正好，少油快炒即可。",
      steps: "毛豆先煮熟，雞丁少油快炒後拌入，加蒜，鹽與少許醬油調味。",
      ingredients: [
        { itemId: "edamame", name: "毛豆", qty: "1 盤" },
        { itemId: null, name: "雞胸肉", qty: "1 塊" },
        { itemId: null, name: "蒜", qty: "2 瓣" }
      ]
    }
  ];

  return { items, solar, dishes, demoNote: "示範資料" };
})();
