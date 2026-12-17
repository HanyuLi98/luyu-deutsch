// 我的问题：你问过的问题 + 解答 + 练习。由 Claude 追加到数组末尾，网页会自动排进每天的复习。
// id 永不修改（是进度记录的键）。inbox: 对应网页“问题”页里记下的问题 id（可选）。
// examples 里的 de 只能是德语（会被朗读），中文解释写在 zh。
window.QUESTIONS = [
  {
    id: "2026-11-18-genus",
    date: "2026-11-18",
    q: "德语的阳性、阴性、中性是什么意思？",
    answer: "这是**语法性别**（das Genus）。每个德语名词都有一个固定的性别，它决定用哪个冠词：\n" +
      "**阳性 Maskulinum → der**：der Name, der Partner\n" +
      "**阴性 Femininum → die**：die Sprache, die Partnerin\n" +
      "**中性 Neutrum → das**：das Kind（孩子）, das Buch（书）\n" +
      "**复数**不分性别，一律 **die**：die Sprachen, die Namen\n\n" +
      "⚠ 语法性别 ≠ 自然性别：**das** Mädchen（女孩）是中性。大多数词没道理可讲，所以**背名词一定连冠词一起背**（网页里阳性蓝、阴性红、中性绿）。\n\n" +
      "有规律可循的词尾：\n" +
      "**die**：-in, -ung, -heit, -keit, -ion，以及大多数 -e 结尾的词（例外：der Name）\n" +
      "**das**：-chen, -lein（表示“小”）\n" +
      "**der**：男性的人、星期几、月份、季节",
    examples: [
      { de: "der Name, die Sprache, das Kind", zh: "阳性 / 阴性 / 中性" },
      { de: "Der Kaffee ist kalt.", zh: "咖啡凉了。（Kaffee 是阳性）" },
      { de: "Die Partnerin heißt Lea.", zh: "（女）伴侣叫 Lea。（-in 结尾 → die）" },
      { de: "Das Mädchen ist klug.", zh: "这个女孩很聪明。（-chen 结尾 → das）" }
    ],
    exercises: [
      { type: "choice", q: "___ Partnerin", options: ["der", "die", "das"], a: "die", explain: "-in 结尾 → 阴性 die" },
      { type: "choice", q: "die Sprache 是哪个性？", options: ["阳性", "阴性", "中性"], a: "阴性" },
      { type: "choice", q: "der Name 是哪个性？", options: ["阳性", "阴性", "中性"], a: "阳性", explain: "虽然以 -e 结尾，但 Name 是阳性（例外）" },
      { type: "choice", q: "das Mädchen（女孩）是哪个性？", options: ["阳性", "阴性", "中性"], a: "中性", explain: "-chen 结尾 → 中性。语法性别 ≠ 自然性别" },
      { type: "choice", q: "___ Sprachen（复数）", options: ["der", "die", "das"], a: "die", explain: "复数一律用 die" },
      { type: "cloze", q: "___ Kaffee ist kalt.", a: ["Der"], hint: "Kaffee 是阳性" },
      { type: "cloze", q: "___ Suppe ist sehr scharf.", a: ["Die"], hint: "Suppe 是阴性" }
    ]
  },
  {
    id: "2026-11-18-kasus",
    date: "2026-11-18",
    q: "第一格、第二格、第三格、第四格分别是什么意思？",
    answer: "**一句话：“格”就是名词在句子里演的角色，德语用冠词的变化告诉你这个角色。**\n\n" +
      "中文不变：“**他**打我”“我打**他**”，“他”一个字都没变，全靠语序。\n" +
      "英语变一点：**he** sees me / I see **him**。\n" +
      "德语变冠词：**der** Partner（他做事）/ **den** Partner（事落到他身上）。\n\n" +
      "四个角色：\n" +
      "**第一格 = 谁在做事**（主语）→ 阳性 **der**\n" +
      "**第四格 = 事情直接落到谁/什么身上**（喝什么、爱谁）→ 阳性 **den**\n" +
      "**第三格 = 东西给了谁**（接收的人）；mit 后面也用 → 阳性 **dem**\n" +
      "**第二格 = 谁的** → 阳性 **des …s**（口语少用）\n\n" +
      "定冠词表（阳 / 阴 / 中 / 复）：\n" +
      "第一格：der / die / das / die\n" +
      "第四格：**den** / die / das / die ← 只有阳性变\n" +
      "第三格：dem / der / dem / den\n" +
      "第二格：des / der / des / der\n\n" +
      "**现在只要记住第一步：做事的阳性名词用 der，被做的阳性名词用 den。**\n" +
      "因为冠词标明了角色，德语可以换语序意思不变：Den Kaffee trinkt der Partner. 还是“伴侣喝咖啡”。",
    examples: [
      { de: "Der Partner trinkt den Kaffee.", zh: "伴侣在喝咖啡。\n**Der**（这个，第一格=做事的）· **Partner**（伴侣）· **trinkt**（喝）· **den**（这个，第四格=被喝的）· **Kaffee**（咖啡）" },
      { de: "Den Kaffee trinkt der Partner.", zh: "还是“伴侣在喝咖啡”！语序换了，但 den 告诉你咖啡是被喝的，der 告诉你伴侣是喝的人。" },
      { de: "Die Partnerin liebt den Partner.", zh: "（女）伴侣爱（男）伴侣。\n**Die Partnerin**（女伴侣，第一格）· **liebt**（爱）· **den Partner**（男伴侣，第四格：der → den）" },
      { de: "Der Partner liebt die Partnerin.", zh: "（男）伴侣爱（女）伴侣。\n**die Partnerin** 是第四格，但阴性第四格还是 die，不变。" },
      { de: "Ich gebe dem Partner den Kaffee.", zh: "我把咖啡给伴侣。\n**Ich**（我）· **gebe**（给）· **dem Partner**（伴侣，第三格=收东西的人）· **den Kaffee**（咖啡，第四格=被给的东西）" },
      { de: "Ich lebe mit meinem Partner zusammen.", zh: "我和我的伴侣住在一起。\n**Ich**（我）· **lebe**（生活）· **mit**（和……一起，后面固定用第三格）· **meinem Partner**（我的伴侣，第三格）· **zusammen**（一起）" },
      { de: "Das ist der Name des Partners.", zh: "这是伴侣的名字。\n**Das**（这）· **ist**（是）· **der Name**（名字）· **des Partners**（伴侣的，第二格，名词加 -s）" }
    ],
    exercises: [
      { type: "choice", q: "„Der Kaffee ist kalt.“ 里的 der Kaffee 是第几格？", options: ["第一格", "第三格", "第四格"], a: "第一格", explain: "做主语 → 第一格" },
      { type: "choice", q: "„Ich trinke den Kaffee.“ 里的 den Kaffee 是第几格？", options: ["第一格", "第三格", "第四格"], a: "第四格", explain: "直接宾语 → 第四格" },
      { type: "cloze", q: "Ich trinke ___ Kaffee.", a: ["den"], hint: "第四格 · 阳性定冠词", explain: "Kaffee 是阳性：第一格 der → 第四格 den" },
      { type: "choice", q: "Ich lebe mit ___ Partner zusammen.", options: ["meinem", "meinen", "meiner"], a: "meinem", explain: "mit + 第三格；阳性 → meinem" },
      { type: "choice", q: "第四格（Akkusativ）里哪个性的冠词会变？", options: ["阳性 der → den", "阴性 die → der", "中性 das → dem"], a: "阳性 der → den" },
      { type: "choice", q: "第三格阴性的定冠词是：", options: ["der", "die", "dem"], a: "der", explain: "第三格：dem / der / dem / den" },
      { type: "choice", q: "问“给谁？”（wem?）的是第几格？", options: ["第一格", "第三格", "第四格"], a: "第三格" },
      { type: "order", q: "伴侣在喝咖啡。", a: "Der Partner trinkt den Kaffee.", explain: "主语 der Partner（第一格）+ 动词 + 宾语 den Kaffee（第四格）" },
      { type: "translate", q: "我在喝这杯咖啡。", a: "Ich trinke den Kaffee." },
      { type: "choice", q: "„Den Kaffee trinkt der Partner.“ 谁在喝？", options: ["伴侣", "咖啡"], a: "伴侣", explain: "der Partner 是第一格 = 做事的人；den Kaffee 是第四格 = 被喝的" },
      { type: "cloze", q: "Die Partnerin liebt ___ Partner.", a: ["den"], hint: "Partner 被爱 → 第四格 · 阳性", explain: "阳性第四格：der → den" },
      { type: "choice", q: "Der Partner liebt ___ Partnerin.", options: ["der", "die", "den"], a: "die", explain: "阴性第四格不变，还是 die" }
    ]
  },
  {
    id: "2026-11-18-ihre",
    date: "2026-11-18",
    q: "Was ist Ihre Muttersprache? 里的 Ihr 为什么要加 -e？",
    answer: "**因为 Muttersprache 是阴性（die）。“我的 / 你的 / 您的”要跟着后面名词的性别变。**\n\n" +
      "它们的变法和 ein 一模一样：\n" +
      "阳性 der Name → **ein** Name → **mein / dein / Ihr** Name（不加）\n" +
      "中性 das Buch → **ein** Buch → **mein / dein / Ihr** Buch（不加）\n" +
      "阴性 die Sprache → **eine** Sprache → **meine / deine / Ihre** Sprache（加 -e）\n" +
      "复数 die Sprachen → **meine / deine / Ihre** Sprachen（加 -e）\n\n" +
      "口诀：**看到 die 就加 -e**（主语位置，第一格）。\n\n" +
      "⚠ 还要注意大写：**Ihr**（大写）= 您的；**ihr**（小写）= 她的 / 他们的。\n" +
      "所以 ihr Muttersprache 有两个错：缺 -e，而且小写变成了“她的”。\n" +
      "（以后学到第四格、第三格还会有 meinen / meinem 等，现在先记住加不加 -e。）",
    examples: [
      { de: "Wie ist Ihr Name?", zh: "您叫什么名字？\n**Wie**（怎样）· **ist**（是）· **Ihr**（您的，Name 是阳性 → 不加）· **Name**（名字）" },
      { de: "Was ist Ihre Muttersprache?", zh: "您的母语是什么？\n**Was**（什么）· **ist**（是）· **Ihre**（您的，Muttersprache 是阴性 → 加 -e）· **Muttersprache**（母语）" },
      { de: "Mein Name ist Hanyu.", zh: "我的名字是 Hanyu。\n**Mein**（我的，阳性不加）· **Name**（名字）· **ist**（是）" },
      { de: "Meine Muttersprache ist Chinesisch.", zh: "我的母语是中文。\n**Meine**（我的，阴性加 -e）· **Muttersprache**（母语）· **ist**（是）· **Chinesisch**（中文）" },
      { de: "Meine Partnerin heißt Lea.", zh: "我的（女）伴侣叫 Lea。\n**Meine**（我的，-in 结尾是阴性 → 加 -e）· **Partnerin**（女伴侣）· **heißt**（叫）" }
    ],
    exercises: [
      { type: "cloze", q: "___ Name ist Lea.（我的）", a: ["Mein"], hint: "Name 是阳性" },
      { type: "cloze", q: "___ Partnerin heißt Lea.（我的）", a: ["Meine"], hint: "Partnerin 是阴性" },
      { type: "choice", q: "Wie ist ___ Name?（你的）", options: ["dein", "deine"], a: "dein", explain: "Name 是阳性 → 不加 -e" },
      { type: "choice", q: "Was ist ___ Muttersprache?（你的）", options: ["dein", "deine"], a: "deine", explain: "Muttersprache 是阴性 → 加 -e" },
      { type: "choice", q: "Ist das ___ Buch?（您的）", options: ["Ihr", "Ihre"], a: "Ihr", explain: "Buch 是中性 → 不加 -e" },
      { type: "choice", q: "小写的 ihr / ihre 是什么意思？", options: ["您的", "她的 / 他们的"], a: "她的 / 他们的", explain: "“您的”永远大写：Ihr / Ihre" },
      { type: "translate", q: "您叫什么名字？您的母语是什么？", a: "Wie ist Ihr Name? Was ist Ihre Muttersprache?" }
    ]
  },
  {
    id: "2026-11-18-ist",
    date: "2026-11-18",
    inbox: "mwmghqpa",
    q: "ist 是什么意思？",
    answer: "**ist = “是”，是动词 sein（是）跟 er / sie / es 搭配时的形式。**\n" +
      "相当于英语的 is。\n\n" +
      "sein 的变位（不规则，要背）：\n" +
      "ich **bin**（我是）\n" +
      "du **bist**（你是）\n" +
      "er / sie / es **ist**（他/她/它是）\n" +
      "wir **sind**（我们是）\n" +
      "ihr **seid**（你们是）\n" +
      "sie / Sie **sind**（他们是 / 您是）\n\n" +
      "常见用法：\n" +
      "**名词 + ist + 名词**：Das ist mein Partner.（这是我的伴侣。）\n" +
      "**名词 + ist + 形容词**：Der Kaffee ist kalt.（咖啡是凉的 → 咖啡凉了。）注意中文常省掉“是”，德语不能省。\n" +
      "**问句**：Wie ist Ihr Name? / Was ist Ihre Muttersprache?\n\n" +
      "⚠ 别和 **isst**（吃，essen 的 er/sie 形式）搞混：两个词读音一样，拼写不同。\n" +
      "Sie **ist** müde.（她累了。）/ Sie **isst** einen Apfel.（她吃一个苹果。）",
    examples: [
      { de: "Das ist mein Partner.", zh: "这是我的伴侣。\n**Das**（这）· **ist**（是）· **mein**（我的）· **Partner**（伴侣）" },
      { de: "Wie ist Ihr Name?", zh: "您叫什么名字？\n**Wie**（怎样）· **ist**（是）· **Ihr**（您的）· **Name**（名字）" },
      { de: "Der Kaffee ist kalt.", zh: "咖啡凉了。\n**Der Kaffee**（咖啡）· **ist**（是）· **kalt**（凉的）" },
      { de: "Ich bin ledig.", zh: "我是单身。\n**Ich**（我）· **bin**（是，ich 用 bin）· **ledig**（单身的）" },
      { de: "Wir sind in Aachen.", zh: "我们在亚琛。\n**Wir**（我们）· **sind**（是/在，wir 用 sind）· **in**（在）· **Aachen**（亚琛）" }
    ],
    exercises: [
      { type: "cloze", q: "Das ___ mein Partner.", a: ["ist"], hint: "sein · das" },
      { type: "cloze", q: "Ich ___ ledig.", a: ["bin"], hint: "sein · ich" },
      { type: "cloze", q: "Nein, ich bin ___ verheiratet.", a: ["nicht"], hint: "不", explain: "复习第 1 天：nicht verheiratet = 没结婚" },
      { type: "choice", q: "Du ___ sehr nett.", options: ["bin", "bist", "ist"], a: "bist", explain: "du → bist" },
      { type: "choice", q: "Wir ___ verlobt.", options: ["ist", "seid", "sind"], a: "sind", explain: "wir → sind；verlobt = 订婚了" },
      { type: "choice", q: "Sie ___ einen Apfel.（她吃一个苹果）", options: ["ist", "isst"], a: "isst", explain: "isst = 吃（essen）；ist = 是（sein）" },
      { type: "order", q: "我和我的伴侣住在一起。", a: "Ich lebe mit meinem Partner zusammen.", explain: "复习第 1 天：zusammen 放句末" },
      { type: "translate", q: "你德语说得很好！", a: "Du sprichst sehr gut Deutsch!", explain: "复习第 1 天：sprechen → du sprichst（e 变 i）" }
    ]
  },
  {
    id: "2026-11-18-vokal",
    date: "2026-11-18",
    inbox: "mwmit69l",
    q: "“元音后面的 h 不发音”——德语里的元音指的是什么？",
    answer: "**元音（der Vokal）= 嘴巴张开、气流不受阻挡发出的音。德语里就是这几个字母：**\n" +
      "**a, e, i, o, u**\n" +
      "加上三个变元音 **ä, ö, ü**\n" +
      "还有双元音（两个字母读成一个音）：**ei / ai**（读“爱”）、**au**（读“奥”）、**eu / äu**（读“奥伊”），以及 **ie**（长 i）。\n\n" +
      "**其他字母都是辅音**（der Konsonant）：b, c, d, f, g, h, k, l, m, n, p, r, s, t, w, z ……\n" +
      "（y 很少见，一般当 ü 读。）\n\n" +
      "**所以“元音后面的 h”就是：h 紧跟在 a/e/i/o/u/ä/ö/ü 后面。**这时 h 不发音，只表示前面的元音读长：\n" +
      "w**oh**nen → [voː-nən]，o 拉长，h 不读\n" +
      "s**eh**r → [zeːɐ]，e 拉长\n" +
      "**Ih**r → [iːɐ]，i 拉长\n\n" +
      "**h 在词首或音节开头 → 要发音**（像轻轻哈气）：**H**allo, **H**aus, **h**eißen。\n\n" +
      "顺便：元音读长还是读短，另一个规律是——**后面跟两个辅音字母就读短**：k**omm**en, B**ett**；**两个一样的元音字母读长**：T**ee**。",
    examples: [
      { de: "wohnen", zh: "居住：wo-h-nen，h 跟在元音 o 后面 → 不发音，o 拉长" },
      { de: "Wo wohnen Sie?", zh: "您住在哪里？\n**Wo**（哪里）· **wohnen**（住，h 不读）· **Sie**（您）" },
      { de: "Sie spricht sehr gut Deutsch.", zh: "她德语说得很好。\n**sehr**（很，h 跟在 e 后面 → 不读，e 拉长）" },
      { de: "Hallo, ich heiße Lea.", zh: "你好，我叫 Lea。\n**Hallo** / **heiße** 的 h 在词首 → 要发音" },
      { de: "Wie ist Ihr Name?", zh: "您叫什么名字？\n**Ihr**（您的，h 跟在 I 后面 → 不读，i 拉长）" }
    ],
    exercises: [
      { type: "choice", q: "下面哪一组全是德语元音？", options: ["a, e, i, o, u", "a, b, c, d, e", "h, k, l, m, n"], a: "a, e, i, o, u" },
      { type: "choice", q: "ä, ö, ü 是元音还是辅音？", options: ["元音", "辅音"], a: "元音", explain: "它们是变元音（Umlaut），也属于元音" },
      { type: "choice", q: "wohnen 里的 h 发音吗？", options: ["不发音，o 读长", "发音"], a: "不发音，o 读长", explain: "h 跟在元音 o 后面 → 不发音" },
      { type: "choice", q: "Hallo 里的 H 发音吗？", options: ["发音", "不发音"], a: "发音", explain: "h 在词首 → 发音" },
      { type: "choice", q: "sehr 里的 e 读长音还是短音？", options: ["长音", "短音"], a: "长音", explain: "元音后面的 h 表示元音读长" },
      { type: "choice", q: "kommen 里的 o 读长音还是短音？", options: ["长音", "短音"], a: "短音", explain: "后面跟两个辅音字母 mm → 读短" },
      { type: "cloze", q: "Wo ___ Sie? – Ich wohne in Aachen.", a: ["wohnen"], hint: "住", explain: "复习第 1 天" }
    ]
  },
  {
    id: "2026-11-18-gross",
    date: "2026-11-18",
    q: "Wie ist Ihr Name? 里的 Ihr 为什么大写？不是只有名词才大写吗？",
    answer: "**德语里要大写的不只是名词，一共有三种情况：**\n\n" +
      "**① 句子的第一个词**：不管是什么词都大写。\n" +
      "**M**ein Name ist Lea.（Mein 不是名词，但在句首）\n" +
      "**W**ie heißen Sie?\n\n" +
      "**② 所有名词**：在句子中间也大写。\n" +
      "Mein **N**ame ist Lea. / Was ist Ihre **M**uttersprache?\n\n" +
      "**③ 表示“您”的礼貌称呼**：**Sie**（您）、**Ihr / Ihre**（您的）在句子任何位置都大写。\n" +
      "Wie ist **I**hr Name? ← Ihr 在句子中间，大写是因为它是“您的”\n" +
      "Woher kommen **S**ie?\n\n" +
      "对比小写：**ihr** = 她的 / 他们的 / 你们；**sie** = 她 / 他们。\n" +
      "所以大小写会改变意思：Ihr Name（您的名字）≠ ihr Name（她的名字）。\n\n" +
      "⚠ **ich（我）不大写**，只有在句首才写 Ich：Ja, **ich** bin verheiratet.\n" +
      "（和英语的 I 不一样。）\n\n" +
      "📝 你的笔记里 **Ja. Ich bin verheiratet.** 应写成 **Ja, ich bin verheiratet.**：Ja / Nein 后面用逗号，ich 小写。下面 Nein, ich bin ledig. 写对了。\n" +
      "📝 **welche** 是“哪个 / 哪些”，跟着名词的性别变：welcher（阳）/ welche（阴、复数）/ welches（中）。",
    examples: [
      { de: "Wie ist Ihr Name?", zh: "您叫什么名字？\n**Wie**（句首大写）· **ist** · **Ihr**（“您的”，永远大写）· **Name**（名词大写）" },
      { de: "Mein Name ist Hanyu.", zh: "我的名字是 Hanyu。\n**Mein**（句首大写）· **Name**（名词大写）" },
      { de: "Woher kommen Sie?", zh: "您从哪里来？\n**Sie**（“您”，句中也大写）" },
      { de: "Ja, ich bin verheiratet.", zh: "是的，我结婚了。\n**ich**（我，句中小写）" },
      { de: "Nein, ich bin ledig.", zh: "不，我是单身。" }
    ],
    exercises: [
      { type: "choice", q: "Wie ist ___ Name?（您的）", options: ["Ihr", "ihr"], a: "Ihr", explain: "“您的”永远大写" },
      { type: "choice", q: "下面哪句写对了？", options: ["Ja, ich bin verheiratet.", "Ja. Ich bin verheiratet.", "Ja, Ich bin verheiratet."], a: "Ja, ich bin verheiratet.", explain: "Ja 后面用逗号；ich 在句中小写" },
      { type: "choice", q: "„Mein Name ist Lea.“ 里 Mein 为什么大写？", options: ["在句首", "是名词", "是礼貌称呼"], a: "在句首" },
      { type: "choice", q: "„Woher kommen Sie?“ 里 Sie 为什么大写？", options: ["礼貌称呼“您”", "在句首", "是名词"], a: "礼貌称呼“您”" },
      { type: "choice", q: "ihr Name（小写）是什么意思？", options: ["她的名字", "您的名字"], a: "她的名字" },
      { type: "cloze", q: "Woher kommen ___?（您）", a: ["Sie"], hint: "大写" },
      { type: "order", q: "您住在哪里？", a: "Wo wohnen Sie?" },
      { type: "translate", q: "不，我是单身。", a: "Nein, ich bin ledig.", explain: "复习第 1 天：ledig = 单身" }
    ]
  },
  {
    id: "2026-11-18-naehe",
    date: "2026-11-18",
    inbox: "mwmiwcjj",
    q: "Nähe 怎么读？",
    answer: "**Nähe 读 [ˈnɛːə]，两个音节：Nä - he，近似“奈——额”。**\n\n" +
      "逐个字母看：\n" +
      "**N**：n，和中文一样\n" +
      "**ä**：张嘴读“诶”（比 e 嘴张得更大），而且**拉长**\n" +
      "**h**：跟在元音 ä 后面 → **不发音**，只表示 ä 读长（就是你上一个问题的规律）\n" +
      "**e**：词尾的 e 读得很轻很短，像轻声的“额”[ə]\n\n" +
      "重音在第一个音节 **NÄ**。\n\n" +
      "意思：**die Nähe** = 附近、近处（阴性，-e 结尾）。最常用 **in der Nähe**（在附近）。\n" +
      "同一类读法：**sehr**、**wohnen**、**Ihr** 里的 h 都不读。",
    examples: [
      { de: "Nähe", zh: "Nä-he：ä 拉长，h 不读，词尾 e 轻读" },
      { de: "Ich wohne in der Nähe.", zh: "我住在附近。\n**Ich**（我）· **wohne**（住）· **in der Nähe**（在附近）" },
      { de: "Ich wohne in der Nähe von Aachen.", zh: "我住在亚琛附近。\n**von**（……的）· **Aachen**（亚琛）" }
    ],
    exercises: [
      { type: "choice", q: "Nähe 里的 h 发音吗？", options: ["不发音，ä 读长", "发音"], a: "不发音，ä 读长", explain: "元音后面的 h 不发音" },
      { type: "choice", q: "Nähe 有几个音节？", options: ["1 个", "2 个：Nä-he", "3 个"], a: "2 个：Nä-he" },
      { type: "choice", q: "___ Nähe（附近）", options: ["der", "die", "das"], a: "die", explain: "-e 结尾的大多是阴性" },
      { type: "cloze", q: "Ich wohne in der ___.（附近）", a: ["Nähe"], hint: "Nä-he" }
    ]
  },
  {
    id: "2026-11-18-sprichst",
    date: "2026-11-18",
    inbox: "mwmlhkiq",
    q: "Du ___ sehr gut Deutsch! 提示是 sprechen，为什么答案是 sprichst？",
    answer: "**提示给的是动词“原形”（词典里的样子），你要把它改成跟主语 du 搭配的形式。**\n\n" +
      "**第 1 步：换词尾。**德语动词要跟着“谁”变词尾：\n" +
      "去掉原形的 -en 得到词干 sprech-，再加词尾：\n" +
      "ich → **-e**　du → **-st**　er/sie/es → **-t**　wir → **-en**　ihr → **-t**　sie/Sie → **-en**\n" +
      "普通动词这样就完了：wohnen → du **wohnst**，kommen → du **kommst**。\n\n" +
      "**第 2 步：sprechen 是“换元音”的动词**（提示里说的“注意变音”就是这个）：\n" +
      "在 **du** 和 **er/sie/es** 这两个人称里，词干的 **e 变成 i**：sprech- → sprich-\n" +
      "所以：du + sprich + st = **sprichst**\n\n" +
      "sprechen 完整变位：\n" +
      "ich **spreche**　du **sprichst**　er/sie/es **spricht**\n" +
      "wir **sprechen**　ihr **sprecht**　sie/Sie **sprechen**\n" +
      "只有 du 和 er/sie/es 变 i，其他人称不变。\n\n" +
      "⚠ 小更正：这里的“变音”不是指 ä/ö/ü（那叫变元音 Umlaut），而是**元音 e → i**。\n" +
      "同类动词（第 2 天课文里有）：essen → du **isst**，treffen → du **triffst**，nehmen → du **nimmst**；e → ie：sehen → du **siehst**，lesen → du **liest**。\n" +
      "另一类是 a → ä：laufen → du **läufst**。",
    examples: [
      { de: "Du sprichst sehr gut Deutsch!", zh: "你德语说得很好！\n**Du**（你）· **sprichst**（说，du 形式：e→i + -st）· **sehr**（很）· **gut**（好）· **Deutsch**（德语）" },
      { de: "Ich spreche Chinesisch.", zh: "我说中文。\n**spreche**（ich 形式：不变元音，加 -e）" },
      { de: "Sie spricht Deutsch und Englisch.", zh: "她说德语和英语。\n**spricht**（sie 形式：e→i + -t）" },
      { de: "Wir sprechen Deutsch.", zh: "我们说德语。\n**sprechen**（wir 形式和原形一样）" },
      { de: "Wo wohnst du?", zh: "你住在哪里？\n**wohnst**（普通动词：只换词尾，不换元音）" }
    ],
    exercises: [
      { type: "cloze", q: "Du ___ sehr gut Deutsch!", a: ["sprichst"], hint: "sprechen · du（e→i）" },
      { type: "cloze", q: "Ich ___ Chinesisch.", a: ["spreche"], hint: "sprechen · ich" },
      { type: "cloze", q: "Lisa ___ Deutsch und Englisch.", a: ["spricht"], hint: "sprechen · sie（e→i）" },
      { type: "choice", q: "Wir ___ Deutsch.", options: ["sprechen", "sprichen", "sprecht"], a: "sprechen", explain: "wir 不换元音，和原形一样" },
      { type: "choice", q: "Wo ___ du?（wohnen）", options: ["wohnst", "wohnt", "wohne"], a: "wohnst", explain: "普通动词：du → -st" },
      { type: "choice", q: "sprechen 在哪些人称里 e 变 i？", options: ["du 和 er/sie/es", "ich 和 wir", "所有人称"], a: "du 和 er/sie/es" },
      { type: "cloze", q: "Du ___ einen Apfel.（essen）", a: ["isst"], hint: "essen · du（e→i）" },
      { type: "translate", q: "你说德语吗？", a: "Sprichst du Deutsch?" }
    ]
  },
  {
    id: "2026-11-23-steckbrief",
    date: "2026-11-23",
    q: "自我介绍检测：7 个必会问答（我的复习整理）",
    answer: "你整理的复习页内容基本都对 ✓，下面是**改好的标准版**：\n" +
      "**① 名字**：Wie ist Ihr Name? / Wie heißen Sie? → Mein Name ist … / Ich heiße … / Ich bin …\n" +
      "**② 来自哪里**：Woher kommen Sie? → Ich komme aus China.\n" +
      "**③ 住在哪里**：Wo wohnen Sie? → Ich wohne in Aachen.\n" +
      "**④ 婚姻**：Sind Sie verheiratet? → **Ja, ich** bin verheiratet. / Nein, ich bin ledig.\n" +
      "**⑤ 孩子**：Haben Sie Kinder? → Nein, ich habe keine Kinder.\n" +
      "**⑥ 母语**：Was ist Ihre Muttersprache**?** → Meine Muttersprache ist Chinesisch.\n" +
      "**⑦ 语言**：Welche Sprachen sprechen Sie? → Ich spreche Chinesisch, Englisch und ein bisschen Deutsch.\n" +
      "**⑧ 在德国多久**：Wie lange sind Sie in Deutschland? → Ich bin seit **fünf Monaten** in Deutschland.\n\n" +
      "📝 **要改的地方**：\n" +
      "• **Ya** → **Ja**（这是第三次写成 Y 了！德语 J 读 [j]：ja, Jahr, Jacke）\n" +
      "• Was ist Ihre Muttersprache 后面少了问号 **?**\n" +
      "• **seit einem Monaten** ✗ → 一个月：seit **einem Monat**；五个月：seit **fünf Monaten**\n" +
      "• 「你的 n 叫什么」：Ihr 是「**您**的」；「你的」是 dein：Wie ist **dein** Name?\n\n" +
      "右边总结的大写三种情况（句首、名词、Sie/Ihr）和疑问词表都对 ✓。",
    examples: [
      { de: "Wie ist Ihr Name? – Mein Name ist Hanyu.", zh: "您叫什么名字？– 我叫 Hanyu。" },
      { de: "Woher kommen Sie? – Ich komme aus China.", zh: "您来自哪里？– 我来自中国。" },
      { de: "Wo wohnen Sie? – Ich wohne in Aachen.", zh: "您住在哪里？– 我住在亚琛。" },
      { de: "Sind Sie verheiratet? – Nein, ich bin ledig.", zh: "您结婚了吗？– 没有，我单身。" },
      { de: "Haben Sie Kinder? – Nein, ich habe keine Kinder.", zh: "您有孩子吗？– 没有，我没有孩子。" },
      { de: "Was ist Ihre Muttersprache? – Meine Muttersprache ist Chinesisch.", zh: "您的母语是什么？– 我的母语是中文。" },
      { de: "Welche Sprachen sprechen Sie? – Ich spreche Chinesisch, Englisch und ein bisschen Deutsch.", zh: "您会说哪些语言？– 我会说中文、英语和一点德语。" },
      { de: "Wie lange sind Sie in Deutschland? – Ich bin seit fünf Monaten in Deutschland.", zh: "您在德国多久了？– 我来德国五个月了。" }
    ],
    exercises: [
      { type: "translate", q: "您叫什么名字？", a: "Wie heißen Sie?" },
      { type: "translate", q: "您来自哪里？– 我来自中国。", a: "Woher kommen Sie? – Ich komme aus China." },
      { type: "translate", q: "是的，我结婚了。", a: "Ja, ich bin verheiratet.", explain: "Ja（不是 Ya），后面逗号，ich 小写" },
      { type: "translate", q: "您有孩子吗？– 没有，我没有孩子。", a: "Haben Sie Kinder? – Nein, ich habe keine Kinder." },
      { type: "order", q: "您的母语是什么？", a: "Was ist Ihre Muttersprache?" },
      { type: "order", q: "我会说中文、英语和一点德语。", a: "Ich spreche Chinesisch, Englisch und ein bisschen Deutsch." },
      { type: "choice", q: "Ich bin seit ___ in Deutschland.（五个月）", options: ["einem Monaten", "fünf Monaten", "fünf Monat"], a: "fünf Monaten" },
      { type: "choice", q: "Wie ist ___ Name?（你的）", options: ["Ihr", "dein", "mein"], a: "dein", explain: "Ihr = 您的；dein = 你的" },
      { type: "cloze", q: "___, ich bin verheiratet.（是的）", a: ["Ja"], explain: "拼写 J，不是 Y" },
      { type: "cloze", q: "Nein, ich habe ___ Kinder.", a: ["keine"] }
    ]
  },
  {
    id: "2026-11-23-kinder",
    date: "2026-11-23",
    inbox: ["mwtp3ujg", "mwtpgjog"],
    q: "Haben Sie Kinder? – Nein, ich habe keine Kinder. 每个单词都是什么意思？",
    answer: "**问句：Haben Sie Kinder?（您有孩子吗？）**\n" +
      "**Haben** = 有。haben 跟 Sie（您）搭配，用原形 haben。\n" +
      "**Sie** = 您（大写，礼貌称呼）\n" +
      "**Kinder** = 孩子们，是 **das Kind**（孩子）的复数。名词要大写。\n" +
      "⚠ 为什么 Haben 在最前面？这是**是非问句**（回答 Ja / Nein），动词放**第 1 位**。陈述句是 Sie **haben** Kinder.（您有孩子。）\n\n" +
      "**回答：Nein, ich habe keine Kinder.（不，我没有孩子。）**\n" +
      "**Nein** = 不、没有（回答是非问句）。后面用逗号。\n" +
      "**ich** = 我（在句中小写）\n" +
      "**habe** = 有。haben 跟 ich 搭配：ich hab**e**。\n" +
      "**keine** = 一个也没有。用来否定名词，相当于英语的 no。\n" +
      "**Kinder** = 孩子们（复数）\n\n" +
      "**keine 为什么有 -e？**kein 和 ein 的变法一样：\n" +
      "一个孩子 → **ein** Kind　→　没有孩子 → **kein** Kind\n" +
      "复数 Kinder → **keine** Kinder（复数加 -e）\n" +
      "所以说「我一个孩子也没有」用 keine Kinder 最自然。\n\n" +
      "**keine 和 nicht 的区别**：否定**名词**用 kein（keine Kinder, keine Zeit）；否定**形容词 / 动词**用 nicht（ich bin **nicht** verheiratet）。\n\n" +
      "**haben 的变位**（今天你把 haben 变位表忘了一次）：\n" +
      "ich **habe** · du **hast** · er/sie/es **hat** · wir **haben** · ihr **habt** · Sie/sie **haben**",
    examples: [
      { de: "Haben Sie Kinder?", zh: "您有孩子吗？\n**Haben**（有，动词放句首 = 是非问句）· **Sie**（您）· **Kinder**（孩子们，das Kind 的复数）" },
      { de: "Nein, ich habe keine Kinder.", zh: "不，我没有孩子。\n**Nein**（不）· **ich**（我）· **habe**（有，ich 形式）· **keine**（一个也没有）· **Kinder**（孩子们）" },
      { de: "Ja, ich habe ein Kind.", zh: "有，我有一个孩子。\n**ein Kind**（一个孩子，单数）" },
      { de: "Ja, ich habe zwei Kinder.", zh: "有，我有两个孩子。\n**zwei Kinder**（两个孩子，复数）" },
      { de: "Hast du Kinder?", zh: "你有孩子吗？\n**Hast**（有，du 形式）· **du**（你）· **Kinder**（孩子们）" },
      { de: "Ich habe keine Zeit.", zh: "我没时间。\n**keine Zeit**（没有时间：否定名词用 kein）" }
    ],
    exercises: [
      { type: "choice", q: "Haben Sie Kinder? 里 Haben 是什么意思？", options: ["有", "是", "叫"], a: "有" },
      { type: "choice", q: "Kinder 是什么意思？", options: ["孩子们（复数）", "一个孩子", "母语"], a: "孩子们（复数）", explain: "das Kind → die Kinder" },
      { type: "choice", q: "keine 是什么意思？", options: ["一个也没有", "不是", "一点儿"], a: "一个也没有", explain: "kein / keine 否定名词" },
      { type: "cloze", q: "___ Sie Kinder?", a: ["Haben"], hint: "haben · Sie", explain: "是非问句：动词放第 1 位" },
      { type: "cloze", q: "Nein, ich ___ keine Kinder.", a: ["habe"], hint: "haben · ich" },
      { type: "cloze", q: "___ du Kinder?", a: ["Hast"], hint: "haben · du" },
      { type: "cloze", q: "Ja, ich habe ein ___.（一个孩子）", a: ["Kind"], explain: "单数 Kind，复数 Kinder" },
      { type: "choice", q: "Ich habe ___ Kinder.（没有）", options: ["keine", "kein", "nicht"], a: "keine", explain: "复数 Kinder → keine" },
      { type: "choice", q: "Ich habe ___ Kind.（没有）", options: ["keine", "kein", "nicht"], a: "kein", explain: "单数 das Kind → kein（和 ein 一样不加 -e）" },
      { type: "choice", q: "Ich bin ___ verheiratet.", options: ["kein", "keine", "nicht"], a: "nicht", explain: "否定形容词用 nicht" },
      { type: "choice", q: "Er ___ zwei Kinder.", options: ["habe", "hat", "hast"], a: "hat", explain: "haben · er → hat" },
      { type: "order", q: "您有孩子吗？", a: "Haben Sie Kinder?" },
      { type: "order", q: "不，我没有孩子。", a: "Nein, ich habe keine Kinder." },
      { type: "translate", q: "有，我有两个孩子。", a: "Ja, ich habe zwei Kinder." }
    ]
  },
  {
    id: "2026-11-23-buchstabieren",
    date: "2026-11-23",
    inbox: "mwtpremt",
    q: "Buchstabieren Sie bitte Ihren Nachnamen. 里的 Sie、bitte、Ihren 是什么意思？",
    answer: "**整句：请您拼一下您的姓。**\n" +
      "**Buchstabieren** = 拼读（逐个字母念出来）\n" +
      "**Sie** = 您\n" +
      "**bitte** = 请\n" +
      "**Ihren** = 您的\n" +
      "**Nachnamen** = 姓\n\n" +
      "**① 为什么动词在最前面、后面跟 Sie？**\n" +
      "这是对「您」说的**请求句（命令式）**：**动词原形 + Sie**，放在句首。\n" +
      "Sie buchstabieren …（您拼……，陈述句）→ **Buchstabieren Sie** …!（请您拼……）\n" +
      "同样：**Warten Sie!**（请您等一下！）· **Kommen Sie!**（请您来！）\n\n" +
      "**② bitte** 让语气更礼貌，一般放在 Sie 后面，也可以放句首或句末：\n" +
      "Buchstabieren Sie **bitte** … / **Bitte** buchstabieren Sie … / … Ihren Nachnamen, **bitte**.\n\n" +
      "**③ 为什么是 Ihren，不是 Ihr？**\n" +
      "Nachname 是阳性（der），在这里是**被拼的东西 = 第四格宾语**。阳性第四格要加 -en，和 ein → einen 一样：\n" +
      "Wie ist **Ihr** Nachname?（Nachname 是主语，第一格 → Ihr）\n" +
      "Buchstabieren Sie **Ihren** Nachnamen.（Nachname 是宾语，第四格 → Ihren）\n" +
      "阴性、中性不变：Buchstabieren Sie bitte **Ihre** Adresse.（die Adresse，地址）\n\n" +
      "**④ Nachname → Nachnamen**：Name 这一类词做宾语时，名词本身也要加 **-n**：Ihren Name**n** · Ihren Vorname**n** · Ihren Nachname**n**。\n\n" +
      "⚠ 别把句中的 **Sie**（您，大写）和 **sie**（她 / 他们，小写）搞混；**Ihren**（您的）也一定大写。",
    examples: [
      { de: "Buchstabieren Sie bitte Ihren Nachnamen.", zh: "请您拼一下您的姓。\n**Buchstabieren**（拼读，放句首 = 请求）· **Sie**（您）· **bitte**（请）· **Ihren**（您的，阳性第四格）· **Nachnamen**（姓，宾语加 -n）" },
      { de: "Buchstabieren Sie bitte Ihren Vornamen.", zh: "请您拼一下您的名字。" },
      { de: "Wie ist Ihr Nachname?", zh: "您姓什么？\n**Ihr**（您的，Nachname 是主语 → 不加 -en）" },
      { de: "Warten Sie bitte!", zh: "请您等一下！\n**Warten Sie**（请求句：动词 + Sie）· **bitte**（请）" },
      { de: "L, I.", zh: "（拼读）L、I。" }
    ],
    exercises: [
      { type: "choice", q: "Buchstabieren Sie bitte … 里 Sie 是什么意思？", options: ["您", "她", "他们"], a: "您", explain: "大写 Sie = 您" },
      { type: "choice", q: "bitte 是什么意思？", options: ["请", "谢谢", "再见"], a: "请" },
      { type: "choice", q: "Ihren 是什么意思？", options: ["您的", "你们", "她的"], a: "您的" },
      { type: "choice", q: "Buchstabieren Sie bitte ___ Nachnamen.", options: ["Ihr", "Ihren", "Ihre"], a: "Ihren", explain: "Nachname 阳性，做宾语（第四格）→ Ihren" },
      { type: "choice", q: "Wie ist ___ Nachname?", options: ["Ihr", "Ihren", "Ihre"], a: "Ihr", explain: "Nachname 是主语（第一格）→ Ihr" },
      { type: "cloze", q: "Buchstabieren Sie bitte Ihren ___.（名字，不含姓）", a: ["Vornamen"], explain: "做宾语加 -n：Vornamen" },
      { type: "cloze", q: "___ Sie bitte!（请您等一下）", a: ["Warten"], hint: "warten", explain: "请求句：动词原形 + Sie" },
      { type: "order", q: "请您拼一下您的姓。", a: "Buchstabieren Sie bitte Ihren Nachnamen." },
      { type: "translate", q: "请您拼一下您的名字。", a: "Buchstabieren Sie bitte Ihren Vornamen." }
    ]
  },
  {
    id: "2026-11-23-seit",
    date: "2026-11-23",
    inbox: "mwtqfd4u",
    q: "seit 是什么意思？",
    answer: "**seit = 自从……（一直到现在）。表示一件事从过去某时开始，到现在还在继续。**\n" +
      "中文常说成「已经……了」，英语是 since / for。\n\n" +
      "**① 后面可以接一段时间（多久）**\n" +
      "Ich bin **seit einem Monat** in Deutschland.（我来德国**一个月了**。）\n" +
      "Ich lerne **seit zwei Jahren** Deutsch.（我学德语**两年了**。）\n\n" +
      "**② 也可以接一个时间点（从什么时候起）**\n" +
      "Ich bin **seit Samstag** in Aachen.（我**从星期六起**就在亚琛。）\n\n" +
      "**③ 动词用现在时！**事情还在继续，所以德语用现在时：\n" +
      "Ich **bin** seit einem Monat hier. ✓（不要因为中文有「了」就想用过去时）\n\n" +
      "**④ seit 后面用第三格（Dativ）**\n" +
      "单数：ein → **einem**：seit **einem** Monat · seit **einem** Jahr\n" +
      "复数：名词加 **-n**：seit zwei Monate**n** · seit drei Jahre**n**\n" +
      "⚠ seit einem Monat**en** ✗（einem 配单数，Monaten 配复数）\n\n" +
      "**⑤ 怎么问：Wie lange?（多久？）**\n" +
      "**Wie lange** sind Sie in Deutschland? – **Seit** fünf Monaten.\n\n" +
      "**⑥ 别和这两个词搞混**\n" +
      "**seit**（自从）和 **seid**（ihr seid = 你们是）读音完全一样，拼写不同。\n" +
      "**die Seite**（页）：Seite zehn = 第 10 页。",
    examples: [
      { de: "Ich bin seit einem Monat in Deutschland.", zh: "我来德国一个月了。\n**seit**（自从）· **einem Monat**（一个月，第三格）" },
      { de: "Ich bin seit fünf Monaten in Deutschland.", zh: "我来德国五个月了。\n**fünf Monaten**（五个月，复数第三格加 -n）" },
      { de: "Ich lerne seit einem Jahr Deutsch.", zh: "我学德语一年了。\n**lerne**（学，现在时）· **seit einem Jahr**（一年以来）" },
      { de: "Ich bin seit Samstag in Aachen.", zh: "我从星期六起就在亚琛。\n**seit Samstag**（从星期六起，时间点）" },
      { de: "Wie lange sind Sie in Deutschland? – Seit drei Jahren.", zh: "您在德国多久了？– 三年了。" },
      { de: "Ihr seid seit zwei Monaten hier.", zh: "你们来这里两个月了。\n**seid**（你们是，sein 的变位）和 **seit**（自从）读音一样" }
    ],
    exercises: [
      { type: "choice", q: "seit 是什么意思？", options: ["自从（一直到现在）", "页", "你们是"], a: "自从（一直到现在）" },
      { type: "cloze", q: "Ich bin ___ einem Monat in Deutschland.", a: ["seit"], hint: "自从" },
      { type: "cloze", q: "Ich lerne seit ___ Jahr Deutsch.（一）", a: ["einem"], hint: "seit + 第三格", explain: "das Jahr：ein → einem" },
      { type: "cloze", q: "Ich wohne seit drei ___ in Aachen.（年）", a: ["Jahren"], explain: "复数第三格加 -n" },
      { type: "choice", q: "Ich bin seit ___ in Deutschland.（两个月）", options: ["zwei Monat", "zwei Monaten", "einem Monaten"], a: "zwei Monaten" },
      { type: "choice", q: "Ihr ___ sehr nett.（你们很友好）", options: ["seit", "seid", "Seite"], a: "seid", explain: "seid = 你们是（sein）；seit = 自从" },
      { type: "choice", q: "我学德语一年了：Ich ___ seit einem Jahr Deutsch.", options: ["lerne", "lernen", "lernst"], a: "lerne", explain: "用现在时，ich → lerne" },
      { type: "choice", q: "___ sind Sie in Deutschland? – Seit einem Jahr.", options: ["Wie lange", "Wo", "Woher"], a: "Wie lange" },
      { type: "order", q: "我从星期六起就在亚琛。", a: "Ich bin seit Samstag in Aachen." },
      { type: "translate", q: "我来德国五个月了。", a: "Ich bin seit fünf Monaten in Deutschland." }
    ]
  },
  {
    id: "2026-11-25-ihren-vornamen",
    date: "2026-11-25",
    inbox: "mwvzch4v",
    q: "Buchstabieren Sie bitte Ihren Vornamen. 里的 Ihren 和 Vornamen 为什么都以 -en 结尾？",
    answer: "**两个 -en 来自两条不同的规则，只是碰巧都是 -en。**\n\n" +
      "**① Ihren：「您的」跟着名词变**\n" +
      "der Vorname 是阳性；在这句里它是**被拼的东西 = 第四格宾语**。\n" +
      "阳性做宾语时，冠词和「我的 / 您的」都要加 **-en**：\n" +
      "der → **den** · ein → **einen** · mein → **meinen** · Ihr → **Ihren**\n" +
      "对比：Wie ist **Ihr** Vorname?（Vorname 是主语 → Ihr，不加）\n" +
      "阴性、中性做宾语不加：Buchstabieren Sie bitte **Ihre** Adresse.（die Adresse）\n\n" +
      "**② Vornamen：Name 这一类名词自己也要加 -n**\n" +
      "大多数名词做宾语时自己不变（Ich habe einen Bruder. Bruder 不变）。\n" +
      "但 **Name / Vorname / Nachname** 是一小类特殊阳性名词，除了主语以外都要加 **-n**：\n" +
      "der Vorname → Ihren Vorname**n** · der Nachname → Ihren Nachname**n** · der Name → Ihren Name**n**\n\n" +
      "**记法：** Ihr**en** 是因为「宾语 + 阳性」；Vorname**n** 是 Name 家族的特殊规定。主语时两个都不加：\n" +
      "**Ihr Vorname** ist Hanyu. ↔ Buchstabieren Sie **Ihren Vornamen**.",
    examples: [
      { de: "Buchstabieren Sie bitte Ihren Vornamen.", zh: "请您拼一下您的名字。\n**Ihren**（您的，阳性宾语加 -en）· **Vornamen**（Name 类名词做宾语加 -n）" },
      { de: "Wie ist Ihr Vorname?", zh: "您的名字是什么？\n**Ihr Vorname** 是主语 → 都不加" },
      { de: "Mein Vorname ist Hanyu.", zh: "我的名字是 Hanyu。" },
      { de: "Buchstabieren Sie bitte Ihren Nachnamen.", zh: "请您拼一下您的姓。" },
      { de: "Buchstabieren Sie bitte Ihre Adresse.", zh: "请您拼一下您的地址。\n**die Adresse** 阴性 → Ihre，不加 -en" }
    ],
    exercises: [
      { type: "choice", q: "Buchstabieren Sie bitte ___ Vornamen.", options: ["Ihr", "Ihren", "Ihre"], a: "Ihren", explain: "der Vorname 阳性，做宾语 → Ihren" },
      { type: "choice", q: "Wie ist ___ Vorname?", options: ["Ihr", "Ihren", "Ihre"], a: "Ihr", explain: "Vorname 是主语 → Ihr" },
      { type: "cloze", q: "Buchstabieren Sie bitte Ihren ___.（姓）", a: ["Nachnamen"], explain: "Name 类名词做宾语加 -n" },
      { type: "choice", q: "Mein ___ ist Hanyu.（名字）", options: ["Vorname", "Vornamen"], a: "Vorname", explain: "主语 → 不加 -n" },
      { type: "choice", q: "Buchstabieren Sie bitte ___ Adresse.", options: ["Ihr", "Ihren", "Ihre"], a: "Ihre", explain: "die Adresse 阴性 → Ihre" },
      { type: "order", q: "请您拼一下您的名字。", a: "Buchstabieren Sie bitte Ihren Vornamen." }
    ]
  },
  {
    id: "2026-11-25-ihnen-dir",
    date: "2026-11-25",
    inbox: ["mww06du9", "mww3maqu"],
    q: "Danke, gut. Und Ihnen? 里的 Ihnen 为什么加 -en？Wie geht's dir? 里的 dir 是什么意思？",
    answer: "**Ihnen 和 dir 都不是「加了词尾」，而是 Sie 和 du 在这种句子里的另一个形式（第三格）。**\n\n" +
      "**① Wie geht es …? 这句话的结构**\n" +
      "德语字面是「事情对（某人）进行得怎么样？」——人不是主语，而是「对谁」，要用**第三格**。\n" +
      "**geht's** = geht **es**（缩写）。\n\n" +
      "**② 三个要记的形式**\n" +
      "ich → **mir**（对我）\n" +
      "du → **dir**（对你）\n" +
      "Sie → **Ihnen**（对您，大写）\n\n" +
      "**③ 两套问答（正式 / 非正式）**\n" +
      "对「您」：Wie geht es **Ihnen**? – Danke, gut. Und **Ihnen**?\n" +
      "对「你」：Wie geht's **dir**? – Danke, gut. Und **dir**?\n" +
      "**Und Ihnen? / Und dir?** 是「那您呢？/ 那你呢？」的省略说法 = Und wie geht es Ihnen / dir?\n\n" +
      "**④ 回答**\n" +
      "**Mir** geht es gut.（我很好。）· Es geht **mir** gut. · 简单说 **Gut, danke.**\n\n" +
      "⚠ 不能说 Wie geht es Sie? ✗ / Wie geht es du? ✗ / Ich geht es gut. ✗",
    examples: [
      { de: "Wie geht es Ihnen?", zh: "您好吗？\n**Ihnen**（对您，Sie 的第三格，正式）" },
      { de: "Danke, gut. Und Ihnen?", zh: "谢谢，很好。那您呢？" },
      { de: "Wie geht's dir?", zh: "你好吗？\n**geht's** = geht es · **dir**（对你，du 的第三格）" },
      { de: "Danke, gut. Und dir?", zh: "谢谢，很好。那你呢？" },
      { de: "Mir geht es gut.", zh: "我很好。\n**Mir**（对我，ich 的第三格）" }
    ],
    exercises: [
      { type: "choice", q: "Wie geht es ___?（对老师）", options: ["Sie", "Ihnen", "dir"], a: "Ihnen", explain: "正式 → Ihnen" },
      { type: "choice", q: "Wie geht's ___?（对同学）", options: ["du", "dir", "Ihnen"], a: "dir", explain: "非正式 → dir" },
      { type: "cloze", q: "___ geht es gut.（我）", a: ["Mir"], explain: "ich → mir" },
      { type: "choice", q: "Danke, gut. Und ___?（对 Frau Schmidt）", options: ["dir", "Ihnen", "du"], a: "Ihnen" },
      { type: "cloze", q: "Danke, gut. Und ___?（对你的朋友）", a: ["dir"] },
      { type: "order", q: "您好吗？", a: "Wie geht es Ihnen?" },
      { type: "translate", q: "我很好。那你呢？", a: "Mir geht es gut. Und dir?" }
    ]
  },
  {
    id: "2026-11-26-chinesisch",
    date: "2026-11-26",
    inbox: "mwxvrvsn",
    q: "Meine Staatsangehörigkeit ist chinesisch. 为什么是 chinesisch 而不是 China？",
    answer: "**China 是国家的名字（名词）；chinesisch 是形容词「中国的」。国籍说的是「我是哪国的」，所以用形容词。**\n\n" +
      "**die Staatsangehörigkeit** = 国籍（阴性，所以是 **Meine**）。\n" +
      "Meine Staatsangehörigkeit ist **chinesisch**. = 我的国籍是「中国的」。\n" +
      "就像 Der Kaffee ist **kalt**.——ist 后面接形容词，形容词**小写**。\n\n" +
      "**同一个国家有四种说法，别混：**\n" +
      "**国家**（名词，大写）：**China** → Ich komme aus **China**.\n" +
      "**形容词「…的」**（小写）：**chinesisch** → Meine Staatsangehörigkeit ist **chinesisch**.\n" +
      "**语言**（名词，大写）：**Chinesisch** → Ich spreche **Chinesisch**. / Meine Muttersprache ist **Chinesisch**.\n" +
      "**人**：**der Chinese**（男）/ **die Chinesin**（女）→ Ich bin **Chinese / Chinesin**.（不加 ein）\n\n" +
      "德国也一样：Deutschland（国家）· deutsch（形容词）· Deutsch（德语）· Deutscher / Deutsche（德国人）。\n\n" +
      "⚠ 注意大小写：国籍 **chinesisch** 小写；语言 **Chinesisch** 大写。\n" +
      "表格里常直接写：**Staatsangehörigkeit: chinesisch**。也可以说 Ich habe die **chinesische** Staatsangehörigkeit.（形容词放名词前要加词尾，以后会学）",
    examples: [
      { de: "Ich komme aus China.", zh: "我来自中国。\n**China**（国家名，大写）" },
      { de: "Meine Staatsangehörigkeit ist chinesisch.", zh: "我的国籍是中国。\n**Meine**（die Staatsangehörigkeit 阴性 → 加 -e）· **Staatsangehörigkeit**（国籍）· **chinesisch**（中国的，形容词小写）" },
      { de: "Meine Muttersprache ist Chinesisch.", zh: "我的母语是中文。\n**Chinesisch**（中文，语言名，大写）" },
      { de: "Ich bin Chinesin.", zh: "我是中国人（女）。\n男性说 **Ich bin Chinese.**，不加 ein" },
      { de: "Er kommt aus Deutschland. Seine Staatsangehörigkeit ist deutsch.", zh: "他来自德国。他的国籍是德国。\n**Deutschland**（国家）· **deutsch**（德国的）" }
    ],
    exercises: [
      { type: "choice", q: "Ich komme aus ___.", options: ["China", "chinesisch", "Chinesisch"], a: "China", explain: "aus + 国家名" },
      { type: "choice", q: "Meine Staatsangehörigkeit ist ___.", options: ["China", "chinesisch", "Chinese"], a: "chinesisch", explain: "国籍用形容词，小写" },
      { type: "choice", q: "Meine Muttersprache ist ___.", options: ["Chinesisch", "chinesisch", "China"], a: "Chinesisch", explain: "语言名是名词，大写" },
      { type: "cloze", q: "Ich spreche ___ und ein bisschen Deutsch.（中文）", a: ["Chinesisch"], hint: "语言，大写" },
      { type: "cloze", q: "Ich komme aus Deutschland. Meine Staatsangehörigkeit ist ___.", a: ["deutsch"], hint: "形容词，小写" },
      { type: "choice", q: "Lea kommt aus China. Sie ist ___.", options: ["Chinesin", "Chinese", "China"], a: "Chinesin", explain: "女性 → Chinesin；男性 → Chinese" },
      { type: "order", q: "我的国籍是中国。", a: "Meine Staatsangehörigkeit ist chinesisch." },
      { type: "translate", q: "我来自中国。我的母语是中文。", a: "Ich komme aus China. Meine Muttersprache ist Chinesisch." }
    ]
  },
  {
    id: "2026-11-26-ihr-Ihr",
    date: "2026-11-26",
    inbox: "mwxvykjf",
    q: "ihr 和 Ihr 有没有区别？",
    answer: "**有区别！小写 ihr 有两个意思，大写 Ihr 是「您的」。**\n\n" +
      "**① ihr（小写）= 你们**（人称代词，做主语）\n" +
      "动词加 **-t**：ihr wohn**t** · ihr komm**t** · ihr hab**t** · ihr **seid**\n" +
      "Wo wohnt **ihr**?（你们住在哪里？）\n\n" +
      "**② ihr（小写）= 她的 / 他们的**（物主代词，后面跟名词）\n" +
      "Das ist Lea. Wie ist **ihr** Nachname?（这是 Lea。她姓什么？）\n\n" +
      "**③ Ihr（大写）= 您的**（礼貌，后面跟名词，任何位置都大写）\n" +
      "Wie ist **Ihr** Name?（您叫什么名字？）\n\n" +
      "**怎么分辨？**\n" +
      "• 后面紧跟**动词**（-t 结尾）→ 「你们」：ihr **wohnt**\n" +
      "• 后面跟**名词** → 「她的 / 他们的」（小写）或「您的」（大写）\n" +
      "• 「您的 / 她的」都跟名词性别变：阴性、复数加 -e → **Ihre** Muttersprache / **ihre** Kinder\n\n" +
      "⚠ **句首**时都得大写，只能看上下文：**Ihr** seid nett.（你们很好，后面是动词）↔ **Ihr** Name ist Lea.（她的 / 您的名字是 Lea）\n\n" +
      "同样的规律：**sie**（她 / 他们）↔ **Sie**（您）。",
    examples: [
      { de: "Wo wohnt ihr?", zh: "你们住在哪里？\n**ihr**（你们，后面没有名词）· **wohnt**（ihr 形式 -t）" },
      { de: "Ihr seid sehr nett.", zh: "你们很友好。\n**Ihr**（你们，因为在句首才大写）· **seid**（sein 的 ihr 形式）" },
      { de: "Das ist Lea. Wie ist ihr Nachname?", zh: "这是 Lea。她姓什么？\n**ihr**（她的，小写）· **Nachname**（姓）" },
      { de: "Wie ist Ihr Name?", zh: "您叫什么名字？\n**Ihr**（您的，永远大写）" },
      { de: "Was ist Ihre Muttersprache?", zh: "您的母语是什么？\n**Ihre**（您的，阴性加 -e）" }
    ],
    exercises: [
      { type: "choice", q: "Wo wohnt ___?（你们）", options: ["ihr", "Ihr", "Sie"], a: "ihr", explain: "你们 = ihr，动词 wohnt" },
      { type: "choice", q: "Wie ist ___ Name?（您的）", options: ["ihr", "Ihr"], a: "Ihr", explain: "您的 = Ihr，永远大写" },
      { type: "choice", q: "Das ist Lea. Wie ist ___ Nachname?（她的）", options: ["ihr", "Ihr"], a: "ihr", explain: "她的 = 小写 ihr" },
      { type: "choice", q: "„Ihr wohnt in Aachen.“ 里的 Ihr 是什么意思？", options: ["你们", "您的", "她的"], a: "你们", explain: "后面跟动词 wohnt → 你们（句首所以大写）" },
      { type: "cloze", q: "___ ihr Kinder?", a: ["Habt"], hint: "haben · ihr", explain: "ihr → habt" },
      { type: "cloze", q: "Was ist ___ Muttersprache?（您的）", a: ["Ihre"], hint: "Muttersprache 是阴性" },
      { type: "translate", q: "你们住在哪里？", a: "Wo wohnt ihr?" }
    ]
  },
  {
    id: "2026-11-26-warte-mal",
    date: "2026-11-26",
    inbox: "mwxx484y",
    q: "Warte mal! 这两个词分别是什么意思？",
    answer: "**Warte mal! = 等一下！（对一个用 du 的人说，口语）**\n\n" +
      "**warte** = 等！——动词 **warten**（等）对 du 的**命令式**。\n" +
      "**mal** = 一下（来自 einmal），让语气更随意、不那么生硬，本身不用翻译。\n\n" +
      "**du 命令式怎么变：**du 的形式去掉 **-st**，去掉 du：\n" +
      "du komm**st** → **Komm!**（来！）\n" +
      "du sprich**st** → **Sprich!**（说！e→i 保留）\n" +
      "du wart**est** → **Warte!**（词干以 -t 结尾，要保留 -e，好发音）\n\n" +
      "**按对象换说法：**\n" +
      "对 du：**Warte mal!**\n" +
      "对 ihr（你们）：**Wartet mal!**\n" +
      "对 Sie（您）：**Warten Sie bitte!** / Warten Sie bitte einen Moment.（和 Buchstabieren Sie bitte … 同一个句型）\n\n" +
      "**mal 的其他常见用法：**\n" +
      "**Moment mal!**（等等！）· **Komm mal!**（过来一下！）· **Sag mal, …**（我问你哦，……）",
    examples: [
      { de: "Warte mal!", zh: "等一下！\n**Warte**（等，对 du 的命令式）· **mal**（一下，语气词）" },
      { de: "Wartet mal!", zh: "（你们）等一下！\n**Wartet**（对 ihr 的命令式）" },
      { de: "Warten Sie bitte einen Moment.", zh: "请您稍等。\n**Warten Sie**（对 Sie 的请求句）· **bitte**（请）· **einen Moment**（一会儿）" },
      { de: "Komm mal!", zh: "过来一下！\n**Komm**（来，du kommst → Komm）" },
      { de: "Sag mal, wo wohnst du?", zh: "我问你哦，你住在哪里？\n**Sag mal**（说一下 → 引出问题）" }
    ],
    exercises: [
      { type: "choice", q: "Warte mal! 里的 warte 是什么意思？", options: ["等", "来", "说"], a: "等", explain: "warten = 等" },
      { type: "choice", q: "Warte mal! 里的 mal 起什么作用？", options: ["让语气随意（一下）", "表示过去", "表示否定"], a: "让语气随意（一下）" },
      { type: "cloze", q: "___ mal!（对朋友说：等一下）", a: ["Warte"], hint: "warten · du" },
      { type: "cloze", q: "___ mal!（对两个朋友说：等一下）", a: ["Wartet"], hint: "warten · ihr" },
      { type: "choice", q: "___ Sie bitte!（对老师：请您等一下）", options: ["Warte", "Wartet", "Warten"], a: "Warten", explain: "对 Sie：动词原形 + Sie" },
      { type: "choice", q: "___ mal!（对朋友：过来一下）", options: ["Komm", "Kommst", "Kommen"], a: "Komm", explain: "du kommst → 去掉 -st → Komm" },
      { type: "order", q: "请您稍等。", a: "Warten Sie bitte einen Moment." },
      { type: "translate", q: "等一下！（对朋友）", a: "Warte mal!" }
    ]
  },
  {
    id: "2026-11-29-konjugation-merken",
    date: "2026-11-29",
    inbox: "mx1xdr2e",
    q: "动词变位越学越多，有点乱了——有没有顺口溜帮我记？",
    answer: "**先记住一句话：所有变化只有三件事——① 词尾 ② 变音 ③ 几个怪词。**\n\n" +
      "**① 词尾（所有动词都一样）：饿·死·特，恩·特·恩**\n" +
      "ich -**e** · du -**st** · er/sie/es -**t** · wir -**en** · ihr -**t** · sie/Sie -**en**\n" +
      "“饿死特”是单数三格（我、你、他），“恩特恩”是复数三格（我们、你们、他们/您）。\n" +
      "wir 和 sie/Sie **等于原形**，不用记（只有 sein 例外：wir sind）。\n\n" +
      "**② 变音只变“你、他”两格：变音只找你和他，我们你们都不怕**\n" +
      "按中文意思编成三句话：\n\n" +
      "🅰 **e → i：说着话，给你吃，拿来帮你见朋友**\n" +
      "说 sprechen → spr**i**chst · 给 geben → g**i**bst · 吃 essen → **i**sst · 拿 nehmen → n**imm**st · 帮 helfen → h**i**lfst · 见 treffen → tr**i**ffst\n\n" +
      "🅱 **e → ie：看看书，读得长**（ie 是长音，“看、读”拉长）\n" +
      "看 sehen → s**ie**hst · 读 lesen → l**ie**st\n\n" +
      "🅲 **a → ä：开车去洗澡，穿好衣服拿稳了，别摔倒，回家睡觉**（a 头上戴两点）\n" +
      "开车 fahren → f**ä**hrst · 洗 waschen → w**ä**schst · 穿 tragen → tr**ä**gst · 拿稳 halten → h**ä**ltst · 摔 fallen → f**ä**llst · 睡 schlafen → schl**ä**fst\n\n" +
      "🅳 **t / d 结尾加个 e：工作等回答，说话找感觉**（不变音，只是 du/er/ihr 前面多个 e，好发音）\n" +
      "工作 arbeiten → arbeit**e**st · 等 warten → wart**e**st · 回答 antworten → antwort**e**st · 说话 reden → red**e**st · 找/觉得 finden → find**e**st\n\n" +
      "**③ 三个怪词单独背：**\n" +
      "**sein**（是）：bin, bist, ist, sind, seid, sind ——“宾、比斯特、伊斯特，辛特、赛特、辛特”\n" +
      "**haben**（有）：du **hast**、er **hat**（b 丢了），其余规则\n" +
      "**möchten**（想要）：er **möchte**，和 ich 一样，**不加 -t**\n\n" +
      "**偷懒秘诀：每个动词只背 du 那一格！**\n" +
      "er 形式 ≈ du 形式去掉 s：sprich**s**t → spricht · fähr**s**t → fährt · gib**s**t → gibt\n" +
      "例外：**essen / lesen** 的 du 和 er 一样（isst / liest）；**halten**：du hältst，er **hält**（不再加 t）\n\n" +
      "**从你的进度看，最容易错的是：** halten（错 3 次）、haben、geben，还有新学的 möchten、brauchen、reden、finden——下面的练习专门练它们。",
    examples: [
      { de: "Du sprichst sehr gut Deutsch.", zh: "你德语说得很好。\n🅰 e → i：sprechen → du **sprichst**" },
      { de: "Er gibt mir das Buch.", zh: "他把书给我。\n🅰 e → i：geben → er **gibt**" },
      { de: "Sie liest ein Buch.", zh: "她在读一本书。\n🅱 e → ie：lesen → sie **liest**" },
      { de: "Du fährst nach Aachen.", zh: "你（坐车）去亚琛。\n🅲 a → ä：fahren → du **fährst**" },
      { de: "Er hält die Tasse.", zh: "他拿着杯子。\n🅲 a → ä：halten → er **hält**（不再加 t）" },
      { de: "Wartest du auf mich?", zh: "你在等我吗？\n🅳 t 结尾：warten → du **wartest**" },
      { de: "Sie möchte einen Kaffee.", zh: "她想要一杯咖啡。\n③ möchten → sie **möchte**（不加 -t）" }
    ],
    exercises: [
      { type: "cloze", q: "Er ___ die Tasse.", a: ["hält"], hint: "halten · er", explain: "a → ä，词干已以 t 结尾，不再加 t：er hält" },
      { type: "cloze", q: "Du ___ den Kaffee.", a: ["hältst"], hint: "halten · du", explain: "du hältst（a → ä，+st）" },
      { type: "choice", q: "Ihr ___ das Buch.", options: ["gebt", "gibt", "gebe"], a: "gebt", explain: "变音只变“你、他”：ihr 不变音 → gebt" },
      { type: "cloze", q: "___ du Zeit?", a: ["Hast"], hint: "haben · du", explain: "haben：du hast（b 丢了）" },
      { type: "choice", q: "Sie ___ einen Tee.（她想要）", options: ["möchte", "möchtet", "möchtest"], a: "möchte", explain: "möchten：er/sie/es 和 ich 一样，不加 -t" },
      { type: "cloze", q: "Er ___ das Buch gut.（finden，觉得）", a: ["findet"], hint: "finden · er", explain: "🅳 d 结尾加 e：er findet" },
      { type: "choice", q: "Du ___ zu schnell.（reden，说话）", options: ["redest", "redst", "redet"], a: "redest", explain: "🅳 d 结尾：du redest" },
      { type: "cloze", q: "Er ___ Hilfe.（brauchen，需要）", a: ["braucht"], hint: "brauchen · er", explain: "规则变化：饿死特 → er braucht" },
      { type: "choice", q: "下面哪个动词属于“开车去洗澡……”这组（a → ä）？", options: ["tragen", "treffen", "lesen"], a: "tragen", explain: "tragen → du trägst；treffen 是 e → i，lesen 是 e → ie" },
      { type: "choice", q: "wir 的形式有什么规律？", options: ["永远等于原形", "和 du 一样变音", "加 -t"], a: "永远等于原形", explain: "wir sprechen, wir fahren……唯一例外是 sein → wir sind" }
    ]
  },
  {
    id: "2026-11-29-ein-einen",
    date: "2026-11-29",
    inbox: "mx29z58a",
    q: "“ein → einen” 是什么意思？",
    answer: "**意思是：ein（一个）在某些句子里要变成 einen。einen 也是“一个”，意思不变，只是形式变了。**\n\n" +
      "**什么时候变？同时满足两个条件：**\n" +
      "① 名词是**阳性**（der）\n" +
      "② 这个名词是**宾语（第四格）**：被吃、被喝、被看、被要的那个东西\n\n" +
      "Das ist **ein** Hund.（Hund 是主语 → ein）\n" +
      "Ich sehe **einen** Hund.（Hund 被看见 → 宾语 → einen）\n\n" +
      "**阴性、中性不变，只有阳性加 -en：**\n" +
      "阳性 der Kaffee：Ich trinke **einen** Kaffee.\n" +
      "阴性 die Hose：Sie zieht **eine** Hose an.（不变）\n" +
      "中性 das Ei：Sie isst **ein** Ei.（不变）\n\n" +
      "**口诀：阳性当宾语，ein 变 einen；阴中都不动。**\n\n" +
      "**同一个规律还管这些词：**\n" +
      "kein → **keinen**：Ich habe **keinen** Hund.\n" +
      "mein → **meinen** · dein → **deinen** · Ihr → **Ihren**：Buchstabieren Sie bitte **Ihren** Nachnamen.\n" +
      "der → **den**：Ich trinke **den** Kaffee.\n\n" +
      "（“·”只是笔记里的分隔符号，没有意思。）",
    examples: [
      { de: "Das ist ein Hund.", zh: "这是一只狗。\nHund 是主语（第一格）→ **ein**" },
      { de: "Ich sehe einen Hund.", zh: "我看见一只狗。\nHund 被看见（第四格）→ **einen**" },
      { de: "Ich trinke einen Kaffee.", zh: "我喝一杯咖啡。\nder Kaffee 阳性 · 宾语 → **einen**" },
      { de: "Sie isst ein Ei.", zh: "她吃一个鸡蛋。\ndas Ei 中性 → 不变 **ein**" },
      { de: "Ich habe keinen Hund.", zh: "我没有狗。\nkein → **keinen**（同一个规律）" }
    ],
    exercises: [
      { type: "choice", q: "Das ist ___ Hund.", options: ["ein", "einen", "eine"], a: "ein", explain: "Hund 是主语 → 第一格 → ein" },
      { type: "choice", q: "Ich sehe ___ Hund.", options: ["ein", "einen", "eine"], a: "einen", explain: "Hund 阳性，被看见 → einen" },
      { type: "cloze", q: "Ich möchte ___ Kaffee.", a: ["einen"], hint: "der Kaffee · 宾语", explain: "阳性当宾语 → einen" },
      { type: "choice", q: "Sie isst ___ Ei.", options: ["ein", "einen", "eine"], a: "ein", explain: "das Ei 中性 → 不变" },
      { type: "choice", q: "Sie zieht ___ Hose an.", options: ["ein", "einen", "eine"], a: "eine", explain: "die Hose 阴性 → 不变" },
      { type: "cloze", q: "Ich habe ___ Hund.（没有）", a: ["keinen"], hint: "kein · 阳性宾语", explain: "kein → keinen，和 ein → einen 一样" },
      { type: "choice", q: "Buchstabieren Sie bitte ___ Nachnamen.", options: ["Ihr", "Ihren", "Ihre"], a: "Ihren", explain: "Nachname 阳性，做宾语 → Ihren" },
      { type: "translate", q: "我要一杯咖啡。", a: "Ich möchte einen Kaffee." }
    ]
  },
  {
    id: "2026-11-29-modalverb-satzklammer",
    date: "2026-11-29",
    q: "Dara und ich möchten Pfannkuchen backen. ——“主语 + 情态动词 + 宾语 + 实义动词原形”是什么意思？",
    answer: "**意思：句子里有两个动词时，一个放第 2 位，一个放句尾，像括号一样把宾语夹在中间（叫“框形结构”）。**\n\n" +
      "Dara und ich | **möchten** | Pfannkuchen | **backen**.\n" +
      "主语（第 1 位）| 情态动词（第 2 位，要变位）| 宾语 | 实义动词原形（句尾，**不变**）\n" +
      "= Dara 和我想做煎饼。\n\n" +
      "**两个动词分工：**\n" +
      "• **情态动词** möchten（想要）：表达“想”，**跟着主语变位**，放第 2 位\n" +
      "• **实义动词** backen（烤、做）：真正做的动作，**用原形**，放最后（笔记里的 Ende = 结尾）\n\n" +
      "**为什么是 möchten，不是 möchte？**\n" +
      "Dara und ich = 两个人 = **wir**，所以用 wir 的形式 möchten。\n" +
      "Ich **möchte** … · Er **möchte** … · Dara und ich（= wir）**möchten** …\n\n" +
      "**换主语只变第 2 位，句尾的 backen 永远不变：**\n" +
      "Ich möchte Pfannkuchen backen.\n" +
      "Du möchtest Pfannkuchen backen.\n" +
      "Dara möchte Pfannkuchen backen.\n\n" +
      "**其他词放句首时，第 2 位还是情态动词，主语挪到它后面：**\n" +
      "**Dann** möchten Dara und ich Pfannkuchen backen.（然后 Dara 和我想做煎饼。）\n\n" +
      "**笔记更正：**\n" +
      "• 名字和名词要大写：**Dara**、**Pfannkuchen**（笔记写成了 dara、pfannkchen）\n" +
      "• 拼写：Pfann**ku**chen（中间漏了 u）= die Pfanne（平底锅）+ der Kuchen（蛋糕）",
    examples: [
      { de: "Dara und ich möchten Pfannkuchen backen.", zh: "Dara 和我想做煎饼。\n**möchten**（第 2 位，wir 的形式）· **backen**（原形，句尾）" },
      { de: "Ich möchte einen Kuchen backen.", zh: "我想烤一个蛋糕。\nich → **möchte**；einen Kuchen 是宾语" },
      { de: "Er möchte Tee trinken.", zh: "他想喝茶。\ner → **möchte**（没有 t）· **trinken** 句尾" },
      { de: "Dann möchten Dara und ich Pfannkuchen backen.", zh: "然后 Dara 和我想做煎饼。\nDann 第 1 位 → möchten 仍在第 2 位" },
      { de: "Möchtest du Pfannkuchen essen?", zh: "你想吃煎饼吗？\n是非问句：情态动词第 1 位，原形仍在句尾" }
    ],
    exercises: [
      { type: "choice", q: "Dara und ich ___ Pfannkuchen backen.", options: ["möchte", "möchten", "möchtest"], a: "möchten", explain: "Dara und ich = wir → möchten" },
      { type: "choice", q: "Ich möchte Pfannkuchen ___.", options: ["backen", "backe", "backt"], a: "backen", explain: "句尾的实义动词用原形" },
      { type: "cloze", q: "Er ___ einen Kaffee trinken.", a: ["möchte"], hint: "möchten · er", explain: "er möchte，没有 t" },
      { type: "cloze", q: "Wir möchten einen Kuchen ___.（烤）", a: ["backen"], hint: "原形放句尾" },
      { type: "order", q: "Dara 和我想做煎饼。", a: "Dara und ich möchten Pfannkuchen backen." },
      { type: "order", q: "然后我想喝茶。", a: "Dann möchte ich Tee trinken.", explain: "Dann 第 1 位 → möchte 第 2 位 → ich → … → trinken 句尾" },
      { type: "choice", q: "哪句语序对？", options: ["Ich möchte Pfannkuchen backen.", "Ich möchte backen Pfannkuchen.", "Ich backen möchte Pfannkuchen."], a: "Ich möchte Pfannkuchen backen.", explain: "情态动词第 2 位，原形句尾" },
      { type: "translate", q: "你想吃一个苹果吗？", a: "Möchtest du einen Apfel essen?" }
    ]
  },
  {
    id: "2026-12-06-e2-einkaufen-fragen",
    date: "2026-12-06",
    q: "课本 E2 购物对话：连续问句怎么问、怎么答？中间有哪些知识点？",
    answer: "**完整对话在「价格与购物对话」页（preise.html）第 ④⑤ 段，每句都能点读、看逐词释义。**\n\n" +
      "**一、对话就是一条“问句链”：**\n" +
      "① 开场（店员）：**Bitte schön?** / **Kann ich Ihnen helfen?**\n" +
      "② 要东西（顾客）：**Ich möchte** … / **Ich hätte gern** … / **Ich brauche** …\n" +
      "③ 问数量（店员）：**Wie viel(e) möchten / brauchen Sie denn?**\n" +
      "④ 回答数量：Ein Kilo. / Drei Birnen. / 100 Gramm Speck.\n" +
      "⑤ 追问（店员）：**(Möchten Sie) Sonst noch etwas?**\n" +
      "⑥ 顾客再问：**Haben Sie …?**（有没有）· **Wo finde ich …?**（在哪）· **Was kostet / kosten …?**（多少钱）\n" +
      "⑦ 结束：**Nein, danke. Das ist alles.** → **Das macht / kostet dann … Euro.**\n\n" +
      "**二、两种问句，动词位置不同：**\n" +
      "是非问句：动词**第 1 位**，语调 ↗：**Haben** Sie Eier? · **Möchten** Sie sonst noch etwas? · **Kann** ich Ihnen helfen?\n" +
      "W-问句：动词**第 2 位**，语调 ↘：Wie viele **möchten** Sie? · Wo **finde** ich Speck? · Was **kostet** ein Pfund Spinat?\n" +
      "情态动词句：Kann ich Ihnen **helfen**? —— 原形 helfen 放**句尾**。\n\n" +
      "**三、知识点：**\n" +
      "• **Ich hätte gern …** = 我想要（最礼貌，购物最常用），和 möchte 一样后面接**第四格**：Ich hätte gern **einen** Kuchen.\n" +
      "• **möchten 变位**：ich möchte · du möchtest · er/sie möchte（没有 t）· wir möchten · ihr möchtet · sie/Sie möchten\n" +
      "• **Wie viel / Wie viele**：不可数（Lauch, Brot, Milch）→ Wie viel；可数复数（Birnen, Brötchen）→ Wie viele\n" +
      "• **kostet / kosten**：ein Pfund Spinat **kostet** · drei Birnen **kosten**\n" +
      "• **量词后直接跟名词**：ein Pfund Brot（1 磅 = 500 克）· ein Kilo Lauch · 100 Gramm Speck · drei Birnen\n" +
      "• **没有 → kein**：Nein, tut mir leid. Wir haben **keinen** Speck.（der Speck 做宾语 → keinen）\n" +
      "• **helfen + 第三格**：Kann ich **Ihnen** helfen?（和 Wie geht es Ihnen? 的 Ihnen 一样）\n" +
      "• **denn / dann**：问句里的 **denn** 是语气词（呀、呢）；**dann** = 那么：Das macht **dann** 6,40 €.\n" +
      "• **dann 放句首 → 动词第 2 位**：Dann **nehme** ich ein Pfund Spinat.",
    examples: [
      { de: "Bitte schön? Kann ich Ihnen helfen?", zh: "您要点什么？我能帮您吗？\n**Kann** 第 1 位 · **helfen** 句尾 · **Ihnen** 第三格" },
      { de: "Ich hätte gern drei Birnen.", zh: "我想要三个梨。\n**hätte gern** = 最礼貌的“想要”" },
      { de: "Wie viele möchten Sie denn?", zh: "您要几个呀？\n**Wie viele**（可数）· **denn** 语气词" },
      { de: "Wie viel brauchen Sie denn?", zh: "您需要多少呀？\n**Wie viel**（不可数，比如 Lauch）" },
      { de: "Möchten Sie sonst noch etwas?", zh: "您还要别的吗？\n是非问句：**Möchten** 第 1 位" },
      { de: "Haben Sie Eier? – Nein, tut mir leid.", zh: "您有鸡蛋吗？——没有，抱歉。" },
      { de: "Wo finde ich Speck?", zh: "我在哪里能找到培根？\nW-问句：**finde** 第 2 位" },
      { de: "Nein, danke. Das ist alles.", zh: "不用了，谢谢。就这些。" },
      { de: "Das macht dann sechs Euro vierzig, bitte.", zh: "那一共 6.40 欧元。\n**dann** = 那么" }
    ],
    exercises: [
      { type: "choice", q: "店员开场说：___ ich Ihnen helfen?", options: ["Kann", "Habe", "Möchte"], a: "Kann", explain: "Kann ich Ihnen helfen? = 我能帮您吗？" },
      { type: "cloze", q: "Ich hätte ___ Birnen.", a: ["gern"], explain: "Ich hätte gern … = 我想要……" },
      { type: "choice", q: "___ Brötchen möchten Sie denn?", options: ["Wie viel", "Wie viele", "Was"], a: "Wie viele", explain: "Brötchen 可数 → Wie viele" },
      { type: "choice", q: "___ Lauch brauchen Sie denn?", options: ["Wie viel", "Wie viele"], a: "Wie viel", explain: "Lauch 这里不可数 → Wie viel" },
      { type: "cloze", q: "Möchten Sie ___ noch etwas?", a: ["sonst"], hint: "另外" },
      { type: "choice", q: "Ein Pfund Spinat ___ 1,40 €.", options: ["kostet", "kosten"], a: "kostet", explain: "ein Pfund → 单数" },
      { type: "choice", q: "Drei Birnen ___ 1,40 €.", options: ["kostet", "kosten"], a: "kosten", explain: "复数 → kosten" },
      { type: "choice", q: "Nein, tut mir leid. Wir haben ___ Speck.", options: ["kein", "keine", "keinen"], a: "keinen", explain: "der Speck 做宾语 → keinen" },
      { type: "cloze", q: "Er ___ ein Kilo Lauch.（möchten）", a: ["möchte"], hint: "möchten · er", explain: "er möchte 没有 t" },
      { type: "order", q: "我在哪里能找到培根？", a: "Wo finde ich Speck?" },
      { type: "order", q: "您还要别的吗？", a: "Möchten Sie sonst noch etwas?" },
      { type: "order", q: "那我要一磅菠菜。", a: "Dann nehme ich ein Pfund Spinat.", explain: "Dann 第 1 位 → nehme 第 2 位 → ich" },
      { type: "translate", q: "不用了，谢谢。就这些。", a: "Nein, danke. Das ist alles." },
      { type: "translate", q: "您有鸡蛋吗？", a: "Haben Sie Eier?" }
    ]
  },
  {
    id: "2026-12-12-komposita-wohnung",
    date: "2026-12-12",
    q: "租房这课的组合词分别是由哪些词组成的？",
    answer: "**规则：** ① 冠词和复数跟**最后一个词**；② 意思看**最后一个词**，前面的词说明“什么样的”；③ 重音一般在**第一个词**上。\n" +
      "**连接方式：**\n" +
      "• 名词 + 名词：das **Haus** + die **Ordnung** → die Hausordnung\n" +
      "• 名词 + **s** + 名词：**-ung** 结尾的词后面要加 s：die Wohnung**s**anzeige、der Besichtigung**s**termin\n" +
      "• 动词词干（去掉 -en）+ 名词：**wohn**en + die Fläche → die Wohnfläche\n" +
      "• 形容词 + 名词：**kalt** + die Miete → die Kaltmiete\n" +
      "• 介词 + 名词：**neben** + die Kosten → die Nebenkosten\n\n" +
      "**这课的组合词：**\n" +
      "die Wohnungsanzeige = die Wohnung（公寓）+ s + die Anzeige（广告）\n" +
      "der Mietvertrag = die Miete（租金）+ der Vertrag（合同）\n" +
      "die Kaltmiete = kalt（冷的）+ die Miete　→　不含暖气等杂费\n" +
      "die Warmmiete = warm（暖的）+ die Miete　→　含暖气等杂费\n" +
      "die Nebenkosten = neben（旁边、附加）+ die Kosten（费用）\n" +
      "die Hausordnung = das Haus（房子）+ die Ordnung（秩序）\n" +
      "die Hausverwaltung = das Haus + die Verwaltung（管理，来自 verwalten）\n" +
      "die Wohnfläche = wohnen（住）+ die Fläche（面积）\n" +
      "der Quadratmeter = das Quadrat（正方形）+ der Meter（米）\n" +
      "der Besichtigungstermin = die Besichtigung（看房）+ s + der Termin（预约）\n" +
      "die Wohnungsbesichtigung = die Wohnung + s + die Besichtigung\n" +
      "die Handynummer = das Handy（手机）+ die Nummer（号码）\n" +
      "die Unterschrift = unter（在下面）+ die Schrift（字）→ 写在下面的名字\n" +
      "hellgrün = hell（浅、亮）+ grün\n\n" +
      "**不是组合词，是“词 + 前缀/后缀”：**\n" +
      "der Mieter / der Vermieter = mieten / vermieten + **-er**（做这件事的人）\n" +
      "die Besichtigung / die Heizung = besichtigen / heizen + **-ung**（动词 → 阴性名词）\n" +
      "das Mäppchen = die Mappe（文件夹）+ **-chen**（“小”，a → ä，一律 das）\n" +
      "unmöbliert = **un-**（不）+ möbliert；vermieten = **ver-** + mieten；unterschreiben = unter + schreiben；überweisen = über + weisen",
    examples: [
      { de: "die Wohnungsanzeige", zh: "die Wohnung + s + die Anzeige → die" },
      { de: "der Mietvertrag", zh: "die Miete + der Vertrag → der" },
      { de: "die Kaltmiete", zh: "kalt + die Miete" },
      { de: "die Nebenkosten", zh: "neben + die Kosten（只用复数）" },
      { de: "die Wohnfläche", zh: "wohnen + die Fläche" },
      { de: "der Besichtigungstermin", zh: "die Besichtigung + s + der Termin → der" },
      { de: "die Unterschrift", zh: "unter + die Schrift" }
    ],
    exercises: [
      { type: "choice", q: "___ Besichtigungstermin", options: ["der", "die", "das"], a: "der", explain: "跟最后一个词：der Termin" },
      { type: "choice", q: "___ Mietvertrag", options: ["der", "die", "das"], a: "der", explain: "die Miete + der Vertrag → der" },
      { type: "choice", q: "___ Handynummer", options: ["der", "die", "das"], a: "die", explain: "das Handy + die Nummer → die" },
      { type: "choice", q: "___ Hausordnung", options: ["der", "die", "das"], a: "die", explain: "das Haus + die Ordnung → die" },
      { type: "cloze", q: "die Wohnung + die Anzeige = die ___", a: ["Wohnungsanzeige"], explain: "-ung 后面加 s" },
      { type: "cloze", q: "wohnen + die Fläche = die ___", a: ["Wohnfläche"], explain: "动词去掉 -en" },
      { type: "cloze", q: "kalt + die Miete = die ___", a: ["Kaltmiete"] },
      { type: "choice", q: "die Nebenkosten = ___ + die Kosten（旁边、附加的费用）", options: ["neben", "nach", "nein"], a: "neben" },
      { type: "choice", q: "哪个词要加连接的 s？", options: ["Besichtigungstermin", "Mietvertrag", "Hausordnung"], a: "Besichtigungstermin", explain: "die Besichtigung 以 -ung 结尾 → 加 s" }
    ]
  },
  {
    id: "2026-12-14-sofa-dialog",
    date: "2026-12-14",
    inbox: "mxngeril",
    q: "买沙发的对话（Faten 买、Luyu 卖），帮我改错并续写，尽量用学过的内容。",
    answer: "**一、你写的部分（已改好）：**\n" +
      "Faten：Hallo, ich möchte ein Sofa ansehen. Haben Sie eins?\n" +
      "Luyu：Ja, natürlich, ich habe viele. Welche Farbe möchten Sie?\n" +
      "Faten：Ich möchte ein Sofa in Braun oder Beige.\n" +
      "Luyu：Möchten Sie ein großes oder ein kleines Sofa? Und wie viel möchten Sie für das Sofa ausgeben?\n" +
      "Faten：Ich suche ein großes Sofa. Mein Budget ist maximal 850 Euro.\n\n" +
      "**📝 要改的地方：**\n" +
      "① **Hello** → **Hallo**（Hello 是英语）\n" +
      "② **Ja natürlich** → **Ja, natürlich**（Ja 后面加逗号）\n" +
      "③ **Ich möchte braun oder beige Sofa** ✗ → 缺冠词 ein。最简单的说法：**Ich möchte ein Sofa in Braun oder Beige.**（in + 颜色，颜色当名词要**大写**）\n" +
      "④ 其他都对！**Haben Sie eins?** 很地道：eins = ein Sofa（代替前面说过的 das Sofa）；**ein großes / ein kleines Sofa** 也对（ein + 形容词 + das 名词 → 形容词加 **-es**，先当固定搭配记）。\n\n" +
      "**二、续写：**\n" +
      "Luyu：Hier ist ein Sofa in Braun. Es ist groß und sehr weich. Gefällt es Ihnen?\n" +
      "Faten：Ja, es gefällt mir. Was kostet es?\n" +
      "Luyu：Es kostet 990 Euro.\n" +
      "Faten：Oh, das ist zu teuer. Haben Sie auch ein Sofa für 850 Euro?\n" +
      "Luyu：Ja, natürlich. Das Sofa hier ist beige. Es kostet nur 820 Euro.\n" +
      "Faten：Ist es auch groß?\n" +
      "Luyu：Ja, es ist zwei Meter lang.\n" +
      "Faten：Super! Das Sofa gefällt mir sehr. Ich nehme es.\n" +
      "Luyu：Möchten Sie sonst noch etwas? Wir haben auch Kissen und Teppiche.\n" +
      "Faten：Was kosten die Kissen?\n" +
      "Luyu：Ein Kissen kostet 15 Euro.\n" +
      "Faten：Gut, dann nehme ich zwei Kissen.\n" +
      "Luyu：Das macht dann 850 Euro, bitte.\n" +
      "Faten：Super, das ist genau mein Budget! Hier, bitte.\n" +
      "Luyu：Vielen Dank! Auf Wiedersehen!\n" +
      "Faten：Tschüss!\n\n" +
      "**三、用到的知识点：**\n" +
      "• **Gefällt es Ihnen?** —— das Sofa → **es**；顾客用 **Ihnen**（您）；一个东西 → **gefällt**\n" +
      "• **Was kostet es?**（单数）· **Was kosten die Kissen?**（复数）\n" +
      "• **zu teuer** = 太贵；teuer ↔ **billig**；groß ↔ klein；weich ↔ hart\n" +
      "• **nehmen**：ich **nehme**，du nimmst，er nimmt。**Ich nehme es.** = 我买（要）它了。\n" +
      "• **dann** 放句首 → 动词第 2 位：Gut, dann **nehme** ich zwei Kissen.\n" +
      "• 购物结尾：Möchten Sie **sonst noch etwas**? → **Das macht dann** … Euro.\n" +
      "• 大数字：820 = acht**hundert**zwanzig · 850 = achthundertfünfzig · 990 = neunhundertneunzig（hundert 前面加几，后面照 21–99 读）\n" +
      "• 新词：**ansehen**（看一看，可分动词：Ich sehe das Sofa an.）· **ausgeben**（花钱，可分）· **das Budget**（预算）· **maximal**（最多）· **nur**（只）· **genau**（正好）",
    examples: [
      { de: "Hallo, ich möchte ein Sofa ansehen. Haben Sie eins?", zh: "Faten：您好，我想看看沙发。您这儿有吗？\n**eins** = ein Sofa" },
      { de: "Ja, natürlich, ich habe viele. Welche Farbe möchten Sie?", zh: "Luyu：当然，我有很多。您想要什么颜色？" },
      { de: "Ich möchte ein Sofa in Braun oder Beige.", zh: "Faten：我想要一个棕色或米色的沙发。\n**in** + 大写的颜色" },
      { de: "Möchten Sie ein großes oder ein kleines Sofa?", zh: "Luyu：您想要大的还是小的沙发？" },
      { de: "Und wie viel möchten Sie für das Sofa ausgeben?", zh: "Luyu：您想为沙发花多少钱？" },
      { de: "Ich suche ein großes Sofa. Mein Budget ist maximal 850 Euro.", zh: "Faten：我在找一个大沙发。我的预算最多 850 欧元。" },
      { de: "Hier ist ein Sofa in Braun. Es ist groß und sehr weich. Gefällt es Ihnen?", zh: "Luyu：这是一个棕色的沙发，又大又软。您喜欢吗？\ndas Sofa → **es**" },
      { de: "Ja, es gefällt mir. Was kostet es?", zh: "Faten：喜欢。多少钱？" },
      { de: "Es kostet 990 Euro.", zh: "Luyu：990 欧元。\nneunhundertneunzig" },
      { de: "Oh, das ist zu teuer. Haben Sie auch ein Sofa für 850 Euro?", zh: "Faten：哦，太贵了。您也有 850 欧元的沙发吗？" },
      { de: "Ja, natürlich. Das Sofa hier ist beige. Es kostet nur 820 Euro.", zh: "Luyu：当然。这个沙发是米色的，只要 820 欧元。" },
      { de: "Ist es auch groß? – Ja, es ist zwei Meter lang.", zh: "Faten：它也大吗？——Luyu：大，有两米长。" },
      { de: "Super! Das Sofa gefällt mir sehr. Ich nehme es.", zh: "Faten：太好了！我很喜欢这个沙发。我要了。" },
      { de: "Möchten Sie sonst noch etwas? Wir haben auch Kissen und Teppiche.", zh: "Luyu：您还要别的吗？我们也有靠垫和地毯。" },
      { de: "Was kosten die Kissen? – Ein Kissen kostet 15 Euro.", zh: "Faten：靠垫多少钱？——Luyu：一个靠垫 15 欧元。\n复数 kosten · 单数 kostet" },
      { de: "Gut, dann nehme ich zwei Kissen.", zh: "Faten：好，那我要两个靠垫。\n**dann** 句首 → nehme 第 2 位" },
      { de: "Das macht dann 850 Euro, bitte.", zh: "Luyu：一共 850 欧元。" },
      { de: "Super, das ist genau mein Budget! Hier, bitte.", zh: "Faten：太好了，正好是我的预算！给您。" },
      { de: "Vielen Dank! Auf Wiedersehen! – Tschüss!", zh: "Luyu：非常感谢！再见！——Faten：拜拜！" }
    ],
    exercises: [
      { type: "choice", q: "Faten 打招呼：___, ich möchte ein Sofa ansehen.", options: ["Hallo", "Hello"], a: "Hallo", explain: "Hello 是英语，德语写 Hallo" },
      { type: "choice", q: "我想要一个棕色或米色的沙发。", options: ["Ich möchte ein Sofa in Braun oder Beige.", "Ich möchte braun oder beige Sofa.", "Ich möchte Sofa in braun oder beige."], a: "Ich möchte ein Sofa in Braun oder Beige.", explain: "要有冠词 ein；in 后面的颜色当名词，大写" },
      { type: "cloze", q: "Hier ist ein Sofa. ___ es Ihnen?（gefallen）", a: ["Gefällt"], hint: "gefallen · 一个东西", explain: "das Sofa 单数 → gefällt，放句首提问" },
      { type: "choice", q: "Gefällt Ihnen das Sofa? – Ja, ___ gefällt mir.", options: ["er", "sie", "es"], a: "es", explain: "das Sofa → es" },
      { type: "choice", q: "Was ___ die Kissen?", options: ["kostet", "kosten"], a: "kosten", explain: "die Kissen 复数 → kosten" },
      { type: "choice", q: "Ein Kissen ___ 15 Euro.", options: ["kostet", "kosten"], a: "kostet", explain: "ein Kissen 单数 → kostet" },
      { type: "cloze", q: "Das Sofa gefällt mir. Ich ___ es.（nehmen）", a: ["nehme"], hint: "nehmen · ich" },
      { type: "order", q: "好，那我要两个靠垫。", a: "Gut, dann nehme ich zwei Kissen.", explain: "dann 第 1 位 → nehme 第 2 位 → ich" },
      { type: "choice", q: "850 Euro 怎么读？", options: ["achthundertfünfzig", "achtfünfzighundert", "fünfzigachthundert"], a: "achthundertfünfzig", explain: "先读 acht + hundert，再读 fünfzig" },
      { type: "cloze", q: "Oh, das ist zu ___.（贵）", a: ["teuer"], explain: "zu teuer = 太贵" },
      { type: "choice", q: "teuer ↔ ?", options: ["billig", "leicht", "laut"], a: "billig", explain: "复习：teuer ↔ billig" },
      { type: "choice", q: "schön ↔ ?", options: ["hässlich", "schmutzig", "schwierig"], a: "hässlich", explain: "复习：hässlich（错过 3 次），注意 ss" },
      { type: "choice", q: "___ Sofa ist weich.", options: ["Der", "Die", "Das"], a: "Das", explain: "das Sofa，复数 die Sofas" },
      { type: "translate", q: "您还要别的吗？", a: "Möchten Sie sonst noch etwas?" },
      { type: "translate", q: "我在找一个大沙发。", a: "Ich suche ein großes Sofa." }
    ]
  },
  {
    id: "2026-12-14-sofa-dialog-kurz",
    date: "2026-12-14",
    inbox: "mxnhf7ha",
    q: "沙发对话短版：820 欧元，Luyu 问还要不要靠垫或地毯，Faten 说不用谢谢，两人说再见。",
    answer: "**完整短版对话：**\n" +
      "Faten：Hallo, ich möchte ein Sofa ansehen. Haben Sie eins?\n" +
      "Luyu：Ja, natürlich, ich habe viele. Welche Farbe möchten Sie?\n" +
      "Faten：Ich möchte ein Sofa in Braun oder Beige.\n" +
      "Luyu：Möchten Sie ein großes oder ein kleines Sofa? Und wie viel möchten Sie für das Sofa ausgeben?\n" +
      "Faten：Ich suche ein großes Sofa. Mein Budget ist maximal 850 Euro.\n" +
      "Luyu：Hier ist ein Sofa in Braun. Es ist groß und sehr weich. Gefällt es Ihnen?\n" +
      "Faten：Ja, es gefällt mir. Was kostet es?\n" +
      "Luyu：Es kostet 820 Euro.\n" +
      "Faten：Gut, ich nehme es.\n" +
      "Luyu：Brauchen Sie noch Kissen oder einen Teppich?\n" +
      "Faten：Nein, danke.\n" +
      "Luyu：Vielen Dank und auf Wiedersehen!\n" +
      "Faten：Auf Wiedersehen!\n\n" +
      "**说明：**\n" +
      "• **820 Euro** = acht**hundert**zwanzig Euro\n" +
      "• **Gut, ich nehme es.**（好，我要了。）是我加的一句，让对话更自然，可以不说。\n" +
      "• **Brauchen Sie noch …?** = 您还需要……吗？**noch** = 还\n" +
      "• 枕头 / 靠垫都是 **das Kissen**，复数不变：die Kissen\n" +
      "• **einen Teppich**：der Teppich 做宾语 → **einen**（和 Ich möchte **einen** Apfel 一样）\n" +
      "• **Nein, danke.** = 不用了，谢谢。",
    examples: [
      { de: "Hier ist ein Sofa in Braun. Es ist groß und sehr weich. Gefällt es Ihnen?", zh: "Luyu：这是一个棕色的沙发，又大又软。您喜欢吗？" },
      { de: "Ja, es gefällt mir. Was kostet es?", zh: "Faten：喜欢。多少钱？" },
      { de: "Es kostet 820 Euro.", zh: "Luyu：820 欧元。\nachthundertzwanzig" },
      { de: "Gut, ich nehme es.", zh: "Faten：好，我要了。" },
      { de: "Brauchen Sie noch Kissen oder einen Teppich?", zh: "Luyu：您还需要靠垫或地毯吗？\nder Teppich → **einen** Teppich" },
      { de: "Nein, danke.", zh: "Faten：不用了，谢谢。" },
      { de: "Vielen Dank und auf Wiedersehen!", zh: "Luyu：非常感谢，再见！" },
      { de: "Auf Wiedersehen!", zh: "Faten：再见！" }
    ],
    exercises: [
      { type: "choice", q: "820 Euro 怎么读？", options: ["achthundertzwanzig", "zwanzigachthundert", "achtzwanzig"], a: "achthundertzwanzig", explain: "acht + hundert + zwanzig" },
      { type: "cloze", q: "___ Sie noch Kissen oder einen Teppich?（brauchen）", a: ["Brauchen"], hint: "brauchen · Sie", explain: "是非问句：动词第 1 位" },
      { type: "choice", q: "Brauchen Sie noch Kissen oder ___ Teppich?", options: ["ein", "eine", "einen"], a: "einen", explain: "der Teppich 做宾语 → einen" },
      { type: "cloze", q: "Brauchen Sie ___ Kissen?（还）", a: ["noch"] },
      { type: "choice", q: "不用了，谢谢。", options: ["Nein, danke.", "Ja, bitte.", "Bitte schön."], a: "Nein, danke." },
      { type: "order", q: "好，我要了。", a: "Gut, ich nehme es." },
      { type: "order", q: "您还需要靠垫或地毯吗？", a: "Brauchen Sie noch Kissen oder einen Teppich?" },
      { type: "translate", q: "非常感谢，再见！", a: "Vielen Dank und auf Wiedersehen!" }
    ]
  },
  {
    id: "2026-12-14-sofa-dialog-aussprache",
    date: "2026-12-14",
    inbox: "mxni85df",
    reading: "sofa.html",
    q: "买沙发对话（Guten Tag! … Bitte schön!）：显示这一段话的发音。",
    answer: "**朗读页 sofa.html：每句都能点 🔊 听，下面有发音提示（大写 = 重读音节），还能「▶ 朗读整段」。**\n\n" +
      "**📝 原文要改的地方：**\n" +
      "① **Ich nehme es** → 句末加句号：**Ich nehme es.**\n" +
      "② **Wir machen den Kauf fertig.** 语法没错但不地道，店员一般说：**Kommen Sie bitte mit zur Kasse.**（请跟我到收银台。die Kasse = 收银台）\n" +
      "③ 其他都对！**ein billigeres Sofa** = 一个更便宜的沙发（billig + **er** = 更便宜，再加 -es）。\n\n" +
      "**最容易读错的音：**\n" +
      "• **ei** ≈「爱」（ein, kleines, Nein）· **ie** = 长「衣」（Hier, Sie）· **eu** ≈「奥伊」（Euro, teuer, neun）· **au** ≈「凹」（kaufen, Braun）\n" +
      "• **z** 读 ts（zu, zwanzig）· **w** 读 v（Welche）· **s + 元音** 读 z（Sofa, Sie, super）\n" +
      "• 元音后的 **h 不发音**，元音拉长（nehme, Sehr）· 词尾 **-er** 读轻轻的「啊」（oder, teuer）· 词尾 **-g** 读 k（Tag）\n" +
      "• **Beige / beiges、Budget** 是法语词：Beige ≈「贝-日」，Budget ≈「bü-DSCHEE」（t 不读）\n" +
      "• 大数字：850 = **ACHT**hundert**FÜNF**zig · 990 = **NEUN**hundert**NEUN**zig · 820 = **ACHT**hundert**ZWAN**zig",
    examples: [
      { de: "Guten Tag!", zh: "您好！　GU-ten TAAK：词尾 g 读 k" },
      { de: "Ich möchte ein Sofa kaufen.", zh: "我想买一个沙发。　MÖCH-te · SO-fa（S 读 z）· KAU-fen" },
      { de: "Ja, natürlich. Welche Farbe möchten Sie?", zh: "当然。您想要什么颜色？　na-TÜR-lich · W 读 v" },
      { de: "Ich möchte ein Sofa in Braun oder Beige.", zh: "我想要棕色或米色的沙发。　Beige ≈「贝-日」" },
      { de: "Möchten Sie ein großes oder ein kleines Sofa?", zh: "您想要大的还是小的？　GRO-ßes · KLEI-nes" },
      { de: "Ein großes Sofa, bitte. Mein Budget ist maximal achthundertfünfzig Euro.", zh: "大的，谢谢。我的预算最多 850 欧元。　Budget ≈ bü-DSCHEE · Euro：eu ≈「奥伊」" },
      { de: "Hier ist ein braunes Sofa. Aber es kostet neunhundertneunzig Euro. Ist das okay?", zh: "这是棕色沙发，但要 990 欧元。可以吗？" },
      { de: "Nein, das ist zu teuer. Haben Sie ein billigeres Sofa?", zh: "不行，太贵了。有更便宜的吗？　zu：z 读 ts · TEU-er" },
      { de: "Ja, natürlich. Hier ist ein beiges Sofa. Es kostet achthundertzwanzig Euro.", zh: "当然。这是米色沙发，820 欧元。" },
      { de: "Super! Das Sofa gefällt mir. Ich nehme es.", zh: "太好了！我喜欢。我要了。　NEH-me：h 不发音" },
      { de: "Sehr gut! Kommen Sie bitte mit zur Kasse.", zh: "很好！请跟我到收银台。" },
      { de: "Okay, danke! – Bitte schön!", zh: "好的，谢谢！——不客气！　sch ≈「诗」" }
    ],
    exercises: [
      { type: "choice", q: "「ei」怎么读？（例：ein, Nein）", options: ["ai（爱）", "i（衣）", "e（诶）"], a: "ai（爱）", explain: "ei ≈「爱」；ie 才读长「衣」" },
      { type: "choice", q: "哪个词里的 z 读 ts？", options: ["zu", "Sofa", "Sie"], a: "zu", explain: "德语 z 一律读 ts；Sofa、Sie 里的 s 读 z" },
      { type: "choice", q: "nehmen 里的 h 不发音（元音后的 h）。哪个词里的 h 也不发音？", options: ["Sehr", "Haben", "Hallo"], a: "Sehr", explain: "元音后的 h 不发音，只让元音拉长；词首的 h 要读出来" },
      { type: "choice", q: "990 Euro 怎么读？", options: ["neunhundertneunzig", "neunzigneunhundert", "neunneunzig"], a: "neunhundertneunzig" },
      { type: "cloze", q: "Haben Sie ein ___ Sofa?（更便宜的）", a: ["billigeres"], explain: "billig + er（更）+ es" },
      { type: "cloze", q: "Kommen Sie bitte mit zur ___.（收银台）", a: ["Kasse"] },
      { type: "order", q: "我想买一个沙发。", a: "Ich möchte ein Sofa kaufen." },
      { type: "translate", q: "不行，这太贵了。", a: "Nein, das ist zu teuer." }
    ]
  },
  {
    id: "2026-12-16-satzklammer-zeit",
    date: "2026-12-16",
    inbox: "mxpzeor3",
    q: "Normalerweise stehe ich morgens um sieben Uhr auf. ich 后面的部分 morgens um sieben Uhr auf 为什么要这么排序？",
    answer: "**这句话有三条规则同时在起作用：**\n\n" +
      "Normalerweise（第 1 位）→ **stehe**（第 2 位）→ ich（第 3 位）→ morgens um sieben Uhr（中间）→ **auf**（句末）\n\n" +
      "**① 动词永远在第 2 位**\n" +
      "Normalerweise 放在句首占了第 1 位 → 动词 stehe 第 2 位 → 主语 ich 只能挪到动词**后面**（第 3 位）。\n" +
      "对比：**Ich** stehe normalerweise … auf.（主语在前，正常语序）\n\n" +
      "**② 可分动词：前缀跑到句末**\n" +
      "aufstehen 拆成 stehe … **auf**。auf 永远在**最后**，像一个夹子，把中间的内容夹住（叫「框形结构」）。\n" +
      "所以 auf 不能放在中间：stehe auf morgens … ❌\n\n" +
      "**③ 中间的时间：先大后小**\n" +
      "morgens（早上，大范围）→ um sieben Uhr（七点，具体时间点），和中文「早上七点」顺序一样。\n" +
      "再比如：**heute um acht Uhr**（今天八点）、**am Montag um neun Uhr**（星期一九点）。\n\n" +
      "**口诀：动词第二、前缀最后、时间先大后小。**\n\n" +
      "📝 你记的句子末尾用了中文句号「。」，德语要用 **.**",
    examples: [
      { de: "Normalerweise stehe ich morgens um sieben Uhr auf.", zh: "我通常早上七点起床。（副词在句首 → 动词 → 主语）" },
      { de: "Ich stehe normalerweise morgens um sieben Uhr auf.", zh: "同上，主语在句首的版本" },
      { de: "Morgens stehe ich um sieben Uhr auf.", zh: "早上我七点起床。（时间放句首，动词还是第 2 位）" },
      { de: "Heute kaufe ich bei REWE ein.", zh: "今天我在 REWE 买东西。（ein 在句末）" },
      { de: "Am Montag rufe ich meine Mutter an.", zh: "星期一我给妈妈打电话。（an 在句末）" }
    ],
    exercises: [
      { type: "order", q: "我通常早上七点起床。", a: "Normalerweise stehe ich morgens um sieben Uhr auf." },
      { type: "order", q: "早上我七点起床。", a: "Morgens stehe ich um sieben Uhr auf." },
      { type: "choice", q: "Normalerweise ___ ich morgens um sieben Uhr auf.", options: ["stehe", "ich stehe", "stehen"], a: "stehe", explain: "副词在句首 → 动词第 2 位，主语 ich 在动词后" },
      { type: "choice", q: "哪句语序对？", options: ["Ich stehe morgens um sieben Uhr auf.", "Ich stehe auf morgens um sieben Uhr.", "Ich aufstehe morgens um sieben Uhr."], a: "Ich stehe morgens um sieben Uhr auf.", explain: "可分动词的前缀 auf 放句末" },
      { type: "choice", q: "哪句的时间顺序对？（先大后小）", options: ["Ich stehe morgens um sieben Uhr auf.", "Ich stehe um sieben Uhr morgens auf."], a: "Ich stehe morgens um sieben Uhr auf.", explain: "morgens（大范围）在前，um sieben Uhr（具体时间）在后" },
      { type: "cloze", q: "Heute kaufe ich bei REWE ___.（einkaufen）", a: ["ein"], explain: "kaufe 第 2 位，前缀 ein 放句末" },
      { type: "cloze", q: "Am Montag ___ ich meine Mutter an.（anrufen）", a: ["rufe"], explain: "Am Montag 在句首 → rufe 第 2 位 → ich" },
      { type: "translate", q: "今天我八点起床。", a: "Heute stehe ich um acht Uhr auf." }
    ]
  },
  {
    id: "2026-12-17-vormittag-nachmittag",
    date: "2026-12-17",
    inbox: "mxruxqoc",
    q: "既然口语里面是用 1–12 点表达这个时段，那怎么分清说的是上午还是下午呢？",
    answer: "德语没有 AM / PM，有三种办法：\n\n" +
      "**① 加一个「时段词」**（最常用）\n" +
      "**morgens** 早上 · **vormittags** 上午 · **mittags** 中午 · **nachmittags** 下午 · **abends** 晚上 · **nachts** 夜里\n" +
      "放在钟点**后面**或**前面**都行：\n" +
      "um acht Uhr **abends** = 晚上八点 · **morgens** um acht Uhr = 早上八点\n" +
      "Es ist halb drei **nachmittags**. = 现在下午两点半。\n\n" +
      "**② 靠语境**（口语里大多数时候）\n" +
      "Der Unterricht fängt um halb neun an. —— 没人会以为是晚上 8:30。\n" +
      "Ich stehe um sieben Uhr auf. —— 起床当然是早上。\n" +
      "所以只要不会误会，德国人就直接说 halb neun、Viertel nach sieben。\n\n" +
      "**③ 用正式的 24 小时制**（要绝对清楚的时候）\n" +
      "车票、广播、约医生、上班时间：**zwanzig Uhr** = 20:00，**fünfzehn Uhr dreißig** = 15:30。\n" +
      "写下来的时间也基本都用 24 小时制：14:30、20:00。\n\n" +
      "**小提醒**\n" +
      "· 词尾 **-s** 的 morgens / abends 是「（每天）早上 / 晚上」，和昨天学的 morgens 一样\n" +
      "· 这几个也可以说 **am Morgen / am Vormittag / am Nachmittag / am Abend**，但 **in der Nacht**（夜里是例外）\n" +
      "· 12:00 = **zwölf Uhr mittags**，0:00 = **Mitternacht**（午夜）",
    examples: [
      { de: "Ich sehe um acht Uhr abends fern.", zh: "我晚上八点看电视。" },
      { de: "Morgens um acht Uhr habe ich Unterricht.", zh: "早上八点我有课。" },
      { de: "Es ist halb drei nachmittags.", zh: "现在下午两点半。" },
      { de: "Um drei Uhr nachmittags gehe ich spazieren.", zh: "下午三点我去散步。" },
      { de: "Der Zug fährt um zwanzig Uhr.", zh: "火车 20:00 开。（正式说法，不会弄错）" }
    ],
    exercises: [
      { type: "choice", q: "上午 = ?", options: ["vormittags", "nachmittags", "abends"], a: "vormittags", explain: "vor = 之前 → 中午之前 = 上午；nach = 之后 → 下午" },
      { type: "choice", q: "晚上八点（口语）", options: ["um acht Uhr abends", "um acht Uhr morgens", "um zwanzig Uhr abends"], a: "um acht Uhr abends", explain: "口语用 1–12 点 + abends；正式说 zwanzig Uhr 时就不用再加 abends" },
      { type: "choice", q: "15:00（正式说法）", options: ["fünfzehn Uhr", "drei Uhr", "fünf Uhr"], a: "fünfzehn Uhr" },
      { type: "cloze", q: "Ich sehe um acht Uhr ___ fern.（晚上）", a: ["abends"] },
      { type: "cloze", q: "Es ist halb drei ___.（下午）", a: ["nachmittags"] },
      { type: "cloze", q: "___ um acht Uhr habe ich Unterricht.（早上）", a: ["Morgens"], explain: "时段词放句首，动词 habe 还在第 2 位" },
      { type: "order", q: "下午三点我去散步。", a: "Um drei Uhr nachmittags gehe ich spazieren." },
      { type: "translate", q: "火车 20:00 开。", a: "Der Zug fährt um zwanzig Uhr." }
    ]
  }
];
