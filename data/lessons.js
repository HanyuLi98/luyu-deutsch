// 课程数据：每天的课一条。由 Claude 根据你拍的课堂照片整理后追加到这里。
// 字段说明见项目根目录 CLAUDE.md。
window.LESSONS = [
  {
    id: "2026-11-17",
    date: "2026-11-17",
    title: "自我介绍 · 婚姻状况 · 语言 · 形容词反义词",
    topics: ["Wie heißen Sie?", "Woher / Wo", "Sind Sie verheiratet?", "Muttersprache & Sprachen", "形容词反义词", "ch 的两种读法"],
    drill: "antonyme.html",
    // 反义词配对（给“反义词闯关”页用，不影响复习卡）
    pairs: [["groß","klein"],["gut","schlecht"],["richtig","falsch"],["neu","alt"],["jung","alt"],["schnell","langsam"],
      ["teuer","billig"],["lang","kurz"],["schwer","leicht"],["schwierig","einfach"],["voll","leer"],["schmutzig","sauber"],
      ["laut","leise"],["schön","hässlich"],["glücklich","traurig"],["klug","dumm"],["krank","gesund"],["nett","böse"],
      ["freundlich","böse"],["heiß","kalt"],["süß","sauer"]],
    notes: "笔记里几处拼写更正：\n• **Ja**（不是 Ya）· **wohnen**（不是 wohen）· **schlecht** · **falsch**\n• **hässlich**：现在拼写用 ss（ä 是短元音），häßlich 是旧拼法\n• 对 **Sie（您）** 说话时，动词就是原形：Sie **heißen** / **kommen** / **wohnen**，不是 heißet / kommet / wohnet（见语法第 1 条）",
    vocab: [
      // 动词
      { de: "heißen", pos: "Verb", zh: "叫（名字）", example: "Ich heiße Hanyu.", exampleZh: "我叫 Hanyu。" },
      { de: "kommen", pos: "Verb", zh: "来；来自（aus）", example: "Ich komme aus China.", exampleZh: "我来自中国。" },
      { de: "wohnen", pos: "Verb", zh: "居住", example: "Ich wohne in Aachen.", exampleZh: "我住在亚琛。" },
      { de: "sprechen", pos: "Verb", zh: "说（语言）；讲话", example: "Ich spreche Chinesisch und Englisch.", exampleZh: "我说中文和英语。", notes: "du **sprichst**, er/sie **spricht**（e→i 变音）" },
      { de: "lernen", pos: "Verb", zh: "学习", example: "Ich lerne Deutsch.", exampleZh: "我在学德语。" },
      { de: "leben", pos: "Verb", zh: "生活；住", example: "Ich lebe mit meiner Partnerin zusammen.", exampleZh: "我和我的（女）伴侣住在一起。" },
      // 名词
      { de: "Name", gender: "m", plural: "-n", zh: "名字", example: "Wie ist Ihr Name?", exampleZh: "您叫什么名字？" },
      { de: "Muttersprache", gender: "f", plural: "-n", zh: "母语", example: "Meine Muttersprache ist Chinesisch.", exampleZh: "我的母语是中文。", notes: "Mutter（母亲）+ Sprache（语言）" },
      { de: "Sprache", gender: "f", plural: "-n", zh: "语言", example: "Welche Sprachen sprechen Sie?", exampleZh: "您会说哪些语言？" },
      { de: "Partner", gender: "m", plural: "-", zh: "（男）伴侣", example: "Ich lebe mit meinem Partner zusammen.", exampleZh: "我和我的伴侣住在一起。" },
      { de: "Partnerin", gender: "f", plural: "-nen", zh: "（女）伴侣", example: "Ich lebe mit meiner Partnerin zusammen.", exampleZh: "我和我的（女）伴侣住在一起。", notes: "-in 结尾的女性名词都是 die，复数 -innen" },
      // 语言
      { de: "Chinesisch", pos: "语言", zh: "中文", example: "Meine Muttersprache ist Chinesisch.", exampleZh: "我的母语是中文。", notes: "语言名首字母大写，一般不加冠词" },
      { de: "Deutsch", pos: "语言", zh: "德语", example: "Ich lerne Deutsch.", exampleZh: "我在学德语。" },
      { de: "Englisch", pos: "语言", zh: "英语", example: "Ich spreche ein bisschen Englisch.", exampleZh: "我会说一点英语。" },
      { de: "Russisch", pos: "语言", zh: "俄语" },
      { de: "Spanisch", pos: "语言", zh: "西班牙语" },
      { de: "Norwegisch", pos: "语言", zh: "挪威语" },
      // 婚姻状况
      { de: "verheiratet", pos: "Adj", zh: "已婚的", example: "Sind Sie verheiratet?", exampleZh: "您结婚了吗？" },
      { de: "ledig", pos: "Adj", zh: "单身的；未婚的", example: "Nein, ich bin ledig.", exampleZh: "没有，我单身。" },
      { de: "geschieden", pos: "Adj", zh: "离婚的", example: "Ich bin geschieden.", exampleZh: "我离婚了。" },
      { de: "getrennt", pos: "Adj", zh: "分居的；分开的", example: "Ich lebe getrennt.", exampleZh: "我（和配偶）分居了。", notes: "课上说 Ich bin getrennt.（口语）；更标准：Ich lebe getrennt." },
      { de: "verlobt", pos: "Adj", zh: "订婚的", example: "Ich bin verlobt.", exampleZh: "我订婚了。" },
      // 小词
      { de: "ein bisschen", pos: "Adv", zh: "一点儿", example: "Ich spreche ein bisschen Englisch.", exampleZh: "我会说一点英语。", notes: "= etwas" },
      { de: "etwas", pos: "Adv", zh: "一点儿；某物", example: "Ich spreche etwas Spanisch.", exampleZh: "我会说一点西班牙语。", notes: "= ein bisschen" },
      { de: "zusammen", pos: "Adv", zh: "一起", example: "Wir leben zusammen.", exampleZh: "我们住在一起。" },
      { de: "nicht", pos: "Adv", zh: "不（否定）", example: "Ich bin nicht verheiratet.", exampleZh: "我没结婚。" },
      // 形容词反义词
      { de: "groß", pos: "Adj", zh: "大的；高的", notes: "↔ klein" },
      { de: "klein", pos: "Adj", zh: "小的；矮的", notes: "↔ groß" },
      { de: "gut", pos: "Adj", zh: "好的", notes: "↔ schlecht" },
      { de: "schlecht", pos: "Adj", zh: "坏的；差的", notes: "↔ gut" },
      { de: "richtig", pos: "Adj", zh: "正确的", notes: "↔ falsch" },
      { de: "falsch", pos: "Adj", zh: "错误的", notes: "↔ richtig" },
      { de: "neu", pos: "Adj", zh: "新的", notes: "↔ alt" },
      { de: "alt", pos: "Adj", zh: "旧的；老的", notes: "neu ↔ alt（旧）· jung ↔ alt（老）", example: "Wie alt sind Sie?", exampleZh: "您多大了？" },
      { de: "jung", pos: "Adj", zh: "年轻的", notes: "↔ alt" },
      { de: "schnell", pos: "Adj", zh: "快的", notes: "↔ langsam" },
      { de: "langsam", pos: "Adj", zh: "慢的", notes: "↔ schnell", example: "Bitte langsam!", exampleZh: "请慢一点！" },
      { de: "heiß", pos: "Adj", zh: "炎热的；烫的", notes: "heiß → warm → kühl → kalt" },
      { de: "warm", pos: "Adj", zh: "温暖的", notes: "heiß → warm → kühl → kalt" },
      { de: "kühl", pos: "Adj", zh: "凉爽的", notes: "heiß → warm → kühl → kalt" },
      { de: "kalt", pos: "Adj", zh: "寒冷的", notes: "heiß → warm → kühl → kalt" },
      { de: "teuer", pos: "Adj", zh: "贵的", notes: "↔ billig" },
      { de: "billig", pos: "Adj", zh: "便宜的", notes: "↔ teuer" },
      { de: "lang", pos: "Adj", zh: "长的", notes: "↔ kurz" },
      { de: "kurz", pos: "Adj", zh: "短的", notes: "↔ lang" },
      { de: "schwer", pos: "Adj", zh: "重的；难的", notes: "↔ leicht" },
      { de: "leicht", pos: "Adj", zh: "轻的；容易的", notes: "↔ schwer" },
      { de: "schwierig", pos: "Adj", zh: "困难的", notes: "↔ einfach" },
      { de: "einfach", pos: "Adj", zh: "简单的", notes: "↔ schwierig" },
      { de: "voll", pos: "Adj", zh: "满的", notes: "↔ leer" },
      { de: "leer", pos: "Adj", zh: "空的", notes: "↔ voll" },
      { de: "schmutzig", pos: "Adj", zh: "脏的", notes: "↔ sauber" },
      { de: "sauber", pos: "Adj", zh: "干净的", notes: "↔ schmutzig" },
      { de: "laut", pos: "Adj", zh: "吵闹的；大声的", notes: "↔ leise" },
      { de: "leise", pos: "Adj", zh: "安静的；小声的", notes: "↔ laut" },
      { de: "schön", pos: "Adj", zh: "好看的；美的", notes: "↔ hässlich" },
      { de: "hässlich", pos: "Adj", zh: "丑的", notes: "↔ schön（注意拼写 ss）" },
      { de: "glücklich", pos: "Adj", zh: "幸福的；开心的", notes: "↔ traurig" },
      { de: "traurig", pos: "Adj", zh: "难过的；悲伤的", notes: "↔ glücklich / lustig" },
      { de: "lustig", pos: "Adj", zh: "有趣的；好笑的", notes: "↔ traurig" },
      { de: "klug", pos: "Adj", zh: "聪明的", notes: "↔ dumm / blöd" },
      { de: "dumm", pos: "Adj", zh: "笨的", notes: "↔ klug" },
      { de: "blöd", pos: "Adj", zh: "傻的；蠢的（口语，不太礼貌）", notes: "≈ dumm" },
      { de: "krank", pos: "Adj", zh: "生病的", notes: "↔ gesund" },
      { de: "gesund", pos: "Adj", zh: "健康的", notes: "↔ krank" },
      { de: "nett", pos: "Adj", zh: "（人）好的；和善的", notes: "≈ freundlich ↔ böse / sauer" },
      { de: "freundlich", pos: "Adj", zh: "友好的；亲切的", notes: "≈ nett ↔ böse / sauer" },
      { de: "böse", pos: "Adj", zh: "凶的；生气的", notes: "↔ nett / freundlich" },
      { de: "sauer", pos: "Adj", zh: "酸的；（口语）生气的", notes: "味道：sauer ↔ süß；情绪：sauer ≈ böse" },
      { de: "süß", pos: "Adj", zh: "甜的；可爱的", notes: "↔ sauer" },
      { de: "bitter", pos: "Adj", zh: "苦的" },
      { de: "scharf", pos: "Adj", zh: "辣的" }
    ],
    phrases: [
      { de: "Wie heißen Sie?", zh: "您叫什么名字？" },
      { de: "Wie ist Ihr Name? – Mein Name ist …", zh: "您叫什么名字？– 我的名字是……" },
      { de: "Wie ist dein Name?", zh: "你叫什么名字？（非正式）" },
      { de: "Woher kommen Sie? – Ich komme aus China.", zh: "您来自哪里？– 我来自中国。" },
      { de: "Wo wohnen Sie? – Ich wohne in Aachen.", zh: "您住在哪里？– 我住在亚琛。" },
      { de: "Sind Sie verheiratet?", zh: "您结婚了吗？" },
      { de: "Ja, ich bin verheiratet.", zh: "是的，我已婚。" },
      { de: "Nein, ich bin nicht verheiratet.", zh: "不，我没有结婚。" },
      { de: "Ich lebe mit meinem Partner zusammen.", zh: "我和我的伴侣住在一起。" },
      { de: "Was ist Ihre Muttersprache?", zh: "您的母语是什么？" },
      { de: "Welche Sprachen sprechen Sie?", zh: "您会说哪些语言？" },
      { de: "Ich spreche Deutsch, Russisch und ein bisschen Englisch.", zh: "我会说德语、俄语和一点英语。" },
      { de: "Und ich lerne Deutsch.", zh: "并且我正在学德语。" }
    ],
    grammar: [
      {
        title: "动词变位：ich / du / Sie",
        explanation: "去掉词尾 -en 得到词干，再加人称词尾：\n**ich** -e：ich heiß**e**, komm**e**, wohn**e**, sprech**e**\n**du** -st：du komm**st**, wohn**st**（heißen → du heiß**t**；sprechen → du **sprichst**）\n**Sie（您）= 原形**：Sie **heißen**, **kommen**, **wohnen**, **sprechen**\n⚠ 笔记里的 \"Sie heißet / kommet / wohnet\" 不对——对\"您\"说话，动词就用原形。",
        examples: ["Ich heiße Lea. – Wie heißen Sie?", "Ich komme aus China. – Woher kommen Sie?", "Ich wohne in Aachen. – Wo wohnen Sie?"]
      },
      {
        title: "W-问句 vs. 是非问句",
        explanation: "**W-问句**：疑问词 + 动词（第 2 位）+ 主语\nWie（怎样）· Woher（从哪里）· Wo（在哪里）· Was（什么）· Welche（哪些）\n**是非问句**：动词放第 1 位 → 回答 Ja / Nein\n否定用 **nicht**，放在形容词前：Ich bin **nicht** verheiratet.",
        examples: ["Woher kommen Sie?", "Was ist Ihre Muttersprache?", "Sind Sie verheiratet? – Nein, ich bin nicht verheiratet."]
      },
      {
        title: "Ihr / dein / mein（您的 / 你的 / 我的）",
        explanation: "阳性、中性名词：**Ihr** Name · **mein** Name · **dein** Name\n阴性名词加 -e：**Ihre** Muttersprache · **meine** Muttersprache\n「您的」Ihr 永远大写；mit 后面要变格：mit mein**em** Partner / mit mein**er** Partnerin（这是第三格 Dativ，以后会详细学）。",
        examples: ["Wie ist Ihr Name? – Mein Name ist …", "Was ist Ihre Muttersprache? – Meine Muttersprache ist Chinesisch."]
      },
      {
        title: "发音：ch 的两种读法 · W 读 [v]",
        explanation: "**a, o, u, au 后面**的 ch → 喉音 [x]（像用力的\"赫\"）：Na**ch**t, a**ch**t, Bu**ch**\n**i, e, ä, ö, ü 后面**（以及辅音后）的 ch → 软音 [ç]（像轻声\"希\"）：ni**ch**t, e**ch**t, i**ch**\n**Nachricht** 两种都有：Na**ch**（[x]）+ ri**ch**t（[ç]）\n**W** 读 [v]：**W**as, **W**ie, **W**o",
        examples: ["Nachricht", "nicht – echt – ich", "acht – Buch", "Was? Wie? Wo?"]
      },
      {
        title: "温度梯度",
        explanation: "**heiß**（炎热）→ **warm**（温暖）→ **kühl**（凉爽）→ **kalt**（寒冷）",
        examples: ["Heute ist es heiß.", "Der Kaffee ist kalt."]
      }
    ],
    exercises: [
      { type: "cloze", q: "Woher ___ Sie?", a: ["kommen"], hint: "kommen" },
      { type: "cloze", q: "Ich ___ aus China.", a: ["komme"], hint: "kommen" },
      { type: "cloze", q: "Wo ___ Sie? – Ich wohne in Aachen.", a: ["wohnen"], hint: "wohnen" },
      { type: "cloze", q: "Wie ___ Sie? – Ich heiße Lea.", a: ["heißen"], hint: "heißen" },
      { type: "cloze", q: "Welche Sprachen ___ Sie?", a: ["sprechen"], hint: "sprechen" },
      { type: "cloze", q: "Du ___ sehr gut Deutsch!", a: ["sprichst"], hint: "sprechen（注意变音）" },
      { type: "cloze", q: "Nein, ich bin ___ verheiratet.", a: ["nicht"], hint: "否定" },
      { type: "cloze", q: "Was ist ___ Muttersprache?（您的）", a: ["Ihre"], hint: "Ihr + 阴性" },
      { type: "cloze", q: "Meine ___ ist Chinesisch.（母语）", a: ["Muttersprache"] },
      { type: "cloze", q: "Ich lebe mit meinem Partner ___.", a: ["zusammen"], hint: "一起" },
      { type: "choice", q: "___ Sie verheiratet?", options: ["Bin", "Sind", "Ist"], a: "Sind", explain: "Sie 搭配 sind" },
      { type: "choice", q: "___ wohnen Sie? – In Aachen.", options: ["Wie", "Wo", "Woher"], a: "Wo" },
      { type: "choice", q: "___ kommen Sie? – Aus China.", options: ["Wo", "Woher", "Was"], a: "Woher" },
      { type: "choice", q: "heiß → warm → ___ → kalt", options: ["kühl", "kurz", "klein"], a: "kühl" },
      { type: "choice", q: "teuer ↔ ?", options: ["leicht", "billig", "leise"], a: "billig" },
      { type: "choice", q: "laut ↔ ?", options: ["leer", "lang", "leise"], a: "leise" },
      { type: "choice", q: "schwierig ↔ ?", options: ["einfach", "schwer", "schlecht"], a: "einfach" },
      { type: "choice", q: "schmutzig ↔ ?", options: ["süß", "sauber", "sauer"], a: "sauber" },
      { type: "choice", q: "jung ↔ ?", options: ["neu", "alt", "krank"], a: "alt" },
      { type: "choice", q: "Die Zitrone ist ___.（柠檬是酸的）", options: ["süß", "sauer", "scharf"], a: "sauer" },
      { type: "choice", q: "\"nicht\" 里的 ch 读：", options: ["[x] 喉音", "[ç] 软音"], a: "[ç] 软音", explain: "i 后面 → 软音" },
      { type: "choice", q: "\"Nacht\" 里的 ch 读：", options: ["[x] 喉音", "[ç] 软音"], a: "[x] 喉音", explain: "a 后面 → 喉音" },
      { type: "translate", q: "您来自哪里？– 我来自中国。", a: "Woher kommen Sie? – Ich komme aus China." },
      { type: "translate", q: "我会说中文、英语和一点德语。", a: "Ich spreche Chinesisch, Englisch und ein bisschen Deutsch." },
      { type: "translate", q: "不，我单身。", a: "Nein, ich bin ledig." },
      { type: "translate", q: "我的母语是中文，并且我在学德语。", a: "Meine Muttersprache ist Chinesisch und ich lerne Deutsch." },

      // —— 连词成句（练语序：W-问句动词在第 2 位，是非问句动词在第 1 位）——
      { type: "order", q: "您来自哪里？", a: "Woher kommen Sie?" },
      { type: "order", q: "您住在哪里？", a: "Wo wohnen Sie?" },
      { type: "order", q: "我住在亚琛。", a: "Ich wohne in Aachen." },
      { type: "order", q: "您结婚了吗？", a: "Sind Sie verheiratet?", explain: "是非问句：动词放第 1 位" },
      { type: "order", q: "我没有结婚。", a: "Ich bin nicht verheiratet.", explain: "nicht 放在形容词前面" },
      { type: "order", q: "您的母语是什么？", a: "Was ist Ihre Muttersprache?" },
      { type: "order", q: "您会说哪些语言？", a: "Welche Sprachen sprechen Sie?" },
      { type: "order", q: "我会说一点英语。", a: "Ich spreche ein bisschen Englisch." },
      { type: "order", q: "我和我的伴侣住在一起。", a: "Ich lebe mit meinem Partner zusammen.", explain: "zusammen 放在句末" },

      // —— 动词变位 ——
      { type: "cloze", q: "Wie ___ du?（你叫什么）", a: ["heißt"], hint: "heißen → du", explain: "heißen 词干以 ß 结尾，du 只加 -t：du heißt" },
      { type: "cloze", q: "Woher ___ du?", a: ["kommst"], hint: "kommen → du" },
      { type: "cloze", q: "Wo ___ du?", a: ["wohnst"], hint: "wohnen → du" },
      { type: "cloze", q: "Ich ___ Deutsch.（学）", a: ["lerne"], hint: "lernen → ich" },
      { type: "cloze", q: "Ich ___ verheiratet.", a: ["bin"], hint: "sein → ich" },
      { type: "choice", q: "Sie（您）___ in Aachen.", options: ["wohnst", "wohnen", "wohnet"], a: "wohnen", explain: "对\"您\"说话动词用原形；wohnet 这个形式不存在" },
      { type: "choice", q: "Wie ___ Sie?（您叫什么）", options: ["heißen", "heißt", "heißet"], a: "heißen" },
      { type: "choice", q: "Er ___ Chinesisch.（他说中文）", options: ["sprecht", "spricht", "sprechen"], a: "spricht", explain: "sprechen：du sprichst, er spricht（e → i）" },

      // —— 物主代词 ——
      { type: "cloze", q: "Wie ist ___ Name?（您的）", a: ["Ihr"], explain: "Name 是阳性 → Ihr（不加 -e）" },
      { type: "cloze", q: "Wie ist ___ Name?（你的）", a: ["dein"] },
      { type: "choice", q: "Ich lebe mit ___ Partnerin zusammen.", options: ["meinem", "meiner", "meine"], a: "meiner", explain: "mit + 阴性 → meiner；mit + 阳性 → meinem" },

      // —— 婚姻状况 ——
      { type: "choice", q: "Ich bin ___.（我订婚了）", options: ["verheiratet", "verlobt", "geschieden"], a: "verlobt" },
      { type: "choice", q: "Ich bin ___.（我离婚了）", options: ["getrennt", "ledig", "geschieden"], a: "geschieden" },
      { type: "choice", q: "Nein, ich bin ___.（我单身）", options: ["ledig", "leer", "leicht"], a: "ledig" },

      // —— 形容词 ——
      { type: "choice", q: "gesund ↔ ?", options: ["krank", "klug", "kalt"], a: "krank" },
      { type: "choice", q: "klug ↔ ?", options: ["dumm", "kurz", "klein"], a: "dumm" },
      { type: "choice", q: "glücklich ↔ ?", options: ["lustig", "traurig", "freundlich"], a: "traurig" },
      { type: "choice", q: "voll ↔ ?", options: ["leer", "leise", "laut"], a: "leer" },
      { type: "choice", q: "schnell ↔ ?", options: ["schlecht", "langsam", "lang"], a: "langsam" },
      { type: "choice", q: "nett ↔ ?", options: ["böse", "bitter", "billig"], a: "böse" },
      { type: "cloze", q: "Schokolade ist ___.（甜）", a: ["süß"] },
      { type: "cloze", q: "Die Suppe ist sehr ___.（辣）", a: ["scharf"] },
      { type: "cloze", q: "Der Kaffee ist ___.（苦）", a: ["bitter"] },
      { type: "cloze", q: "Deutsch ist nicht ___, Deutsch ist einfach!", a: ["schwierig", "schwer"], explain: "schwierig ↔ einfach；schwer 也可以表示\"难\"" },

      // —— 发音 ——
      { type: "choice", q: "\"ich\" 里的 ch 读：", options: ["[x] 喉音", "[ç] 软音"], a: "[ç] 软音", explain: "i 后面 → 软音" },
      { type: "choice", q: "\"Buch\" 里的 ch 读：", options: ["[x] 喉音", "[ç] 软音"], a: "[x] 喉音", explain: "u 后面 → 喉音" },
      { type: "choice", q: "\"echt\" 里的 ch 读：", options: ["[x] 喉音", "[ç] 软音"], a: "[ç] 软音", explain: "e 后面 → 软音" },

      // —— 翻译 ——
      { type: "translate", q: "你叫什么名字？（对朋友）", a: "Wie heißt du?" },
      { type: "translate", q: "我叫……，我来自中国，我住在亚琛。", a: "Ich heiße …, ich komme aus China und ich wohne in Aachen." },
      { type: "translate", q: "我没有结婚，我和我的女朋友（伴侣）住在一起。", a: "Ich bin nicht verheiratet. Ich lebe mit meiner Partnerin zusammen." },
      { type: "translate", q: "德语难吗？– 不，德语很简单！", a: "Ist Deutsch schwierig? – Nein, Deutsch ist einfach!" }
    ]
  },
  {
    id: "2026-11-18",
    date: "2026-11-18",
    title: "课文：Ein schöner Tag mit Freunden",
    topics: ["日常一天", "可分动词", "ein / eine / einen（第四格）", "不规则变位 e→i, a→ä", "um / am 表示时间", "nach Hause / zu Hause"],
    reading: "ein-ganz-normaler-tag.html#freunde",
    notes: "课文朗读页已加上这篇（页面顶部可以切换两篇课文）。\n" +
      "你在课文上标的发音都对：**freut** 的 eu 读“奥伊”[ɔʏ]；**Bad** 词尾 d 读成 t。\n" +
      "几个容易读错的词：**sechs** 的 chs 读 [ks]（“泽克斯”）· **Pullover** 的 v 读 [v] · **Café** 重音在后：Ca-FÉ · **Familie** 读 Fa-mi-li-e · **Mädchen** 的 d 读 t。\n" +
      "照片里 Familie 和 Freund 后面被你的笔画盖住了，我按上下文补成 “Familie, ihre Arbeit” 和 “einen Freund. Er heißt …”。\n" +
      "**zwei Stück Kuchen**：Stück 表示数量单位时不加复数。",
    vocab: [
      // 名词
      { de: "Samstag", gender: "m", plural: "-e", zh: "星期六", example: "Heute ist Samstag.", exampleZh: "今天是星期六。", notes: "星期几都是阳性 der" },
      { de: "Wetter", gender: "n", plural: "（一般不用复数）", zh: "天气", example: "Das Wetter ist schön.", exampleZh: "天气很好。" },
      { de: "Sonne", gender: "f", plural: "-n", zh: "太阳", example: "Die Sonne scheint.", exampleZh: "阳光明媚。" },
      { de: "Himmel", gender: "m", plural: "-", zh: "天空", example: "Der Himmel ist blau.", exampleZh: "天空是蓝色的。" },
      { de: "Tag", gender: "m", plural: "-e", zh: "天；白天", example: "Das war ein wirklich schöner Tag!", exampleZh: "那真是美好的一天！" },
      { de: "Uhr", gender: "f", plural: "-en", zh: "点钟；钟表", example: "Sie steht um sieben Uhr auf.", exampleZh: "她七点起床。" },
      { de: "Bad", gender: "n", plural: "Bäder", zh: "浴室", example: "Zuerst geht sie ins Bad.", exampleZh: "她先去浴室。" },
      { de: "Zahn", gender: "m", plural: "Zähne", zh: "牙齿", example: "Sie putzt ihre Zähne.", exampleZh: "她刷牙。" },
      { de: "Haar", gender: "n", plural: "-e", zh: "头发", example: "Sie kämmt ihre Haare.", exampleZh: "她梳头发。" },
      { de: "Hose", gender: "f", plural: "-n", zh: "裤子", example: "Sie zieht eine blaue Hose an.", exampleZh: "她穿上一条蓝裤子。" },
      { de: "Pullover", gender: "m", plural: "-", zh: "毛衣；套头衫", example: "Sie zieht einen weißen Pullover an.", exampleZh: "她穿上一件白毛衣。", notes: "v 读 [v]（外来词）" },
      { de: "Schuh", gender: "m", plural: "-e", zh: "鞋", example: "Sie zieht schwarze Schuhe an.", exampleZh: "她穿上黑鞋。" },
      { de: "Küche", gender: "f", plural: "-n", zh: "厨房", example: "In der Küche macht Lisa Frühstück.", exampleZh: "Lisa 在厨房做早饭。" },
      { de: "Frühstück", gender: "n", plural: "-e", zh: "早餐", example: "In der Küche macht Lisa Frühstück.", exampleZh: "Lisa 在厨房做早饭。" },
      { de: "Ei", gender: "n", plural: "-er", zh: "鸡蛋", example: "Sie isst ein Ei.", exampleZh: "她吃一个鸡蛋。" },
      { de: "Stück", gender: "n", plural: "-e", zh: "块；份", example: "Sie isst ein Stück Käse.", exampleZh: "她吃一块奶酪。", notes: "做数量单位时不变：zwei Stück Kuchen" },
      { de: "Käse", gender: "m", plural: "-", zh: "奶酪", example: "Sie isst ein Stück Käse.", exampleZh: "她吃一块奶酪。" },
      { de: "Brötchen", gender: "n", plural: "-", zh: "小面包", example: "Sie isst ein frisches Brötchen.", exampleZh: "她吃一个新鲜的小面包。", notes: "-chen 结尾 → das" },
      { de: "Tasse", gender: "f", plural: "-n", zh: "（带把的）杯子", example: "Sie trinkt eine Tasse Tee.", exampleZh: "她喝一杯茶。" },
      { de: "Tee", gender: "m", plural: "-s", zh: "茶", example: "Sie trinkt eine Tasse Tee.", exampleZh: "她喝一杯茶。" },
      { de: "Tisch", gender: "m", plural: "-e", zh: "桌子", example: "Auf dem Tisch steht eine Flasche Wasser.", exampleZh: "桌上有一瓶水。" },
      { de: "Flasche", gender: "f", plural: "-n", zh: "瓶子", example: "Auf dem Tisch steht eine Flasche Wasser.", exampleZh: "桌上有一瓶水。" },
      { de: "Wasser", gender: "n", plural: "（一般不用复数）", zh: "水", example: "Sie trinkt ein Glas Wasser.", exampleZh: "她喝一杯水。" },
      { de: "Schüssel", gender: "f", plural: "-n", zh: "碗；盆", example: "Auf dem Tisch steht eine kleine Schüssel mit Obst.", exampleZh: "桌上有一小碗水果。" },
      { de: "Obst", gender: "n", plural: "（一般不用复数）", zh: "水果", example: "eine kleine Schüssel mit Obst", exampleZh: "一小碗水果" },
      { de: "Freundin", gender: "f", plural: "-nen", zh: "女性朋友；女朋友", example: "Um zehn Uhr trifft sie ihre Freundin Anna.", exampleZh: "十点她和朋友 Anna 见面。" },
      { de: "Freund", gender: "m", plural: "-e", zh: "朋友；男朋友", example: "Am Nachmittag besuchen sie einen Freund.", exampleZh: "下午她们去拜访一个朋友。" },
      { de: "Stadt", gender: "f", plural: "Städte", zh: "城市；市中心", example: "Die beiden gehen zusammen in die Stadt.", exampleZh: "两人一起进城。" },
      { de: "Weg", gender: "m", plural: "-e", zh: "路；路上", example: "Auf dem Weg sehen sie einen kleinen Hund.", exampleZh: "路上她们看到一只小狗。" },
      { de: "Hund", gender: "m", plural: "-e", zh: "狗", example: "Paul hat auch einen Hund.", exampleZh: "Paul 也有一只狗。" },
      { de: "Ball", gender: "m", plural: "Bälle", zh: "球", example: "Der Hund spielt mit einem roten Ball.", exampleZh: "狗在玩一个红球。" },
      { de: "Wiese", gender: "f", plural: "-n", zh: "草地", example: "Er läuft schnell über die Wiese.", exampleZh: "它飞快地跑过草地。" },
      { de: "Mädchen", gender: "n", plural: "-", zh: "女孩", example: "Die Mädchen bleiben stehen und lachen.", exampleZh: "女孩们停下来笑了。", notes: "-chen → das（语法性别≠自然性别）" },
      { de: "Apfel", gender: "m", plural: "Äpfel", zh: "苹果", example: "In der Stadt kaufen sie Äpfel.", exampleZh: "她们在城里买苹果。" },
      { de: "Milch", gender: "f", plural: "（一般不用复数）", zh: "牛奶" },
      { de: "Brot", gender: "n", plural: "-e", zh: "面包" },
      { de: "Blume", gender: "f", plural: "-n", zh: "花", example: "Sie kaufen ein paar Blumen.", exampleZh: "她们买了几枝花。" },
      { de: "Café", gender: "n", plural: "-s", zh: "咖啡馆", example: "Danach gehen sie in ein kleines Café.", exampleZh: "然后她们去一家小咖啡馆。", notes: "重音在后：Ca-FÉ" },
      { de: "Kuchen", gender: "m", plural: "-", zh: "蛋糕", example: "Sie bestellen zwei Stück Kuchen.", exampleZh: "她们点了两块蛋糕。" },
      { de: "Kaffee", gender: "m", plural: "-s", zh: "咖啡", example: "Sie bestellen einen Kaffee.", exampleZh: "她们点了一杯咖啡。" },
      { de: "Apfelsaft", gender: "m", plural: "Apfelsäfte", zh: "苹果汁", example: "Anna nimmt einen Apfelsaft.", exampleZh: "Anna 要了一杯苹果汁。", notes: "Apfel + Saft（果汁）" },
      { de: "Fenster", gender: "n", plural: "-", zh: "窗户", example: "Sie sitzen am Fenster.", exampleZh: "她们坐在窗边。" },
      { de: "Familie", gender: "f", plural: "-n", zh: "家庭；家人", example: "Sie sprechen über ihre Familie.", exampleZh: "她们聊各自的家庭。", notes: "读 Fa-mi-li-e" },
      { de: "Arbeit", gender: "f", plural: "-en", zh: "工作", example: "Sie sprechen über ihre Arbeit.", exampleZh: "她们聊工作。" },
      { de: "Urlaub", gender: "m", plural: "-e", zh: "假期；休假", example: "Sie sprechen über den nächsten Urlaub.", exampleZh: "她们聊下一次度假。" },
      { de: "Nachmittag", gender: "m", plural: "-e", zh: "下午", example: "Am Nachmittag besuchen sie einen Freund.", exampleZh: "下午她们去拜访一个朋友。" },
      { de: "Haus", gender: "n", plural: "Häuser", zh: "房子", example: "Er wohnt in einem schönen Haus.", exampleZh: "他住在一栋漂亮的房子里。" },
      { de: "Garten", gender: "m", plural: "Gärten", zh: "花园", example: "Im Garten stehen viele Blumen.", exampleZh: "花园里有很多花。" },
      { de: "Baum", gender: "m", plural: "Bäume", zh: "树", example: "Im Garten stehen kleine Bäume.", exampleZh: "花园里有几棵小树。" },
      { de: "Musik", gender: "f", plural: "（一般不用复数）", zh: "音乐", example: "Sie hören Musik.", exampleZh: "她们听音乐。", notes: "重音在后：Mu-SIK" },
      { de: "Karte", gender: "f", plural: "-n", zh: "卡片；纸牌", example: "Später spielen sie Karten.", exampleZh: "后来她们打牌。" },
      { de: "Spiel", gender: "n", plural: "-e", zh: "游戏；比赛", example: "Anna gewinnt das Spiel.", exampleZh: "Anna 赢了这局。" },
      { de: "Spaß", gender: "m", plural: "Späße", zh: "乐趣；玩笑", example: "Sie hat viel Spaß.", exampleZh: "她玩得很开心。" },
      { de: "Abendessen", gender: "n", plural: "-", zh: "晚饭", example: "Zu Hause macht sie sich ein warmes Abendessen.", exampleZh: "在家她给自己做一顿热乎的晚饭。" },
      { de: "Kartoffel", gender: "f", plural: "-n", zh: "土豆", example: "Sie isst Kartoffeln mit Gemüse.", exampleZh: "她吃土豆配蔬菜。" },
      { de: "Gemüse", gender: "n", plural: "（一般不用复数）", zh: "蔬菜", example: "Sie isst Kartoffeln mit Gemüse.", exampleZh: "她吃土豆配蔬菜。" },
      { de: "Glas", gender: "n", plural: "Gläser", zh: "玻璃杯；玻璃", example: "Sie trinkt ein Glas Wasser.", exampleZh: "她喝一杯水。" },
      { de: "Abend", gender: "m", plural: "-e", zh: "晚上", example: "Am Abend liest sie noch ein Buch.", exampleZh: "晚上她还看了会儿书。" },
      { de: "Buch", gender: "n", plural: "Bücher", zh: "书", example: "Am Abend liest sie noch ein Buch.", exampleZh: "晚上她还看了会儿书。" },
      { de: "Bett", gender: "n", plural: "-en", zh: "床", example: "Um zehn Uhr geht sie ins Bett.", exampleZh: "十点她上床睡觉。" },
      { de: "Auge", gender: "n", plural: "-n", zh: "眼睛", example: "Sie schließt die Augen.", exampleZh: "她闭上眼睛。" },
      // 动词
      { de: "scheinen", pos: "Verb", zh: "照耀；看起来", example: "Die Sonne scheint.", exampleZh: "阳光明媚。" },
      { de: "sich freuen auf", pos: "Verb", zh: "期待；盼望（+ 第四格）", example: "Lisa freut sich auf den Tag.", exampleZh: "Lisa 很期待这一天。", notes: "ich freue mich, du freust dich, sie freut sich" },
      { de: "aufstehen", pos: "Verb", zh: "起床（可分）", example: "Sie steht um sieben Uhr auf.", exampleZh: "她七点起床。", notes: "可分动词：auf 放到句末" },
      { de: "gehen", pos: "Verb", zh: "走；去", example: "Zuerst geht sie ins Bad.", exampleZh: "她先去浴室。" },
      { de: "duschen", pos: "Verb", zh: "淋浴", example: "Sie geht ins Bad und duscht.", exampleZh: "她去浴室洗澡。" },
      { de: "putzen", pos: "Verb", zh: "清洁；刷（牙）", example: "Sie putzt ihre Zähne.", exampleZh: "她刷牙。" },
      { de: "kämmen", pos: "Verb", zh: "梳（头）", example: "Sie kämmt ihre Haare.", exampleZh: "她梳头发。" },
      { de: "anziehen", pos: "Verb", zh: "穿上（可分）", example: "Sie zieht eine blaue Hose an.", exampleZh: "她穿上一条蓝裤子。", notes: "可分动词：an 放到句末" },
      { de: "machen", pos: "Verb", zh: "做", example: "In der Küche macht Lisa Frühstück.", exampleZh: "Lisa 在厨房做早饭。" },
      { de: "essen", pos: "Verb", zh: "吃", example: "Sie isst ein Ei.", exampleZh: "她吃一个鸡蛋。", notes: "du **isst**, er/sie **isst**（e → i）" },
      { de: "trinken", pos: "Verb", zh: "喝", example: "Dazu trinkt sie eine Tasse Tee.", exampleZh: "她还配了一杯茶。" },
      { de: "stehen", pos: "Verb", zh: "站；（立着）放着", example: "Auf dem Tisch stehen eine Flasche Wasser und eine Schüssel.", exampleZh: "桌上放着一瓶水和一个碗。" },
      { de: "treffen", pos: "Verb", zh: "遇见；和……见面", example: "Um zehn Uhr trifft sie ihre Freundin Anna.", exampleZh: "十点她和朋友 Anna 见面。", notes: "du **triffst**, er/sie **trifft**（e → i）" },
      { de: "sehen", pos: "Verb", zh: "看见", example: "Auf dem Weg sehen sie einen kleinen Hund.", exampleZh: "路上她们看到一只小狗。", notes: "du **siehst**, er/sie **sieht**（e → ie）" },
      { de: "spielen", pos: "Verb", zh: "玩；玩（牌、游戏）", example: "Später spielen sie Karten.", exampleZh: "后来她们打牌。" },
      { de: "springen", pos: "Verb", zh: "跳", example: "Er springt und läuft schnell über die Wiese.", exampleZh: "它跳着飞快地跑过草地。" },
      { de: "laufen", pos: "Verb", zh: "跑；走", example: "Er läuft schnell über die Wiese.", exampleZh: "它飞快地跑过草地。", notes: "du **läufst**, er/sie **läuft**（au → äu）" },
      { de: "bleiben", pos: "Verb", zh: "停留；保持", example: "Die Mädchen bleiben stehen.", exampleZh: "女孩们停了下来。", notes: "stehen bleiben = 停下脚步" },
      { de: "lachen", pos: "Verb", zh: "笑", example: "Die Mädchen bleiben stehen und lachen.", exampleZh: "女孩们停下来笑了。" },
      { de: "kaufen", pos: "Verb", zh: "买", example: "In der Stadt kaufen sie Äpfel.", exampleZh: "她们在城里买苹果。" },
      { de: "bestellen", pos: "Verb", zh: "点（菜）；订购", example: "Sie bestellen zwei Stück Kuchen.", exampleZh: "她们点了两块蛋糕。" },
      { de: "nehmen", pos: "Verb", zh: "拿；要（点餐）", example: "Anna nimmt einen Apfelsaft.", exampleZh: "Anna 要了一杯苹果汁。", notes: "du **nimmst**, er/sie **nimmt**（不规则）" },
      { de: "sitzen", pos: "Verb", zh: "坐着", example: "Sie sitzen am Fenster.", exampleZh: "她们坐在窗边。" },
      { de: "besuchen", pos: "Verb", zh: "拜访；看望", example: "Am Nachmittag besuchen sie einen Freund.", exampleZh: "下午她们去拜访一个朋友。" },
      { de: "hören", pos: "Verb", zh: "听", example: "Am Abend hört sie leise Musik.", exampleZh: "晚上她听着轻柔的音乐。" },
      { de: "haben", pos: "Verb", zh: "有", example: "Paul hat auch einen Hund.", exampleZh: "Paul 也有一只狗。", notes: "ich habe, du **hast**, er/sie **hat**" },
      { de: "gewinnen", pos: "Verb", zh: "赢", example: "Anna gewinnt das Spiel.", exampleZh: "Anna 赢了这局。" },
      { de: "lesen", pos: "Verb", zh: "读；看（书）", example: "Am Abend liest sie noch ein Buch.", exampleZh: "晚上她还看了会儿书。", notes: "du **liest**, er/sie **liest**（e → ie）" },
      { de: "schließen", pos: "Verb", zh: "关上；闭上", example: "Sie schließt die Augen.", exampleZh: "她闭上眼睛。" },
      { de: "denken", pos: "Verb", zh: "想；认为", example: "Sie denkt: Das war ein wirklich schöner Tag!", exampleZh: "她想：今天真是美好的一天！" },
      // 形容词
      { de: "blau", pos: "Adj", zh: "蓝色的", example: "Der Himmel ist blau.", exampleZh: "天空是蓝色的。" },
      { de: "weiß", pos: "Adj", zh: "白色的", example: "einen weißen Pullover", exampleZh: "一件白毛衣" },
      { de: "schwarz", pos: "Adj", zh: "黑色的", example: "schwarze Schuhe", exampleZh: "黑鞋" },
      { de: "rot", pos: "Adj", zh: "红色的", example: "mit einem roten Ball", exampleZh: "（玩）一个红球" },
      { de: "frisch", pos: "Adj", zh: "新鲜的", example: "ein frisches Brötchen", exampleZh: "一个新鲜的小面包" },
      { de: "müde", pos: "Adj", zh: "累的；困的", example: "Lisa ist müde, aber glücklich.", exampleZh: "Lisa 很累，但很开心。" },
      // 副词 / 小词
      { de: "heute", pos: "Adv", zh: "今天", example: "Heute ist Samstag.", exampleZh: "今天是星期六。" },
      { de: "zuerst", pos: "Adv", zh: "首先", example: "Zuerst geht sie ins Bad.", exampleZh: "她先去浴室。" },
      { de: "danach", pos: "Adv", zh: "然后；之后", example: "Danach putzt sie ihre Zähne.", exampleZh: "然后她刷牙。" },
      { de: "dazu", pos: "Adv", zh: "另外；配着", example: "Dazu trinkt sie eine Tasse Tee.", exampleZh: "她还配了一杯茶。" },
      { de: "später", pos: "Adv", zh: "后来；以后", example: "Später spielen sie Karten.", exampleZh: "后来她们打牌。" },
      { de: "noch", pos: "Adv", zh: "还；仍然", example: "Am Abend liest sie noch ein Buch.", exampleZh: "晚上她还看了会儿书。" },
      { de: "wirklich", pos: "Adv", zh: "真的；确实", example: "Das war ein wirklich schöner Tag!", exampleZh: "那真是美好的一天！" },
      { de: "zu", pos: "Adv", zh: "太（+ 形容词）", example: "Es ist warm, aber nicht zu heiß.", exampleZh: "天气暖和，但不太热。" },
      { de: "ein paar", pos: "Adv", zh: "几个；一些", example: "Sie kaufen ein paar Blumen.", exampleZh: "她们买了几枝花。" }
    ],
    phrases: [
      { de: "Lisa freut sich auf den Tag.", zh: "Lisa 很期待这一天。" },
      { de: "Sie steht um sieben Uhr auf.", zh: "她七点起床。" },
      { de: "Es ist warm, aber nicht zu heiß.", zh: "天气暖和，但不太热。" },
      { de: "Die Mädchen bleiben stehen.", zh: "女孩们停了下来。" },
      { de: "Sie hat viel Spaß.", zh: "她玩得很开心。" },
      { de: "Um sechs Uhr gehen die Mädchen nach Hause.", zh: "六点女孩们回家。" },
      { de: "Zu Hause macht sie sich ein warmes Abendessen.", zh: "在家她给自己做了一顿热乎的晚饭。" },
      { de: "Das war ein wirklich schöner Tag!", zh: "那真是美好的一天！" }
    ],
    grammar: [
      {
        title: "可分动词：aufstehen, anziehen",
        explanation: "有些动词前面有个“小尾巴”（auf, an …），用的时候要**拆开**：动词变位放第 2 位，小尾巴放**句末**。\n" +
          "auf|stehen → Sie **steht** um sieben Uhr **auf**.\n" +
          "an|ziehen → Sie **zieht** eine blaue Hose **an**.\n" +
          "重音落在小尾巴上：**AUF**stehen, **AN**ziehen。",
        examples: ["Sie steht um sieben Uhr auf.", "Sie zieht eine blaue Hose, einen weißen Pullover und schwarze Schuhe an."]
      },
      {
        title: "ein / eine / einen（第四格宾语）",
        explanation: "东西被吃、被买、被看到时用第四格。**只有阳性变**：ein → **einen**。\n" +
          "阳性：Sie sehen **einen** Hund. · Sie bestellen **einen** Kaffee. · Anna nimmt **einen** Apfelsaft.\n" +
          "阴性：Sie zieht **eine** Hose an.（不变）\n" +
          "中性：Sie isst **ein** Ei.（不变）\n" +
          "复习一下“问题本”里的规则：做事的用 der / ein，被做的阳性用 den / einen。",
        examples: ["Auf dem Weg sehen sie einen kleinen Hund.", "Sie isst ein Ei.", "Dazu trinkt sie eine Tasse Tee."]
      },
      {
        title: "不规则变位：e → i / ie，a(u) → ä(u)",
        explanation: "这些动词只在 **du** 和 **er/sie/es** 时元音变：\n" +
          "essen → sie **isst** · treffen → sie **trifft** · nehmen → sie **nimmt**\n" +
          "sehen → sie **sieht** · lesen → sie **liest**\n" +
          "laufen → er **läuft**\n" +
          "ich 和复数不变：ich esse, wir essen, sie（她们）essen。",
        examples: ["Sie isst Kartoffeln mit Gemüse.", "Um zehn Uhr trifft sie ihre Freundin Anna.", "Anna nimmt einen Apfelsaft.", "Er läuft schnell über die Wiese."]
      },
      {
        title: "时间：um … Uhr / am + 时段",
        explanation: "几点钟用 **um**：**um** sieben Uhr · **um** zehn Uhr\n" +
          "一天中的时段用 **am**（= an dem）：**am** Nachmittag · **am** Abend\n" +
          "时间放句首时，动词仍在第 2 位：**Um zehn Uhr trifft** sie Anna.",
        examples: ["Um zehn Uhr geht sie ins Bett.", "Am Nachmittag besuchen sie einen Freund.", "Am Abend liest sie noch ein Buch."]
      },
      {
        title: "nach Hause（回家）/ zu Hause（在家）",
        explanation: "**nach Hause** = 往家去（配 gehen 等表示移动的动词）\n**zu Hause** = 在家里（表示位置）",
        examples: ["Um sechs Uhr gehen die Mädchen nach Hause.", "Zu Hause macht sie sich ein warmes Abendessen."]
      }
    ],
    exercises: [
      // 可分动词
      { type: "cloze", q: "Sie ___ um sieben Uhr auf.", a: ["steht"], hint: "aufstehen" },
      { type: "cloze", q: "Sie zieht eine blaue Hose ___.", a: ["an"], hint: "anziehen", explain: "可分动词的小尾巴放句末" },
      { type: "order", q: "她七点起床。", a: "Sie steht um sieben Uhr auf." },
      // 不规则变位
      { type: "cloze", q: "Sie ___ ein Ei.（吃）", a: ["isst"], hint: "essen → sie" },
      { type: "cloze", q: "Um zehn Uhr ___ sie ihre Freundin Anna.", a: ["trifft"], hint: "treffen → sie" },
      { type: "cloze", q: "Anna ___ einen Apfelsaft.", a: ["nimmt"], hint: "nehmen → sie" },
      { type: "cloze", q: "Am Abend ___ sie noch ein Buch.", a: ["liest"], hint: "lesen → sie" },
      { type: "choice", q: "Der Hund ___ schnell über die Wiese.", options: ["lauft", "läuft", "laufen"], a: "läuft", explain: "laufen → er läuft（au → äu）" },
      // 第四格 ein/eine/einen（复习“格”的问题）
      { type: "cloze", q: "Auf dem Weg sehen sie ___ kleinen Hund.", a: ["einen"], hint: "Hund 是阳性 · 第四格", explain: "被看到 → 第四格；阳性 ein → einen" },
      { type: "choice", q: "Sie bestellen ___ Kaffee.", options: ["ein", "eine", "einen"], a: "einen", explain: "Kaffee 是阳性 → einen" },
      { type: "choice", q: "Sie zieht ___ blaue Hose an.", options: ["ein", "eine", "einen"], a: "eine", explain: "Hose 是阴性 → 第四格还是 eine" },
      { type: "choice", q: "Sie isst ___ Ei.", options: ["ein", "eine", "einen"], a: "ein", explain: "Ei 是中性 → 第四格还是 ein" },
      { type: "choice", q: "Sie putzt ___ Zähne.（她的）", options: ["ihr", "ihre", "Ihre"], a: "ihre", explain: "复数加 -e；小写 ihre = 她的（大写 Ihre = 您的）" },
      // 时间 / 地点
      { type: "choice", q: "___ zehn Uhr geht sie ins Bett.", options: ["Um", "Am", "Im"], a: "Um" },
      { type: "choice", q: "___ Nachmittag besuchen sie einen Freund.", options: ["Um", "Am", "Zu"], a: "Am" },
      { type: "choice", q: "Um sechs Uhr gehen die Mädchen ___.", options: ["nach Hause", "zu Hause"], a: "nach Hause", explain: "gehen 表示移动 → nach Hause" },
      { type: "choice", q: "___ macht sie sich ein warmes Abendessen.", options: ["Nach Hause", "Zu Hause"], a: "Zu Hause", explain: "在家里 → zu Hause" },
      // 词性
      { type: "choice", q: "___ Mädchen", options: ["der", "die", "das"], a: "das", explain: "-chen → das" },
      { type: "choice", q: "___ Café", options: ["der", "die", "das"], a: "das" },
      // 复习第 1 天的形容词
      { type: "cloze", q: "Lisa ist müde, aber ___.（开心）", a: ["glücklich"] },
      { type: "cloze", q: "Es ist warm, aber nicht zu ___.（热）", a: ["heiß"] },
      { type: "choice", q: "Anna gewinnt das Spiel, aber Lisa ist nicht ___.", options: ["traurig", "lustig", "teuer"], a: "traurig" },
      // 发音
      { type: "choice", q: "\"sechs\" 里的 chs 读：", options: ["[ks]", "[ç] + s", "[ʃ]"], a: "[ks]" },
      { type: "choice", q: "\"Pullover\" 里的 v 读：", options: ["[f]", "[v]"], a: "[v]", explain: "外来词；德语本族词（viel, viele）的 v 才读 [f]" },
      // 连词成句 / 翻译
      { type: "order", q: "两人一起进城。", a: "Die beiden gehen zusammen in die Stadt." },
      { type: "order", q: "狗在玩一个红球。", a: "Der Hund spielt mit einem roten Ball." },
      { type: "translate", q: "今天是星期六，天气很好。", a: "Heute ist Samstag. Das Wetter ist schön." },
      { type: "translate", q: "她喝一杯茶。", a: "Sie trinkt eine Tasse Tee." },
      { type: "translate", q: "那真是美好的一天！", a: "Das war ein wirklich schöner Tag!" }
    ]
  },
  {
    id: "2026-11-19",
    date: "2026-11-19",
    title: "sprechen · 反义词（二）· 问候语 · sein · Haben Sie Kinder?",
    topics: ["sprechen：e → i", "形容词反义词 24 组", "前缀 un- = 不", "一词多义：sicher / dünn / dick / eng", "一天里的问候语", "ab / bis + 时间", "sein 的变位", "ein Kind / keine Kinder", "课堂常用语"],
    drill: "antonyme.html",
    notes: "笔记核对：\n" +
      "• **hart**（硬的）——你已经用红笔把 hard 改成 hart，对！英语 hard，德语词尾是 t。\n" +
      "• **langweilig**（无聊的）——拼写是 lang + **w**eilig，别写成 langueilig。\n" +
      "• **lustig / witzig** 更准确是「好笑的、风趣的」；「有意思的」是 **interessant**。\n" +
      "• **nah ↔ weit** 课上这样配对没问题；书面里 nah 的标准反义词是 **fern**（远的）。\n" +
      "• **eng** = 窄、挤、（衣服）紧——你红笔写的「空间拥挤」对；**schmal** 只是「窄、细」。\n" +
      "• **müde** 和 **lustig** 前两天已经学过，这里不重复建卡，但「反义词闯关」里会一起练。\n" +
      "• sprechen 变位表全对 ✓（du sprichst，er spricht，ihr sprecht）。\n" +
      "• sein 变位表也全对 ✓（注意 ihr **seid** 是 d 结尾）。\n" +
      "\n**后两页笔记的更正：**\n" +
      "• 「是」是 **Ja**，不是 ya（第 1 天也写成过 Ya，要记住 J 读 [j]）。\n" +
      "• **Kinder** 要大写——德语所有名词首字母都大写：das Kind, die Kinder, die Zeit, die Seite。\n" +
      "• **Kursbuch** = 课本（Kurs 课程 + Buch 书），不是「阅读书」；**Arbeitsbuch** = 练习册。KB, S. 10 = 课本第 10 页（S. = Seite）。\n" +
      "• **Tut mir leid.** 句首大写；意思是「对不起 / 很遗憾」。\n" +
      "• **warten** 是动词原形「等待」。叫别人「等一下！」要说 **Warte!**（对 du）/ **Warten Sie!**（对 Sie）/ **Moment!**\n" +
      "• **Gute Nacht** 只在睡前或深夜告别时说；晚上见面打招呼用 **Guten Abend**。\n" +
      "• **Tschüs** 和 **Tschüss** 两种拼法都对。**noch mal** = noch einmal；**Mach's** = Mach es。\n" +
      "• **ganz** 在 ganz einfach 里是「完全、非常」；**doch** 表示「明明、其实」的语气。",
    pairs: [["stark","schwach"],["müde","fit"],["hart","weich"],["früh","spät"],["hell","dunkel"],["nass","trocken"],
      ["faul","fleißig"],["lustig","ernst"],["witzig","ernst"],["offen","geschlossen"],["reich","arm"],["normal","verrückt"],
      ["nah","weit"],["hoch","niedrig"],["breit","eng"],["breit","schmal"],["dünn","dick"],["interessant","langweilig"],
      ["gefährlich","sicher"],["sicher","unsicher"],["viel","wenig"],["möglich","unmöglich"],["höflich","unhöflich"],["wichtig","unwichtig"]],
    vocab: [
      { de: "stark", pos: "Adj", zh: "强壮的；（咖啡）浓的", example: "Er ist sehr stark.", exampleZh: "他很强壮。", notes: "↔ schwach · 联想英语 strong" },
      { de: "schwach", pos: "Adj", zh: "虚弱的；弱的", example: "Er ist krank und schwach.", exampleZh: "他病了，很虚弱。", notes: "↔ stark" },
      { de: "fit", pos: "Adj", zh: "精力充沛的；状态好的", example: "Ich bin nicht müde, ich bin fit!", exampleZh: "我不累，我精神得很！", notes: "↔ müde · 和英语 fit 一样" },
      { de: "hart", pos: "Adj", zh: "硬的；艰苦的", example: "Das Brot ist hart.", exampleZh: "面包很硬。", notes: "↔ weich · 英语 hard，德语词尾是 **t**" },
      { de: "weich", pos: "Adj", zh: "软的", example: "Das Bett ist weich.", exampleZh: "床很软。", notes: "↔ hart · ei 读「爱」" },
      { de: "früh", pos: "Adj", zh: "早的", example: "Es ist noch früh.", exampleZh: "还早呢。", notes: "↔ spät · ü 后面的 h 不发音，只拉长 ü" },
      { de: "spät", pos: "Adj", zh: "晚的；迟的", example: "Es ist schon spät.", exampleZh: "已经很晚了。", notes: "↔ früh · Wie spät ist es? = 几点了？" },
      { de: "hell", pos: "Adj", zh: "明亮的；（颜色）浅的", example: "Die Küche ist hell.", exampleZh: "厨房很亮。", notes: "↔ dunkel" },
      { de: "dunkel", pos: "Adj", zh: "黑暗的；（颜色）深的", example: "Am Abend ist es dunkel.", exampleZh: "晚上天黑。", notes: "↔ hell" },
      { de: "nass", pos: "Adj", zh: "湿的", example: "Die Wiese ist nass.", exampleZh: "草地是湿的。", notes: "↔ trocken · 双 s" },
      { de: "trocken", pos: "Adj", zh: "干的；干燥的", example: "Das Brot ist trocken.", exampleZh: "面包很干。", notes: "↔ nass · ck 读 [k]" },
      { de: "faul", pos: "Adj", zh: "懒惰的", example: "Der Hund ist faul.", exampleZh: "这只狗很懒。", notes: "↔ fleißig · au 读「傲」" },
      { de: "fleißig", pos: "Adj", zh: "勤奋的", example: "Lisa ist sehr fleißig.", exampleZh: "Lisa 很勤奋。", notes: "↔ faul · 词尾 -ig 读「希」[ɪç]" },
      { de: "witzig", pos: "Adj", zh: "风趣的；好笑的", example: "Paul ist sehr witzig.", exampleZh: "Paul 很风趣。", notes: "≈ lustig ↔ ernst · tz 读 [ts]" },
      { de: "ernst", pos: "Adj", zh: "严肃的；认真的", example: "Warum bist du so ernst?", exampleZh: "你为什么这么严肃？", notes: "↔ lustig / witzig" },
      { de: "offen", pos: "Adj", zh: "开着的；打开的", example: "Das Fenster ist offen.", exampleZh: "窗户开着。", notes: "↔ geschlossen · 联想英语 open" },
      { de: "geschlossen", pos: "Adj", zh: "关着的；关闭的", example: "Das Café ist geschlossen.", exampleZh: "咖啡馆关门了。", notes: "↔ offen · 来自 schließen（关上）" },
      { de: "reich", pos: "Adj", zh: "富有的", example: "Er ist reich.", exampleZh: "他很有钱。", notes: "↔ arm · 联想英语 rich" },
      { de: "arm", pos: "Adj", zh: "贫穷的", example: "Er ist nicht arm.", exampleZh: "他不穷。", notes: "↔ reich · 大写的 der Arm 是「胳膊」" },
      { de: "normal", pos: "Adj", zh: "正常的；普通的", example: "Das ist ganz normal.", exampleZh: "这很正常。", notes: "↔ verrückt" },
      { de: "verrückt", pos: "Adj", zh: "疯狂的；发疯的", example: "Du bist verrückt!", exampleZh: "你疯了！", notes: "↔ normal" },
      { de: "nah", pos: "Adj", zh: "近的", example: "Das Café ist ganz nah.", exampleZh: "咖啡馆很近。", notes: "↔ weit（书面也说 fern）· 联想英语 near" },
      { de: "weit", pos: "Adj", zh: "远的；宽松的", example: "Ist es weit? – Nein, nicht weit.", exampleZh: "远吗？– 不远。", notes: "↔ nah" },
      { de: "hoch", pos: "Adj", zh: "高的", example: "Der Baum ist hoch.", exampleZh: "这棵树很高。", notes: "↔ niedrig · 放在名词前要去掉 c：ein **hoher** Baum" },
      { de: "niedrig", pos: "Adj", zh: "低的；矮的（物体）", example: "Der Tisch ist niedrig.", exampleZh: "桌子很矮。", notes: "↔ hoch · 人矮用 klein" },
      { de: "breit", pos: "Adj", zh: "宽的", example: "Das Bett ist breit.", exampleZh: "床很宽。", notes: "↔ eng / schmal · 联想英语 broad" },
      { de: "eng", pos: "Adj", zh: "窄的；拥挤的；（衣服）紧的", example: "Die Hose ist zu eng.", exampleZh: "裤子太紧了。", notes: "↔ breit / weit" },
      { de: "schmal", pos: "Adj", zh: "窄的；细长的", example: "Der Weg ist schmal.", exampleZh: "这条路很窄。", notes: "↔ breit" },
      { de: "dünn", pos: "Adj", zh: "薄的；瘦的", example: "Das Buch ist dünn.", exampleZh: "这本书很薄。", notes: "↔ dick · 联想英语 thin" },
      { de: "dick", pos: "Adj", zh: "厚的；胖的", example: "Das Buch ist dick.", exampleZh: "这本书很厚。", notes: "↔ dünn · 联想英语 thick" },
      { de: "interessant", pos: "Adj", zh: "有意思的；有趣的", example: "Das Buch ist sehr interessant.", exampleZh: "这本书很有意思。", notes: "↔ langweilig · 重音在后：inte-res-SANT" },
      { de: "langweilig", pos: "Adj", zh: "无聊的", example: "Das Spiel ist langweilig.", exampleZh: "这个游戏很无聊。", notes: "↔ interessant · lang（长）+ Weile（一段时间）→「时间好长」= 无聊" },
      { de: "gefährlich", pos: "Adj", zh: "危险的", example: "Der Hund ist gefährlich.", exampleZh: "这只狗很危险。", notes: "↔ sicher · ä 后的 h 不发音" },
      { de: "sicher", pos: "Adj", zh: "安全的；确定的", example: "Bist du sicher?", exampleZh: "你确定吗？", notes: "↔ gefährlich（安全）/ unsicher（确定）" },
      { de: "unsicher", pos: "Adj", zh: "不安全的；不确定的", example: "Ich bin unsicher.", exampleZh: "我不确定。", notes: "un- = 不" },
      { de: "viel", pos: "Adj", zh: "多的", example: "Sie hat viel Spaß.", exampleZh: "她玩得很开心。", notes: "↔ wenig · v 读 [f]：「菲尔」" },
      { de: "wenig", pos: "Adj", zh: "少的", example: "Ich spreche wenig Deutsch.", exampleZh: "我德语说得很少。", notes: "↔ viel" },
      { de: "möglich", pos: "Adj", zh: "可能的", example: "Das ist möglich.", exampleZh: "这有可能。", notes: "↔ unmöglich" },
      { de: "unmöglich", pos: "Adj", zh: "不可能的", example: "Das ist unmöglich!", exampleZh: "这不可能！", notes: "un- = 不" },
      { de: "höflich", pos: "Adj", zh: "有礼貌的", example: "Anna ist sehr höflich.", exampleZh: "Anna 很有礼貌。", notes: "↔ unhöflich" },
      { de: "unhöflich", pos: "Adj", zh: "没礼貌的", example: "Das ist unhöflich.", exampleZh: "这样很没礼貌。", notes: "un- = 不" },
      { de: "wichtig", pos: "Adj", zh: "重要的", example: "Deutsch ist wichtig.", exampleZh: "德语很重要。", notes: "↔ unwichtig" },
      { de: "unwichtig", pos: "Adj", zh: "不重要的", example: "Das ist unwichtig.", exampleZh: "这不重要。", notes: "un- = 不" },
      // —— 问候语 / 时间 ——
      { de: "Morgen", gender: "m", plural: "-", zh: "早晨；上午", example: "Guten Morgen!", exampleZh: "早上好！", notes: "小写 morgen = 明天" },
      { de: "Nacht", gender: "f", plural: "Nächte", zh: "夜晚", example: "Gute Nacht!", exampleZh: "晚安！", notes: "阴性 → Gut**e** Nacht" },
      { de: "ab", pos: "Präp", zh: "从……起（+ 时间）", example: "Ab elf Uhr sagt man „Guten Tag“.", exampleZh: "从十一点起说 Guten Tag。" },
      { de: "bis", pos: "Präp", zh: "到……为止（+ 时间）", example: "Das Café ist bis sechs Uhr offen.", exampleZh: "咖啡馆开到六点。", notes: "Bis morgen! = 明天见！" },
      // —— 家庭 / sein ——
      { de: "sein", pos: "Verb", zh: "是；在", example: "Ich bin müde.", exampleZh: "我累了。", notes: "ich bin, du bist, er ist, wir sind, ihr seid, Sie sind" },
      { de: "Kind", gender: "n", plural: "-er", zh: "孩子", example: "Ich habe ein Kind.", exampleZh: "我有一个孩子。", notes: "复数 Kinder" },
      { de: "schwanger", pos: "Adj", zh: "怀孕的", example: "Nein, aber ich bin schwanger.", exampleZh: "没有，不过我怀孕了。" },
      { de: "kein", pos: "Artikel", zh: "没有；不是一个（否定名词）", example: "Ich habe keine Kinder.", exampleZh: "我没有孩子。", notes: "否定**名词**用 kein；否定形容词/动词用 nicht" },
      { de: "Zeit", gender: "f", plural: "-en", zh: "时间", example: "Tut mir leid, ich habe keine Zeit.", exampleZh: "对不起，我没时间。" },
      // —— 课堂 ——
      { de: "Kursbuch", gender: "n", plural: "Kursbücher", zh: "课本（KB）", example: "Kursbuch, Seite zehn.", exampleZh: "课本第 10 页。", notes: "Kurs（课程）+ Buch（书）" },
      { de: "Arbeitsbuch", gender: "n", plural: "Arbeitsbücher", zh: "练习册（AB）", notes: "Arbeit（工作）+ s + Buch" },
      { de: "Seite", gender: "f", plural: "-n", zh: "页", example: "Seite zehn", exampleZh: "第 10 页", notes: "缩写 S.：KB, S. 10" },
      // —— 小词 ——
      { de: "ja", pos: "Partikel", zh: "是；对", example: "Ja, ich habe ein Kind.", exampleZh: "是的，我有一个孩子。", notes: "拼写是 J，不是 Y" },
      { de: "nein", pos: "Partikel", zh: "不；不是", example: "Nein, ich habe keine Kinder.", exampleZh: "不，我没有孩子。" },
      { de: "bitte", pos: "Partikel", zh: "请；不客气", example: "Noch mal, bitte!", exampleZh: "请再来一次！", notes: "Danke! – Bitte! = 谢谢！– 不客气！" },
      { de: "doch", pos: "Partikel", zh: "其实；明明（加强语气）", example: "Das ist doch ganz einfach!", exampleZh: "这其实很简单嘛！" },
      { de: "ganz", pos: "Adv", zh: "完全；非常", example: "Das ist ganz einfach.", exampleZh: "这非常简单。" },
      { de: "sehr", pos: "Adv", zh: "很；非常", example: "Das ist sehr einfach.", exampleZh: "这很简单。" },
      { de: "oder", pos: "Konj", zh: "或者；还是", example: "Tee oder Kaffee?", exampleZh: "茶还是咖啡？" },
      { de: "dann", pos: "Adv", zh: "然后；那么", example: "Zuerst ich, dann du.", exampleZh: "先我，然后你。" },
      { de: "jetzt", pos: "Adv", zh: "现在", example: "Jetzt aber du!", exampleZh: "现在轮到你了！" },
      { de: "hier", pos: "Adv", zh: "这里", example: "Hier ist es sicher.", exampleZh: "这里很安全。" },
      { de: "also", pos: "Adv", zh: "那么；所以", example: "Also, noch mal!", exampleZh: "那么，再来一次！", notes: "≈ so（这样、那么）· 不是英语的 also（也）！" },
      { de: "super", pos: "Adj", zh: "太棒了；超级", example: "Super!", exampleZh: "太棒了！" },
      { de: "warten", pos: "Verb", zh: "等；等待", example: "Warte mal!", exampleZh: "等一下！", notes: "du wartest, er wartet · 对 Sie：Warten Sie!" },
      { de: "Tschüss", pos: "Gruß", zh: "再见（非正式）", example: "Tschüss, Anna!", exampleZh: "拜拜，Anna！", notes: "也可写 Tschüs · 正式：Auf Wiedersehen" }
    ],
    phrases: [
      { de: "Sprichst du Deutsch?", zh: "你会说德语吗？" },
      { de: "Wie spät ist es?", zh: "几点了？" },
      { de: "Bist du sicher?", zh: "你确定吗？" },
      { de: "Das ist unmöglich!", zh: "这不可能！" },
      // 问候
      { de: "Guten Morgen!", zh: "早上好！（到 11 点左右）" },
      { de: "Guten Tag!", zh: "你好 / 日安！（11 点到 17 点左右）" },
      { de: "Guten Abend!", zh: "晚上好！（17 点以后）" },
      { de: "Gute Nacht!", zh: "晚安！（睡前告别）" },
      { de: "Auf Wiedersehen!", zh: "再见！（正式）" },
      // 孩子
      { de: "Haben Sie Kinder?", zh: "您有孩子吗？" },
      { de: "Ja, ich habe ein Kind.", zh: "是的，我有一个孩子。" },
      { de: "Ja, ich habe zwei Kinder.", zh: "是的，我有两个孩子。" },
      { de: "Nein, ich habe keine Kinder.", zh: "不，我没有孩子。" },
      { de: "Nein, aber ich bin schwanger.", zh: "没有，不过我怀孕了。" },
      // 课堂常用语
      { de: "Das ist doch ganz einfach!", zh: "这其实很简单嘛！" },
      { de: "Tut mir leid.", zh: "对不起。/ 很遗憾。" },
      { de: "Na, los!", zh: "来吧，开始吧！" },
      { de: "Na gut.", zh: "好吧。" },
      { de: "Noch mal!", zh: "再来一次！" },
      { de: "Keine Zeit!", zh: "没时间！" },
      { de: "Jetzt aber du!", zh: "现在轮到你了！" },
      { de: "Ach komm! Mach's richtig!", zh: "哎呀，来嘛！做对！" },
      { de: "Du zuerst!", zh: "你先来！" },
      { de: "Moment, bitte!", zh: "请稍等！" }
    ],
    grammar: [
      {
        title: "sprechen 的变位（e → i）",
        explanation: "ich sprech**e** · du spr**i**ch**st** · er/sie/es spr**i**ch**t**\nwir sprech**en** · ihr sprech**t** · Sie/sie sprech**en**\n只有 **du** 和 **er/sie/es** 把 e 变成 **i**，其他人称不变。\n同一类：essen → du **isst** · nehmen → du **nimmst** · treffen → du **triffst**",
        examples: ["Ich spreche Chinesisch.", "Sprichst du Deutsch?", "Er spricht sehr langsam.", "Ihr sprecht gut Deutsch."]
      },
      {
        title: "前缀 un- = 不",
        explanation: "形容词前加 **un-** 就变成反义：\nsicher → **un**sicher · möglich → **un**möglich · höflich → **un**höflich · wichtig → **un**wichtig\n⚠ 不是每个词都能加：「不好」是 schlecht，不是 ungut。",
        examples: ["Das ist möglich. – Nein, das ist unmöglich!", "Das ist wichtig. – Nein, das ist unwichtig."]
      },
      {
        title: "一个词，几个意思",
        explanation: "**sicher**：安全的（↔ gefährlich）/ 确定的（↔ unsicher）\n**dünn**：薄的 / 瘦的　**dick**：厚的 / 胖的\n**eng**：窄的 / 挤的 / 紧的　**schmal**：窄的、细的\n**lustig / witzig** = 好笑、风趣；**interessant** = 有意思",
        examples: ["Hier ist es sicher.", "Bist du sicher?", "Die Hose ist zu eng."]
      },
      {
        title: "一天里的问候语 · ab / bis",
        explanation: "**Guten Morgen!** —— 早上，大约**到** 11 点（**bis** elf Uhr）\n**Guten Tag!** —— 大约 11 点到 17 点\n**Guten Abend!** —— 大约**从** 17 点起（**ab** siebzehn Uhr）\n**Gute Nacht!** —— 只在睡前 / 深夜告别时说\n为什么是 Gut**en** 和 Gut**e**？Morgen、Tag、Abend 是阳性（der），Nacht 是阴性（die）。\n**ab** + 时间 = 从……起 · **bis** + 时间 = 到……为止",
        examples: ["Guten Morgen!", "Guten Tag!", "Guten Abend!", "Gute Nacht!", "Das Café ist ab acht Uhr offen.", "Bis morgen!"]
      },
      {
        title: "sein 的变位（是）",
        explanation: "ich **bin** · du **bist** · er/sie/es **ist**\nwir **sind** · ihr **seid** · Sie/sie **sind**\n完全不规则，要背下来。⚠ ihr **seid**（d 结尾）",
        examples: ["Ich bin nett.", "Du bist klug.", "Er ist gesund.", "Wir sind glücklich.", "Ihr seid schnell.", "Sie sind jung."]
      },
      {
        title: "ein Kind / keine Kinder · kein 和 nicht",
        explanation: "一个孩子：ich habe **ein** Kind（das Kind → 第四格还是 ein）\n两个以上：zwei, drei, vier Kind**er**（复数 -er）\n没有：ich habe **keine** Kinder\n**否定名词用 kein**：keine Kinder · keine Zeit\n**否定形容词 / 动词用 nicht**：ich bin **nicht** verheiratet",
        examples: ["Haben Sie Kinder?", "Ja, ich habe ein Kind.", "Nein, ich habe keine Kinder.", "Ich habe keine Zeit."]
      }
    ],
    exercises: [
      // sprechen 变位（你之前 "Du ___ sehr gut Deutsch!" 错了 3 次，这里多练）
      { type: "cloze", q: "Du ___ sehr schnell.（说）", a: ["sprichst"], hint: "sprechen → du", explain: "du：e 变 i，再加 -st → sprichst" },
      { type: "cloze", q: "Er ___ Deutsch und Englisch.", a: ["spricht"], hint: "sprechen → er", explain: "er/sie/es：e 变 i，再加 -t → spricht" },
      { type: "cloze", q: "Ihr ___ gut Deutsch!", a: ["sprecht"], hint: "sprechen → ihr", explain: "ihr 不变音：sprecht" },
      { type: "cloze", q: "Wir ___ Chinesisch.", a: ["sprechen"], hint: "sprechen → wir" },
      { type: "choice", q: "___ du Deutsch?", options: ["Sprechst", "Sprichst", "Spricht"], a: "Sprichst" },
      // 反义词
      { type: "choice", q: "stark ↔ ?", options: ["schwach", "schwer", "schnell"], a: "schwach" },
      { type: "choice", q: "faul ↔ ?", options: ["freundlich", "fleißig", "früh"], a: "fleißig" },
      { type: "choice", q: "nass ↔ ?", options: ["traurig", "teuer", "trocken"], a: "trocken" },
      { type: "choice", q: "hoch ↔ ?", options: ["niedrig", "nett", "nah"], a: "niedrig" },
      { type: "choice", q: "dünn ↔ ?", options: ["dumm", "dick", "dunkel"], a: "dick" },
      { type: "choice", q: "offen ↔ ?", options: ["getrennt", "geschieden", "geschlossen"], a: "geschlossen", explain: "getrennt（分居）、geschieden（离婚）是第 1 天的词" },
      { type: "choice", q: "viel ↔ ?", options: ["weit", "wenig", "wichtig"], a: "wenig" },
      { type: "cloze", q: "Ich bin nicht müde, ich bin ___!", a: ["fit"] },
      { type: "cloze", q: "Das Brot ist nicht weich, es ist ___.", a: ["hart"], explain: "注意词尾是 t，不是英语的 d" },
      { type: "cloze", q: "Das Buch ist nicht interessant, es ist ___.", a: ["langweilig"], explain: "lang + weilig" },
      { type: "cloze", q: "Es ist nicht früh, es ist ___.", a: ["spät"] },
      { type: "cloze", q: "Das ist nicht möglich, das ist ___!", a: ["unmöglich"] },
      { type: "cloze", q: "Die Küche ist nicht dunkel, sie ist ___.", a: ["hell"] },
      // 复习前几天的薄弱词：langsam、ledig
      { type: "choice", q: "Er spricht sehr ___.（慢）", options: ["lang", "langsam", "leise"], a: "langsam", explain: "langsam = 慢；lang = 长" },
      { type: "choice", q: "Sind Sie verheiratet? – Nein, ich bin ___.", options: ["leer", "ledig", "leicht"], a: "ledig" },
      // 连词成句 / 翻译
      { type: "order", q: "他说得很慢。", a: "Er spricht sehr langsam." },
      { type: "order", q: "咖啡馆关门了。", a: "Das Café ist geschlossen." },
      { type: "order", q: "这本书很有意思。", a: "Das Buch ist sehr interessant." },
      { type: "translate", q: "你会说德语吗？", a: "Sprichst du Deutsch?" },
      { type: "translate", q: "我不累，我精神得很！", a: "Ich bin nicht müde, ich bin fit!" },
      { type: "translate", q: "德语很重要。", a: "Deutsch ist wichtig." },
      // —— 问候语 ——
      { type: "choice", q: "早上 8 点见到老师，你说：", options: ["Guten Morgen!", "Guten Abend!", "Gute Nacht!"], a: "Guten Morgen!" },
      { type: "choice", q: "晚上 19 点在咖啡馆见到朋友，你说：", options: ["Guten Tag!", "Guten Abend!", "Gute Nacht!"], a: "Guten Abend!", explain: "见面打招呼用 Guten Abend；Gute Nacht 只用于睡前告别" },
      { type: "choice", q: "___ Nacht!", options: ["Guten", "Gute", "Gut"], a: "Gute", explain: "Nacht 是阴性 → Gute；Morgen / Tag / Abend 是阳性 → Guten" },
      { type: "cloze", q: "Das Café ist ___ acht Uhr offen.（从……起）", a: ["ab"] },
      { type: "cloze", q: "Das Café ist ___ sechs Uhr offen.（到……为止）", a: ["bis"] },
      // —— sein ——
      { type: "cloze", q: "Du ___ klug.", a: ["bist"], hint: "sein → du" },
      { type: "cloze", q: "Ihr ___ schnell.", a: ["seid"], hint: "sein → ihr", explain: "ihr seid（d 结尾）" },
      { type: "cloze", q: "Er ___ gesund.", a: ["ist"], hint: "sein → er" },
      { type: "choice", q: "Wir ___ glücklich.", options: ["sind", "seid", "ist"], a: "sind" },
      // —— Kinder / kein ——
      { type: "cloze", q: "Ja, ich habe zwei ___.（孩子）", a: ["Kinder"], explain: "名词大写；Kind 复数 Kinder" },
      { type: "cloze", q: "Nein, ich habe ___ Kinder.", a: ["keine"] },
      { type: "choice", q: "Tut mir leid, ich habe ___ Zeit.", options: ["nicht", "keine", "kein"], a: "keine", explain: "否定名词用 kein；Zeit 是阴性 → keine" },
      { type: "choice", q: "Ich bin ___ verheiratet.", options: ["nicht", "keine", "kein"], a: "nicht", explain: "否定形容词用 nicht" },
      { type: "order", q: "您有孩子吗？", a: "Haben Sie Kinder?" },
      { type: "order", q: "不，我没有孩子。", a: "Nein, ich habe keine Kinder." },
      { type: "order", q: "这其实很简单嘛！", a: "Das ist doch ganz einfach!" },
      // —— 课堂常用语 ——
      { type: "choice", q: "老师说「再来一次！」：", options: ["Na gut!", "Noch mal!", "Na, los!"], a: "Noch mal!" },
      { type: "choice", q: "Danke! – ___!（不客气）", options: ["Bitte", "Super", "Also"], a: "Bitte" },
      { type: "translate", q: "对不起，我没时间。", a: "Tut mir leid, ich habe keine Zeit." },
      { type: "translate", q: "现在轮到你了！", a: "Jetzt aber du!" },
      { type: "translate", q: "茶还是咖啡？", a: "Tee oder Kaffee?" }
    ]
  },
  {
    id: "2026-11-21",
    date: "2026-11-21",
    title: "名词词性与复数 · 国家和城市 · Wer? · Herr / Frau · 不规则动词总复习",
    topics: ["名词 + 词性 + 复数", "复合名词看最后一个词", "das Land / die Stadt", "Wer sind Sie? / Wer ist das?", "疑问词总复习", "Herr / Frau + 姓", "不规则动词总复习"],
    notes: "笔记核对：\n" +
      "• **Tablette** 其实有单数：die Tablette，复数 die Tabletten。只是平常吃药多说复数，所以容易以为「只有复数」。吃药用动词 **nehmen**：Ich nehme eine Tablette.\n" +
      "• **Jacke**：你已经把 Yake 改成 Jacke，对 ✓。德语的 J 读 [j]（像「耶」），跟 ja 一样。\n" +
      "• **Italien**（意大利）——笔记写成了 Italian，那是英语拼法。\n" +
      "• **Regal** 是「架子、书架」（开放的）；带门的「柜子」是 **der Schrank**。\n" +
      "• **Lampe** 是一般的「灯」；「台灯」准确说是 Schreibtischlampe。\n" +
      "• 名词一律大写：**Lampe**、**Kugelschreiber**（笔记里写成小写了）。Kugelschreiber 拼写是 Kugel + schreiber。\n" +
      "• **Handy** 是德国特有说法，英语里并不这么叫手机。\n" +
      "• **Stadt / Städte**、**Flasche**、**Tasse**、**Tee**、**Apfel** 前几天已经学过，不重复建卡，但今天的练习里会一起练。\n" +
      "• 你问的「不规则动词」见语法「不规则动词总复习」：把学过的 10 个不规则动词放在一张表里，练习里也多出了这些题。\n" +
      "\n**第 4 张笔记的更正：**\n" +
      "• sehen / geben / nehmen / lesen / essen 五张变位表全对 ✓（ihr seht, gebt, nehmt, lest, esst）。\n" +
      "• **schreiben**（写）——笔记写成了 schreiten，那是另一个词（迈步走），别混。\n" +
      "• **das Verb**（动词）要大写；Verb、Adjektiv、Nomen 都是中性 das。\n" +
      "• **hässlich**：现在拼写用 ss，häßlich 是旧拼法（第 1 天也提过）。\n" +
      "• **der Tisch**：你把 das 改成 der，改得对 ✓。\n" +
      "• **Schere** 和 **Pullover / Pulli** 要大写（名词）。\n" +
      "• 「90% die」：**-e 结尾的名词大约 90% 是 die**（Schere, Tasche, Jacke, Lampe, Flasche, Tasse …）。例外要单独记：der Käse, der Name, das Auge。\n" +
      "• **usw.** = und so weiter（等等），写的时候带点。\n" +
      "• **Heft** = 本子、练习本；**Buch**、**Pullover** 前几天学过，不重复建卡。",
    vocab: [
      // —— 物品 ——
      { de: "Tablette", gender: "f", plural: "-n", zh: "药片", example: "Ich nehme eine Tablette.", exampleZh: "我吃一片药。", notes: "常用复数 Tabletten · 吃药用 nehmen" },
      { de: "Regal", gender: "n", plural: "-e", zh: "架子；书架", example: "Das Regal ist hoch.", exampleZh: "这个架子很高。", notes: "带门的柜子是 der Schrank" },
      { de: "Auto", gender: "n", plural: "-s", zh: "汽车", example: "Das Auto ist neu.", exampleZh: "这辆车是新的。" },
      { de: "Handy", gender: "n", plural: "-s", zh: "手机", example: "Hast du ein Handy?", exampleZh: "你有手机吗？", notes: "德国特有说法 · 外来词复数多为 -s" },
      { de: "Kugelschreiber", gender: "m", plural: "-", zh: "圆珠笔", example: "Ich habe keinen Kugelschreiber.", exampleZh: "我没有圆珠笔。", notes: "口语叫 Kuli · Kugel（球）+ Schreiber（写的东西）" },
      { de: "Kuli", gender: "m", plural: "-s", zh: "圆珠笔（口语）", example: "Hast du einen Kuli?", exampleZh: "你有圆珠笔吗？", notes: "= Kugelschreiber" },
      { de: "Jacke", gender: "f", plural: "-n", zh: "夹克；外套", example: "Die Jacke ist warm.", exampleZh: "这件外套很暖和。", notes: "J 读 [j]，不是 Y" },
      { de: "Kinderwagen", gender: "m", plural: "-", zh: "婴儿车", example: "Der Kinderwagen ist neu.", exampleZh: "婴儿车是新的。", notes: "Kinder + **der** Wagen（车）→ der Kinderwagen" },
      { de: "Lampe", gender: "f", plural: "-n", zh: "灯；台灯", example: "Die Lampe ist hell.", exampleZh: "这盏灯很亮。" },
      // —— 国家 / 城市 ——
      { de: "Land", gender: "n", plural: "Länder", zh: "国家；乡村", example: "Deutschland ist ein Land.", exampleZh: "德国是一个国家。", notes: "复数变音：Länder" },
      { de: "Deutschland", pos: "国家", zh: "德国", example: "Ich wohne in Deutschland.", exampleZh: "我住在德国。", notes: "大多数国家名不加冠词" },
      { de: "Spanien", pos: "国家", zh: "西班牙", example: "Sie kommt aus Spanien.", exampleZh: "她来自西班牙。", notes: "Spanisch = 西班牙语" },
      { de: "Italien", pos: "国家", zh: "意大利", example: "Er kommt aus Italien.", exampleZh: "他来自意大利。", notes: "拼写 Italien，不是英语 Italian" },
      { de: "München", pos: "城市", zh: "慕尼黑", example: "München ist eine Stadt in Deutschland.", exampleZh: "慕尼黑是德国的一个城市。" },
      // —— 人 ——
      { de: "Herr", gender: "m", plural: "-en", zh: "先生", example: "Guten Tag, Herr Müller!", exampleZh: "您好，Müller 先生！", notes: "Herr + 姓（不加名字）" },
      { de: "Frau", gender: "f", plural: "-en", zh: "女士；妻子；女人", example: "Guten Tag, Frau Schmidt!", exampleZh: "您好，Schmidt 女士！", notes: "Frau + 姓" },
      // —— 疑问词 ——
      { de: "wer", pos: "疑问词", zh: "谁", example: "Wer ist das?", exampleZh: "这是谁？" },
      { de: "was", pos: "疑问词", zh: "什么", example: "Was ist das? – Das ist ein Handy.", exampleZh: "这是什么？– 这是一部手机。" },
      { de: "wie", pos: "疑问词", zh: "怎样；如何", example: "Wie heißen Sie?", exampleZh: "您叫什么名字？" },
      { de: "wo", pos: "疑问词", zh: "在哪里", example: "Wo wohnen Sie?", exampleZh: "您住在哪里？" },
      { de: "woher", pos: "疑问词", zh: "从哪里", example: "Woher kommen Sie?", exampleZh: "您来自哪里？" },
      { de: "welche", pos: "疑问词", zh: "哪些；哪个", example: "Welche Sprachen sprechen Sie?", exampleZh: "您会说哪些语言？" },
      { de: "das", pos: "代词", zh: "这；这个（指东西或人）", example: "Wer ist das? – Das ist Frau Müller.", exampleZh: "这是谁？– 这是 Müller 女士。", notes: "Das ist … = 这是……" },
      // —— 第 4 张笔记 ——
      { de: "geben", pos: "Verb", zh: "给", example: "Gibst du mir den Kuli?", exampleZh: "你把圆珠笔给我好吗？", notes: "du **gibst**, er **gibt**（e → i）· ihr gebt" },
      { de: "schreiben", pos: "Verb", zh: "写", example: "Ich schreibe mit einem Bleistift.", exampleZh: "我用铅笔写字。", notes: "不是 schreiten · 规则变位：du schreibst, er schreibt" },
      { de: "immer", pos: "Adv", zh: "总是", example: "Er ist immer müde.", exampleZh: "他总是很累。", notes: "↔ nie" },
      { de: "nie", pos: "Adv", zh: "从不", example: "Sie ist nie müde.", exampleZh: "她从来不累。", notes: "↔ immer" },
      { de: "Mann", gender: "m", plural: "Männer", zh: "男人；丈夫", example: "Wer ist der Mann? – Das ist Herr Müller.", exampleZh: "那个男人是谁？– 那是 Müller 先生。", notes: "mein Mann = 我丈夫" },
      { de: "Verb", gender: "n", plural: "-en", zh: "动词", example: "Schreiben ist ein Verb.", exampleZh: "schreiben 是动词。", notes: "问：Was macht man?（做什么）" },
      { de: "Adjektiv", gender: "n", plural: "-e", zh: "形容词", example: "Groß ist ein Adjektiv.", exampleZh: "groß 是形容词。", notes: "问：Wie ist etwas?（某物怎么样）" },
      { de: "Nomen", gender: "n", plural: "-", zh: "名词", example: "Tisch ist ein Nomen.", exampleZh: "Tisch 是名词。", notes: "问：Was ist das? / Wer ist das? · 名词首字母大写" },
      { de: "Satz", gender: "m", plural: "Sätze", zh: "句子", example: "Das Verb steht im Satz auf Position zwei.", exampleZh: "动词在句子里处于第二位。", notes: "Position im Satz = 在句中的位置" },
      { de: "Bleistift", gender: "m", plural: "-e", zh: "铅笔", example: "Ich schreibe mit einem Bleistift.", exampleZh: "我用铅笔写字。" },
      { de: "Bus", gender: "m", plural: "Busse", zh: "公交车", example: "Der Bus ist voll.", exampleZh: "公交车很满。", notes: "复数双 s：Busse" },
      { de: "Fahrrad", gender: "n", plural: "Fahrräder", zh: "自行车", example: "Das Fahrrad ist neu.", exampleZh: "这辆自行车是新的。", notes: "Fahr（行驶）+ das Rad（轮子）" },
      { de: "Schere", gender: "f", plural: "-n", zh: "剪刀", example: "Hast du eine Schere?", exampleZh: "你有剪刀吗？", notes: "-e 结尾 → 大多是 die" },
      { de: "Pulli", gender: "m", plural: "-s", zh: "毛衣（口语）", example: "Der Pulli ist warm.", exampleZh: "这件毛衣很暖和。", notes: "= der Pullover" },
      { de: "Zug", gender: "m", plural: "Züge", zh: "火车", example: "Der Zug ist schnell.", exampleZh: "火车很快。" },
      { de: "Heft", gender: "n", plural: "-e", zh: "本子；练习本", example: "Ich schreibe ins Heft.", exampleZh: "我写在本子上。" },
      { de: "Tasche", gender: "f", plural: "-n", zh: "包；口袋", example: "Die Tasche ist schwer.", exampleZh: "这个包很重。", notes: "-e 结尾 → die" },
      { de: "und so weiter", pos: "缩写 usw.", zh: "等等", example: "Ich habe einen Kuli, ein Heft und so weiter.", exampleZh: "我有一支圆珠笔、一个本子等等。", notes: "缩写 usw." }
    ],
    phrases: [
      { de: "Wer sind Sie?", zh: "您是谁？" },
      { de: "Wer bist du?", zh: "你是谁？" },
      { de: "Wer ist das? – Das ist Herr Müller.", zh: "这是谁？– 这是 Müller 先生。" },
      { de: "Was ist das? – Das ist ein Kuli.", zh: "这是什么？– 这是一支圆珠笔。" },
      { de: "Berlin, München und Hanau sind Städte.", zh: "柏林、慕尼黑和哈瑙是城市。" },
      { de: "Deutschland, Spanien und Italien sind Länder.", zh: "德国、西班牙和意大利是国家。" }
    ],
    grammar: [
      {
        title: "名词：词性和复数一起记",
        explanation: "每个名词都要连 **der / die / das** 和**复数**一起背。今天的几种复数：\n" +
          "**-n / -en**：die Tablette → Tablette**n** · die Jacke → Jacke**n** · die Lampe → Lampe**n** · die Frau → Frau**en**\n" +
          "**-s**（外来词）：das Auto → Auto**s** · das Handy → Handy**s** · der Kuli → Kuli**s**\n" +
          "**-e**：das Regal → Regal**e**\n" +
          "**不变**（-er / -en 结尾的阳性常这样）：der Kugelschreiber → die Kugelschreiber · der Kinderwagen → die Kinderwagen\n" +
          "**变音 + 词尾**：das Land → L**ä**nd**er** · die Stadt → St**ä**dt**e**\n" +
          "复数的冠词永远是 **die**。\n" +
          "**复合名词看最后一个词**：Kinder + **der** Wagen → **der** Kinderwagen；Kurs + **das** Buch → **das** Kursbuch。",
        examples: ["die Tablette – die Tabletten", "das Auto – die Autos", "das Land – die Länder", "die Stadt – die Städte", "der Kinderwagen"]
      },
      {
        title: "国家和城市",
        explanation: "**das Land / die Länder**（国家）：Deutschland, Spanien, Italien\n" +
          "**die Stadt / die Städte**（城市）：Berlin, München, Hanau, London\n" +
          "大多数国家名和所有城市名**不加冠词**：Ich wohne in Deutschland.\n" +
          "**aus** + 国家/城市 = 来自：Ich komme **aus** China.\n" +
          "**in** + 国家/城市 = 在：Ich wohne **in** Aachen.",
        examples: ["Ich komme aus China.", "Ich wohne in Deutschland.", "München ist eine Stadt in Deutschland.", "Italien ist ein Land."]
      },
      {
        title: "Wer? 谁 · 疑问词总复习",
        explanation: "**Wer** sind Sie?（您是谁）· **Wer** bist du?（你是谁）· **Wer** ist das?（这是谁）\n" +
          "回答：**Das ist** Frau Müller. / Ich bin …\n" +
          "**wer** 问人，**was** 问东西：Was ist das? – Das ist ein Handy.\n" +
          "**wie** 怎样 · **wo** 在哪里 · **woher** 从哪里 · **welche** 哪些\n" +
          "W-问句：疑问词 + **动词（第 2 位）** + 主语。动词要跟主语变位：Wer **bist** du? / Wer **sind** Sie?",
        examples: ["Wer sind Sie?", "Wer bist du?", "Wer ist das? – Das ist Herr Müller.", "Was ist das? – Das ist ein Kuli.", "Woher kommen Sie?", "Wo wohnst du?"]
      },
      {
        title: "Herr / Frau + 姓",
        explanation: "正式场合称呼人：**Herr** + 姓（先生）· **Frau** + 姓（女士）\n" +
          "只加**姓**，不加名字：Herr Müller ✓ · Herr Thomas ✗\n" +
          "这样称呼的人，要用 **Sie**（您）说话：Frau Schmidt, woher **kommen Sie**?\n" +
          "Frau 还有「妻子」「女人」的意思：meine Frau = 我的妻子。",
        examples: ["Guten Tag, Herr Müller!", "Guten Morgen, Frau Schmidt!", "Frau Schmidt, woher kommen Sie?"]
      },
      {
        title: "不规则动词总复习",
        explanation: "**只有 du 和 er/sie/es 变**，ich 和复数（wir / ihr / Sie）照常：\n" +
          "**e → i**：sprechen → du spr**i**chst, er spr**i**cht · essen → du **isst**, er **isst** · nehmen → du **nimmst**, er **nimmt** · treffen → du tr**i**ffst, er tr**i**fft · geben → du g**i**bst, er g**i**bt\n" +
          "**e → ie**：sehen → du s**ie**hst, er s**ie**ht · lesen → du l**ie**st, er l**ie**st\n" +
          "**au → äu**：laufen → du l**äu**fst, er l**äu**ft\n" +
          "**haben**：ich habe · du **hast** · er **hat** · wir haben · ihr habt · Sie haben\n" +
          "**sein**（完全不规则）：ich **bin** · du **bist** · er **ist** · wir **sind** · ihr **seid** · Sie **sind**\n" +
          "⚠ 小心：nehmen 的 du/er 形式里 h 没了、m 变成 mm；essen 的 du 形式只加 -t（du isst）。\n" +
          "**ihr** 一律不变音：ihr seht · ihr gebt · ihr nehmt · ihr lest · ihr esst",
        examples: ["Ich spreche Deutsch. – Du sprichst Deutsch. – Er spricht Deutsch.", "Ich esse einen Apfel. – Du isst einen Apfel.", "Ich nehme einen Tee. – Er nimmt einen Kaffee.", "Ich sehe ein Auto. – Siehst du das Auto?", "Ich lese ein Buch. – Sie liest ein Buch.", "Ich gebe – du gibst – er gibt – ihr gebt", "Ich habe ein Handy. – Hast du ein Handy?"]
      },
      {
        title: "三大词类：Verb / Adjektiv / Nomen",
        explanation: "**das Verb**（动词）：回答 **Was macht man?**（做什么）→ schreiben, sprechen, trinken, gehen, wohnen, kommen, essen …\n" +
          "**das Adjektiv**（形容词）：回答 **Wie ist etwas?**（某物怎么样）→ groß, klein, neu, alt, schön, hässlich, stark, teuer …\n" +
          "**das Nomen**（名词）：回答 **Was ist das? / Wer ist das?** → die Frau, der Mann, das Kind, das Auto, der Tisch …\n" +
          "名词**首字母大写**，并且总有 der / die / das；动词和形容词小写。\n" +
          "**Position im Satz**（在句中的位置）：陈述句和 W-问句里，变位动词在**第 2 位**。",
        examples: ["Was macht man? – Man schreibt.", "Wie ist das Auto? – Das Auto ist neu.", "Was ist das? – Das ist ein Tisch.", "Wer ist das? – Das ist ein Mann."]
      },
      {
        title: "-e 结尾的名词 → 大多是 die",
        explanation: "以 **-e** 结尾的名词，大约 **90% 是阴性 die**，复数加 **-n**：\n" +
          "die Schere → Schere**n** · die Tasche → Tasche**n** · die Jacke · die Lampe · die Flasche · die Tasse · die Tablette\n" +
          "⚠ 学过的例外：**der** Käse · **der** Name · **das** Auge\n" +
          "其他今天的名词要单独记：**der** Bleistift, **der** Bus, **der** Zug, **der** Pulli · **das** Fahrrad, **das** Heft",
        examples: ["die Schere – die Scheren", "die Tasche – die Taschen", "der Name", "das Auge"]
      }
    ],
    exercises: [
      // —— 不规则动词（你点名要复习）——
      { type: "cloze", q: "Du ___ ein Brötchen.（吃）", a: ["isst"], hint: "essen → du", explain: "essen：du isst（e → i，只加 -t）" },
      { type: "cloze", q: "Was ___ du? – Einen Tee, bitte.（要）", a: ["nimmst"], hint: "nehmen → du", explain: "nehmen：du nimmst（h 去掉，m 变 mm）" },
      { type: "cloze", q: "Er ___ eine Tablette.（吃药）", a: ["nimmt"], hint: "nehmen → er", explain: "吃药用 nehmen：er nimmt" },
      { type: "cloze", q: "___ du das Auto?（看见）", a: ["Siehst"], hint: "sehen → du", explain: "sehen：du siehst（e → ie）" },
      { type: "cloze", q: "Lisa ___ ein Buch.（读）", a: ["liest"], hint: "lesen → sie", explain: "lesen：sie liest（e → ie）" },
      { type: "cloze", q: "Du ___ sehr schnell!（跑）", a: ["läufst"], hint: "laufen → du", explain: "laufen：du läufst（au → äu）" },
      { type: "cloze", q: "Heute ___ du Anna.（和……见面）", a: ["triffst"], hint: "treffen → du", explain: "treffen：du triffst（e → i）" },
      { type: "cloze", q: "Frau Müller ___ Deutsch und Spanisch.（说）", a: ["spricht"], hint: "sprechen → sie", explain: "sprechen：sie spricht（e → i）" },
      { type: "cloze", q: "___ du ein Handy?（有）", a: ["Hast"], hint: "haben → du" },
      { type: "cloze", q: "Herr Müller ___ ein Auto.（有）", a: ["hat"], hint: "haben → er" },
      { type: "choice", q: "Ich ___ einen Apfel.", options: ["isse", "esse", "isst"], a: "esse", explain: "ich 不变音：ich esse" },
      { type: "choice", q: "Wir ___ einen Kaffee.", options: ["nimmt", "nehmen", "nimmst"], a: "nehmen", explain: "复数不变音：wir nehmen" },
      { type: "choice", q: "___ du Deutsch?（说）", options: ["Sprechst", "Sprichst", "Sprecht"], a: "Sprichst" },
      { type: "choice", q: "Er ___ ein Buch.（读）", options: ["lest", "liest", "lesen"], a: "liest" },
      // —— sein + Wer ——
      { type: "cloze", q: "Wer ___ du?", a: ["bist"], hint: "sein → du" },
      { type: "cloze", q: "Wer ___ Sie?", a: ["sind"], hint: "sein → Sie" },
      { type: "cloze", q: "Wer ___ das? – Das ist Frau Schmidt.", a: ["ist"], hint: "sein → das" },
      { type: "cloze", q: "Ihr ___ sehr nett.", a: ["seid"], hint: "sein → ihr", explain: "ihr seid（d 结尾）" },
      { type: "choice", q: "___ ist das? – Das ist Herr Müller.", options: ["Wer", "Was", "Wo"], a: "Wer", explain: "问人用 wer" },
      { type: "choice", q: "___ ist das? – Das ist ein Handy.", options: ["Wer", "Was", "Wie"], a: "Was", explain: "问东西用 was" },
      { type: "choice", q: "___ kommen Sie? – Aus Italien.", options: ["Wo", "Woher", "Wer"], a: "Woher" },
      { type: "choice", q: "___ wohnen Sie? – In München.", options: ["Wo", "Woher", "Was"], a: "Wo" },
      { type: "choice", q: "Guten Tag, ___ Müller!（对男士）", options: ["Herr", "Frau", "Herren"], a: "Herr" },
      // —— 名词词性 ——
      { type: "choice", q: "___ Handy", options: ["der", "die", "das"], a: "das" },
      { type: "choice", q: "___ Kugelschreiber", options: ["der", "die", "das"], a: "der" },
      { type: "choice", q: "___ Jacke", options: ["der", "die", "das"], a: "die" },
      { type: "choice", q: "___ Kinderwagen", options: ["der", "die", "das"], a: "der", explain: "复合词看最后一个词：der Wagen" },
      { type: "choice", q: "___ Regal", options: ["der", "die", "das"], a: "das" },
      { type: "choice", q: "___ Land", options: ["der", "die", "das"], a: "das" },
      { type: "choice", q: "___ Flasche（复习）", options: ["der", "die", "das"], a: "die" },
      { type: "choice", q: "___ Apfel（复习）", options: ["der", "die", "das"], a: "der" },
      // —— 复数 ——
      { type: "cloze", q: "Deutschland und Spanien sind ___.（Land 的复数）", a: ["Länder"], explain: "das Land → die Länder（变音 + er）" },
      { type: "cloze", q: "Berlin und München sind ___.（Stadt 的复数）", a: ["Städte"], explain: "die Stadt → die Städte（变音 + e）" },
      { type: "cloze", q: "Ich habe zwei ___.（Auto 的复数）", a: ["Autos"], explain: "外来词复数 -s" },
      { type: "cloze", q: "Ich nehme zwei ___.（Tablette 的复数）", a: ["Tabletten"] },
      { type: "cloze", q: "Das ist ein ___.（圆珠笔，口语）", a: ["Kuli"] },
      // —— kein / Ihr 复习（之前错过的 nicht / Ihre）——
      { type: "choice", q: "Ich habe ___ Handy.（没有）", options: ["nicht", "kein", "keine"], a: "kein", explain: "否定名词用 kein；Handy 是中性 → kein" },
      { type: "choice", q: "Tut mir leid, ich habe ___ Jacke.（没有）", options: ["kein", "keine", "nicht"], a: "keine", explain: "Jacke 是阴性 → keine" },
      { type: "choice", q: "Frau Müller, ist das ___ Handy?（您的）", options: ["Ihr", "Ihre", "ihre"], a: "Ihr", explain: "Handy 是中性 → Ihr（不加 -e）" },
      { type: "choice", q: "Frau Müller, ist das ___ Jacke?（您的）", options: ["Ihr", "Ihre", "ihr"], a: "Ihre", explain: "Jacke 是阴性 → Ihre" },
      // —— 复习前几天的薄弱词：ledig、verlobt、langsam、zusammen ——
      { type: "cloze", q: "Herr Müller ist nicht verheiratet, er ist ___.（单身）", a: ["ledig"] },
      { type: "choice", q: "Frau Schmidt ist ___.（订婚了）", options: ["verlobt", "verheiratet", "verrückt"], a: "verlobt" },
      { type: "choice", q: "Er spricht sehr ___.（慢）", options: ["lang", "langsam", "leise"], a: "langsam" },
      { type: "cloze", q: "Wir wohnen in München ___.（一起）", a: ["zusammen"], explain: "zusammen 放在句末" },
      // —— 连词成句 ——
      { type: "order", q: "这是谁？", a: "Wer ist das?" },
      { type: "order", q: "她来自西班牙。", a: "Sie kommt aus Spanien." },
      { type: "order", q: "慕尼黑是德国的一个城市。", a: "München ist eine Stadt in Deutschland." },
      { type: "order", q: "你有手机吗？", a: "Hast du ein Handy?" },
      { type: "order", q: "他吃一个苹果。", a: "Er isst einen Apfel." },
      // —— 翻译 ——
      { type: "translate", q: "您是谁？", a: "Wer sind Sie?" },
      { type: "translate", q: "这是谁？– 这是 Müller 先生。", a: "Wer ist das? – Das ist Herr Müller." },
      { type: "translate", q: "这是什么？– 这是一支圆珠笔。", a: "Was ist das? – Das ist ein Kugelschreiber." },
      { type: "translate", q: "她在读一本书。", a: "Sie liest ein Buch." },
      { type: "translate", q: "你看见那辆车了吗？", a: "Siehst du das Auto?" },
      // —— 第 4 张：geben 及五个不规则动词 ——
      { type: "cloze", q: "Du ___ mir das Heft.（给）", a: ["gibst"], hint: "geben → du", explain: "geben：du gibst（e → i）" },
      { type: "cloze", q: "Er ___ mir eine Schere.（给）", a: ["gibt"], hint: "geben → er" },
      { type: "cloze", q: "Ihr ___ mir den Bleistift.（给）", a: ["gebt"], hint: "geben → ihr", explain: "ihr 不变音：ihr gebt" },
      { type: "cloze", q: "Ihr ___ ein Buch.（读）", a: ["lest"], hint: "lesen → ihr", explain: "ihr 不变音：ihr lest" },
      { type: "cloze", q: "Ihr ___ einen Apfel.（吃）", a: ["esst"], hint: "essen → ihr", explain: "ihr 不变音：ihr esst" },
      { type: "cloze", q: "Ihr ___ den Zug.（看见）", a: ["seht"], hint: "sehen → ihr" },
      { type: "choice", q: "Sie（她）___ mir eine Tasche.", options: ["gebt", "gibt", "gibst"], a: "gibt" },
      { type: "choice", q: "Ihr ___ einen Tee.", options: ["nimmt", "nehmt", "nehmen"], a: "nehmt", explain: "ihr nehmt（不变音）；nimmt 是 er/sie/es" },
      { type: "choice", q: "Ich ___ ein Heft.（读）", options: ["liest", "lese", "lest"], a: "lese", explain: "ich 不变音：ich lese" },
      { type: "order", q: "你把铅笔给我吗？", a: "Gibst du mir den Bleistift?" },
      // —— immer / nie ——
      { type: "cloze", q: "Er ist ___ müde.（总是）", a: ["immer"] },
      { type: "cloze", q: "Sie ist ___ müde.（从不）", a: ["nie"] },
      { type: "choice", q: "immer ↔ ?", options: ["nie", "nicht", "noch"], a: "nie" },
      // —— 词类 ——
      { type: "choice", q: "\"schreiben\" 是：", options: ["Verb", "Adjektiv", "Nomen"], a: "Verb" },
      { type: "choice", q: "\"hässlich\" 是：", options: ["Verb", "Adjektiv", "Nomen"], a: "Adjektiv" },
      { type: "choice", q: "\"Tisch\" 是：", options: ["Verb", "Adjektiv", "Nomen"], a: "Nomen", explain: "名词首字母大写" },
      { type: "choice", q: "形容词回答哪个问题？", options: ["Was macht man?", "Wie ist etwas?", "Was ist das?"], a: "Wie ist etwas?" },
      { type: "cloze", q: "Ich ___ mit einem Bleistift.（写）", a: ["schreibe"], hint: "schreiben → ich", explain: "注意是 schreiben，不是 schreiten" },
      // —— 新名词词性 / 复数 ——
      { type: "choice", q: "___ Schere", options: ["der", "die", "das"], a: "die", explain: "-e 结尾 → 大多是 die" },
      { type: "choice", q: "___ Tasche", options: ["der", "die", "das"], a: "die" },
      { type: "choice", q: "___ Fahrrad", options: ["der", "die", "das"], a: "das", explain: "Fahr + das Rad → das" },
      { type: "choice", q: "___ Heft", options: ["der", "die", "das"], a: "das" },
      { type: "choice", q: "___ Bleistift", options: ["der", "die", "das"], a: "der" },
      { type: "choice", q: "___ Zug", options: ["der", "die", "das"], a: "der" },
      { type: "choice", q: "___ Tisch（复习）", options: ["der", "die", "das"], a: "der" },
      { type: "choice", q: "___ Name（-e 结尾的例外）", options: ["der", "die", "das"], a: "der" },
      { type: "cloze", q: "zwei ___（Fahrrad 的复数）", a: ["Fahrräder"] },
      { type: "cloze", q: "zwei ___（Zug 的复数）", a: ["Züge"] },
      { type: "cloze", q: "zwei ___（Bus 的复数）", a: ["Busse"] },
      { type: "cloze", q: "zwei ___（Mann 的复数）", a: ["Männer"] },
      { type: "translate", q: "这个包很重。", a: "Die Tasche ist schwer." },
      { type: "translate", q: "那个男人是谁？", a: "Wer ist der Mann?" }
    ]
  },
  {
    id: "2026-11-22",
    date: "2026-11-22",
    title: "六个强变化动词：完整变位表（sprechen · geben · essen · sehen · lesen · nehmen）",
    topics: ["e → i：sprechen, geben, essen, nehmen", "e → ie：sehen, lesen", "nehmen：h 去掉、m 变 mm", "每个人称都要写对", "复习 sein / haben"],
    notes: "笔记核对：\n" +
      "• **geben 的 ihr 形式写错了**：笔记上是 ihr gebe，正确是 **ihr gebt**（ihr 一律加 -t，而且不变音）。gebe 只属于 ich。\n" +
      "• sprechen 的 er/sie/es 那一格字迹像 spricho，正确是 **spricht**（结尾 -t）。\n" +
      "• du **gibst**：你先写了 ge… 又划掉改成 gibst，改得对 ✓。du **nimmst**：划掉重写后也对了 ✓。\n" +
      "• 红笔规律总结得对 ✓：sprechen / geben / essen / nehmen 是 **e → i**；sehen / lesen 是 **e → ie**；nehmen 还要 **hm → mm**。\n" +
      "• 小提醒：**du liest**、**du isst** 只加 -t 不加 -st，因为词干本来就以 s 结尾（lies-, iss-），所以 du 和 er 形式长得一样。\n" +
      "• 词义：**sehen** = 看见，**lesen** = 读、阅读，**nehmen** = 拿、要（点餐）、吃（药）、乘坐（车）。\n" +
      "\n每张变位表点 🔊 可以逐个人称听发音；复习时会出现「变位表」卡：六个人称全部写对才算过。",
    conj: [
      { de: "sprechen", zh: "说；讲", rule: "e → i", forms: ["spreche", "sprichst", "spricht", "sprechen", "sprecht", "sprechen"] },
      { de: "geben", zh: "给", rule: "e → i", forms: ["gebe", "gibst", "gibt", "geben", "gebt", "geben"], notes: "⚠ ihr gebt，不是 ihr gebe" },
      { de: "essen", zh: "吃", rule: "e → i", forms: ["esse", "isst", "isst", "essen", "esst", "essen"], notes: "du isst 只加 -t（词干已经以 s 结尾）" },
      { de: "nehmen", zh: "拿；要；吃（药）；乘坐", rule: "e → i，hm → mm", forms: ["nehme", "nimmst", "nimmt", "nehmen", "nehmt", "nehmen"], notes: "du/er 形式：h 去掉，m 变 mm" },
      { de: "sehen", zh: "看见", rule: "e → ie", forms: ["sehe", "siehst", "sieht", "sehen", "seht", "sehen"] },
      { de: "lesen", zh: "读；阅读", rule: "e → ie", forms: ["lese", "liest", "liest", "lesen", "lest", "lesen"], notes: "du liest 只加 -t（词干已经以 s 结尾）" },
      { de: "haben", zh: "有（复习）", rule: "不规则", forms: ["habe", "hast", "hat", "haben", "habt", "haben"] },
      { de: "sein", zh: "是（复习）", rule: "完全不规则", forms: ["bin", "bist", "ist", "sind", "seid", "sind"] }
    ],
    grammar: [
      {
        title: "e → i 还是 e → ie？六个动词分两组",
        explanation: "**只有 du 和 er/sie/es 变**，ich、wir、ihr、Sie/sie 都用原来的 e。\n" +
          "**e → i**：sprechen → du spr**i**chst · geben → du g**i**bst · essen → du **i**sst · nehmen → du n**imm**st\n" +
          "**e → ie**：sehen → du s**ie**hst · lesen → du l**ie**st\n" +
          "人称词尾不变：ich **-e** · du **-st** · er **-t** · wir **-en** · ihr **-t** · Sie/sie **-en**\n" +
          "⚠ **ihr 永远加 -t、不变音**：ihr sprecht, ihr gebt, ihr esst, ihr nehmt, ihr seht, ihr lest",
        examples: ["Ich spreche Deutsch. Du sprichst Deutsch. Er spricht Deutsch.", "Ich gebe, du gibst, er gibt, ihr gebt.", "Ich sehe, du siehst, er sieht.", "Ich lese, du liest, er liest."]
      },
      {
        title: "两个特别容易写错的：nehmen 和 essen / lesen",
        explanation: "**nehmen**：du **nimmst**，er **nimmt**——e 变 i，同时 **h 去掉、m 双写**（不是 nimst / nehmst）。\n" +
          "**essen / lesen**：词干以 s 结尾，du 只加 **-t**：du **isst**，du **liest**（不是 issst / liesst）。所以 du 和 er 形式一样：du isst = er isst，du liest = er liest。",
        examples: ["Du nimmst einen Tee.", "Er nimmt den Bus.", "Du isst ein Ei.", "Du liest ein Buch."]
      }
    ],
    exercises: [
      // —— sprechen ——
      { type: "cloze", q: "Ich ___ Chinesisch.", a: ["spreche"], hint: "sprechen → ich" },
      { type: "cloze", q: "___ du Englisch?", a: ["Sprichst"], hint: "sprechen → du", explain: "du：e → i，加 -st" },
      { type: "cloze", q: "Anna ___ Spanisch.", a: ["spricht"], hint: "sprechen → sie（她）", explain: "er/sie/es：spricht，结尾是 -t" },
      { type: "cloze", q: "Wir ___ Deutsch zusammen.", a: ["sprechen"], hint: "sprechen → wir" },
      { type: "cloze", q: "Ihr ___ sehr leise.（说话小声）", a: ["sprecht"], hint: "sprechen → ihr", explain: "ihr 不变音：sprecht · leise = 小声 ↔ laut" },
      { type: "cloze", q: "Frau Müller, ___ Sie Englisch?", a: ["sprechen"], hint: "sprechen → Sie" },
      // —— geben ——
      { type: "cloze", q: "Ich ___ dir einen Kuli.", a: ["gebe"], hint: "geben → ich" },
      { type: "cloze", q: "___ du mir die Schere?", a: ["Gibst"], hint: "geben → du" },
      { type: "cloze", q: "Herr Müller ___ mir ein Buch.", a: ["gibt"], hint: "geben → er" },
      { type: "cloze", q: "Wir ___ Anna eine Tasche.", a: ["geben"], hint: "geben → wir" },
      { type: "cloze", q: "Ihr ___ mir einen Tee.", a: ["gebt"], hint: "geben → ihr", explain: "笔记里写成了 ihr gebe ✗ —— ihr 加 -t：ihr gebt" },
      { type: "cloze", q: "Die Kinder ___ mir ein Heft.", a: ["geben"], hint: "geben → sie（他们）" },
      // —— essen ——
      { type: "cloze", q: "Ich ___ einen Apfel.", a: ["esse"], hint: "essen → ich" },
      { type: "cloze", q: "Du ___ ein Ei.", a: ["isst"], hint: "essen → du", explain: "du isst：e → i，只加 -t" },
      { type: "cloze", q: "Er ___ ein Brötchen.", a: ["isst"], hint: "essen → er" },
      { type: "cloze", q: "Wir ___ zusammen.", a: ["essen"], hint: "essen → wir" },
      { type: "cloze", q: "Ihr ___ sehr schnell.", a: ["esst"], hint: "essen → ihr", explain: "ihr 不变音：esst" },
      { type: "cloze", q: "Die Mädchen ___ einen Apfel.", a: ["essen"], hint: "essen → sie（她们）" },
      // —— sehen ——
      { type: "cloze", q: "Ich ___ einen Hund.", a: ["sehe"], hint: "sehen → ich" },
      { type: "cloze", q: "___ du den Bus?", a: ["Siehst"], hint: "sehen → du", explain: "e → ie：siehst" },
      { type: "cloze", q: "Sie ___ das Fahrrad.（她）", a: ["sieht"], hint: "sehen → sie（她）" },
      { type: "cloze", q: "Wir ___ den Zug.", a: ["sehen"], hint: "sehen → wir" },
      { type: "cloze", q: "___ ihr das Auto?", a: ["Seht"], hint: "sehen → ihr", explain: "ihr 不变音：seht" },
      { type: "cloze", q: "Die Kinder ___ einen Hund.", a: ["sehen"], hint: "sehen → sie（他们）" },
      // —— lesen ——
      { type: "cloze", q: "Ich ___ ein Buch.", a: ["lese"], hint: "lesen → ich" },
      { type: "cloze", q: "Du ___ sehr langsam.", a: ["liest"], hint: "lesen → du", explain: "du liest：e → ie，只加 -t · langsam = 慢" },
      { type: "cloze", q: "Herr Müller ___ den Satz.", a: ["liest"], hint: "lesen → er" },
      { type: "cloze", q: "Wir ___ einen Satz.", a: ["lesen"], hint: "lesen → wir" },
      { type: "cloze", q: "Ihr ___ sehr laut.", a: ["lest"], hint: "lesen → ihr", explain: "ihr lest · laut = 大声 ↔ leise" },
      { type: "cloze", q: "Frau Schmidt, ___ Sie das Buch?", a: ["lesen"], hint: "lesen → Sie" },
      // —— nehmen ——
      { type: "cloze", q: "Ich ___ einen Kaffee.", a: ["nehme"], hint: "nehmen → ich" },
      { type: "cloze", q: "___ du einen Tee?", a: ["Nimmst"], hint: "nehmen → du", explain: "e → i，h 去掉，m 变 mm：nimmst" },
      { type: "cloze", q: "Anna ___ den Bus.（乘坐）", a: ["nimmt"], hint: "nehmen → sie（她）", explain: "nehmen 也表示「乘坐」：den Bus nehmen" },
      { type: "cloze", q: "Wir ___ den Zug.（乘坐）", a: ["nehmen"], hint: "nehmen → wir" },
      { type: "cloze", q: "Was ___ ihr?", a: ["nehmt"], hint: "nehmen → ihr", explain: "ihr 不变音：nehmt" },
      { type: "cloze", q: "Was ___ Sie, Herr Müller?", a: ["nehmen"], hint: "nehmen → Sie" },
      // —— 易错选择 ——
      { type: "choice", q: "Ihr ___ mir das Heft.（geben）", options: ["gebe", "gebt", "gibt"], a: "gebt", explain: "gebe 是 ich，gibt 是 er/sie/es，ihr → gebt" },
      { type: "choice", q: "Du ___ einen Apfel.（nehmen）", options: ["nimst", "nimmst", "nehmst"], a: "nimmst", explain: "h 去掉，m 变 mm" },
      { type: "choice", q: "Du ___ ein Buch.（lesen）", options: ["liesst", "liest", "lest"], a: "liest", explain: "词干 lies- 已以 s 结尾，只加 -t" },
      { type: "choice", q: "Er ___ ein Ei.（essen）", options: ["esst", "isst", "esse"], a: "isst" },
      { type: "choice", q: "Er ___ Deutsch.（sprechen）", options: ["spricht", "sprecht", "sprichst"], a: "spricht", explain: "sprecht 是 ihr，sprichst 是 du" },
      { type: "choice", q: "___ du das Auto?（sehen）", options: ["Sehst", "Siehst", "Sieht"], a: "Siehst" },
      // —— 连词成句 / 翻译 ——
      { type: "order", q: "你要什么？", a: "Was nimmst du?" },
      { type: "order", q: "他说话很小声。", a: "Er spricht sehr leise." },
      { type: "order", q: "你们看见那只狗吗？", a: "Seht ihr den Hund?" },
      { type: "translate", q: "你吃一个苹果吗？", a: "Isst du einen Apfel?" },
      { type: "translate", q: "他把剪刀给我。", a: "Er gibt mir die Schere." },
      { type: "translate", q: "我们坐火车。", a: "Wir nehmen den Zug." },
      // —— 复习前几天的薄弱词（ledig, scharf, hässlich, gesund, sauber, einfach）——
      { type: "cloze", q: "Er ist nicht verheiratet, er ist ___.（单身）", a: ["ledig"] },
      { type: "choice", q: "Die Suppe ist sehr ___.（辣）", options: ["scharf", "sauer", "süß"], a: "scharf", explain: "scharf 辣 · sauer 酸 · süß 甜" },
      { type: "cloze", q: "schön ↔ ___", a: ["hässlich"], explain: "注意拼写 ss" },
      { type: "cloze", q: "krank ↔ ___", a: ["gesund"] },
      { type: "cloze", q: "schmutzig ↔ ___", a: ["sauber"] },
      { type: "cloze", q: "schwierig ↔ ___", a: ["einfach"] }
    ]
  },
  {
    id: "2026-11-23",
    date: "2026-11-23",
    title: "schlafen · fahren · helfen · treffen · Wie lange? – seit … · 姓名拼读 · 地址与德语国家",
    topics: ["a → ä：schlafen, fahren", "e → i：helfen, treffen", "复数主语 → 动词用 -en 形式", "Wie lange? – seit + 第三格", "Buchstabieren Sie bitte …", "Vorname / Nachname / Familienname"],
    listen: "hoeren.html",   // 自我介绍听力练习页
    listenTitle: "自我介绍听力",
    notes: "笔记核对：\n" +
      "• 四张变位表（schlafen / helfen / treffen / fahren）全对 ✓；haben 变位表也全对 ✓（haben 的变位表卡 11-22 已经有了，这里不重复建卡，只在练习里练）。\n" +
      "• **schlafen** 的 f 你写得很像 t（schlaten），书写时注意是 **f**。ich 那一格你改过一次，正确是 **ich schlafe**。\n" +
      "• **Vornamen**：笔记写成了 Vornameh，结尾是 **n**。\n" +
      "• **Jahren**：笔记写成了 yahren——又是 Y！德语「年」是 **das Jahr**，J 读 [j]（和 ja、Jacke 一样）。\n" +
      "• ⚠ **seit einem Monaten** 是错的（复习页最后一句也这样写了）：\n" +
      "　一个月 → seit **einem Monat**（单数，不加 -en）\n" +
      "　五个月 → seit **fünf Monaten**（复数第三格加 -n）\n" +
      "　einem 只能配单数，Monaten 只能配复数，不能混在一起。\n" +
      "• 红笔「名词复数要用原形」：准确说是——主语是复数名词时，动词用 **sie（他们）形式**，大多数动词正好等于原形：Meine Eltern **heißen / wohnen / sprechen**。例外是 sein：Meine Eltern **sind** nett（不是 sein）。\n" +
      "• **fahren** 不只是「开车」，而是「乘交通工具去」：坐公交、坐火车、骑自行车都用 fahren；走路去用 **gehen**。\n" +
      "• **seit** 后面用第三格（Dativ），而且德语用**现在时**：Ich **bin** seit einem Monat in Deutschland.（中文说「已经……了」，德语不用过去时。）\n" +
      "• **Buchstabieren Sie bitte Ihren Vornamen.** 里 Name 类的词（Name, Vorname, Nachname, Familienname）做宾语时加 **-n**：Ihren Vorname**n**。你笔记里 Vornamen / Nachnamen / Familiennamen 都写对了。\n" +
      "\n**课本 E Adresse（名片、信封）：**\n" +
      "• 国家和代码都配对对了 ✓：D = Deutschland，A = Österreich（奥地利），CH = **die** Schweiz（瑞士），FL = Liechtenstein（列支敦士登）。\n" +
      "• ⚠ **die Schweiz 要带冠词**：in **der** Schweiz（在瑞士）· aus **der** Schweiz（来自瑞士）。Deutschland、Österreich、Liechtenstein 不带冠词。\n" +
      "• 信封上写 **Herrn** Max Obermeier（Herr 加 n），因为信封上的意思是「寄给某某先生」；女士还是 **Frau**，不变。\n" +
      "• 地址顺序和中文相反：**街道 + 门牌号**（Wilhelmstraße 5），下一行 **邮编 + 城市**（13595 Berlin）。**Str.** 是 Straße 的缩写。\n" +
      "• 第 6 格你把 Stad 补成了 **Stadt** ✓（结尾是 dt）。\n" +
      "• **Fribourg** 是瑞士的城市（德语也叫 Freiburg）。听力表格里的姓和名我看不清最终答案，以课堂核对为准。\n" +
      "• 课本里的 **-gasse**（Hofgasse, Obergasse）= 小街、巷子，奥地利和瑞士地址里很常见。",
    conj: [
      { de: "schlafen", zh: "睡觉", rule: "a → ä", forms: ["schlafe", "schläfst", "schläft", "schlafen", "schlaft", "schlafen"] },
      { de: "fahren", zh: "（乘车/开车）去；驾驶", rule: "a → ä", forms: ["fahre", "fährst", "fährt", "fahren", "fahrt", "fahren"], notes: "坐车、开车、骑车都用 fahren；走路用 gehen" },
      { de: "helfen", zh: "帮助", rule: "e → i", forms: ["helfe", "hilfst", "hilft", "helfen", "helft", "helfen"] },
      { de: "treffen", zh: "遇见；和……见面", rule: "e → i", forms: ["treffe", "triffst", "trifft", "treffen", "trefft", "treffen"], notes: "du/er 形式：e → i，ff 不变" }
    ],
    vocab: [
      { de: "schlafen", pos: "Verb", zh: "睡觉", example: "Das Kind schläft.", exampleZh: "孩子在睡觉。", notes: "du **schläfst**, er **schläft**（a → ä）" },
      { de: "fahren", pos: "Verb", zh: "（乘车/开车）去；驾驶", example: "Er fährt nach München.", exampleZh: "他（坐车）去慕尼黑。", notes: "du **fährst**, er **fährt**（a → ä）· 走路用 gehen" },
      { de: "helfen", pos: "Verb", zh: "帮助", example: "Anna hilft Lisa.", exampleZh: "Anna 帮助 Lisa。", notes: "du **hilfst**, er **hilft**（e → i）" },
      { de: "Eltern", gender: "pl", plural: "（只有复数）", zh: "父母", example: "Meine Eltern wohnen in China.", exampleZh: "我的父母住在中国。", notes: "只有复数 → 动词用 -en 形式：Meine Eltern heißen / wohnen / sind" },
      { de: "buchstabieren", pos: "Verb", zh: "（逐个字母）拼读", example: "Buchstabieren Sie bitte Ihren Vornamen.", exampleZh: "请您拼一下您的名字。", notes: "Buch-sta-BIE-ren · st 读 [ʃt]" },
      { de: "Vorname", gender: "m", plural: "-n", zh: "名（不含姓）", example: "Mein Vorname ist Hanyu.", exampleZh: "我的名字是 Hanyu。", notes: "vor（前面）+ Name · 做宾语加 -n：Ihren Vornamen" },
      { de: "Nachname", gender: "m", plural: "-n", zh: "姓", example: "Mein Nachname ist Li.", exampleZh: "我姓李。", notes: "nach（后面）+ Name · = Familienname" },
      { de: "Familienname", gender: "m", plural: "-n", zh: "姓（正式）", example: "Wie ist Ihr Familienname?", exampleZh: "您姓什么？", notes: "= Nachname · 表格上常见" },
      { de: "Monat", gender: "m", plural: "-e", zh: "月；月份", example: "Ich bin seit einem Monat in Deutschland.", exampleZh: "我来德国一个月了。", notes: "复数 Monate；seit + 复数 → Monaten" },
      { de: "Jahr", gender: "n", plural: "-e", zh: "年", example: "Ich lerne seit einem Jahr Deutsch.", exampleZh: "我学德语一年了。", notes: "J 读 [j]，不是 Y · seit + 复数 → Jahren" },
      { de: "seit", pos: "Präp", zh: "自从；已经（多久）", example: "Ich bin seit zwei Monaten in Aachen.", exampleZh: "我在亚琛已经两个月了。", notes: "+ 第三格：seit einem Monat / seit drei Jahren · 动词用现在时" },
      { de: "wie lange", pos: "疑问词", zh: "多久", example: "Wie lange sind Sie in Deutschland?", exampleZh: "您在德国多久了？" },
      // —— 课本 E Adresse：国家 ——
      { de: "Österreich", pos: "国家", zh: "奥地利（代码 A）", example: "Innsbruck ist eine Stadt in Österreich.", exampleZh: "因斯布鲁克是奥地利的一个城市。", notes: "读 **Ö**-ster-reich：ö 长音（发「e」时嘴唇撮圆）· ei 读「爱」· 词尾 ch 是软音 [ç] · 不带冠词" },
      { de: "Schweiz", gender: "f", plural: "（无复数）", zh: "瑞士（代码 CH）", example: "Luzern ist eine Stadt in der Schweiz.", exampleZh: "卢塞恩是瑞士的一个城市。", notes: "读 [ʃvaɪts]「什外茨」：sch = sh，w 读 [v]，ei 读「爱」，z 读 [ts] · ⚠ 要带冠词：die Schweiz · in der Schweiz · aus der Schweiz" },
      { de: "Liechtenstein", pos: "国家", zh: "列支敦士登（代码 FL）", example: "Liechtenstein ist ein Land.", exampleZh: "列支敦士登是一个国家。", notes: "读 LIECH-ten-schtein：ie 这里读短 i · ch 软音 [ç] · stein 的 st 在音节开头读 [ʃt]（「施特」）· ei 读「爱」" },
      // —— 地址 ——
      { de: "Adresse", gender: "f", plural: "-n", zh: "地址", example: "Wie ist Ihre Adresse?", exampleZh: "您的地址是什么？", notes: "-e 结尾 → die · 重音在后：a-DRES-se" },
      { de: "Straße", gender: "f", plural: "-n", zh: "街道；马路", example: "Ich wohne in der Wilhelmstraße.", exampleZh: "我住在威廉街。", notes: "缩写 **Str.** · ß 读 [s]，a 读长音" },
      { de: "Hausnummer", gender: "f", plural: "-n", zh: "门牌号", example: "Die Hausnummer ist fünf.", exampleZh: "门牌号是 5。", notes: "Haus（房子）+ **die** Nummer（号码）→ die · 写在街道名**后面**：Wilhelmstraße 5" },
      { de: "Postleitzahl", gender: "f", plural: "-en", zh: "邮政编码", example: "Die Postleitzahl ist 13595.", exampleZh: "邮编是 13595。", notes: "缩写 **PLZ** · Post（邮政）+ leit（引导）+ **die** Zahl（数字）· 写在城市名**前面**：13595 Berlin" },
      { de: "Visitenkarte", gender: "f", plural: "-n", zh: "名片", example: "Lesen Sie die Visitenkarte.", exampleZh: "请您读这张名片。", notes: "Visite（拜访）+ **die** Karte（卡片）" },
      { de: "Brief", gender: "m", plural: "-e", zh: "信", example: "Ich schreibe einen Brief.", exampleZh: "我在写一封信。", notes: "ie 读长音 i" },
      { de: "Briefumschlag", gender: "m", plural: "Briefumschläge", zh: "信封", example: "Schreiben Sie die Adresse auf den Briefumschlag.", exampleZh: "请把地址写在信封上。", notes: "Brief + **der** Umschlag（封套）→ der" },
      { de: "Formular", gender: "n", plural: "-e", zh: "表格", example: "Füllen Sie bitte das Formular aus.", exampleZh: "请您填一下这张表格。", notes: "重音在后：for-mu-LAR · ausfüllen = 填写（可分动词）" },
      { de: "Telefon", gender: "n", plural: "-e", zh: "电话", example: "Wie ist Ihre Telefonnummer?", exampleZh: "您的电话号码是多少？", notes: "重音在后：te-le-FON · Telefonnummer = 电话号码" },
      { de: "E-Mail", gender: "f", plural: "-s", zh: "电子邮件", example: "Wie ist Ihre E-Mail-Adresse?", exampleZh: "您的邮箱地址是什么？" }
    ],
    phrases: [
      { de: "Buchstabieren Sie bitte Ihren Vornamen.", zh: "请您拼一下您的名字。" },
      { de: "Buchstabieren Sie bitte Ihren Nachnamen.", zh: "请您拼一下您的姓。" },
      { de: "Wie lange sind Sie in Deutschland?", zh: "您在德国多久了？" },
      { de: "Ich bin seit einem Monat in Deutschland.", zh: "我来德国一个月了。" },
      { de: "Ich bin seit fünf Monaten in Deutschland.", zh: "我来德国五个月了。" },
      { de: "Ich bin seit einem Jahr in Deutschland.", zh: "我来德国一年了。" },
      { de: "Meine Eltern heißen Li und Wang.", zh: "我的父母叫李和王。" },
      { de: "Wie ist Ihre Adresse?", zh: "您的地址是什么？" },
      { de: "Ich wohne in der Wilhelmstraße fünf.", zh: "我住在威廉街 5 号。" },
      { de: "Ich komme aus der Schweiz.", zh: "我来自瑞士。" },
      { de: "Ich komme aus Österreich.", zh: "我来自奥地利。" },
      { de: "Füllen Sie bitte das Formular aus.", zh: "请您填一下这张表格。" }
    ],
    grammar: [
      {
        title: "a → ä：schlafen, fahren",
        explanation: "和 e → i 一样，**只有 du 和 er/sie/es 变**：\n" +
          "schlafen → du schl**ä**fst · er schl**ä**ft\n" +
          "fahren → du f**ä**hrst · er f**ä**hrt\n" +
          "ich、wir、ihr、Sie/sie 不变：ich schlafe · ihr **schlaft** · ihr **fahrt**\n" +
          "同类（第 2 天）：laufen → du l**äu**fst, er l**äu**ft（au → äu）",
        examples: ["Ich schlafe. Du schläfst. Er schläft.", "Ich fahre. Du fährst. Sie fährt.", "Ihr schlaft. Ihr fahrt."]
      },
      {
        title: "e → i：helfen, treffen",
        explanation: "helfen → du h**i**lfst · er h**i**lft\n" +
          "treffen → du tr**i**ffst · er tr**i**fft\n" +
          "到现在 e → i 一共学了 6 个：sprechen, geben, essen, nehmen, helfen, treffen\n" +
          "e → ie：sehen, lesen · a → ä：schlafen, fahren · au → äu：laufen\n" +
          "⚠ ihr 永远不变音：ihr **helft**, ihr **trefft**",
        examples: ["Ich helfe Anna. Du hilfst Anna. Er hilft Anna.", "Ich treffe Lisa. Du triffst Lisa. Sie trifft Lisa."]
      },
      {
        title: "复数主语 → 动词用 -en 形式",
        explanation: "主语是**复数名词**（die Eltern, die Kinder, die Mädchen …）时，它相当于 **sie（他们）**，动词用 sie 的形式。\n" +
          "大多数动词的 sie 形式 = 原形：Meine Eltern **heißen** · **wohnen** · **sprechen** · **schlafen**\n" +
          "不变音！Die Kinder **schlafen**（不是 schläft）· Meine Eltern **fahren**（不是 fährt）\n" +
          "⚠ 例外 sein：Meine Eltern **sind** nett.（不是 sein）",
        examples: ["Meine Eltern heißen Li und Wang.", "Meine Eltern wohnen in China.", "Die Kinder schlafen.", "Meine Eltern sind nett."]
      },
      {
        title: "Wie lange? – seit + 第三格",
        explanation: "**Wie lange** sind Sie in Deutschland?（您在德国多久了？）\n" +
          "回答用 **seit**（自从）+ 第三格（Dativ）：\n" +
          "单数：seit **einem** Monat · seit **einem** Jahr（ein → einem）\n" +
          "复数：seit zwei Monate**n** · seit drei Jahre**n**（复数第三格名词加 **-n**）\n" +
          "⚠ seit einem Monat**en** ✗ —— einem 配单数，Monaten 配复数。\n" +
          "德语用**现在时**：Ich **bin** seit einem Monat hier.（中文「已经……了」）",
        examples: ["Wie lange sind Sie in Deutschland?", "Ich bin seit einem Monat in Deutschland.", "Ich bin seit fünf Monaten in Deutschland.", "Ich lerne seit einem Jahr Deutsch.", "Ich wohne seit drei Jahren in Aachen."]
      },
      {
        title: "Buchstabieren Sie bitte Ihren Vornamen.",
        explanation: "**请求句（对 Sie）**：动词放第 1 位 + Sie + bitte：**Buchstabieren Sie** bitte …\n" +
          "**Vorname** = 名 · **Nachname / Familienname** = 姓（德国人名字顺序：名在前，姓在后）\n" +
          "**Ihren**：Name 是阳性，做宾语（第四格）时 Ihr → Ihr**en**（和 ein → einen 一样）。\n" +
          "Name 类的词做宾语时还要再加 **-n**：Ihren Vorname**n** · Ihren Nachname**n**。",
        examples: ["Buchstabieren Sie bitte Ihren Vornamen.", "Buchstabieren Sie bitte Ihren Nachnamen.", "Mein Vorname ist Hanyu, mein Nachname ist Li."]
      },
      {
        title: "德语国家：D · A · CH · FL",
        explanation: "说德语的四个国家和它们的代码（车牌、地址里都用）：\n" +
          "**D** = Deutschland（德国）· **A** = Österreich（奥地利，来自拉丁文 Austria）\n" +
          "**CH** = die Schweiz（瑞士，来自拉丁文 Confoederatio Helvetica）· **FL** = Liechtenstein（列支敦士登，Fürstentum Liechtenstein）\n" +
          "**怎么读：**\n" +
          "Deutschland：**eu** 读「奥伊」，词尾 **d** 读 t →「多伊奇-兰特」\n" +
          "Österreich：**Ö** 长音（嘴型像发 o，舌头发 e）+ ster + reich（**ei** 读「爱」，**ch** 软音）\n" +
          "Schweiz：**sch** = sh，**w** = v，**ei** = 爱，**z** = ts →「什外茨」\n" +
          "Liechtenstein：Liech-ten-**schtein**（音节开头的 **st** 读「施特」）\n" +
          "⚠ **die Schweiz** 带冠词：in **der** Schweiz · aus **der** Schweiz；其他三个不带：in Österreich · aus Deutschland",
        examples: ["Ich komme aus Deutschland.", "Ich komme aus Österreich.", "Ich komme aus der Schweiz.", "Ich wohne in der Schweiz.", "Ich komme aus Liechtenstein."]
      },
      {
        title: "德国地址怎么写（和中文顺序相反）",
        explanation: "中文从大到小（国家→城市→街道→人），德语从**小到大**：\n" +
          "第 1 行：**Herrn** / **Frau**（寄给男士写 Herr**n**，女士写 Frau）\n" +
          "第 2 行：**Vorname + Nachname**（名在前，姓在后）\n" +
          "第 3 行：**Straße + Hausnummer**（门牌号在街名**后面**）\n" +
          "第 4 行：**Postleitzahl + Stadt**（邮编在城市**前面**）\n" +
          "例：Herrn / Max Obermeier / Wilhelmstr. 5 / 13595 Berlin\n" +
          "德国邮编是 5 位数，奥地利和瑞士是 4 位数。",
        examples: ["Herrn Max Obermeier, Wilhelmstraße 5, 13595 Berlin", "Frau Claudia Toth, Löhrstraße 3, 04105 Leipzig", "Wie ist Ihre Adresse?"]
      }
    ],
    exercises: [
      // —— schlafen / fahren ——
      { type: "cloze", q: "Ich ___ sehr gut.（睡）", a: ["schlafe"], hint: "schlafen → ich" },
      { type: "cloze", q: "Du ___ sehr lange.（睡）", a: ["schläfst"], hint: "schlafen → du", explain: "a → ä，加 -st" },
      { type: "cloze", q: "Das Kind ___.", a: ["schläft"], hint: "schlafen → es" },
      { type: "cloze", q: "Ihr ___ zu wenig!", a: ["schlaft"], hint: "schlafen → ihr", explain: "ihr 不变音：schlaft" },
      { type: "cloze", q: "___ du nach Aachen?", a: ["Fährst"], hint: "fahren → du" },
      { type: "cloze", q: "Herr Müller ___ nach München.", a: ["fährt"], hint: "fahren → er" },
      { type: "cloze", q: "Wir ___ nach Italien.", a: ["fahren"], hint: "fahren → wir" },
      { type: "choice", q: "Ihr ___ nach Spanien.", options: ["fährt", "fahrt", "fahren"], a: "fahrt", explain: "ihr 不变音：fahrt；fährt 是 er/sie/es" },
      // —— helfen / treffen ——
      { type: "cloze", q: "Ich ___ Anna.", a: ["helfe"], hint: "helfen → ich" },
      { type: "cloze", q: "___ du Lisa?", a: ["Hilfst"], hint: "helfen → du", explain: "e → i：hilfst" },
      { type: "cloze", q: "Paul ___ Anna.", a: ["hilft"], hint: "helfen → er" },
      { type: "cloze", q: "Ihr ___ Lisa.", a: ["helft"], hint: "helfen → ihr", explain: "ihr 不变音：helft" },
      { type: "cloze", q: "Heute ___ ich Anna.（见面）", a: ["treffe"], hint: "treffen → ich" },
      { type: "cloze", q: "Lisa ___ ihre Freundin.", a: ["trifft"], hint: "treffen → sie（她）" },
      { type: "choice", q: "Ihr ___ Paul im Café.", options: ["trifft", "trefft", "triffst"], a: "trefft", explain: "ihr 不变音：trefft" },
      { type: "choice", q: "Du ___ Anna.（helfen）", options: ["helfst", "hilfst", "hilft"], a: "hilfst" },
      // —— haben 复习 ——
      { type: "cloze", q: "___ du Kinder?", a: ["Hast"], hint: "haben → du" },
      { type: "cloze", q: "Ihr ___ keine Zeit.", a: ["habt"], hint: "haben → ihr" },
      // —— 复数主语 ——
      { type: "cloze", q: "Meine Eltern ___ Li und Wang.（叫）", a: ["heißen"], hint: "heißen → 复数主语" },
      { type: "cloze", q: "Meine Eltern ___ in China.（住）", a: ["wohnen"], hint: "wohnen → 复数主语" },
      { type: "choice", q: "Meine Eltern ___ Chinesisch.（说）", options: ["spricht", "sprechen", "sprecht"], a: "sprechen", explain: "复数主语 = sie（他们）→ 不变音：sprechen" },
      { type: "choice", q: "Die Kinder ___.（睡觉）", options: ["schläft", "schlafen", "schlaft"], a: "schlafen", explain: "复数主语不变音" },
      { type: "choice", q: "Meine Eltern ___ sehr nett.", options: ["sein", "ist", "sind"], a: "sind", explain: "sein 的 sie 形式是 sind，不是原形 sein" },
      // —— seit ——
      { type: "cloze", q: "Ich bin seit ___ Monat in Deutschland.（一个）", a: ["einem"], hint: "seit + 第三格", explain: "Monat 阳性：ein → einem" },
      { type: "cloze", q: "Ich bin seit zwei ___ in Deutschland.（月）", a: ["Monaten"], hint: "复数第三格加 -n" },
      { type: "cloze", q: "Ich lerne seit einem ___ Deutsch.（年）", a: ["Jahr"], explain: "单数：seit einem Jahr（J 不是 Y）" },
      { type: "cloze", q: "Ich wohne seit drei ___ in Aachen.（年）", a: ["Jahren"], hint: "复数第三格加 -n" },
      { type: "choice", q: "Ich bin seit ___ in Deutschland.（一个月）", options: ["einem Monaten", "einem Monat", "ein Monat"], a: "einem Monat", explain: "einem 配单数 Monat；seit 后面用第三格 einem" },
      { type: "choice", q: "___ sind Sie in Deutschland? – Seit einem Jahr.", options: ["Wie lange", "Woher", "Wo"], a: "Wie lange" },
      // —— 名字 ——
      { type: "choice", q: "Wie ist Ihr ___? – Li.（姓）", options: ["Vorname", "Nachname"], a: "Nachname" },
      { type: "cloze", q: "Mein ___ ist Hanyu.（名）", a: ["Vorname"] },
      { type: "choice", q: "___ Eltern", options: ["der", "die", "das"], a: "die", explain: "Eltern 只有复数 → die" },
      // —— 复习薄弱词（ledig, verlobt, scharf, hässlich, sprichst, meinem, laut/leise, sauber）——
      { type: "cloze", q: "Herr Müller ist ___. Er hat keine Frau und keine Kinder.（单身）", a: ["ledig"] },
      { type: "choice", q: "Anna ist seit einem Monat ___.（订婚）", options: ["verlobt", "verrückt", "verheiratet"], a: "verlobt" },
      { type: "choice", q: "Die Suppe ist sehr ___. Ich trinke Wasser.（辣）", options: ["sauer", "scharf", "süß"], a: "scharf" },
      { type: "cloze", q: "Das Auto ist nicht schön, es ist ___.", a: ["hässlich"], explain: "注意拼写 ss" },
      { type: "cloze", q: "Du ___ sehr gut Deutsch! – Danke, ich lerne seit einem Jahr Deutsch.", a: ["sprichst"], hint: "sprechen → du" },
      { type: "choice", q: "Ich wohne seit zwei Jahren mit ___ Partner zusammen.", options: ["meinem", "meiner", "mein"], a: "meinem", explain: "mit + 第三格，阳性 → meinem（和 seit einem 一样是第三格）" },
      { type: "choice", q: "Ich schlafe nicht. Es ist zu ___.（吵）", options: ["leise", "laut", "leer"], a: "laut", explain: "laut 吵 ↔ leise 安静" },
      { type: "cloze", q: "Das Bad ist nicht schmutzig, es ist ___.", a: ["sauber"] },
      // —— 连词成句 ——
      { type: "order", q: "您在德国多久了？", a: "Wie lange sind Sie in Deutschland?" },
      { type: "order", q: "我来德国一个月了。", a: "Ich bin seit einem Monat in Deutschland." },
      { type: "order", q: "请您拼一下您的名字。", a: "Buchstabieren Sie bitte Ihren Vornamen." },
      { type: "order", q: "我的父母住在中国。", a: "Meine Eltern wohnen in China." },
      { type: "order", q: "他（坐车）去慕尼黑。", a: "Er fährt nach München." },
      // —— 翻译 ——
      { type: "translate", q: "我来德国五个月了。", a: "Ich bin seit fünf Monaten in Deutschland." },
      { type: "translate", q: "你睡得太少了！", a: "Du schläfst zu wenig!" },
      { type: "translate", q: "Anna 帮助 Paul。", a: "Anna hilft Paul." },
      { type: "translate", q: "我的父母叫李和王。", a: "Meine Eltern heißen Li und Wang." },
      { type: "translate", q: "我学德语一年了。", a: "Ich lerne seit einem Jahr Deutsch." },
      // —— 国家 / 地址（课本 E Adresse）——
      { type: "choice", q: "A = ?", options: ["Österreich", "Schweiz", "Liechtenstein"], a: "Österreich", explain: "A = Austria（拉丁文）" },
      { type: "choice", q: "CH = ?", options: ["China", "Schweiz", "Österreich"], a: "Schweiz", explain: "CH = Confoederatio Helvetica" },
      { type: "choice", q: "FL = ?", options: ["Liechtenstein", "Deutschland", "Schweiz"], a: "Liechtenstein" },
      { type: "choice", q: "Ich komme aus ___ Schweiz.", options: ["der", "die", "（不填）"], a: "der", explain: "die Schweiz 要带冠词；aus + 第三格 → aus der Schweiz" },
      { type: "choice", q: "Ich komme aus ___ Österreich.", options: ["der", "die", "（不填）"], a: "（不填）", explain: "Österreich 不带冠词" },
      { type: "cloze", q: "Luzern ist eine Stadt in der ___.（瑞士）", a: ["Schweiz"] },
      { type: "cloze", q: "Innsbruck ist eine Stadt in ___.（奥地利）", a: ["Österreich"], explain: "注意 Ö 和 ei" },
      { type: "choice", q: "13595 是：", options: ["Postleitzahl", "Hausnummer", "Telefon"], a: "Postleitzahl" },
      { type: "choice", q: "Wilhelmstraße 5 里的 5 是：", options: ["Hausnummer", "Postleitzahl", "Straße"], a: "Hausnummer" },
      { type: "choice", q: "___ Adresse", options: ["der", "die", "das"], a: "die", explain: "-e 结尾 → die" },
      { type: "choice", q: "___ Formular", options: ["der", "die", "das"], a: "das" },
      { type: "choice", q: "___ Brief", options: ["der", "die", "das"], a: "der" },
      { type: "choice", q: "___ Postleitzahl", options: ["der", "die", "das"], a: "die", explain: "复合词看最后一个词：die Zahl" },
      { type: "choice", q: "信封第 1 行（寄给男士）：", options: ["Herr", "Herrn", "Herren"], a: "Herrn" },
      { type: "choice", q: "德国地址的正确顺序：", options: ["13595 Berlin, Wilhelmstraße 5", "Wilhelmstraße 5, 13595 Berlin", "5 Wilhelmstraße, Berlin 13595"], a: "Wilhelmstraße 5, 13595 Berlin", explain: "街道 + 门牌号，然后邮编 + 城市" },
      { type: "cloze", q: "Wie ist Ihre ___?（地址）", a: ["Adresse"] },
      { type: "order", q: "您的地址是什么？", a: "Wie ist Ihre Adresse?" },
      { type: "order", q: "我来自瑞士。", a: "Ich komme aus der Schweiz." },
      { type: "translate", q: "我住在奥地利。", a: "Ich wohne in Österreich." },
      { type: "translate", q: "请您填一下这张表格。", a: "Füllen Sie bitte das Formular aus." }
    ]
  },
  {
    id: "2026-11-24",
    date: "2026-11-24",
    title: "Wie geht's? · 家庭成员 · mein / dein / Ihr · waschen · tragen · halten · fallen · 表格信息",
    topics: ["Wie geht's dir / Ihnen?", "家庭成员 + 复数", "Haben Sie Geschwister?", "物主代词 mein / dein / Ihr（第一格）", "a → ä：waschen, tragen, halten, fallen", "表格：Geschlecht, Familienstand, Staatsangehörigkeit"],
    notes: "笔记核对：\n" +
      "• ⚠ **ich habe eine Bruder** 是错的 → **ich habe einen Bruder**。Bruder 是阳性（der），在 haben 后面做宾语（第四格），ein → **einen**。eine Schwester 是对的（阴性不变）。\n" +
      "• ⚠ **halten**：du **hältst**（笔记写成 hälst，少了 t）。词干是 halt-，du 加 -st → hält**st**。er/sie/es 是 **hält**（不是 hältt）。ihr **haltet**（加 e，你画了波浪线，对 ✓）。\n" +
      "• 复数写法：名词永远**大写**：**Großväter, Großmütter, Schwestern, Töchter, Söhne**（笔记里有几个小写了）。\n" +
      "• 「1/2 schwestern」→ **eine Schwester / zwei Schwestern**；「ja. ich habe」→ **Ja, ich habe**（逗号 + 大写 J）。\n" +
      "• Eltern、Geschwister、Großeltern **没有单数**，冠词永远是 die，物主代词用 **meine / deine / Ihre**。\n" +
      "• 物主代词那页全对 ✓，mine 也改成了 **meine** ✓。nicht 放在 mein 前面也对：Das ist **nicht** mein Buch.\n" +
      "• tragen 的 ihr 形式是 **tragt**，sie/Sie 是 **tragen**——你改过来了 ✓。waschen：du **wäschst**（sch + st）✓。\n" +
      "• 「Guburtsname」→ **Geburtsname**（die Geburt = 出生）。「strafe」「polstleitzahl」→ **Straße**、**Postleitzahl**（这两个词 11-23 已经有卡了，这里不重复）。\n" +
      "• 「es geht」= 还行 ✓（不用写 Es geht gut）。\n" +
      "• 小提醒：**Ihr**（大写）= 您的；**ihr**（小写）= 她的 / 他们的 / 你们（主语）。书写时注意大小写。",
    conj: [
      { de: "waschen", zh: "洗", rule: "a → ä", forms: ["wasche", "wäschst", "wäscht", "waschen", "wascht", "waschen"], notes: "du wäschst：sch + st" },
      { de: "tragen", zh: "穿（戴）；携带；搬", rule: "a → ä", forms: ["trage", "trägst", "trägt", "tragen", "tragt", "tragen"] },
      { de: "halten", zh: "拿着；握住；（车）停", rule: "a → ä", forms: ["halte", "hältst", "hält", "halten", "haltet", "halten"], notes: "⚠ du hältst（有 t）· er hält（不加 t）· ihr haltet（加 e）" },
      { de: "fallen", zh: "落下；摔倒", rule: "a → ä", forms: ["falle", "fällst", "fällt", "fallen", "fallt", "fallen"] }
    ],
    vocab: [
      // —— 家庭成员 ——
      { de: "Familienmitglied", gender: "n", plural: "-er", zh: "家庭成员", example: "Wie viele Familienmitglieder haben Sie?", exampleZh: "您家有几口人？", notes: "Familie + **das** Mitglied（成员）→ das" },
      { de: "Mutter", gender: "f", plural: "Mütter", zh: "母亲；妈妈", example: "Meine Mutter heißt Wang.", exampleZh: "我妈妈姓王。" },
      { de: "Vater", gender: "m", plural: "Väter", zh: "父亲；爸爸", example: "Mein Vater wohnt in China.", exampleZh: "我爸爸住在中国。" },
      { de: "Schwester", gender: "f", plural: "-n", zh: "姐姐；妹妹", example: "Ich habe eine Schwester.", exampleZh: "我有一个姐姐（妹妹）。" },
      { de: "Bruder", gender: "m", plural: "Brüder", zh: "哥哥；弟弟", example: "Ich habe einen Bruder.", exampleZh: "我有一个哥哥（弟弟）。", notes: "做宾语：**einen** Bruder（不是 eine）" },
      { de: "Geschwister", gender: "pl", plural: "（只有复数）", zh: "兄弟姐妹", example: "Haben Sie Geschwister?", exampleZh: "您有兄弟姐妹吗？", notes: "Schwester + Bruder = die Geschwister" },
      { de: "Tochter", gender: "f", plural: "Töchter", zh: "女儿", example: "Meine Tochter ist fünf Jahre alt.", exampleZh: "我女儿五岁。" },
      { de: "Sohn", gender: "m", plural: "Söhne", zh: "儿子", example: "Mein Sohn schläft.", exampleZh: "我儿子在睡觉。", notes: "o 读长音" },
      { de: "Großmutter", gender: "f", plural: "Großmütter", zh: "奶奶；外婆", example: "Meine Großmutter ist sehr nett.", exampleZh: "我奶奶人很好。", notes: "口语 = die Oma" },
      { de: "Großvater", gender: "m", plural: "Großväter", zh: "爷爷；外公", example: "Mein Großvater liest ein Buch.", exampleZh: "我爷爷在看书。", notes: "口语 = der Opa" },
      { de: "Oma", gender: "f", plural: "-s", zh: "奶奶；外婆（口语）", example: "Meine Oma wohnt in Berlin.", exampleZh: "我奶奶住在柏林。" },
      { de: "Opa", gender: "m", plural: "-s", zh: "爷爷；外公（口语）", example: "Mein Opa hat einen Hund.", exampleZh: "我爷爷有一只狗。", notes: "-a 结尾但是阳性（男人）→ der Opa" },
      { de: "Großeltern", gender: "pl", plural: "（只有复数）", zh: "祖父母；外祖父母", example: "Meine Großeltern wohnen in China.", exampleZh: "我的祖父母住在中国。" },
      // —— 动词 ——
      { de: "waschen", pos: "Verb", zh: "洗", example: "Er wäscht sein Auto.", exampleZh: "他在洗车。", notes: "du **wäschst**, er **wäscht**（a → ä）" },
      { de: "tragen", pos: "Verb", zh: "穿（戴）；携带；搬", example: "Sie trägt eine Jacke.", exampleZh: "她穿着一件夹克。", notes: "du **trägst**, er **trägt**（a → ä）" },
      { de: "halten", pos: "Verb", zh: "拿着；握住；（车）停", example: "Der Bus hält hier.", exampleZh: "公交车在这儿停。", notes: "du **hältst**, er **hält**, ihr **haltet**" },
      { de: "fallen", pos: "Verb", zh: "落下；摔倒", example: "Das Buch fällt auf den Boden.", exampleZh: "书掉到了地上。", notes: "du **fällst**, er **fällt**（a → ä）" },
      // —— 表格信息 ——
      { de: "Mädchenname", gender: "m", plural: "-n", zh: "娘家姓（女性婚前的姓）", example: "Mein Mädchenname ist Wang.", exampleZh: "我娘家姓王。", notes: "Mädchen（女孩）+ **der** Name → der · 只用于女性" },
      { de: "Geburtsname", gender: "m", plural: "-n", zh: "出生时的姓", example: "Wie ist Ihr Geburtsname?", exampleZh: "您出生时姓什么？", notes: "die Geburt（出生）+ s + **der** Name → der" },
      { de: "Geschlecht", gender: "n", plural: "-er", zh: "性别", example: "Geschlecht: männlich.", exampleZh: "性别：男。" },
      { de: "männlich", pos: "Adj", zh: "男性的（m）", example: "Mein Bruder ist männlich.", exampleZh: "我哥哥是男性。", notes: "der Mann → männlich（a → ä）" },
      { de: "weiblich", pos: "Adj", zh: "女性的（w）", example: "Meine Schwester ist weiblich.", exampleZh: "我姐姐是女性。", notes: "ei 读「爱」" },
      { de: "divers", pos: "Adj", zh: "多元性别（d）", example: "Geschlecht: divers.", exampleZh: "性别：多元。", notes: "德国表格第三个选项 · 读 di-VERS，v 读 [v]" },
      { de: "Wohnort", gender: "m", plural: "-e", zh: "居住地", example: "Mein Wohnort ist Aachen.", exampleZh: "我的居住地是亚琛。", notes: "wohnen + **der** Ort（地方）→ der" },
      { de: "Herkunft", gender: "f", plural: "（一般不用复数）", zh: "来源；出身；籍贯", example: "Was ist Ihre Herkunft?", exampleZh: "您来自哪里？", notes: "her（从……来）+ kunft · 常问：Woher kommen Sie?" },
      { de: "Heimat", gender: "f", plural: "（一般不用复数）", zh: "故乡；家乡", example: "Meine Heimat ist China.", exampleZh: "我的家乡是中国。" },
      { de: "Heimatland", gender: "n", plural: "Heimatländer", zh: "祖国；家乡所在的国家", example: "Mein Heimatland ist China.", exampleZh: "我的祖国是中国。", notes: "Heimat + **das** Land → das" },
      { de: "Familienstand", gender: "m", plural: "（一般不用复数）", zh: "婚姻状况", example: "Familienstand: ledig.", exampleZh: "婚姻状况：单身。", notes: "表格选项：verheiratet / ledig / geschieden / verwitwet" },
      { de: "verwitwet", pos: "Adj", zh: "丧偶的", example: "Meine Oma ist verwitwet.", exampleZh: "我奶奶丧偶了。", notes: "die Witwe = 寡妇" },
      { de: "Staatsangehörigkeit", gender: "f", plural: "-en", zh: "国籍", example: "Meine Staatsangehörigkeit ist chinesisch.", exampleZh: "我的国籍是中国。", notes: "**-keit 结尾 100% 是 die** · der Staat（国家）+ angehörig（属于）+ keit" }
    ],
    phrases: [
      { de: "Wie geht's dir?", zh: "你好吗？（对 du）", notes: "geht's = geht es" },
      { de: "Wie geht es Ihnen?", zh: "您好吗？（对 Sie）" },
      { de: "Danke, gut. Und dir?", zh: "谢谢，挺好。你呢？" },
      { de: "Danke, gut. Und Ihnen?", zh: "谢谢，挺好。您呢？" },
      { de: "Danke, auch gut.", zh: "谢谢，我也挺好。" },
      { de: "Super!", zh: "超棒！" },
      { de: "Sehr gut.", zh: "很好。" },
      { de: "Nicht schlecht.", zh: "不错。" },
      { de: "Es geht.", zh: "还行。" },
      { de: "Nicht so gut.", zh: "不太好。" },
      { de: "So lala.", zh: "马马虎虎。" },
      { de: "Sehr schlecht.", zh: "很糟糕。" },
      { de: "Haben Sie Geschwister?", zh: "您有兄弟姐妹吗？" },
      { de: "Hast du Geschwister?", zh: "你有兄弟姐妹吗？" },
      { de: "Ja, ich habe eine Schwester.", zh: "有，我有一个姐姐（妹妹）。" },
      { de: "Ja, ich habe einen Bruder.", zh: "有，我有一个哥哥（弟弟）。" },
      { de: "Ich habe zwei Brüder.", zh: "我有两个兄弟。" },
      { de: "Nein, ich habe keine Geschwister.", zh: "没有，我没有兄弟姐妹。" },
      { de: "Das ist nicht mein Buch.", zh: "这不是我的书。" },
      { de: "Sind das Ihre Bücher?", zh: "这些是您的书吗？" }
    ],
    grammar: [
      {
        title: "Wie geht's? – dir / Ihnen",
        explanation: "问 du：**Wie geht's dir?**（geht's = geht es）\n" +
          "问 Sie：**Wie geht es Ihnen?**\n" +
          "反问：**Und dir?** / **Und Ihnen?**（跟着前面用的 du 或 Sie 走）\n" +
          "回答从好到坏：Super · Sehr gut · Gut · Nicht schlecht · **Es geht**（还行）· Nicht so gut · So lala · Schlecht · Sehr schlecht\n" +
          "对方回答后你也好：**Danke, auch gut.**",
        examples: ["Wie geht's dir? – Danke, gut. Und dir?", "Wie geht es Ihnen? – Es geht. Und Ihnen?", "Danke, auch gut."]
      },
      {
        title: "家庭成员：名词 + 复数（成对记）",
        explanation: "die Mutter（Mütter）+ der Vater（Väter）= **die Eltern** 父母\n" +
          "die Schwester（Schwestern）+ der Bruder（Brüder）= **die Geschwister** 兄弟姐妹\n" +
          "die Tochter（Töchter）+ der Sohn（Söhne）= **die Kinder** 孩子们\n" +
          "die Großmutter / Oma + der Großvater / Opa = **die Großeltern** 祖父母\n" +
          "规律：女的 die，男的 der（自然性别）；很多复数变音 a → ä、o → ö、u → ü。\n" +
          "⚠ Eltern、Geschwister、Großeltern **只有复数**。",
        examples: ["die Mutter, die Mütter", "der Vater, die Väter", "der Bruder, die Brüder", "die Tochter, die Töchter", "der Sohn, die Söhne"]
      },
      {
        title: "Haben Sie Geschwister? – einen Bruder / eine Schwester",
        explanation: "haben 后面的名词是**宾语（第四格）**：只有**阳性** ein 要变成 **einen**：\n" +
          "der Bruder → Ich habe **einen** Bruder.\n" +
          "die Schwester → Ich habe **eine** Schwester.（不变）\n" +
          "das Kind → Ich habe **ein** Kind.（不变）\n" +
          "复数没有 ein：Ich habe zwei Brüder / drei Schwestern.\n" +
          "没有：Ich habe **keine** Geschwister / **keinen** Bruder / **keine** Schwester.",
        examples: ["Haben Sie Geschwister?", "Ja, ich habe einen Bruder.", "Ja, ich habe eine Schwester.", "Ich habe zwei Schwestern.", "Nein, ich habe keine Geschwister."]
      },
      {
        title: "物主代词 mein / dein / Ihr（第一格）",
        explanation: "物主代词和 **ein** 变法完全一样——**先看名词的词性**：\n" +
          "**der / das** 名词 → 不加 e：**mein / dein / Ihr**（像 ein）\n" +
          "**die** 名词 和 **复数** → 加 e：**meine / deine / Ihre**（像 eine）\n" +
          "mein = 我的 · dein = 你的（对 du）· **Ihr** = 您的（对 Sie，永远大写）\n" +
          "**三步法：**① 这个词是 der / die / das 还是复数？② der/das → mein，die/复数 → meine ③ 单数用 **ist**，复数用 **sind**\n" +
          "例：der Bruder → **mein** Bruder · das Buch → **mein** Buch · die Tasche → **meine** Tasche · die Eltern → **meine** Eltern\n" +
          "否定：nicht 放在物主代词**前面**：Das ist **nicht mein** Buch.\n" +
          "疑问：动词放第一位：**Ist das** dein Buch? · **Sind das** deine Bücher?\n" +
          "⚠ 只看词性，不看「东西是谁的」：我的妈妈 = **meine** Mutter（die），我的爸爸 = **mein** Vater（der）。",
        examples: ["Das ist mein Buch.", "Das ist meine Tasche.", "Das sind meine Bücher.", "Ist das dein Buch?", "Ist das Ihre Tasche?", "Sind das Ihre Bücher?", "Das ist nicht mein Buch.", "Mein Vater und meine Mutter sind meine Eltern."]
      },
      {
        title: "a → ä：waschen, tragen, halten, fallen",
        explanation: "又是 **只有 du 和 er/sie/es 变音**：\n" +
          "waschen → du w**ä**schst · er w**ä**scht\n" +
          "tragen → du tr**ä**gst · er tr**ä**gt\n" +
          "fallen → du f**ä**llst · er f**ä**llt\n" +
          "halten → du h**ä**ltst · er **hält** · ihr **haltet**\n" +
          "⚠ **halten 特殊**：词干以 t 结尾 —— er 不再加 t（hält，不是 hältt）；ihr 加 e（haltet）\n" +
          "到现在 a → ä 一共 6 个：schlafen, fahren, waschen, tragen, halten, fallen（au → äu：laufen）",
        examples: ["Du wäschst. Er wäscht.", "Du trägst. Sie trägt.", "Du hältst. Er hält. Ihr haltet.", "Du fällst. Es fällt."]
      },
      {
        title: "填表格（Formular）会遇到的词",
        explanation: "**Vorname / Nachname**（名 / 姓）· **Geburtsname / Mädchenname**（出生时的姓 / 娘家姓）\n" +
          "**Geschlecht**（性别）：☐ m = männlich ☐ w = weiblich ☐ d = divers\n" +
          "**Familienstand**（婚姻状况）：verheiratet 已婚 · ledig 单身 · geschieden 离婚 · verwitwet 丧偶\n" +
          "**Wohnort**（居住地）· **Herkunft / Heimat / Heimatland**（来源 / 故乡 / 祖国）\n" +
          "**Staatsangehörigkeit**（国籍）\n" +
          "词性规律：复合词看**最后一个词**（Wohn**ort** → der Ort → der；Heimat**land** → das）· **-keit / -heit / -ung 结尾 → 永远 die**",
        examples: ["Mein Vorname ist Hanyu.", "Geschlecht: weiblich.", "Familienstand: ledig.", "Mein Wohnort ist Aachen.", "Meine Staatsangehörigkeit ist chinesisch."]
      }
    ],
    exercises: [
      // ====== 物主代词 mein / dein / Ihr（重点）======
      // —— 第 1 组：先判断词性（带提示）——
      { type: "cloze", q: "Das ist ___ Buch.（我的）", a: ["mein"], hint: "das Buch", explain: "das → mein（不加 e）" },
      { type: "cloze", q: "Das ist ___ Tasche.（我的）", a: ["meine"], hint: "die Tasche", explain: "die → meine" },
      { type: "cloze", q: "Das ist ___ Kuli.（我的）", a: ["mein"], hint: "der Kuli", explain: "der → mein" },
      { type: "cloze", q: "Das sind ___ Bücher.（我的）", a: ["meine"], hint: "复数", explain: "复数 → meine；复数用 sind" },
      { type: "cloze", q: "Das ist ___ Handy.（你的）", a: ["dein"], hint: "das Handy", explain: "das → dein" },
      { type: "cloze", q: "Das ist ___ Jacke.（你的）", a: ["deine"], hint: "die Jacke", explain: "die → deine" },
      { type: "cloze", q: "Das ist ___ Bleistift.（你的）", a: ["dein"], hint: "der Bleistift" },
      { type: "cloze", q: "Das sind ___ Schuhe.（你的）", a: ["deine"], hint: "复数" },
      // —— 第 2 组：家庭成员（不给词性提示，自己想）——
      { type: "cloze", q: "Das ist ___ Mutter.（我的）", a: ["meine"], explain: "die Mutter → meine" },
      { type: "cloze", q: "Das ist ___ Vater.（我的）", a: ["mein"], explain: "der Vater → mein" },
      { type: "cloze", q: "Das ist ___ Bruder.（我的）", a: ["mein"], explain: "der Bruder → mein" },
      { type: "cloze", q: "Das ist ___ Schwester.（我的）", a: ["meine"], explain: "die Schwester → meine" },
      { type: "cloze", q: "Das sind ___ Eltern.（我的）", a: ["meine"], explain: "Eltern 只有复数 → meine + sind" },
      { type: "cloze", q: "Ist das ___ Sohn?（你的）", a: ["dein"], explain: "der Sohn → dein" },
      { type: "cloze", q: "Ist das ___ Tochter?（你的）", a: ["deine"], explain: "die Tochter → deine" },
      { type: "cloze", q: "Sind das ___ Geschwister?（你的）", a: ["deine"], explain: "Geschwister 只有复数 → deine" },
      { type: "cloze", q: "___ Oma wohnt in China.（我的）", a: ["Meine"], explain: "die Oma → meine（句首大写）" },
      { type: "cloze", q: "___ Opa hat einen Hund.（我的）", a: ["Mein"], explain: "der Opa → mein（-a 结尾但是男人 → der）" },
      { type: "cloze", q: "___ Großeltern wohnen in Berlin.（我的）", a: ["Meine"], explain: "复数 → meine；动词 wohnen（复数主语）" },
      { type: "cloze", q: "___ Kind schläft.（我的）", a: ["Mein"], explain: "das Kind → mein" },
      // —— 第 3 组：Ihr / Ihre（您的）——
      { type: "cloze", q: "Ist das ___ Auto?（您的）", a: ["Ihr"], explain: "das Auto → Ihr（大写 = 您的）" },
      { type: "cloze", q: "Wie ist ___ Adresse?（您的）", a: ["Ihre"], explain: "die Adresse → Ihre" },
      { type: "cloze", q: "Wie ist ___ Vorname?（您的）", a: ["Ihr"], explain: "der Vorname → Ihr" },
      { type: "cloze", q: "Was ist ___ Staatsangehörigkeit?（您的）", a: ["Ihre"], explain: "-keit → die → Ihre" },
      { type: "cloze", q: "Wie ist ___ Familienstand?（您的）", a: ["Ihr"], explain: "der Familienstand → Ihr" },
      { type: "cloze", q: "Sind das ___ Kinder?（您的）", a: ["Ihre"], explain: "复数 → Ihre" },
      // —— 第 4 组：选择（ist / sind，mein / meine，nicht 的位置）——
      { type: "choice", q: "Das ___ meine Bücher.", options: ["ist", "sind"], a: "sind", explain: "Bücher 是复数 → sind" },
      { type: "choice", q: "Das ___ mein Fahrrad.", options: ["ist", "sind"], a: "ist" },
      { type: "choice", q: "___ das deine Eltern?", options: ["Ist", "Sind"], a: "Sind", explain: "Eltern 复数 → Sind" },
      { type: "choice", q: "Das ist ___ Familie.（我的）", options: ["mein", "meine"], a: "meine", explain: "die Familie → meine" },
      { type: "choice", q: "Das ist ___ Haus.（我的）", options: ["mein", "meine"], a: "mein", explain: "das Haus → mein" },
      { type: "choice", q: "Ist das ___ Freundin?（你的）", options: ["dein", "deine"], a: "deine", explain: "die Freundin → deine" },
      { type: "choice", q: "Ist das ___ Freund?（你的）", options: ["dein", "deine"], a: "dein", explain: "der Freund → dein" },
      { type: "choice", q: "Herr Müller, ist das ___ Heft?", options: ["dein", "Ihr", "ihr"], a: "Ihr", explain: "对 Herr Müller 用 Sie → 您的 = Ihr（大写）" },
      { type: "choice", q: "Anna, sind das ___ Taschen?", options: ["deine", "Ihre", "dein"], a: "deine", explain: "Anna 用 du；Taschen 复数 → deine" },
      { type: "choice", q: "「这不是我的书。」", options: ["Das ist mein nicht Buch.", "Das ist nicht mein Buch.", "Das nicht ist mein Buch."], a: "Das ist nicht mein Buch.", explain: "nicht 放在 mein 前面" },
      { type: "choice", q: "哪个是错的？", options: ["meine Mutter", "mein Bruder", "meine Vater"], a: "meine Vater", explain: "der Vater → mein Vater" },
      // —— 第 5 组：连词成句 / 翻译 ——
      { type: "order", q: "这是我的包吗？", a: "Ist das meine Tasche?" },
      { type: "order", q: "这些是您的书吗？", a: "Sind das Ihre Bücher?" },
      { type: "order", q: "这不是你的手机。", a: "Das ist nicht dein Handy." },
      { type: "translate", q: "这是我的哥哥。", a: "Das ist mein Bruder." },
      { type: "translate", q: "这是我的妈妈。", a: "Das ist meine Mutter." },
      { type: "translate", q: "这些是我的父母。", a: "Das sind meine Eltern." },
      { type: "translate", q: "这是你的自行车吗？", a: "Ist das dein Fahrrad?" },
      { type: "translate", q: "您的地址是什么？", a: "Wie ist Ihre Adresse?" },
      // ====== Wie geht's ======
      { type: "choice", q: "Wie geht es ___?（对 Sie）", options: ["dir", "Ihnen", "Sie"], a: "Ihnen" },
      { type: "cloze", q: "Wie geht's ___?（对 du）", a: ["dir"] },
      { type: "choice", q: "Danke, gut. Und ___?（对 Frau Schmidt）", options: ["dir", "Ihnen"], a: "Ihnen" },
      { type: "cloze", q: "Danke, ___ gut.（也）", a: ["auch"] },
      { type: "choice", q: "「还行」：", options: ["Es geht.", "Sehr gut.", "Super!"], a: "Es geht." },
      // ====== 家庭成员 / 复数 ======
      { type: "cloze", q: "die Mutter + der Vater = die ___", a: ["Eltern"] },
      { type: "cloze", q: "die Schwester + der Bruder = die ___", a: ["Geschwister"] },
      { type: "cloze", q: "die Tochter + der Sohn = die ___", a: ["Kinder"] },
      { type: "cloze", q: "die Oma + der Opa = die ___", a: ["Großeltern"] },
      { type: "cloze", q: "ein Bruder, zwei ___", a: ["Brüder"] },
      { type: "cloze", q: "eine Tochter, zwei ___", a: ["Töchter"] },
      { type: "cloze", q: "ein Sohn, drei ___", a: ["Söhne"] },
      { type: "cloze", q: "eine Schwester, zwei ___", a: ["Schwestern"] },
      { type: "choice", q: "___ Opa", options: ["der", "die", "das"], a: "der", explain: "男人 → der" },
      { type: "choice", q: "Ich habe ___ Bruder.", options: ["ein", "eine", "einen"], a: "einen", explain: "der Bruder 做宾语 → einen（你笔记写成了 eine）" },
      { type: "choice", q: "Ich habe ___ Schwester.", options: ["ein", "eine", "einen"], a: "eine" },
      { type: "cloze", q: "Nein, ich habe ___ Geschwister.", a: ["keine"] },
      { type: "translate", q: "您有兄弟姐妹吗？", a: "Haben Sie Geschwister?" },
      { type: "translate", q: "我有一个哥哥。", a: "Ich habe einen Bruder." },
      // ====== waschen / tragen / halten / fallen ======
      { type: "cloze", q: "Er ___ sein Auto.（洗）", a: ["wäscht"], hint: "waschen → er" },
      { type: "cloze", q: "___ du heute?（洗）", a: ["Wäschst"], hint: "waschen → du" },
      { type: "cloze", q: "Sie ___ eine Jacke.（穿）", a: ["trägt"], hint: "tragen → sie（她）" },
      { type: "cloze", q: "Ihr ___ die Tasche.（拿/背）", a: ["tragt"], hint: "tragen → ihr", explain: "ihr 不变音" },
      { type: "cloze", q: "Du ___ das Buch.（拿着）", a: ["hältst"], hint: "halten → du", explain: "hält + st，别漏 t" },
      { type: "cloze", q: "Der Bus ___ hier.（停）", a: ["hält"], hint: "halten → er" },
      { type: "choice", q: "Ihr ___ den Ball.（halten）", options: ["haltet", "haltt", "hältet"], a: "haltet", explain: "词干以 t 结尾 → ihr 加 e：haltet" },
      { type: "cloze", q: "Das Buch ___ auf den Boden.（掉）", a: ["fällt"], hint: "fallen → es" },
      { type: "choice", q: "Du ___ nicht.（fallen）", options: ["fallst", "fällst", "fällt"], a: "fällst" },
      // ====== 表格信息 ======
      { type: "choice", q: "___ Staatsangehörigkeit", options: ["der", "die", "das"], a: "die", explain: "-keit 结尾 100% 是 die" },
      { type: "choice", q: "___ Geschlecht", options: ["der", "die", "das"], a: "das" },
      { type: "choice", q: "___ Wohnort", options: ["der", "die", "das"], a: "der", explain: "der Ort → der Wohnort" },
      { type: "choice", q: "___ Heimatland", options: ["der", "die", "das"], a: "das", explain: "das Land → das Heimatland" },
      { type: "choice", q: "Geschlecht ☐ w = ?", options: ["weiblich", "männlich", "divers"], a: "weiblich" },
      { type: "choice", q: "Familienstand：丧偶", options: ["verwitwet", "geschieden", "ledig"], a: "verwitwet" },
      // —— 复习薄弱词（ledig, geschieden, verlobt, scharf, hässlich, sprichst, mit meinem）——
      { type: "choice", q: "Familienstand：单身", options: ["ledig", "verheiratet", "verlobt"], a: "ledig", explain: "ledig 已经错了 4 次，记住：ledig = 单身" },
      { type: "choice", q: "Familienstand：离婚", options: ["getrennt", "geschieden", "verwitwet"], a: "geschieden", explain: "getrennt = 分居，geschieden = 离婚" },
      { type: "cloze", q: "Meine Schwester ist ___. Sie heiratet bald.（订婚）", a: ["verlobt"] },
      { type: "cloze", q: "Das Essen ist zu ___!（辣）", a: ["scharf"] },
      { type: "cloze", q: "Dein Bruder ___ sehr gut Deutsch!（说）", a: ["spricht"], hint: "sprechen → er" },
      { type: "choice", q: "Ich wohne mit ___ Bruder zusammen.", options: ["mein", "meinem", "meine"], a: "meinem", explain: "mit + 第三格，阳性 → meinem（以后会系统学，先认识）" }
    ]
  },
  {
    id: "2026-11-26",
    date: "2026-11-26",
    title: "动词位置（第 1 位 / 第 2 位）· 状语前置 · arbeiten · warten · reden · finden · 道谢 · 等一下 · 德语区首都 · 数字 0–20",
    listen: "zahlen.html",   // 数字 0–20 听说写练习页
    listenTitle: "数字 0–100 · 价格 听说写",
    listenDesc: "数字 0–20 听说写练习（听数字、听电话号码、开口说、拼写）",
    topics: ["数字 0–20 · 电话号码", "动词第 1 位 = 问句，第 2 位 = 陈述句", "状语前置：Jetzt lebt er …", "词干 -t / -d 结尾的动词加 e", "Sie / sie / ihr", "道谢的说法", "Warte mal! / Warten Sie mal!", "Servus / Grüezi · Berlin / Wien / Bern", "leben vs. wohnen"],
    notes: "笔记核对：\n" +
      "• ⚠ **Sie（大写）= 您**，对一个人或几个人都可以用；但「**你们**」是 **ihr**，不是 Sie。笔记里写的「Sie 您/你们」要改成「Sie 您（您们）· ihr 你们」。\n" +
      "• ⚠ **Servus!** 是**南德（巴伐利亚）和奥地利**的问候语，不是瑞士的。瑞士说 **Grüezi!**（笔记写成 Grüzi，少了 e）。\n" +
      "• ⚠ 瑞士首都是 **Bern**（伯尔尼）✓；**Zürich** 是瑞士最大的城市，但不是首都。\n" +
      "• ⚠ 表头 **abeiten / abbeiten** → **arbeiten**（第一个字母后面有 r）。\n" +
      "• ⚠「♡-lichen Dann」→ **Herzlichen Dank!**（Dank 结尾是 k；herzlich 来自 das Herz = 心）。\n" +
      "• 红笔「Bitter weiter」→ **Bitte weiter!**（bitter = 苦的，bitte = 请）。\n" +
      "• **Pause** 是名词，要大写：Hast du jetzt **Pause**? · die Pause。\n" +
      "• 「Mein DK geht jetzt gleich weiter」里的 **DK** 我理解成 **Deutschkurs**（德语课）。如果老师指的是别的，告诉我再改。\n" +
      "• **Was ist los?** 加 denn 时 denn 放在 ist 后面：**Was ist denn los?** ✓\n" +
      "• ihr **redet** 你改对了 ✓；Wie **heißt** er denn? ✓；Wo lebt deine Familie? → die Familie 换成代词 **sie**：**Sie** lebt in China. ✓\n" +
      "• 你写的语序规则「主语跟在动词后面」完全正确 ✓。",
    conj: [
      { de: "arbeiten", zh: "工作", rule: "词干 t 结尾：du / er / ihr 前加 e", forms: ["arbeite", "arbeitest", "arbeitet", "arbeiten", "arbeitet", "arbeiten"], notes: "⚠ 拼写 ar-bei-ten，别漏 r" },
      { de: "warten", zh: "等待", rule: "词干 t 结尾：du / er / ihr 前加 e", forms: ["warte", "wartest", "wartet", "warten", "wartet", "warten"] },
      { de: "reden", zh: "说话；谈话", rule: "词干 d 结尾：du / er / ihr 前加 e", forms: ["rede", "redest", "redet", "reden", "redet", "reden"] },
      { de: "finden", zh: "找到；觉得", rule: "词干 d 结尾：du / er / ihr 前加 e", forms: ["finde", "findest", "findet", "finden", "findet", "finden"] }
    ],
    vocab: [
      // —— 动词 ——
      { de: "arbeiten", pos: "Verb", zh: "工作", example: "Er arbeitet in Berlin.", exampleZh: "他在柏林工作。", notes: "du arbeit**est**, er arbeit**et**, ihr arbeit**et**（词干 t 结尾加 e）" },
      { de: "reden", pos: "Verb", zh: "说话；谈话", example: "Wir reden über die Familie.", exampleZh: "我们在聊家庭。", notes: "du red**est**, er red**et** · ≈ sprechen（更口语）" },
      { de: "finden", pos: "Verb", zh: "找到；觉得", example: "Wie findest du Aachen? – Ich finde Aachen schön.", exampleZh: "你觉得亚琛怎么样？– 我觉得亚琛很美。", notes: "du find**est**, er find**et** · 两个意思：找到 / 觉得" },
      { de: "zeigen", pos: "Verb", zh: "展示；给……看", example: "Lisa zeigt ihr Buch.", exampleZh: "Lisa 给大家看她的书。", notes: "规则变化：du zeigst, er zeigt · g 不发「格」的重音，轻轻带过" },
      { de: "meinen", pos: "Verb", zh: "认为；意思是", example: "Was meinen Sie?", exampleZh: "您怎么看？/ 您是什么意思？", notes: "Was meinst du? = 你觉得呢？/ 你什么意思？" },
      { de: "danken", pos: "Verb", zh: "感谢", example: "Ich danke Ihnen.", exampleZh: "我感谢您。", notes: "danken + 第三格：Ich danke **Ihnen** / **dir**" },
      { de: "sich bedanken", pos: "Verb", zh: "道谢（bei + 人）", example: "Ich bedanke mich bei Ihnen.", exampleZh: "我向您道谢。", notes: "比 Ich danke Ihnen 更正式" },
      // —— 名词 ——
      { de: "Pause", gender: "f", plural: "-n", zh: "休息；课间休息", example: "Ich habe jetzt Pause.", exampleZh: "我现在休息。", notes: "Pause haben = 在休息（不加冠词）· 名词要大写" },
      { de: "Hauptstadt", gender: "f", plural: "Hauptstädte", zh: "首都", example: "Berlin ist die Hauptstadt von Deutschland.", exampleZh: "柏林是德国的首都。", notes: "Haupt（主要的）+ **die** Stadt → die" },
      { de: "Moment", gender: "m", plural: "-e", zh: "片刻；一会儿", example: "Moment mal!", exampleZh: "等一下！", notes: "重音在后：Mo-MENT" },
      { de: "Dank", gender: "m", plural: "（一般不用复数）", zh: "感谢", example: "Vielen Dank!", exampleZh: "非常感谢！" },
      { de: "Deutschkurs", gender: "m", plural: "-e", zh: "德语课", example: "Mein Deutschkurs geht jetzt gleich weiter.", exampleZh: "我的德语课马上就要继续了。", notes: "Deutsch + **der** Kurs → der" },
      // —— 城市 / 地区 ——
      { de: "Berlin", pos: "城市", zh: "柏林（德国首都）", example: "Berlin ist die Hauptstadt von Deutschland.", exampleZh: "柏林是德国的首都。", notes: "重音在后：Ber-LIN" },
      { de: "Wien", pos: "城市", zh: "维也纳（奥地利首都）", example: "Wien ist die Hauptstadt von Österreich.", exampleZh: "维也纳是奥地利的首都。", notes: "W 读 [v]，ie 读长音「衣」：[viːn]" },
      { de: "Bern", pos: "城市", zh: "伯尔尼（瑞士首都）", example: "Die Hauptstadt der Schweiz ist Bern.", exampleZh: "瑞士的首都是伯尔尼。", notes: "der Schweiz = 瑞士的（die Schweiz 要带冠词）" },
      { de: "Zürich", pos: "城市", zh: "苏黎世（瑞士最大城市）", example: "Zürich ist eine Stadt in der Schweiz.", exampleZh: "苏黎世是瑞士的一个城市。", notes: "⚠ 最大城市，但**不是**首都！首都是 Bern" },
      { de: "Bayern", pos: "地区", zh: "巴伐利亚（德国南部的州）", example: "Ich wohne in Bayern.", exampleZh: "我住在巴伐利亚。", notes: "不带冠词 · 那里打招呼说 Servus!" },
      // —— 副词 / 小词 ——
      { de: "gleich", pos: "Adv", zh: "马上；立刻", example: "Ich komme gleich!", exampleZh: "我马上来！", notes: "jetzt gleich = 现在马上" },
      { de: "weiter", pos: "Adv", zh: "继续；接着", example: "Bitte weiter!", exampleZh: "请继续！", notes: "weitergehen = 继续进行：Der Kurs geht weiter." },
      { de: "genau", pos: "Adv", zh: "正是；没错；确切地", example: "Ja, genau!", exampleZh: "对，没错！" },
      { de: "mal", pos: "Partikel", zh: "一下（让语气更缓和）", example: "Warte mal!", exampleZh: "等一下！" },
      { de: "denn", pos: "Partikel", zh: "（问句语气词）到底；呢", example: "Was ist denn los?", exampleZh: "到底怎么了？", notes: "放在动词 + 主语后面，让问题更自然、更关切；可以不翻译" },
      { de: "herzlich", pos: "Adj", zh: "衷心的；热情的", example: "Herzlichen Dank!", exampleZh: "衷心感谢！", notes: "das Herz（心）+ -lich" },
      { de: "zwanzig", pos: "Zahl", zh: "二十（20）", example: "Ich bin zwanzig Jahre alt.", exampleZh: "我二十岁。", notes: "z 读 [ts]；词尾 -ig 读 [ɪç]，像 ich：zwan-zich" },
      // —— 课本 D：Zahlen und Personalien ——
      { de: "null", pos: "Zahl", zh: "零（0）", example: "Meine Telefonnummer ist null eins sieben.", exampleZh: "我的电话号码是 017……", notes: "u 读短音「怒」" },
      { de: "eins", pos: "Zahl", zh: "一（1）", example: "Eins, zwei, drei!", exampleZh: "一、二、三！", notes: "单独数数说 eins；名词前说 ein / eine：ein Kind" },
      { de: "zwei", pos: "Zahl", zh: "二（2）", example: "Ich habe zwei Kinder.", exampleZh: "我有两个孩子。", notes: "打电话时常说 **zwo**，免得和 drei 听混" },
      { de: "drei", pos: "Zahl", zh: "三（3）", example: "Ich habe drei Geschwister.", exampleZh: "我有三个兄弟姐妹。" },
      { de: "vier", pos: "Zahl", zh: "四（4）", example: "Ich bin seit vier Monaten in Deutschland.", exampleZh: "我来德国四个月了。", notes: "v 读 [f]：「fiːɐ」" },
      { de: "fünf", pos: "Zahl", zh: "五（5）", example: "Meine Tochter ist fünf Jahre alt.", exampleZh: "我女儿五岁。", notes: "ü：嘴唇撮圆发「衣」" },
      { de: "sechs", pos: "Zahl", zh: "六（6）", example: "Sie geht um sechs Uhr nach Hause.", exampleZh: "她六点回家。", notes: "s 开头读 [z]，chs 读 [ks]：「zeks」" },
      { de: "sieben", pos: "Zahl", zh: "七（7）", example: "Sie steht um sieben Uhr auf.", exampleZh: "她七点起床。" },
      { de: "acht", pos: "Zahl", zh: "八（8）", example: "Ich stehe um acht Uhr auf.", exampleZh: "我八点起床。", notes: "a 后面 ch 是喉音 [x]" },
      { de: "neun", pos: "Zahl", zh: "九（9）", example: "Um neun Uhr habe ich Deutschkurs.", exampleZh: "我九点上德语课。", notes: "eu 读「奥伊」" },
      { de: "zehn", pos: "Zahl", zh: "十（10）", example: "Um zehn Uhr geht sie ins Bett.", exampleZh: "她十点上床睡觉。", notes: "z 读 [ts]，h 不发音，e 拉长" },
      { de: "elf", pos: "Zahl", zh: "十一（11）", example: "Ich habe elf Bücher.", exampleZh: "我有十一本书。" },
      { de: "zwölf", pos: "Zahl", zh: "十二（12）", example: "Um zwölf Uhr habe ich Pause.", exampleZh: "我十二点休息。", notes: "ö：嘴型发 o，舌头发 e" },
      { de: "dreizehn", pos: "Zahl", zh: "十三（13）", notes: "13–19 = 个位 + zehn" },
      { de: "vierzehn", pos: "Zahl", zh: "十四（14）", notes: "vier + zehn" },
      { de: "fünfzehn", pos: "Zahl", zh: "十五（15）", notes: "fünf + zehn" },
      { de: "sechzehn", pos: "Zahl", zh: "十六（16）", notes: "⚠ sech**s** 的 s 去掉：sechzehn（不是 sechszehn）" },
      { de: "siebzehn", pos: "Zahl", zh: "十七（17）", notes: "⚠ sieb**en** 的 en 去掉：siebzehn（不是 siebenzehn）" },
      { de: "achtzehn", pos: "Zahl", zh: "十八（18）", notes: "acht + zehn，t 和 z 都要读出来" },
      { de: "neunzehn", pos: "Zahl", zh: "十九（19）", notes: "neun + zehn" },
      { de: "Zahl", gender: "f", plural: "-en", zh: "数字", example: "Hören Sie die Zahlen.", exampleZh: "请您听这些数字。" },
      { de: "Telefonnummer", gender: "f", plural: "-n", zh: "电话号码", example: "Wie ist Ihre Telefonnummer?", exampleZh: "您的电话号码是多少？", notes: "das Telefon + **die** Nummer → die" },
      { de: "Gespräch", gender: "n", plural: "-e", zh: "对话；谈话", example: "Hören Sie das Gespräch.", exampleZh: "请您听这段对话。" },
      { de: "Formular", gender: "n", plural: "-e", zh: "表格", example: "Ergänzen Sie das Formular.", exampleZh: "请您把表格填完整。", notes: "重音在后：For-mu-LAR" },
      { de: "Personalien", gender: "pl", plural: "（只有复数）", zh: "个人资料（姓名、出生日期、地址等）", example: "Zahlen und Personalien", exampleZh: "数字与个人资料" },
      { de: "Spanien", pos: "国家", zh: "西班牙", example: "Isabel kommt aus Spanien.", exampleZh: "Isabel 来自西班牙。", notes: "语言：Spanisch · 不带冠词" }
    ],
    phrases: [
      { de: "Was meinen Sie?", zh: "您怎么看？/ 您什么意思？（对 Sie）" },
      { de: "Was meinst du?", zh: "你觉得呢？/ 你什么意思？（对 du）" },
      { de: "Ach so!", zh: "原来如此！哦，这样啊！" },
      { de: "Was ist los?", zh: "怎么了？" },
      { de: "Was ist denn los?", zh: "到底怎么了？（看到对方表情不好时）" },
      { de: "Oje!", zh: "哎呀！" },
      { de: "Mein Deutschkurs geht jetzt gleich weiter.", zh: "我的德语课马上就要继续了。" },
      { de: "Bitte weiter!", zh: "请继续！" },
      { de: "Los, los!", zh: "快，快！" },
      { de: "Komm, komm!", zh: "来，来！快来！（对 du）" },
      { de: "Servus!", zh: "你好！/ 再见！（南德、奥地利）" },
      { de: "Grüezi!", zh: "你好！（瑞士）" },
      { de: "Ja, genau.", zh: "对，没错。" },
      { de: "Ja, stimmt.", zh: "对，是这样。" },
      { de: "Ja, richtig.", zh: "对，正确。" },
      { de: "Hast du jetzt Pause?", zh: "你现在休息吗？" },
      { de: "Ich habe jetzt Pause.", zh: "我现在休息。" },
      { de: "Danke schön!", zh: "谢谢！" },
      { de: "Danke sehr!", zh: "非常感谢！" },
      { de: "Vielen Dank!", zh: "非常感谢！" },
      { de: "Tausend Dank!", zh: "千恩万谢！" },
      { de: "Herzlichen Dank!", zh: "衷心感谢！" },
      { de: "Ich danke Ihnen.", zh: "我感谢您。" },
      { de: "Ich bedanke mich bei Ihnen.", zh: "我向您道谢。（正式）" },
      { de: "Moment mal!", zh: "等一下！" },
      { de: "Warte kurz!", zh: "稍等！（对熟人 du）" },
      { de: "Warte mal!", zh: "等一下！（对熟人 du）" },
      { de: "Warten Sie kurz!", zh: "请您稍等！（对 Sie）" },
      { de: "Warten Sie mal!", zh: "请您等一下！（对 Sie）" },
      { de: "Wo lebt deine Familie? – Sie lebt in China.", zh: "你的家人住在哪里？– 他们住在中国。" },
      { de: "Wie heißt er denn?", zh: "他叫什么名字呀？" },
      { de: "Wie ist Ihre Telefonnummer?", zh: "您的电话号码是多少？" },
      { de: "Wie ist deine Telefonnummer?", zh: "你的电话号码是多少？" },
      { de: "Meine Telefonnummer ist null eins sieben, elf, zwölf, zwanzig.", zh: "我的电话号码是 017 11 12 20。" },
      { de: "Hören Sie und sprechen Sie nach.", zh: "请听并跟读。（课本指令）" },
      { de: "Kreuzen Sie an.", zh: "请打叉选出。（课本指令）" },
      { de: "Ergänzen Sie das Formular.", zh: "请把表格填完整。（课本指令）" },
      { de: "Hören Sie und lesen Sie das Gespräch.", zh: "请听并阅读对话。（课本指令）" }
    ],
    grammar: [
      {
        title: "动词的位置：第 1 位 = 问句，第 2 位 = 陈述句",
        explanation: "**动词在第 1 位** → 是非问句（Frage），回答 Ja / Nein：\n**Hast** du jetzt Pause?\n" +
          "**动词在第 2 位** → 陈述句（Aussage）：Ich **habe** jetzt Pause.\n" +
          "W-问句也是第 2 位：Wo **lebt** deine Familie?\n" +
          "「第 2 位」指第 2 个**成分**，不是第 2 个单词：Meine Familie | **lebt** | in China.",
        examples: ["Hast du jetzt Pause?", "Ich habe jetzt Pause.", "Wo lebt deine Familie?"]
      },
      {
        title: "正语序 vs. 状语前置（反语序）",
        explanation: "**正语序**：主语 + 动词 + 其他 → Er **lebt** jetzt in Österreich.\n" +
          "**状语前置**：把时间词（jetzt, heute, um … Uhr …）放到句首，**动词仍然第 2 位**，主语跑到动词后面：\n" +
          "**Jetzt lebt er** in Österreich.\n" +
          "⚠ 不能说 Jetzt er lebt …（动词跑到第 3 位了）。",
        examples: ["Er lebt jetzt in Österreich.", "Jetzt lebt er in Österreich.", "Heute arbeite ich in Aachen.", "Um zehn Uhr habe ich Pause."]
      },
      {
        title: "词干以 -t / -d 结尾的动词：加 e 好发音",
        explanation: "arbei**t**-en · war**t**-en · re**d**-en · fin**d**-en\n" +
          "在 **du（-st）、er/sie/es（-t）、ihr（-t）** 前面多加一个 **e**：\n" +
          "du arbeit**est** · er arbeit**et** · ihr arbeit**et**\n" +
          "du red**est** · er red**et** · ihr red**et**\n" +
          "ich / wir / sie / Sie 照常：ich arbeite, wir arbeiten。\n" +
          "⚠ 对比 11-24 的 **halten**（强变化）：du **hältst**, er **hält**——变音的动词 er 不加 e。",
        examples: ["Du arbeitest viel.", "Er wartet.", "Ihr redet zu laut.", "Wie findest du Aachen?"]
      },
      {
        title: "Sie / sie / ihr 别搞混",
        explanation: "**Sie**（大写）= **您**（一个或几个人都行）→ 动词原形：Sie **leben**\n" +
          "**sie** + 单数动词 = **她**：sie **lebt**\n" +
          "**sie** + 复数动词 = **他们 / 她们**：sie **leben**\n" +
          "**ihr** = **你们**（熟人）→ ihr **lebt**\n" +
          "⚠ 「你们」不是 Sie，是 **ihr**。",
        examples: ["Wo leben Sie?", "Sie lebt in Wien.", "Sie leben in Bern.", "Wo lebt ihr?"]
      },
      {
        title: "用代词替换名词：die → sie, der → er, das → es",
        explanation: "回答时不重复名词，用代词，**跟着名词的词性走**：\n" +
          "**die** Familie → **sie**：Wo lebt deine Familie? – **Sie** lebt in China.\n" +
          "**der** Bruder → **er**：Wo wohnt dein Bruder? – **Er** wohnt in Berlin.\n" +
          "**das** Mädchen → **es**：Wie heißt das Mädchen? – **Es** heißt Lisa.",
        examples: ["Wo lebt deine Familie? – Sie lebt in China.", "Wo wohnt dein Bruder? – Er wohnt in Berlin."]
      },
      {
        title: "请别人「等一下」：du 和 Sie 的命令式",
        explanation: "**对 du**：词干（+ e）：**Warte** mal! · **Komm**! · **Warte** kurz!\n" +
          "**对 Sie**：原形 + Sie：**Warten Sie** mal! · **Kommen Sie**!\n" +
          "**mal**（一下）和 **kurz**（短暂地）让语气更客气。\n" +
          "最简单、谁都能用：**Moment mal!**",
        examples: ["Warte mal!", "Warte kurz!", "Warten Sie mal!", "Warten Sie kurz!", "Moment mal!"]
      },
      {
        title: "道谢：从普通到隆重",
        explanation: "**Danke!** → **Danke schön! / Danke sehr!** → **Vielen Dank!** → **Tausend Dank! / Herzlichen Dank!**\n" +
          "完整句子：Ich **danke** Ihnen.（danke 是动词 danken）· Ich **bedanke mich bei** Ihnen.（最正式）\n" +
          "回答都可以说：**Bitte!** / **Bitte schön!**",
        examples: ["Vielen Dank!", "Herzlichen Dank!", "Ich danke Ihnen.", "Ich bedanke mich bei Ihnen."]
      },
      {
        title: "leben vs. wohnen",
        explanation: "**wohnen** = 住在（具体的城市、街道、房子）：Ich **wohne** in Hanau.\n" +
          "**leben** = 生活（更大的范围：国家、和谁一起、人生状态）：Ich **lebe** in Deutschland. · Ich **lebe** mit meiner Partnerin zusammen.\n" +
          "说城市时两个都能用，但说「住址」一定用 wohnen。",
        examples: ["Ich wohne in Hanau.", "Ich lebe in Deutschland."]
      },
      {
        title: "德语区：首都和问候语",
        explanation: "**Deutschland** → 首都 **Berlin**\n" +
          "**Österreich** → 首都 **Wien**；打招呼 **Servus!**（南德巴伐利亚也说）\n" +
          "**die Schweiz** → 首都 **Bern**（最大城市是 Zürich）；打招呼 **Grüezi!**",
        examples: ["Berlin ist die Hauptstadt von Deutschland.", "Wien ist die Hauptstadt von Österreich.", "Die Hauptstadt der Schweiz ist Bern."]
      },
      {
        title: "语气词 denn",
        explanation: "问句里加 **denn**，语气更自然、更关心，可以不翻译（≈「呢 / 到底」）。\n" +
          "位置：动词 + 主语 **后面**：Was ist **denn** los? · Wie heißt er **denn**?",
        examples: ["Was ist denn los?", "Wie heißt er denn?"]
      },
      {
        title: "数字 0–20",
        explanation: "**0–12 要单独背**：null, eins, zwei, drei, vier, fünf, sechs, sieben, acht, neun, zehn, **elf**, **zwölf**\n" +
          "**13–19 = 个位 + zehn**：drei**zehn**, vier**zehn**, fünf**zehn** …\n" +
          "⚠ 两个特例：**sechzehn**（sechs 去掉 s）· **siebzehn**（sieben 去掉 en）\n" +
          "**20 = zwanzig**（词尾 -ig 读 [ɪç]，像 ich）\n" +
          "**eins vs. ein**：单独数数说 eins；名词前说 ein Kind / eine Schwester。\n" +
          "**电话号码**：一位一位读（null, eins, sieben）或两位一组读（elf, zwölf, zwanzig）；电话里 zwei 常说成 **zwo**。\n" +
          "**听力易混**：zwei / drei · sechs / sechzehn · sechzehn / siebzehn · drei / dreizehn。\n" +
          "专门的听说写练习见本课的「听力页」（zahlen.html）。",
        examples: ["null, eins, zwei, drei, vier, fünf", "sechs, sieben, acht, neun, zehn", "elf, zwölf, dreizehn, vierzehn, fünfzehn", "sechzehn, siebzehn, achtzehn, neunzehn, zwanzig"]
      }
    ],
    exercises: [
      // ====== 动词位置 ======
      { type: "order", q: "你现在休息吗？", a: "Hast du jetzt Pause?", explain: "是非问句：动词第 1 位" },
      { type: "order", q: "我现在休息。", a: "Ich habe jetzt Pause.", explain: "陈述句：动词第 2 位" },
      { type: "order", q: "现在他住在奥地利。", a: "Jetzt lebt er in Österreich.", explain: "jetzt 放句首 → 动词仍第 2 位，主语在动词后" },
      { type: "order", q: "今天我在亚琛工作。", a: "Heute arbeite ich in Aachen." },
      { type: "order", q: "你的家人住在哪里？", a: "Wo lebt deine Familie?" },
      { type: "choice", q: "Jetzt ___ in Wien.（他现在住在维也纳）", options: ["er lebt", "lebt er", "leben er"], a: "lebt er", explain: "状语前置：动词第 2 位，主语跟在后面" },
      { type: "choice", q: "Um zehn Uhr ___ Pause.", options: ["ich habe", "habe ich", "hast ich"], a: "habe ich" },
      { type: "choice", q: "动词放在第 1 位的句子是：", options: ["陈述句", "是非问句", "W-问句"], a: "是非问句" },
      // ====== -t / -d 动词 ======
      { type: "cloze", q: "Du ___ viel.（工作）", a: ["arbeitest"], hint: "arbeiten → du", explain: "词干 t 结尾 → du 加 -est" },
      { type: "cloze", q: "Er ___ in Berlin.（工作）", a: ["arbeitet"], hint: "arbeiten → er" },
      { type: "cloze", q: "Wir ___ in Aachen.（工作）", a: ["arbeiten"], hint: "arbeiten → wir" },
      { type: "cloze", q: "Sie ___ hier.（她在这儿等）", a: ["wartet"], hint: "warten → sie（她）" },
      { type: "cloze", q: "Ihr ___ zu laut!（说话）", a: ["redet"], hint: "reden → ihr" },
      { type: "cloze", q: "Wie ___ du Aachen?（觉得）", a: ["findest"], hint: "finden → du" },
      { type: "cloze", q: "Ich ___ Aachen schön.（觉得）", a: ["finde"], hint: "finden → ich" },
      { type: "choice", q: "Er ___ .（等）", options: ["wartt", "wartet", "warten"], a: "wartet", explain: "wart + e + t" },
      { type: "choice", q: "Du ___ .（说话）", options: ["redst", "redest", "redet"], a: "redest" },
      { type: "choice", q: "对比：du ___（halten）", options: ["haltest", "hältst", "hältest"], a: "hältst", explain: "halten 是 a → ä 的强变化动词，du hältst / er hält，不加 e" },
      // ====== Sie / sie / ihr ======
      { type: "choice", q: "「你们」在德语里是：", options: ["Sie", "ihr", "sie"], a: "ihr", explain: "Sie = 您；ihr = 你们" },
      { type: "choice", q: "Wo ___ ihr?（住）", options: ["wohnt", "wohnen", "wohnst"], a: "wohnt" },
      { type: "choice", q: "Sie ___ in Wien.（她住在维也纳）", options: ["lebt", "leben", "lebst"], a: "lebt", explain: "sie + 单数动词 = 她" },
      { type: "cloze", q: "Wo lebt deine Familie? – ___ lebt in China.", a: ["Sie"], hint: "die Familie → ?", explain: "die Familie → sie（句首大写）" },
      { type: "cloze", q: "Wo wohnt dein Bruder? – ___ wohnt in Berlin.", a: ["Er"], hint: "der Bruder → ?" },
      // ====== 等一下 / 道谢 / 口语 ======
      { type: "choice", q: "对老师说「请您稍等」：", options: ["Warte kurz!", "Warten Sie kurz!", "Wartet kurz!"], a: "Warten Sie kurz!" },
      { type: "cloze", q: "___ mal!（对朋友：等一下）", a: ["Warte"], hint: "warten → du 的命令式" },
      { type: "cloze", q: "___ mal!（不分对象：等一下 = 片刻）", a: ["Moment"] },
      { type: "cloze", q: "___ Dank!（衷心感谢）", a: ["Herzlichen"], explain: "herzlich + en；Dank 结尾是 k" },
      { type: "cloze", q: "Vielen ___!", a: ["Dank"] },
      { type: "cloze", q: "Ich ___ Ihnen.（我感谢您）", a: ["danke"], hint: "danken → ich" },
      { type: "cloze", q: "Was ist ___ los?（到底怎么了）", a: ["denn"] },
      { type: "cloze", q: "Was ___ Sie?（您怎么看）", a: ["meinen"], hint: "meinen → Sie" },
      { type: "cloze", q: "Was ___ du?（你怎么看）", a: ["meinst"], hint: "meinen → du" },
      { type: "choice", q: "Er arbeitet in Berlin, oder? – Ja, ___.", options: ["genau", "gleich", "weiter"], a: "genau" },
      { type: "choice", q: "Mein Deutschkurs geht jetzt ___ weiter.（马上）", options: ["gleich", "genau", "mal"], a: "gleich" },
      // ====== 德语区 ======
      { type: "choice", q: "Die Hauptstadt der Schweiz ist ___.", options: ["Zürich", "Bern", "Wien"], a: "Bern", explain: "Zürich 是最大城市，但首都是 Bern" },
      { type: "choice", q: "Wien ist die Hauptstadt von ___.", options: ["Deutschland", "Österreich", "der Schweiz"], a: "Österreich" },
      { type: "choice", q: "在瑞士打招呼说：", options: ["Servus!", "Grüezi!", "Moin!"], a: "Grüezi!", explain: "Servus = 南德 / 奥地利" },
      { type: "choice", q: "___ Hauptstadt", options: ["der", "die", "das"], a: "die", explain: "die Stadt → die Hauptstadt" },
      { type: "translate", q: "柏林是德国的首都。", a: "Berlin ist die Hauptstadt von Deutschland." },
      // ====== leben / wohnen ======
      { type: "choice", q: "Ich ___ in der Bahnhofstraße 5.（住址）", options: ["wohne", "lebe"], a: "wohne", explain: "具体住址用 wohnen" },
      // ====== 复习薄弱词（ledig, scharf, hässlich, verlobt, sprichst, mit meinem, gesund, leise, einfach）======
      { type: "cloze", q: "Jetzt ist er ___.（单身）", a: ["ledig"], explain: "ledig = 单身（状语前置：Jetzt ist er …）" },
      { type: "cloze", q: "Heute ist das Essen zu ___!（辣）", a: ["scharf"] },
      { type: "cloze", q: "Das Haus ist nicht schön, es ist ___.（丑）", a: ["hässlich"], explain: "注意 ss" },
      { type: "cloze", q: "Jetzt ist meine Schwester ___.（订婚）", a: ["verlobt"] },
      { type: "cloze", q: "Du ___ sehr gut Deutsch! – Herzlichen Dank!", a: ["sprichst"], hint: "sprechen → du" },
      { type: "choice", q: "Ich arbeite mit ___ Partner zusammen.", options: ["mein", "meinem", "meine"], a: "meinem", explain: "mit + 阳性 → meinem" },
      { type: "choice", q: "krank ↔ ?", options: ["gesund", "glücklich", "genau"], a: "gesund" },
      { type: "choice", q: "Ihr redet zu laut! Bitte ___!", options: ["leise", "leicht", "leer"], a: "leise", explain: "laut ↔ leise" },
      { type: "choice", q: "Deutsch ist nicht schwierig, Deutsch ist ___!", options: ["einfach", "sauber", "kurz"], a: "einfach" },
      // ====== 翻译 ======
      { type: "translate", q: "现在我住在德国。（时间词放句首）", a: "Jetzt lebe ich in Deutschland." },
      { type: "translate", q: "你们在哪里工作？", a: "Wo arbeitet ihr?" },
      { type: "translate", q: "请您稍等！我马上来！", a: "Warten Sie kurz! Ich komme gleich!" },
      { type: "translate", q: "你觉得亚琛怎么样？", a: "Wie findest du Aachen?" },
      // ====== 数字 0–20 ======
      { type: "cloze", q: "16 = ___", a: ["sechzehn"], explain: "sechs 的 s 去掉：sechzehn" },
      { type: "cloze", q: "17 = ___", a: ["siebzehn"], explain: "sieben 的 en 去掉：siebzehn" },
      { type: "cloze", q: "12 = ___", a: ["zwölf"] },
      { type: "cloze", q: "11 = ___", a: ["elf"] },
      { type: "cloze", q: "20 = ___", a: ["zwanzig"] },
      { type: "cloze", q: "15 = ___", a: ["fünfzehn"] },
      { type: "cloze", q: "18 = ___", a: ["achtzehn"] },
      { type: "cloze", q: "0 = ___", a: ["null"] },
      { type: "choice", q: "siebzehn = ?", options: ["7", "17", "70"], a: "17" },
      { type: "choice", q: "16 怎么写？", options: ["sechszehn", "sechzehn", "sechzen"], a: "sechzehn" },
      { type: "choice", q: "17 怎么写？", options: ["siebenzehn", "siebzehn", "siebzehen"], a: "siebzehn" },
      { type: "choice", q: "Ich habe ___ Kind.", options: ["eins", "ein"], a: "ein", explain: "名词前用 ein；单独数数才说 eins" },
      { type: "cloze", q: "Wie ist Ihre ___?（电话号码）", a: ["Telefonnummer"] },
      { type: "translate", q: "我的电话号码是 11 12 20。", a: "Meine Telefonnummer ist elf, zwölf, zwanzig." },
      { type: "order", q: "您的电话号码是多少？", a: "Wie ist Ihre Telefonnummer?" }
    ]
  },
  {
    id: "2026-11-28",
    date: "2026-11-28",
    title: "Lektion 3 Einkaufen：Haben wir Zucker? · 食品 · kein / nicht · möchten + 原形 · 0 位连词 · Test Lektion 2 复盘",
    topics: ["食品名词 + 词性", "物质名词不加冠词：Haben wir Zucker?", "kein / keine / keinen vs. nicht", "第四格：einen Kuchen / eine Torte / Eier", "möchten + 原形放句尾", "0 位连词 aber / und / oder / denn", "问句语调 ↗ ↘", "价格：Das macht 2,40 €", "Test Lektion 2 错题复盘"],
    notes: "**今天的考点（根据课本 + 练习册 + Test Lektion 2）：**\n" +
      "① **食品词 + 词性**：练习册 1–3 题全在考拼写，A1 在考认词。要连冠词一起背：**der** Zucker / **das** Mehl / **die** Butter / **die** Milch。\n" +
      "② **是非问句动词第 1 位**：**Haben** wir Zucker? → 回答 Ja. / Nein.；语调**上扬 ↗**。W-问句和陈述句**下降 ↘**。\n" +
      "③ **物质名词不加冠词**：Haben wir Zucker? / Wir brauchen Reis.（不说 einen Zucker）\n" +
      "④ **否定名词用 kein**，而且要跟着变：kein Ei · keine Milch · keine Eier · **keinen** Käse / Reis / Zucker（阳性做宾语 → keinen）。\n" +
      "⑤ **möchten + 原形**：动词 möchte 在第 2 位，**原形放句尾**：Ich **möchte** Pfannkuchen **backen**.\n" +
      "⑥ **Test Lektion 2**：mein/dein/Ihr、du 和 Sie 分清、sein / haben 变位、W-问句。\n\n" +
      "**📝 Test Lektion 2 要改的地方：**\n" +
      "• **6a (2)**：Hallo, **Sarah**. Na, wie geht's? → 对 Sarah 是 du 关系，答句要用 **Und dir?**，你写的 Und Ihnen ✗。\n" +
      "• **6a (3)**：对 Herr Mbuta 说 **Wie geht es Ihnen?** ✓（Wie geht's Ihnen? 口语也行）。注意是 **Ihnen**，不是 Ihren。\n" +
      "• **6b (4)**：Herr Mbuta, wo **wohnen** Sie? → 你写的 wohne ✗。Sie 后面动词要用 -en。\n" +
      "• **6b (5)**：**Wie** ist Ihre Adresse? → 你写的 **Wir** ✗。Wie = 怎样，Wir = 我们，只差一个字母，要小心！\n" +
      "• **4c**：词框里剩下的是 **Deine**（大写 D 因为在句首）→ **Deine** Tochter lebt in Paris, oder? 你写的 Ihre 在语法上也说得通，但这道题的答案是 Deine。\n" +
      "• 4a 改成 **Ihre** Kinder ✓（对 Frau Glöckl 用 Sie）；第 5 题全对 ✓；1–3 题都对 ✓。\n" +
      "• 练习册 3c 你先写了 **Salt**（英语），德语是 **Salz** ✓（z 读 [ts]）。\n\n" +
      "**📝 笔记更正：**\n" +
      "• 「möchen 语气比 wollen 委婉」→ 拼写是 **möchten**（别漏 t）。\n" +
      "• 你写的「er/sie/es + t」是一般规律，但 **möchten 是例外**：er/sie/es **möchte**（和 ich 一样，**没有 t**）。你画的箭头 ich = er 是对的 ✓。\n" +
      "• 表头 abeiten / abbeiten → **arbeiten**（第二次了，注意 r）。\n" +
      "• 「Von nicht kommt nichts」→ **Von nichts kommt nichts.**（两个都是 nichts）。\n" +
      "• 「das macht 2,4 €」→ 价格写 **2,40 €**，读作 **zwei Euro vierzig**。德语用逗号表示小数点 ✓。\n" +
      "• 名词要大写：**Küche, Kuchen, Pfannkuchen, Packung, Problem**（笔记里写成了小写）。\n" +
      "• 第一行我理解为 **Dann möchte ich Pfannkuchen backen.**（然后我想做煎饼。）如果原句不是这样，告诉我再改。\n" +
      "• 0 位连词常记作 **ADUSO**：**a**ber, **d**enn, **u**nd, **s**ondern（而是）, **o**der。它们不占位置，后面还是 主语 + 动词。\n" +
      "• **Scheiße** 是脏话（相当于「靠 / 该死」），朋友间可以听懂，但在课堂、对老师、正式场合不要说；说 **Mist!** 就行。\n" +
      "• kein 本身就替代了冠词（ein → kein），所以「前面没冠词」✓；否定形容词 / 动词 / 副词用 nicht ✓。",
    conj: [
      { de: "möchten", zh: "想要", rule: "⚠ er/sie/es 没有 -t：er möchte", forms: ["möchte", "möchtest", "möchte", "möchten", "möchtet", "möchten"], notes: "+ 原形放句尾：Ich möchte Tee trinken." },
      { de: "brauchen", zh: "需要", rule: "规则变化", forms: ["brauche", "brauchst", "braucht", "brauchen", "braucht", "brauchen"] },
      { de: "antworten", zh: "回答", rule: "词干 t 结尾：du / er / ihr 前加 e", forms: ["antworte", "antwortest", "antwortet", "antworten", "antwortet", "antworten"] }
    ],
    vocab: [
      // —— 食品 ——
      { de: "Zucker", gender: "m", plural: "（一般不用复数）", zh: "糖", example: "Haben wir Zucker? – Ja.", exampleZh: "我们有糖吗？– 有。" },
      { de: "Mehl", gender: "n", plural: "（一般不用复数）", zh: "面粉", example: "Zucker und Mehl haben wir auch.", exampleZh: "糖和面粉我们也有。" },
      { de: "Salz", gender: "n", plural: "（一般不用复数）", zh: "盐", example: "Haben Sie Salz? – Salz? Ja, natürlich.", exampleZh: "您有盐吗？– 盐？当然有。", notes: "⚠ 不是英语的 Salt；z 读 [ts]" },
      { de: "Reis", gender: "m", plural: "（一般不用复数）", zh: "米；米饭", example: "Haben wir Reis? – Nein. Wir brauchen Reis.", exampleZh: "我们有米吗？– 没有。我们需要米。" },
      { de: "Fisch", gender: "m", plural: "-e", zh: "鱼", example: "Wir brauchen Fisch.", exampleZh: "我们需要鱼。" },
      { de: "Fleisch", gender: "n", plural: "（没有复数）", zh: "肉", example: "Haben wir Fleisch? – Nein.", exampleZh: "我们有肉吗？– 没有。" },
      { de: "Bier", gender: "n", plural: "-e", zh: "啤酒", example: "Haben wir Bier?", exampleZh: "我们有啤酒吗？" },
      { de: "Wein", gender: "m", plural: "-e", zh: "葡萄酒", example: "Er kauft eine Flasche Wein.", exampleZh: "他买一瓶葡萄酒。", notes: "W 读 [v]，ei 读「爱」：[vaɪn]" },
      { de: "Mineralwasser", gender: "n", plural: "（一般不用复数）", zh: "矿泉水", example: "Ich trinke Mineralwasser.", exampleZh: "我喝矿泉水。", notes: "Mineral + **das** Wasser → das" },
      { de: "Butter", gender: "f", plural: "（没有复数）", zh: "黄油", example: "Wir brauchen Butter.", exampleZh: "我们需要黄油。", notes: "⚠ **die** Butter（阴性）" },
      { de: "Milch", gender: "f", plural: "（一般不用复数）", zh: "牛奶", example: "Wir haben keine Milch.", exampleZh: "我们没有牛奶。" },
      { de: "Käse", gender: "m", plural: "-", zh: "奶酪", example: "Wir haben keinen Käse.", exampleZh: "我们没有奶酪。", notes: "阳性做宾语 → kein**en** Käse" },
      { de: "Brot", gender: "n", plural: "-e", zh: "面包", example: "Haben wir Brot? – Nein.", exampleZh: "我们有面包吗？– 没有。" },
      { de: "Tee", gender: "m", plural: "-s", zh: "茶", example: "Möchtest du Tee oder Kaffee?", exampleZh: "你想要茶还是咖啡？" },
      { de: "Schokolade", gender: "f", plural: "-n", zh: "巧克力", example: "Kaufst du bitte Schokolade?", exampleZh: "你能买一下巧克力吗？", notes: "-e 结尾 → die" },
      { de: "Ei", gender: "n", plural: "-er", zh: "鸡蛋", example: "Aber ich brauche Eier.", exampleZh: "但是我需要鸡蛋。", notes: "das Ei → die Eier · ei 读「爱」" },
      { de: "Kuchen", gender: "m", plural: "-", zh: "蛋糕", example: "Ich backe einen Kuchen.", exampleZh: "我烤一个蛋糕。", notes: "阳性做宾语 → **einen** Kuchen" },
      { de: "Torte", gender: "f", plural: "-n", zh: "（奶油）大蛋糕；多层蛋糕", example: "Ich möchte eine Torte backen.", exampleZh: "我想做一个奶油蛋糕。" },
      { de: "Pfannkuchen", gender: "m", plural: "-", zh: "薄煎饼；可丽饼", example: "Dann möchte ich Pfannkuchen backen.", exampleZh: "然后我想做煎饼。", notes: "die Pfanne（平底锅）+ **der** Kuchen → der" },
      { de: "Packung", gender: "f", plural: "-en", zh: "包；盒（包装）", example: "Ich brauche eine Packung Zucker.", exampleZh: "我需要一包糖。", notes: "-ung 结尾 → 一定是 die" },
      { de: "Kühlschrank", gender: "m", plural: "Kühlschränke", zh: "冰箱", example: "Was haben wir im Kühlschrank?", exampleZh: "我们冰箱里有什么？", notes: "kühl（凉的）+ **der** Schrank（柜子）→ der" },
      { de: "Hunger", gender: "m", plural: "（没有复数）", zh: "饥饿", example: "Ich habe Hunger.", exampleZh: "我饿了。", notes: "Hunger haben = 饿（不加冠词）" },
      { de: "Problem", gender: "n", plural: "-e", zh: "问题；麻烦", example: "Kein Problem!", exampleZh: "没问题！" },
      { de: "Euro", gender: "m", plural: "-s（数字后不变）", zh: "欧元", example: "Das macht zwei Euro vierzig.", exampleZh: "一共 2.40 欧元。", notes: "zwei Euro（不说 zwei Euros）" },
      { de: "Entschuldigung", gender: "f", plural: "-en", zh: "对不起；打扰一下", example: "Entschuldigung. Haben Sie Eier?", exampleZh: "打扰一下，您有鸡蛋吗？" },
      // —— 动词 ——
      { de: "brauchen", pos: "Verb", zh: "需要", example: "Wir brauchen Reis.", exampleZh: "我们需要米。", notes: "+ 第四格：Ich brauche einen Kuchen." },
      { de: "möchten", pos: "Verb", zh: "想要", example: "Ich möchte Pfannkuchen backen.", exampleZh: "我想做煎饼。", notes: "比 wollen 委婉 · ⚠ er möchte（没有 t）" },
      { de: "antworten", pos: "Verb", zh: "回答", example: "Er antwortet nicht.", exampleZh: "他不回答。", notes: "du antwort**est**, er antwort**et**" },
      { de: "backen", pos: "Verb", zh: "烤；烘焙", example: "Ich backe einen Kuchen.", exampleZh: "我烤一个蛋糕。" },
      { de: "kaufen", pos: "Verb", zh: "买", example: "Kaufst du bitte Milch?", exampleZh: "你能买一下牛奶吗？", notes: "规则变化：du kaufst, er kauft" },
      { de: "machen", pos: "Verb", zh: "做；（价格）共计", example: "Das macht zwei Euro vierzig.", exampleZh: "一共 2.40 欧元。", notes: "Mach ich! = 我来做！（mache ich 的口语缩写）" },
      { de: "schmecken", pos: "Verb", zh: "（吃起来）味道……", example: "Die Pfannkuchen schmecken sehr gut!", exampleZh: "煎饼很好吃！", notes: "Die schmecken! = 它们很好吃！（die = sie）" },
      // —— 形容词 / 副词 / 连词 ——
      { de: "hungrig", pos: "Adj", zh: "饿的", example: "Ich bin hungrig.", exampleZh: "我饿了。", notes: "= Ich habe Hunger.（更常用）" },
      { de: "lecker", pos: "Adj", zh: "好吃的；美味的", example: "Der Kuchen ist lecker!", exampleZh: "蛋糕很好吃！" },
      { de: "wirklich", pos: "Adv", zh: "真的；确实", example: "Das ist wirklich lecker.", exampleZh: "这真的很好吃。" },
      { de: "echt", pos: "Adv", zh: "真的（口语）", example: "Echt? – Ja, echt!", exampleZh: "真的吗？– 真的！" },
      { de: "viel", pos: "Adv", zh: "多；很多", example: "Wir haben aber nicht sehr viel.", exampleZh: "但我们没有很多。" },
      { de: "natürlich", pos: "Adv", zh: "当然", example: "Salz? Ja, natürlich.", exampleZh: "盐？当然有。" },
      { de: "vielleicht", pos: "Adv", zh: "也许；可能", example: "Vielleicht haben wir noch Eier.", exampleZh: "也许我们还有鸡蛋。", notes: "放句首 → 动词第 2 位：Vielleicht **haben** wir …" },
      { de: "aber", pos: "Konj", zh: "但是", example: "Aber ich brauche Eier.", exampleZh: "但是我需要鸡蛋。", notes: "0 位连词：后面还是 主语 + 动词" },
      { de: "oder", pos: "Konj", zh: "或者；还是", example: "Möchtest du Tee oder Kaffee?", exampleZh: "你想要茶还是咖啡？" },
      { de: "Mist", pos: "Interj", zh: "糟了！倒霉！", example: "Mist! Wir haben keine Eier.", exampleZh: "糟了！我们没有鸡蛋了。", notes: "比 Scheiße 文明得多，日常可以说" }
    ],
    phrases: [
      { de: "Haben wir Zucker? – Ja.", zh: "我们有糖吗？– 有。" },
      { de: "Haben wir Brot? – Nein.", zh: "我们有面包吗？– 没有。" },
      { de: "Entschuldigung. Haben Sie Eier?", zh: "打扰一下，您有鸡蛋吗？" },
      { de: "Was haben wir?", zh: "我们有什么？" },
      { de: "Ich habe Hunger.", zh: "我饿了。" },
      { de: "Ich bin hungrig.", zh: "我饿了。" },
      { de: "Mal sehen.", zh: "看看吧。（最通用）" },
      { de: "Mal schauen.", zh: "看看吧。（口语，南德常用）" },
      { de: "Mal gucken.", zh: "看看吧。（日常口语）" },
      { de: "Wir haben aber nicht sehr viel.", zh: "但是我们没有很多。" },
      { de: "Zucker und Mehl haben wir auch.", zh: "糖和面粉我们也有。" },
      { de: "Aber ich brauche Eier.", zh: "但是我需要鸡蛋。" },
      { de: "Dann möchte ich Pfannkuchen backen.", zh: "然后我想做煎饼。" },
      { de: "Mach ich!", zh: "我来做！好的！（口语）" },
      { de: "Das macht zwei Euro vierzig.", zh: "一共 2.40 欧元。" },
      { de: "Die schmecken sehr gut!", zh: "它们很好吃！" },
      { de: "Kein Problem!", zh: "没问题！" },
      { de: "Von nichts kommt nichts.", zh: "一分耕耘一分收获。（字面：什么都不做就什么都没有）" },
      { de: "Kaufst du bitte Schokolade?", zh: "你能买一下巧克力吗？" },
      { de: "Hallo, Sarah. Na, wie geht's? – Danke, gut. Und dir?", zh: "你好 Sarah，怎么样？– 谢谢，很好。你呢？" },
      { de: "Guten Tag. Wie geht es Ihnen?", zh: "您好。您好吗？" },
      { de: "Wie ist Ihre Adresse?", zh: "您的地址是什么？" }
    ],
    grammar: [
      {
        title: "是非问句 vs. W-问句 · 语调 ↗ ↘",
        explanation: "**是非问句**：动词在**第 1 位**，回答 Ja / Nein，语调**上扬 ↗**：\n**Haben** wir Zucker? ↗ – Ja. ↘\n" +
          "**反问一个词**也上扬：Salz? ↗\n" +
          "**W-问句**：动词第 2 位，语调**下降 ↘**：Wo ist das denn? ↘\n" +
          "**陈述句**下降 ↘：Wir brauchen Reis. ↘",
        examples: ["Haben wir Zucker?", "Haben Sie Salz? – Salz? Ja, natürlich.", "Wo ist das denn? – Hier.", "Haben wir Reis? – Nein. Wir brauchen Reis."]
      },
      {
        title: "宾语放句首：Zucker und Mehl haben wir auch.",
        explanation: "强调某样东西时，可以把**宾语放到第 1 位**，**动词仍在第 2 位**，主语跑到动词后面：\n" +
          "Wir **haben** auch Zucker und Mehl. → **Zucker und Mehl** **haben** wir auch.\n" +
          "和 11-26 学的「Jetzt lebt er …」是同一条规则：**第 2 位永远是动词**。",
        examples: ["Zucker und Mehl haben wir auch.", "Wir haben auch Zucker und Mehl."]
      },
      {
        title: "物质名词不加冠词",
        explanation: "糖、面粉、米、牛奶、水这种**数不清的东西**，泛指时**不加冠词**：\n" +
          "Haben wir **Zucker**? · Wir brauchen **Reis**. · Ich trinke **Mineralwasser**.\n" +
          "要数的时候加量词：**eine Packung** Zucker（一包糖）· **eine Flasche** Wein（一瓶酒）。",
        examples: ["Haben wir Zucker?", "Ich brauche eine Packung Zucker.", "Er kauft eine Flasche Wein."]
      },
      {
        title: "kein / keine / keinen vs. nicht",
        explanation: "**否定名词 → kein**（它的变法和 ein 一样；没有冠词的名词也用 kein）：\n" +
          "das Ei → **kein** Ei · die Milch → **keine** Milch · 复数 Eier → **keine** Eier\n" +
          "**阳性做宾语 → keinen**：Wir haben **keinen** Käse / Reis / Zucker.\n" +
          "**否定形容词、动词、副词 → nicht**：Das ist **nicht** lecker. · Ich bin **nicht** hungrig.\n" +
          "⚠ Haben wir Reis? – Nein, wir haben **keinen** Reis.（不是 nicht Reis）",
        examples: ["Wir haben kein Ei.", "Wir haben keine Milch.", "Wir haben keine Eier.", "Wir haben keinen Käse.", "Ich bin nicht hungrig."]
      },
      {
        title: "第四格：haben / brauchen / möchten / backen + 宾语",
        explanation: "这些动词后面的东西是宾语（第四格）。**只有阳性变**：\n" +
          "der Kuchen → Ich backe **einen** Kuchen.\n" +
          "die Torte → Ich backe **eine** Torte.（不变）\n" +
          "das Ei → Ich brauche **ein** Ei.（不变）\n" +
          "复数没有不定冠词：Ich brauche **Eier**.（第四格和第一格一样）",
        examples: ["Ich backe einen Kuchen.", "Ich möchte eine Torte backen.", "Ich brauche ein Ei.", "Aber ich brauche Eier."]
      },
      {
        title: "möchten + 原形（句框）",
        explanation: "**主语 + möchte（第 2 位）+ 宾语 + 原形（句尾）**：\n" +
          "Ich **möchte** Pfannkuchen **backen**.\n" +
          "Dann **möchte** ich Pfannkuchen **backen**.（dann 放句首 → 主语在 möchte 后面）\n" +
          "**möchten 的变位**：ich möchte · du möchtest · **er/sie/es möchte**（⚠ 没有 t）· wir möchten · ihr möchtet · sie/Sie möchten\n" +
          "也可以不带原形：Ich möchte einen Tee.（我想要一杯茶。）",
        examples: ["Ich möchte Pfannkuchen backen.", "Dann möchte ich Pfannkuchen backen.", "Er möchte einen Kuchen backen.", "Möchtest du Tee oder Kaffee?"]
      },
      {
        title: "0 位连词：aber · denn · und · sondern · oder（ADUSO）",
        explanation: "这几个连词**不占位置**，后面照常 **主语 + 动词**：\n" +
          "**Aber** ich **brauche** Eier.（不是 Aber brauche ich）\n" +
          "Ich backe Pfannkuchen, **denn** ich **habe** Hunger.（denn = 因为）\n" +
          "Möchtest du Tee **oder** Kaffee?\n" +
          "对比：**vielleicht / dann / jetzt** 是副词，**要占第 1 位**：**Vielleicht haben** wir noch Eier. · **Dann möchte** ich …",
        examples: ["Aber ich brauche Eier.", "Ich backe Pfannkuchen, denn ich habe Hunger.", "Vielleicht haben wir noch Eier."]
      },
      {
        title: "价格：Das macht 2,40 €",
        explanation: "德语用**逗号**表示小数点：2,40 €。\n" +
          "读作 **zwei Euro vierzig**（先说欧元，再说分），不说 zwei Komma vier。\n" +
          "**Das macht …** = 一共……（收银台常听到）\n" +
          "Euro 跟在数字后面**不加 -s**：zwei Euro。",
        examples: ["Das macht zwei Euro vierzig.", "Das macht drei Euro."]
      },
      {
        title: "Test Lektion 2 复盘：du 还是 Sie？",
        explanation: "**看称呼判断**：叫名字（Hallo, Sarah / Na, …）→ **du**；Herr / Frau + 姓 → **Sie**。\n" +
          "du：Wie geht's **dir**? – Danke, gut. Und **dir**? · **dein / deine**\n" +
          "Sie：Wie geht es **Ihnen**? · **Ihr / Ihre** · wo **wohnen** Sie?\n" +
          "⚠ **Wie**（怎样）≠ **Wir**（我们）：**Wie** ist Ihre Adresse?",
        examples: ["Hallo, Sarah. Na, wie geht's? – Danke, gut. Und dir?", "Guten Tag. Wie geht es Ihnen?", "Herr Mbuta, wo wohnen Sie?", "Wie ist Ihre Adresse?"]
      }
    ],
    exercises: [
      // ====== 食品词性 ======
      { type: "choice", q: "___ Zucker", options: ["der", "die", "das"], a: "der" },
      { type: "choice", q: "___ Butter", options: ["der", "die", "das"], a: "die", explain: "⚠ die Butter" },
      { type: "choice", q: "___ Mehl", options: ["der", "die", "das"], a: "das" },
      { type: "choice", q: "___ Milch", options: ["der", "die", "das"], a: "die" },
      { type: "choice", q: "___ Käse", options: ["der", "die", "das"], a: "der" },
      { type: "choice", q: "___ Bier", options: ["der", "die", "das"], a: "das" },
      { type: "choice", q: "___ Wein", options: ["der", "die", "das"], a: "der" },
      { type: "choice", q: "___ Fleisch", options: ["der", "die", "das"], a: "das" },
      { type: "choice", q: "___ Mineralwasser", options: ["der", "die", "das"], a: "das", explain: "das Wasser → das Mineralwasser" },
      { type: "choice", q: "___ Packung", options: ["der", "die", "das"], a: "die", explain: "-ung → die" },
      { type: "cloze", q: "ein Ei, zwei ___", a: ["Eier"], hint: "复数" },
      { type: "cloze", q: "Haben Sie ___?（盐）", a: ["Salz"], explain: "不是英语的 Salt" },
      { type: "cloze", q: "Kaufst du bitte ___?（巧克力）", a: ["Schokolade"] },
      { type: "cloze", q: "Ich trinke ___.（矿泉水）", a: ["Mineralwasser"] },
      // ====== 问句 · 语序 · 语调 ======
      { type: "order", q: "我们有糖吗？", a: "Haben wir Zucker?", explain: "是非问句：动词第 1 位" },
      { type: "order", q: "糖和面粉我们也有。", a: "Zucker und Mehl haben wir auch.", explain: "宾语放句首，动词仍第 2 位" },
      { type: "choice", q: "Zucker und Mehl ___ auch.", options: ["wir haben", "haben wir"], a: "haben wir", explain: "第 1 位是 Zucker und Mehl → 动词第 2 位" },
      { type: "choice", q: "„Haben wir Reis?“ 的语调是：", options: ["上扬 ↗", "下降 ↘"], a: "上扬 ↗", explain: "是非问句 ↗" },
      { type: "choice", q: "„Wo ist das denn?“ 的语调是：", options: ["上扬 ↗", "下降 ↘"], a: "下降 ↘", explain: "W-问句 ↘" },
      // ====== kein / nicht ======
      { type: "cloze", q: "Haben wir Reis? – Nein, wir haben ___ Reis.", a: ["keinen"], hint: "der Reis · 宾语", explain: "阳性做宾语 → keinen" },
      { type: "choice", q: "Wir haben ___ Käse.", options: ["kein", "keine", "keinen"], a: "keinen", explain: "der Käse，宾语 → keinen" },
      { type: "cloze", q: "Wir haben ___ Milch.", a: ["keine"], hint: "die Milch" },
      { type: "cloze", q: "Wir haben ___ Ei.", a: ["kein"], hint: "das Ei" },
      { type: "cloze", q: "Mist! Wir haben ___ Eier.", a: ["keine"], hint: "复数" },
      { type: "choice", q: "Der Kuchen ist ___ lecker.", options: ["kein", "nicht"], a: "nicht", explain: "否定形容词 → nicht" },
      { type: "choice", q: "Ich habe ___ Hunger.", options: ["kein", "keinen", "nicht"], a: "keinen", explain: "der Hunger 是名词、宾语 → keinen" },
      // ====== 第四格 ======
      { type: "cloze", q: "Ich backe ___ Kuchen.（一个）", a: ["einen"], hint: "der Kuchen · 宾语" },
      { type: "cloze", q: "Ich möchte ___ Torte backen.（一个）", a: ["eine"], hint: "die Torte" },
      { type: "choice", q: "Ich brauche ___ Ei.", options: ["ein", "einen", "eine"], a: "ein", explain: "das Ei：中性第四格不变" },
      { type: "choice", q: "Aber ich brauche ___.（鸡蛋，复数）", options: ["Eier", "einen Eier", "eine Eier"], a: "Eier", explain: "复数没有不定冠词" },
      { type: "cloze", q: "Ich brauche eine ___ Zucker.（一包）", a: ["Packung"] },
      // ====== möchten / brauchen / antworten ======
      { type: "cloze", q: "Er ___ Pfannkuchen backen.", a: ["möchte"], hint: "möchten · er", explain: "⚠ er möchte 没有 t" },
      { type: "cloze", q: "___ du Tee oder Kaffee?", a: ["Möchtest"], hint: "möchten · du" },
      { type: "cloze", q: "Ihr ___ einen Kuchen backen.", a: ["möchtet"], hint: "möchten · ihr" },
      { type: "choice", q: "Wir möchten Pfannkuchen ___.", options: ["backen", "backt", "backe"], a: "backen", explain: "möchten + 原形放句尾" },
      { type: "order", q: "然后我想做煎饼。", a: "Dann möchte ich Pfannkuchen backen.", explain: "dann 第 1 位 → möchte 第 2 位 → 原形句尾" },
      { type: "order", q: "我想烤一个蛋糕。", a: "Ich möchte einen Kuchen backen." },
      { type: "cloze", q: "Wir ___ Reis.（需要）", a: ["brauchen"], hint: "brauchen · wir" },
      { type: "cloze", q: "Du ___ Butter.（需要）", a: ["brauchst"], hint: "brauchen · du" },
      { type: "cloze", q: "Er ___ nicht.（回答）", a: ["antwortet"], hint: "antworten · er", explain: "词干 t 结尾 → antwort + e + t" },
      { type: "cloze", q: "Du ___ schnell.（回答）", a: ["antwortest"], hint: "antworten · du" },
      // ====== 0 位连词 ======
      { type: "choice", q: "Wir haben Zucker, ___ wir haben keine Eier.", options: ["aber", "oder", "denn"], a: "aber" },
      { type: "choice", q: "Ich backe Pfannkuchen, ___ ich habe Hunger.", options: ["aber", "oder", "denn"], a: "denn", explain: "denn = 因为，0 位：后面 主语 + 动词" },
      { type: "choice", q: "Möchtest du Tee ___ Kaffee?", options: ["aber", "oder", "denn"], a: "oder" },
      { type: "choice", q: "Aber ___ Eier.", options: ["ich brauche", "brauche ich"], a: "ich brauche", explain: "aber 不占位置" },
      { type: "choice", q: "Vielleicht ___ noch Eier.", options: ["wir haben", "haben wir"], a: "haben wir", explain: "vielleicht 是副词，占第 1 位" },
      { type: "order", q: "但是我需要鸡蛋。", a: "Aber ich brauche Eier." },
      // ====== 口语 · 价格 ======
      { type: "choice", q: "Ich habe ___.（饿）", options: ["Hunger", "hungrig"], a: "Hunger" },
      { type: "choice", q: "Ich bin ___.（饿）", options: ["Hunger", "hungrig"], a: "hungrig" },
      { type: "cloze", q: "Was haben wir? – Mal ___.（看看吧）", a: ["sehen", "schauen", "gucken"] },
      { type: "choice", q: "Die Pfannkuchen sind sehr ___!（好吃）", options: ["lecker", "leer", "laut"], a: "lecker" },
      { type: "choice", q: "Das ___ zwei Euro vierzig.（一共）", options: ["macht", "hat", "ist"], a: "macht" },
      { type: "choice", q: "2,40 € 怎么读？", options: ["zwei Euro vierzig", "zwei Komma vier Euro", "zweihundertvierzig Euro"], a: "zwei Euro vierzig" },
      { type: "cloze", q: "Von nichts kommt ___.", a: ["nichts"] },
      { type: "cloze", q: "Kein ___!（没问题）", a: ["Problem"] },
      { type: "choice", q: "在老师面前说「糟了！」用哪个？", options: ["Mist!", "Scheiße!"], a: "Mist!", explain: "Scheiße 是脏话" },
      // ====== Test Lektion 2 错题 ======
      { type: "choice", q: "Hallo, Sarah. Na, wie geht's? – Danke, gut. Und ___?", options: ["dir", "Ihnen"], a: "dir", explain: "叫名字、说 Na → du 关系 → dir" },
      { type: "choice", q: "Guten Tag, Herr Mbuta. Wie geht es ___?", options: ["dir", "Ihnen", "Ihren"], a: "Ihnen" },
      { type: "cloze", q: "Herr Mbuta, wo ___ Sie?（住）", a: ["wohnen"], hint: "wohnen · Sie" },
      { type: "choice", q: "___ ist Ihre Adresse?", options: ["Wie", "Wir", "Wo"], a: "Wie", explain: "Wie = 怎样；Wir = 我们" },
      { type: "choice", q: "Frau Glöckl, wie alt sind ___ Kinder?", options: ["Ihre", "deine", "Sie"], a: "Ihre", explain: "Frau + 姓 → Sie → Ihre" },
      { type: "choice", q: "Anna, ___ Tochter lebt in Paris, oder?", options: ["deine", "Ihre"], a: "deine", explain: "叫名字 → du → deine" },
      { type: "cloze", q: "meine Eltern = mein Vater und meine ___", a: ["Mutter"] },
      { type: "cloze", q: "meine Kinder = mein Sohn und meine ___", a: ["Tochter"] },
      { type: "cloze", q: "meine Großeltern = mein ___ und meine Großmutter", a: ["Großvater"] },
      { type: "cloze", q: "Aha. Und ___ ihr verheiratet?", a: ["seid"], hint: "sein · ihr" },
      { type: "cloze", q: "Mascha ist verheiratet. Sie ___ eine Tochter.", a: ["hat"], hint: "haben · sie" },
      // ====== 复习薄弱点 ======
      { type: "choice", q: "Ich lebe mit ___ Partner zusammen.", options: ["mein", "meinem", "meinen"], a: "meinem", explain: "mit + 第三格，阳性 → meinem" },
      { type: "cloze", q: "Nein, ich bin ___.（单身）", a: ["ledig"] },
      { type: "cloze", q: "Er kauft eine ___ Wein.（瓶）", a: ["Flasche"] },
      { type: "cloze", q: "Der Fisch ist sehr ___!（辣）", a: ["scharf"] },
      { type: "choice", q: "___ Formular", options: ["der", "die", "das"], a: "das" },
      { type: "choice", q: "___ Staatsangehörigkeit", options: ["der", "die", "das"], a: "die", explain: "-keit → die" },
      { type: "choice", q: "___ Heimatland", options: ["der", "die", "das"], a: "das", explain: "das Land → das Heimatland" },
      { type: "choice", q: "Du ___ die Flasche.（halten）", options: ["haltest", "hältst", "hältest"], a: "hältst" },
      // ====== 翻译 ======
      { type: "translate", q: "我们有糖吗？", a: "Haben wir Zucker?" },
      { type: "translate", q: "我饿了。", a: "Ich habe Hunger." },
      { type: "translate", q: "我们没有牛奶，但是我们有黄油。", a: "Wir haben keine Milch, aber wir haben Butter." },
      { type: "translate", q: "我想烤一个蛋糕。", a: "Ich möchte einen Kuchen backen." },
      { type: "translate", q: "一共 2.40 欧元。", a: "Das macht zwei Euro vierzig." },
      { type: "translate", q: "您住在哪里？您的地址是什么？", a: "Wo wohnen Sie? Wie ist Ihre Adresse?" }
    ]
  },
  {
    id: "2026-11-30",
    date: "2026-11-30",
    title: "Lektion 3 Lebensmittel：食品分类 · zum Frühstück · 动词第 2 位 · ein → der · kein / keine",
    topics: ["食品分类：Obst · Gemüse · Backwaren · Süßigkeiten · Milchprodukte · Fleisch/Fisch · Getränke · Gewürze · Getreide", "Was isst du zum Frühstück?", "陈述句：变位动词在第 2 位", "第一次说 ein，再说 der/die/das", "kein / keine", "eine Scheibe · ein Stück · mit / ohne", "plus · minus · ist gleich"],
    notes: "**今天的重点：**\n" +
      "① **食品词连冠词一起背**。你的进度里错得最多的正是食品的词性：**der** Hunger · **das** Salz · **die** Butter · **der** Fisch · **das** Mineralwasser · **das** Mehl。\n" +
      "② **陈述句里变位动词永远在第 2 位**，第 1 位放什么都可以；主语不在第 1 位时，就挪到动词后面。\n" +
      "③ **第一次提到用 ein/eine，再说一次就用 der/die/das**：Das ist **ein** Apfel. **Der** Apfel ist grün.\n" +
      "④ **否定名词用 kein**：der/das → kein · die/复数 → keine。\n\n" +
      "**📝 笔记要改的地方：**\n" +
      "• 名词一律**大写**：das **O**bst · der **K**äse · der **K**affee · der **K**eks · das **S**alz · der **P**feffer · der **K**noblauch……\n" +
      "• bonane → **Banane** · gurke → **Gurke** · Karotte ✓ · Weurst → **Wurst** · Jjoghurt → **Joghurt** · kranter → **Kräuter**（ä）· Cous-Cous → **Couscous** · Brüchen → **Brötchen**\n" +
      "• die sauere Sahne → **die saure Sahne**（sauer 加词尾时去掉 e：saure）\n" +
      "• dier Wein → **der Wein**\n" +
      "• das Würstchen：你把 die 改成 das ✓。-chen 结尾一律中性（das Brötchen, das Hähnchen, das Mädchen）。\n" +
      "• Praline 的单数是 **die Praline**，复数 **die Pralinen**（笔记两行都写了 Pralinen）。\n" +
      "• Kiwi 是**水果**，不是蔬菜（笔记里写在 Gemüse 那一行）。\n" +
      "• Ich frühstück nicht → **Ich frühstücke nicht.**（ich 要加 -e）\n" +
      "• Schmand 的脂肪：笔记写 40%，超市里的 Schmand 一般是 20–29%；以老师说的为准，不影响考试。\n" +
      "• zum ≠ “对于”：**zum = zu + dem**，zum Frühstück = 早餐时（吃什么）。阴性用 **zur = zu + der**。",
    vocab: [
      // ===== 分类 =====
      { de: "Lebensmittel", gender: "n", plural: "-", zh: "食品（常用复数 die Lebensmittel）", example: "Die Lebensmittel sind frisch.", exampleZh: "食品很新鲜。" },
      // ===== Obst =====
      { de: "Banane", gender: "f", plural: "-n", zh: "香蕉", example: "Die Banane ist lecker.", exampleZh: "香蕉很好吃。", notes: "笔记写成 bonane，应为 Banane" },
      { de: "Birne", gender: "f", plural: "-n", zh: "梨", example: "Ich esse eine Birne.", exampleZh: "我吃一个梨。" },
      { de: "Orange", gender: "f", plural: "-n", zh: "橙子", example: "Ich möchte zwei Orangen.", exampleZh: "我想要两个橙子。" },
      { de: "Kiwi", gender: "f", plural: "-s", zh: "猕猴桃", example: "Die Kiwis sind sauer.", exampleZh: "这些猕猴桃很酸。", notes: "是水果（Obst），不是蔬菜" },
      // ===== Gemüse =====
      { de: "Tomate", gender: "f", plural: "-n", zh: "西红柿", example: "Wir brauchen Tomaten.", exampleZh: "我们需要西红柿。" },
      { de: "Gurke", gender: "f", plural: "-n", zh: "黄瓜", example: "Die Gurke ist grün.", exampleZh: "黄瓜是绿色的。" },
      { de: "Zwiebel", gender: "f", plural: "-n", zh: "洋葱", example: "Ich habe keine Zwiebeln.", exampleZh: "我没有洋葱。" },
      { de: "Karotte", gender: "f", plural: "-n", zh: "胡萝卜", example: "Die Karotten sind frisch.", exampleZh: "胡萝卜很新鲜。", notes: "= die Möhre（同义词）" },
      { de: "Möhre", gender: "f", plural: "-n", zh: "胡萝卜（= Karotte）", example: "Ich kaufe Möhren.", exampleZh: "我买胡萝卜。" },
      // ===== Backwaren =====
      { de: "Backwaren", gender: "pl", plural: "（只用复数）", zh: "烘焙食品（面包、蛋糕等）", example: "Die Backwaren sind frisch.", exampleZh: "烘焙食品很新鲜。" },
      { de: "Pizza", gender: "f", plural: "Pizzen", zh: "披萨", example: "Zum Abendessen esse ich eine Pizza.", exampleZh: "晚饭我吃一个披萨。", notes: "复数 Pizzen，口语也说 Pizzas" },
      { de: "Keks", gender: "m", plural: "-e", zh: "饼干", example: "Die Kekse sind süß.", exampleZh: "饼干很甜。" },
      // ===== Süßigkeiten =====
      { de: "Süßigkeiten", gender: "pl", plural: "（常用复数）", zh: "甜食；糖果", example: "Kinder essen gern Süßigkeiten.", exampleZh: "孩子们喜欢吃甜食。", notes: "单数 die Süßigkeit 很少用" },
      { de: "Tafel", gender: "f", plural: "-n", zh: "（一）板；块（巧克力）", example: "Ich kaufe eine Tafel Schokolade.", exampleZh: "我买一板巧克力。", notes: "eine Tafel Schokolade 中间不加 von" },
      { de: "Praline", gender: "f", plural: "-n", zh: "夹心巧克力糖", example: "Die Pralinen sind sehr lecker.", exampleZh: "这些夹心巧克力很好吃。" },
      // ===== Milchprodukte =====
      { de: "Milchprodukt", gender: "n", plural: "-e", zh: "乳制品", example: "Käse und Joghurt sind Milchprodukte.", exampleZh: "奶酪和酸奶是乳制品。", notes: "die Milch + das Produkt → das" },
      { de: "Sahne", gender: "f", plural: "（一般不用复数）", zh: "奶油", example: "Ich trinke Kaffee mit Sahne.", exampleZh: "我喝加奶油的咖啡。", notes: "die saure Sahne = 酸奶油（约 10% 脂肪）· ⚠ 是 saure，不是 sauere" },
      { de: "Schlagsahne", gender: "f", plural: "（一般不用复数）", zh: "淡奶油；（打发用的）鲜奶油", example: "Die Torte ist mit Schlagsahne.", exampleZh: "这个蛋糕带鲜奶油。", notes: "约 30% 脂肪；schlagen = 打" },
      { de: "Schmand", gender: "m", plural: "（一般不用复数）", zh: "浓稠的酸奶油", example: "Wir brauchen Schmand.", exampleZh: "我们需要浓酸奶油。", notes: "比 saure Sahne 更稠、更油" },
      { de: "Joghurt", gender: "m", plural: "-s", zh: "酸奶", example: "Zum Frühstück esse ich einen Joghurt.", exampleZh: "早餐我吃一个酸奶。", notes: "也可以说 das Joghurt" },
      // ===== Fleisch / Fisch =====
      { de: "Hackfleisch", gender: "n", plural: "（没有复数）", zh: "肉末；绞肉", example: "Ich kaufe Hackfleisch.", exampleZh: "我买肉末。", notes: "所有 -fleisch 都是 das（das Fleisch）" },
      { de: "Wurst", gender: "f", plural: "Würste", zh: "香肠", example: "Ich möchte eine Scheibe Wurst.", exampleZh: "我想要一片香肠。", notes: "笔记写成 Weurst，应为 Wurst" },
      { de: "Würstchen", gender: "n", plural: "-", zh: "小香肠", example: "Das Kind isst ein Würstchen.", exampleZh: "孩子吃一根小香肠。", notes: "-chen 结尾 → 一律 das（die Wurst → das Würstchen）" },
      { de: "Hähnchen", gender: "n", plural: "-", zh: "鸡肉；（烤）鸡", example: "Zum Mittagessen esse ich Hähnchen mit Reis.", exampleZh: "午饭我吃鸡肉配米饭。", notes: "-chen → das" },
      { de: "Rindfleisch", gender: "n", plural: "（没有复数）", zh: "牛肉", example: "Ich esse kein Rindfleisch.", exampleZh: "我不吃牛肉。", notes: "das Rind（牛）+ das Fleisch" },
      { de: "Schweinefleisch", gender: "n", plural: "（没有复数）", zh: "猪肉", example: "Ich esse kein Schweinefleisch.", exampleZh: "我不吃猪肉。", notes: "das Schwein（猪）+ e + das Fleisch" },
      { de: "Lachs", gender: "m", plural: "-e", zh: "三文鱼", example: "Der Lachs ist frisch.", exampleZh: "三文鱼很新鲜。", notes: "和 der Fisch 一样是阳性" },
      // ===== Getränke =====
      { de: "Getränk", gender: "n", plural: "-e", zh: "饮料", example: "Kaffee und Tee sind Getränke.", exampleZh: "咖啡和茶是饮料。" },
      { de: "Kakao", gender: "m", plural: "（一般不用复数）", zh: "可可（热巧克力）", example: "Das Kind trinkt einen Kakao.", exampleZh: "孩子喝一杯可可。" },
      { de: "Alkohol", gender: "m", plural: "（一般不用复数）", zh: "酒精；酒", example: "Ich trinke keinen Alkohol.", exampleZh: "我不喝酒。", notes: "阳性做宾语 → keinen" },
      { de: "Saft", gender: "m", plural: "Säfte", zh: "果汁", example: "Ich trinke einen Saft.", exampleZh: "我喝一杯果汁。", notes: "der Apfelsaft 也是阳性" },
      // ===== Gewürze / Kräuter =====
      { de: "Gewürz", gender: "n", plural: "-e", zh: "香料；调料", example: "Salz und Pfeffer sind Gewürze.", exampleZh: "盐和胡椒是调料。" },
      { de: "Pfeffer", gender: "m", plural: "（一般不用复数）", zh: "胡椒", example: "Ohne Pfeffer, bitte.", exampleZh: "请不要放胡椒。" },
      { de: "Knoblauch", gender: "m", plural: "（一般不用复数）", zh: "大蒜", example: "Ich esse gern Knoblauch.", exampleZh: "我喜欢吃大蒜。" },
      { de: "Kräuter", gender: "pl", plural: "（常用复数）", zh: "香草（迷迭香、罗勒等）", example: "Die Kräuter sind frisch.", exampleZh: "香草很新鲜。", notes: "单数 das Kraut · ⚠ 拼写 Kräuter（ä）" },
      { de: "Rosmarin", gender: "m", plural: "（一般不用复数）", zh: "迷迭香", example: "Ich koche mit Rosmarin.", exampleZh: "我用迷迭香做饭。" },
      { de: "Oregano", gender: "m", plural: "（一般不用复数）", zh: "牛至（披萨香草）", example: "Die Pizza ist mit Oregano.", exampleZh: "这个披萨加了牛至。" },
      { de: "Basilikum", gender: "n", plural: "（一般不用复数）", zh: "罗勒", example: "Tomaten mit Basilikum sind lecker.", exampleZh: "西红柿配罗勒很好吃。" },
      { de: "Minze", gender: "f", plural: "（一般不用复数）", zh: "薄荷", example: "Ich trinke Tee mit Minze.", exampleZh: "我喝薄荷茶。" },
      // ===== Getreide =====
      { de: "Getreide", gender: "n", plural: "（一般不用复数）", zh: "谷物", example: "Reis ist Getreide.", exampleZh: "大米是谷物。" },
      { de: "Nudel", gender: "f", plural: "-n", zh: "面条（常用复数 Nudeln）", example: "Zum Abendessen esse ich Nudeln.", exampleZh: "晚饭我吃面条。" },
      { de: "Buchweizen", gender: "m", plural: "（一般不用复数）", zh: "荞麦", example: "Buchweizen ist gesund.", exampleZh: "荞麦很健康。" },
      { de: "Couscous", gender: "m", plural: "（一般不用复数）", zh: "古斯米（北非小米）", example: "Ich esse Couscous mit Gemüse.", exampleZh: "我吃古斯米配蔬菜。", notes: "笔记写成 Cous-Cous；读 [ˈkʊskʊs]；也可以说 das Couscous" },
      { de: "Bulgur", gender: "m", plural: "（一般不用复数）", zh: "碎小麦", example: "Bulgur ist Getreide.", exampleZh: "碎小麦是谷物。" },
      { de: "Haferbrei", gender: "m", plural: "（一般不用复数）", zh: "燕麦粥", example: "Zum Frühstück esse ich Haferbrei.", exampleZh: "早餐我吃燕麦粥。", notes: "der Hafer（燕麦）+ der Brei（粥）" },
      // ===== 量词 / 三餐 =====
      { de: "Scheibe", gender: "f", plural: "-n", zh: "（一）片", example: "Ich möchte eine Scheibe Käse.", exampleZh: "我想要一片奶酪。", notes: "eine Scheibe Brot / Wurst / Käse，中间不加 von" },
      { de: "Mittagessen", gender: "n", plural: "-", zh: "午饭", example: "Was isst du zum Mittagessen?", exampleZh: "你午饭吃什么？", notes: "das Frühstück · das Mittagessen · das Abendessen 全是中性 → zum" },
      // ===== 其他 =====
      { de: "frühstücken", pos: "Verb", zh: "吃早饭", example: "Ich frühstücke nicht.", exampleZh: "我不吃早饭。", notes: "规则变化：ich frühstücke · du frühstückst · er frühstückt · ⚠ 笔记写成 Ich frühstück" },
      { de: "normalerweise", pos: "Adv", zh: "通常；一般", example: "Normalerweise esse ich ein Brötchen.", exampleZh: "我通常吃一个小面包。", notes: "放句首 → 动词仍在第 2 位，主语挪到动词后" },
      { de: "mit", pos: "Präp", zh: "带有；和……一起", example: "Ich trinke Kaffee mit Milch.", exampleZh: "我喝加牛奶的咖啡。" },
      { de: "ohne", pos: "Präp", zh: "没有；不带", example: "Ich trinke Tee ohne Zucker.", exampleZh: "我喝不加糖的茶。" },
      { de: "zum", pos: "Präp", zh: "在……时（= zu + dem）", example: "Was essen Sie zum Frühstück?", exampleZh: "您早饭吃什么？", notes: "阳性/中性 → zum；阴性 → zur（= zu + der）" }
    ],
    phrases: [
      { de: "Was isst du zum Frühstück?", zh: "你早饭吃什么？" },
      { de: "Was essen Sie zum Abendessen?", zh: "您晚饭吃什么？" },
      { de: "Zum Frühstück esse ich normalerweise ein Brötchen.", zh: "早饭我一般吃一个小面包。" },
      { de: "Ich frühstücke nicht.", zh: "我不吃早饭。" },
      { de: "Ich trinke Kaffee mit Milch und ohne Zucker.", zh: "我喝加奶、不加糖的咖啡。" },
      { de: "Eine Scheibe Brot, bitte.", zh: "请给我一片面包。" },
      { de: "Ein Stück Kuchen, bitte.", zh: "请给我一块蛋糕。" },
      { de: "Zwei plus drei ist gleich fünf.", zh: "二加三等于五。" },
      { de: "Zehn minus vier ist gleich sechs.", zh: "十减四等于六。" },
      { de: "Ist das ein Bus? – Nein, das ist kein Bus, das ist ein Fahrrad.", zh: "这是公交车吗？——不，这不是公交车，这是自行车。" }
    ],
    grammar: [
      {
        title: "陈述句：变位动词在第 2 位",
        explanation: "**第 1 位随便放，变位动词永远第 2 位。** 主语不在第 1 位时，就挪到动词**后面**。\n" +
          "① **Zum Frühstück** | **esse** | ich normalerweise ein Brötchen.\n" +
          "② **Ich** | **esse** | zum Frühstück normalerweise ein Brötchen.\n" +
          "③ **Normalerweise** | **esse** | ich zum Frühstück ein Brötchen.\n" +
          "④ **Ein Brötchen** | **esse** | ich normalerweise zum Frühstück.\n" +
          "⚠ 不能说 ~~Zum Frühstück ich esse …~~（动词跑到第 3 位了）。\n" +
          "“第 1 位”可以是好几个词（zum Frühstück、ein Brötchen），只算一个位置。",
        examples: ["Zum Frühstück esse ich normalerweise ein Brötchen.", "Ich esse zum Frühstück normalerweise ein Brötchen.", "Normalerweise esse ich zum Frühstück ein Brötchen.", "Ein Brötchen esse ich normalerweise zum Frühstück."]
      },
      {
        title: "Was isst du zum Frühstück? —— zum / zur",
        explanation: "**zum = zu + dem**（阳性、中性），**zur = zu + der**（阴性）。\n" +
          "三餐都是中性，所以都用 zum：**zum** Frühstück · **zum** Mittagessen · **zum** Abendessen。\n" +
          "问对方：Was **isst du** …?（du，essen 的 e → i）/ Was **essen Sie** …?（Sie）",
        examples: ["Was isst du zum Frühstück?", "Was essen Sie zum Mittagessen?", "Zum Abendessen esse ich Nudeln."]
      },
      {
        title: "第一次说 ein，再说 der / die / das",
        explanation: "**第一次提到**（对方还不知道是哪个）→ 不定冠词 **ein / eine**\n" +
          "**再说一次**（已经知道是哪个）→ 定冠词 **der / die / das**\n" +
          "Das ist **ein** Apfel. **Der** Apfel ist grün.\n" +
          "Das ist **ein** Regal. **Das** Regal ist hoch.\n" +
          "Das ist **eine** Banane. **Die** Banane ist lecker.\n" +
          "复数没有 ein：Das **sind** Brötchen. **Die** Brötchen **sind** frisch.（复数用 sind）\n\n" +
          "**总表（定冠词 · 不定冠词 · 否定）：**\n" +
          "**m 阳性**（Maskulinum）：der · ein · kein\n" +
          "**n 中性**（Neutrum）：das · ein · kein\n" +
          "**f 阴性**（Femininum）：die · eine · keine\n" +
          "**pl 复数**（Plural）：die · — · keine",
        examples: ["Das ist ein Apfel. Der Apfel ist grün.", "Das ist ein Regal. Das Regal ist hoch.", "Das ist eine Banane. Die Banane ist lecker.", "Das sind Brötchen. Die Brötchen sind frisch."]
      },
      {
        title: "kein / keine：否定名词",
        explanation: "**der / das → kein**，**die / 复数 → keine**（就是 ein / eine 前面加 k）。\n" +
          "Ist das ein Bus? – Nein, das ist **kein** Bus. Das ist ein Fahrrad.\n" +
          "Ist das ein Auto? – Nein, das ist **kein** Auto. Das ist ein Kinderwagen.\n" +
          "Ist das eine Banane? – Nein, das ist **keine** Banane. Das ist ein Apfel.\n" +
          "⚠ 阳性做**宾语**时还要加 -en（昨天的问题）：Ich habe **keinen** Apfel. / Ich trinke **keinen** Alkohol.",
        examples: ["Nein, das ist kein Bus. Das ist ein Fahrrad.", "Nein, das ist kein Auto. Das ist ein Kinderwagen.", "Nein, das ist keine Banane. Das ist ein Apfel.", "Ich trinke keinen Alkohol."]
      },
      {
        title: "数量：eine Scheibe · ein Stück · eine Tafel；mit / ohne",
        explanation: "量词后面**直接跟名词**，不加冠词，也不加 von：\n" +
          "**eine Scheibe** Brot / Wurst / Käse（一片）\n" +
          "**ein Stück** Kuchen（一块）\n" +
          "**eine Tafel** Schokolade（一板）\n" +
          "**mit** = 带着、加 · **ohne** = 不带、不加：Kaffee **mit** Milch · Tee **ohne** Zucker",
        examples: ["Eine Scheibe Käse, bitte.", "Ich möchte ein Stück Kuchen.", "Ich kaufe eine Tafel Schokolade.", "Ich trinke Tee ohne Zucker."]
      }
    ],
    exercises: [
      // ===== 词性（复习你错得多的食品词） =====
      { type: "choice", q: "___ Salz", options: ["der", "die", "das"], a: "das", explain: "das Salz（你的进度里错了 6 次）" },
      { type: "choice", q: "___ Hunger", options: ["der", "die", "das"], a: "der", explain: "der Hunger（错了 7 次，重点记！）" },
      { type: "choice", q: "___ Butter", options: ["der", "die", "das"], a: "die" },
      { type: "choice", q: "___ Würstchen", options: ["der", "die", "das"], a: "das", explain: "-chen 结尾一律 das" },
      { type: "choice", q: "___ Gurke", options: ["der", "die", "das"], a: "die" },
      { type: "choice", q: "___ Lachs", options: ["der", "die", "das"], a: "der", explain: "和 der Fisch 一样" },
      { type: "choice", q: "___ Rindfleisch", options: ["der", "die", "das"], a: "das", explain: "das Fleisch → das Rindfleisch" },
      { type: "choice", q: "eine Orange → zwei ___", options: ["Orange", "Orangen", "Oranges"], a: "Orangen" },
      // ===== 动词第 2 位 =====
      { type: "choice", q: "哪句语序对？", options: ["Zum Frühstück esse ich ein Brötchen.", "Zum Frühstück ich esse ein Brötchen.", "Zum Frühstück esse ein Brötchen ich."], a: "Zum Frühstück esse ich ein Brötchen.", explain: "动词第 2 位，主语紧跟在后面" },
      { type: "cloze", q: "Normalerweise ___ ich zum Frühstück Kaffee.", a: ["trinke"], hint: "trinken · ich" },
      { type: "order", q: "早饭我一般吃一个小面包。", a: "Zum Frühstück esse ich normalerweise ein Brötchen." },
      { type: "order", q: "我通常早饭吃燕麦粥。", a: "Normalerweise esse ich zum Frühstück Haferbrei." },
      { type: "cloze", q: "Was ___ du zum Mittagessen?", a: ["isst"], hint: "essen · du（e → i）" },
      { type: "cloze", q: "Ich ___ nicht.（我不吃早饭）", a: ["frühstücke"], hint: "frühstücken · ich" },
      // ===== ein → der / kein =====
      { type: "choice", q: "Das ist ein Apfel. ___ Apfel ist grün.", options: ["Ein", "Der", "Das"], a: "Der", explain: "第二次提到 → 定冠词" },
      { type: "cloze", q: "Das sind Brötchen. Die Brötchen ___ frisch.", a: ["sind"], hint: "sein · 复数" },
      { type: "choice", q: "Ist das ein Bus? – Nein, das ist ___ Bus.", options: ["kein", "keine", "nicht"], a: "kein" },
      { type: "choice", q: "Ist das eine Banane? – Nein, das ist ___ Banane.", options: ["kein", "keine", "keinen"], a: "keine" },
      { type: "cloze", q: "Wir haben ___ Eier.（没有）", a: ["keine"], hint: "复数" },
      { type: "choice", q: "Ich trinke ___ Alkohol.", options: ["kein", "keine", "keinen"], a: "keinen", explain: "der Alkohol 做宾语 → keinen" },
      { type: "choice", q: "Ich möchte ___ Apfel.", options: ["ein", "eine", "einen"], a: "einen", explain: "复习昨天的问题：阳性当宾语 ein → einen" },
      // ===== 数量 / mit ohne / 复习 =====
      { type: "cloze", q: "Ich möchte eine ___ Käse.（一片）", a: ["Scheibe"] },
      { type: "cloze", q: "Ich trinke Tee ___ Zucker.（不加）", a: ["ohne"] },
      { type: "cloze", q: "Ich trinke eine ___ Mineralwasser.（一瓶）", a: ["Flasche"], explain: "复习：die Flasche（你错过 4 次）" },
      { type: "choice", q: "Ich lebe mit ___ Partner zusammen.", options: ["meinem", "meinen", "meiner"], a: "meinem", explain: "复习：mit + 第三格，阳性 → meinem（这题你错过 5 次）" },
      // ===== 翻译 =====
      { type: "translate", q: "你早饭吃什么？", a: "Was isst du zum Frühstück?" },
      { type: "translate", q: "我喝加牛奶的咖啡。", a: "Ich trinke Kaffee mit Milch." },
      { type: "translate", q: "二加三等于五。", a: "Zwei plus drei ist gleich fünf." },
      { type: "translate", q: "不，这不是汽车，这是婴儿车。", a: "Nein, das ist kein Auto, das ist ein Kinderwagen." }
    ]
  },
  {
    id: "2026-12-02",
    date: "2026-12-02",
    title: "Lektion 3 Lebensmittel：16 个食物名词 · 按 der / die / das 分类记",
    topics: ["食物名词 + 冠词", "同义词：Orange = Apfelsine · Kartoffel = Erdapfel", "-e 结尾多为 die", "复合词跟最后一个词的性"],
    notes: "**今天的重点：按冠词分组背，不要单独背单词。**\n" +
      "**der**：Salat · Apfel · Kuchen · Käse · Fisch · Erdapfel\n" +
      "**die**：Suppe · Kartoffel · Zitrone · Marmelade · Schokolade · Orange · Apfelsine\n" +
      "**das**：Eis · Brot · Fleisch\n" +
      "**die（只有复数）**：Pommes · Nudeln\n\n" +
      "**📝 要改的地方：**\n" +
      "• 你图里写的 **die Erdapfel ✗ → der Erdapfel ✓**（复数 die Erdäpfel）。复合词跟**最后一个词**的性：die Erde + **der Apfel** → **der** Erdapfel。\n" +
      "• Orange 是**橙子**，不是橘子；橘子是 **die Mandarine**。\n" +
      "• Nudeln、Pommes 前面的 die 是**复数**的 die，不是阴性。单数 die Nudel 很少用；Pommes 是 Pommes frites 的简称（读 [ˈpɔməs]）。\n" +
      "• Erdapfel 主要是**奥地利**说法，德国（亚琛）超市里写 Kartoffel；Apfelsine 多用在德国北部，Orange 到处都通用。\n" +
      "• 笔记 testkochend → **festkochend**（fest = 结实）。\n" +
      "• 量词：Becher 是**塑料/纸杯**（酸奶杯），带把的杯子是 die Tasse，玻璃杯/玻璃罐是 das Glas。量词后面直接跟名词，全部搭配见语法“量词 + 名词”。",
    vocab: [
      { de: "Suppe", gender: "f", plural: "-n", zh: "汤", example: "Zum Mittagessen esse ich eine Suppe.", exampleZh: "午饭我喝一碗汤。", notes: "德语说“吃”汤：Suppe essen" },
      { de: "Salat", gender: "m", plural: "-e", zh: "沙拉；生菜", example: "Ich möchte einen Salat.", exampleZh: "我想要一份沙拉。", notes: "阳性做宾语 → einen Salat" },
      { de: "Zitrone", gender: "f", plural: "-n", zh: "柠檬", example: "Ich trinke Tee mit Zitrone.", exampleZh: "我喝加柠檬的茶。" },
      { de: "Eis", gender: "n", plural: "（一般不用复数）", zh: "冰淇淋；冰", example: "Das Kind isst ein Eis.", exampleZh: "孩子吃一个冰淇淋。", notes: "点单时可以说 zwei Eis（两个冰淇淋）" },
      { de: "Marmelade", gender: "f", plural: "-n", zh: "果酱", example: "Zum Frühstück esse ich Brot mit Marmelade.", exampleZh: "早饭我吃面包抹果酱。" },
      { de: "Pommes", gender: "pl", plural: "（只用复数）", zh: "薯条", example: "Ich möchte Pommes mit Ketchup.", exampleZh: "我想要薯条配番茄酱。", notes: "= Pommes frites；读 [ˈpɔməs]" },
      { de: "Apfelsine", gender: "f", plural: "-n", zh: "橙子（= Orange）", example: "Die Apfelsine ist süß.", exampleZh: "这个橙子很甜。", notes: "和 die Orange 意思一样" },
      { de: "Erdapfel", gender: "m", plural: "Erdäpfel", zh: "土豆（= Kartoffel，奥地利说法）", example: "In Österreich sagt man Erdäpfel.", exampleZh: "在奥地利人们说 Erdäpfel。", notes: "⚠ 是 **der** Erdapfel（跟 der Apfel），不是 die" },
      { de: "Kartoffel", gender: "f", plural: "-n", zh: "土豆", example: "Wir essen Fisch mit Kartoffeln.", exampleZh: "我们吃鱼配土豆。", notes: "die Kartoffel，但 der Erdapfel" },
      { de: "Fisch", gender: "m", plural: "-e", zh: "鱼", example: "Der Fisch ist frisch.", exampleZh: "鱼很新鲜。", notes: "11-29 复习时忘过冠词：**der** Fisch" },
      { de: "Fleisch", gender: "n", plural: "（没有复数）", zh: "肉", example: "Ich esse kein Fleisch.", exampleZh: "我不吃肉。", notes: "11-29 复习时忘过冠词：**das** Fleisch" },
      // ===== 土豆的种类 · 小面包 =====
      { de: "festkochende Kartoffel", gender: "f", plural: "festkochenden Kartoffeln", zh: "脆土豆（煮不烂，适合做土豆沙拉、炒）", example: "Für Kartoffelsalat nehme ich festkochende Kartoffeln.", exampleZh: "做土豆沙拉我用脆土豆。", notes: "⚠ 笔记写成 testkochend，应为 **f**estkochend（fest = 结实 + kochen = 煮）\n超市包装上常写 festkochend；die festkochend**en** Kartoffeln（定冠词复数后形容词加 -en）" },
      { de: "mehlige Kartoffel", gender: "f", plural: "mehligen Kartoffeln", zh: "粉土豆（一煮就沙沙的，适合做土豆泥）", example: "Für Kartoffelbrei nehme ich mehlige Kartoffeln.", exampleZh: "做土豆泥我用粉土豆。", notes: "das Mehl（面粉）→ mehlig（粉粉的）" },
      { de: "belegte Brötchen", gender: "n", plural: "belegten Brötchen", zh: "夹心小面包（三明治式）", example: "Ich möchte ein belegtes Brötchen mit Käse.", exampleZh: "我想要一个夹奶酪的小面包。", notes: "⚠ 词尾跟冠词变：**das** belegt**e** Brötchen · **ein** belegt**es** Brötchen · **die** belegt**en** Brötchen\nbelegen = 往面包上放（奶酪、香肠）" },
      // ===== 量词 · 单位 =====
      { de: "Gramm", gender: "n", plural: "-", zh: "克", example: "Ich möchte 200 Gramm Käse.", exampleZh: "我要 200 克奶酪。", notes: "缩写 g；数字后不变：500 Gramm（不是 Gramme）" },
      { de: "Kilo", gender: "n", plural: "-", zh: "公斤（= das Kilogramm）", example: "Ein Kilo Kartoffeln, bitte.", exampleZh: "请给我一公斤土豆。", notes: "缩写 kg；数字后不变：zwei Kilo Äpfel" },
      { de: "Liter", gender: "m", plural: "-", zh: "升", example: "Ich kaufe einen Liter Milch.", exampleZh: "我买一升牛奶。", notes: "缩写 l；也可以说 das Liter；数字后不变：zwei Liter" },
      { de: "Becher", gender: "m", plural: "-", zh: "（塑料/纸）杯；杯装", example: "Ich esse einen Becher Joghurt.", exampleZh: "我吃一杯酸奶。", notes: "酸奶、奶油、外带咖啡的杯子；复数不变：zwei Becher" },
      { de: "Dose", gender: "f", plural: "-n", zh: "罐头；易拉罐", example: "Ich brauche eine Dose Tomaten.", exampleZh: "我需要一罐番茄罐头。" },
      { de: "Eimer", gender: "m", plural: "-", zh: "桶", example: "Ich hole einen Eimer Wasser.", exampleZh: "我去打一桶水。", notes: "复数不变：zwei Eimer" }
    ],
    phrases: [
      { de: "Ich möchte eine Suppe und einen Salat.", zh: "我想要一碗汤和一份沙拉。" },
      { de: "Brot mit Marmelade, bitte.", zh: "请给我面包配果酱。" },
      { de: "Einmal Pommes, bitte.", zh: "请来一份薯条。" },
      { de: "Ein Kilo Kartoffeln, bitte.", zh: "请给我一公斤土豆。" },
      { de: "Ich hätte gern 200 Gramm Käse.", zh: "我想要 200 克奶酪。" },
      { de: "Ein belegtes Brötchen, bitte.", zh: "请给我一个夹心小面包。" }
    ],
    grammar: [
      {
        title: "按 der / die / das 分组记 + 两个小规律",
        explanation: "**① 很多 -e 结尾的名词是 die：** die Suppe · die Zitrone · die Marmelade · die Schokolade · die Orange · die Apfelsine\n" +
          "⚠ 例外：**der** Käse！\n" +
          "**② 复合词跟最后一个词的性：** die Erde + **der Apfel** → **der** Erdapfel；das Rind + **das Fleisch** → **das** Rindfleisch\n" +
          "**③ 只有复数的词前面用 die：** die Pommes · die Nudeln（动词用复数：Die Pommes **sind** heiß.）",
        examples: ["Die Suppe ist heiß.", "Der Käse ist lecker.", "Der Erdapfel ist eine Kartoffel.", "Die Pommes sind heiß."]
      },
      {
        title: "量词 + 名词：全部搭配",
        explanation: "**量词后面直接跟名词**：不加冠词，也不加 von。\n" +
          "**eine Packung**（一包/一盒）：Nudeln · Reis · Butter · Kekse · Zucker\n" +
          "**… Gramm**（克）：100 Gramm Käse · 250 Gramm Butter · 500 Gramm Hackfleisch\n" +
          "**ein Kilo**（公斤）：Kartoffeln · Äpfel · Tomaten · Mehl\n" +
          "**ein Liter**（升）：Milch · Wasser · Saft\n" +
          "**eine Flasche**（一瓶）：Wasser · Wein · Bier · Saft\n" +
          "**ein Becher**（一杯，塑料/纸杯）：Joghurt · Sahne · Schmand · Kaffee（外带）\n" +
          "**eine Dose**（一罐）：Tomaten · Bier · Cola\n" +
          "**ein Glas**（一玻璃杯/一玻璃罐）：Wasser · Wein · Marmelade\n" +
          "**ein Eimer**（一桶）：Wasser\n" +
          "**eine Tasse**（一杯，带把的）：Kaffee · Tee\n" +
          "**eine Scheibe**（一片）：Brot · Käse · Wurst\n" +
          "**ein Stück**（一块）：Kuchen · Torte · Butter\n" +
          "**eine Tafel**（一板）：Schokolade\n\n" +
          "**两个以上怎么说？**\n" +
          "**Gramm · Kilo · Liter · Stück 数字后不变**：500 Gramm · zwei Kilo · zwei Liter · zwei Stück Kuchen\n" +
          "**其他用复数**：zwei Packung**en** · zwei Flasche**n** · zwei Dose**n** · zwei Tasse**n** · zwei Scheibe**n** · zwei Gl**ä**s**er**（口语也说 zwei Glas）\n" +
          "**Becher · Eimer 复数和单数一样**：zwei Becher · zwei Eimer\n" +
          "⚠ 阳性做宾语要 einen：Ich kaufe **einen** Liter Milch / **einen** Becher Joghurt.",
        examples: ["Eine Packung Nudeln, bitte.", "Ich möchte 200 Gramm Käse.", "Ein Kilo Kartoffeln, bitte.", "Ich kaufe einen Liter Milch.", "Eine Flasche Wasser, bitte.", "Ich esse einen Becher Joghurt.", "Ich brauche eine Dose Tomaten.", "Ein Glas Marmelade, bitte.", "Ich hole einen Eimer Wasser.", "Ich trinke zwei Tassen Kaffee."]
      }
    ],
    exercises: [
      { type: "choice", q: "___ Suppe", options: ["der", "die", "das"], a: "die", explain: "-e 结尾 → die" },
      { type: "choice", q: "___ Salat", options: ["der", "die", "das"], a: "der" },
      { type: "choice", q: "___ Eis", options: ["der", "die", "das"], a: "das" },
      { type: "choice", q: "___ Erdapfel", options: ["der", "die", "das"], a: "der", explain: "跟 der Apfel：复合词看最后一个词" },
      { type: "choice", q: "___ Käse", options: ["der", "die", "das"], a: "der", explain: "-e 结尾却是 der，例外！" },
      { type: "choice", q: "Die Pommes ___ heiß.", options: ["ist", "sind"], a: "sind", explain: "Pommes 是复数" },
      { type: "choice", q: "___ Hunger", options: ["der", "die", "das"], a: "der", explain: "复习：你错了 7 次" },
      { type: "choice", q: "___ Salz", options: ["der", "die", "das"], a: "das", explain: "复习：你错了 6 次" },
      { type: "cloze", q: "Ich möchte ___ Salat.（一份）", a: ["einen"], hint: "der Salat · 宾语" },
      { type: "cloze", q: "Ich trinke Tee mit ___.（柠檬）", a: ["Zitrone"] },
      { type: "cloze", q: "eine Zitrone → zwei ___", a: ["Zitronen"] },
      { type: "order", q: "早饭我吃面包抹果酱。", a: "Zum Frühstück esse ich Brot mit Marmelade." },
      { type: "translate", q: "我想要一碗汤和一份沙拉。", a: "Ich möchte eine Suppe und einen Salat." },
      { type: "translate", q: "我不吃肉。", a: "Ich esse kein Fleisch." },
      // ===== 量词 · 土豆 · 小面包 =====
      { type: "choice", q: "eine ___ Schokolade", options: ["Tafel", "Scheibe", "Dose"], a: "Tafel" },
      { type: "choice", q: "ein ___ Joghurt", options: ["Becher", "Eimer", "Kilo"], a: "Becher" },
      { type: "choice", q: "eine ___ Tomaten（罐头）", options: ["Dose", "Flasche", "Scheibe"], a: "Dose" },
      { type: "choice", q: "ein ___ Marmelade", options: ["Glas", "Liter", "Stück"], a: "Glas" },
      { type: "cloze", q: "Ich kaufe zwei ___ Kartoffeln.（公斤）", a: ["Kilo", "Kilogramm"], explain: "Kilo 数字后不变" },
      { type: "cloze", q: "Ich kaufe zwei ___ Wasser.（瓶）", a: ["Flaschen"], explain: "Flasche 要变复数；复习：你错过 4 次" },
      { type: "cloze", q: "Ich kaufe ___ Liter Milch.（一）", a: ["einen"], hint: "der Liter · 宾语" },
      { type: "choice", q: "Ich möchte ein ___ Brötchen.", options: ["belegte", "belegtes", "belegten"], a: "belegtes", explain: "ein + 中性 → belegtes；das belegte · die belegten" },
      { type: "choice", q: "Für Kartoffelbrei（土豆泥）nehme ich ___ Kartoffeln.", options: ["mehlige", "festkochende"], a: "mehlige", explain: "粉土豆煮得烂，适合做土豆泥" },
      { type: "order", q: "我想要 200 克奶酪。", a: "Ich möchte 200 Gramm Käse." },
      { type: "translate", q: "请给我一公斤土豆。", a: "Ein Kilo Kartoffeln, bitte." }
    ]
  },
  {
    id: "2026-12-04",
    date: "2026-12-04",
    title: "Lektion 3 D：Preise und Mengenangaben · 数字 21–100 · Was kostet / Was kosten? · 名词复数",
    reading: "preise.html",
    listen: "zahlen.html",
    listenTitle: "数字 0–100 · 价格 听说写",
    listenDesc: "数字 0–100 · 价格听力（两位数、听数字连线、听价格选择/填写）",
    topics: ["数字 21–100：个位 + und + 十位", "价格：2,49 € = zwei Euro neunundvierzig", "kostet（单数）/ kosten（复数）", "Was kostet …? = Wie viel kostet …?", "1 kg · 100 g · ein Pfund · ein Liter", "viel + 不可数 / viele + 复数", "名词复数：Birnen · Kiwis · Äpfel · Eier · Söhne"],
    notes: "**今天的重点：**\n" +
      "① **两位数倒着说**：先个位，再十位，中间 und，写成一个词：85 = fünf**und**achtzig。**听的时候先写个位，再在前面补十位。**\n" +
      "② **价格**：2,49 € = **zwei Euro neunundvierzig**（逗号当小数点，不说 Komma；分的部分不再说 Cent）；不到 1 欧只说 Cent：0,75 € = fünfundsiebzig Cent。\n" +
      "③ **kostet / kosten 看主语**：一个东西（ein Kilo, eine Flasche, der Käse）→ **kostet**；复数（sechs Eier, zehn Brötchen, 100 Gramm）→ **kosten**。\n" +
      "④ 听力练习：「🎧 数字 0–100 · 价格」页新加了两位数、练习册 24 那样的连数字、听价格。问答句和逐词释义在「📖 课文朗读页」（preise.html）。\n\n" +
      "**📝 要改的地方：**\n" +
      "• 练习册 27 **d**：Was **kosten** 200 Gramm Käse?（200 Gramm 是复数）——你写的看起来像 kostet，请核对。\n" +
      "• 练习册 27 **e**：你写成 **Kotet**，少了 s → **kostet**。\n" +
      "• 笔记「Was / Wie kosten 10 Eier?」→ 必须是 **Wie viel** kosten 10 Eier?（只说 Wie 不对）。wie viel 写成**两个词**。\n" +
      "• 笔记「复数 Sie → kosten」→ 应该是小写 **sie**（它们）。大写 **Sie** = 您。\n" +
      "• 笔记 vielle → **viele**。\n" +
      "• 笔记 1st / 2st：Stück 的缩写是 **St.**（1 St. = 一个）。\n" +
      "• 练习册 26 你写的 KIlo → **Kilo**（只有 K 大写）。26 题其余全对 ✓，Becher 改成 Liter 也对 ✓（zwei **Liter** Milch）。\n" +
      "• 课本 D2 c（Fisch）你好像 2,99 € 和 2,00 € 都打了记号，我没有录音没法核对，请按课堂答案改。\n" +
      "• 练习册 25 谜底 **Kuchen** ✓；复数题 Birnen · Kiwis · Kartoffeln · Tomaten · Äpfel · Eier · Söhne 全对 ✓。",
    vocab: [
      { de: "kosten", pos: "Verb", zh: "价格是；花费", example: "Was kostet ein Kilo Orangen?", exampleZh: "一公斤橙子多少钱？", notes: "单数 → **kostet**（Der Käse kostet …）· 复数 → **kosten**（Sechs Eier kosten …）" },
      { de: "Preis", gender: "m", plural: "-e", zh: "价格", example: "Der Preis ist gut.", exampleZh: "价格很好。" },
      { de: "Pfund", gender: "n", plural: "-e（数字后不变）", zh: "磅（= 500 克）", example: "Wie viel kostet ein Pfund Brot?", exampleZh: "一磅面包多少钱？", notes: "zwei Pfund（不说 Pfunde）；德国买菜常说 ein Pfund = 500 g" },
      { de: "Cent", gender: "m", plural: "-(s)（数字后不变）", zh: "分（欧分）", example: "Ein Becher kostet 49 Cent.", exampleZh: "一杯 49 分。", notes: "100 Cent = 1 Euro；fünfzig Cent（不加 s）" },
      { de: "Sonderangebot", gender: "n", plural: "-e", zh: "特价；特价商品", example: "Vier Kiwis für achtzig Cent – ein Sonderangebot!", exampleZh: "四个猕猴桃 80 分——特价！", notes: "sonder（特别的）+ das Angebot（报价）→ das" },
      { de: "Prospekt", gender: "m", plural: "-e", zh: "宣传单；广告册", example: "Sehen Sie den Prospekt an.", exampleZh: "请看宣传单。", notes: "超市每周发的打折单" },
      { de: "Tomatensaft", gender: "m", plural: "Tomatensäfte", zh: "番茄汁", example: "Was kostet eine Flasche Tomatensaft?", exampleZh: "一瓶番茄汁多少钱？", notes: "die Tomate + n + **der** Saft → der" },
      { de: "Liebe", gender: "f", plural: "（一般不用复数）", zh: "爱", example: "Liebe ist wichtig.", exampleZh: "爱很重要。", notes: "不可数 → viel Liebe" },
      { de: "wie viel", pos: "Fragewort", zh: "多少", example: "Wie viel kostet eine Flasche Wein?", exampleZh: "一瓶葡萄酒多少钱？", notes: "⚠ 两个词；问价格时 = Was kostet …?；不能只说 Wie kostet" },
      { de: "viele", pos: "Adj", zh: "很多（+ 可数名词复数）", example: "Ich esse viele Äpfel.", exampleZh: "我吃很多苹果。", notes: "viele Bananen / Orangen / Tomaten；不可数用 viel：viel Obst" },
      { de: "nur", pos: "Adv", zh: "只；仅仅", example: "Sechs Eier kosten nur zwei Euro.", exampleZh: "六个鸡蛋只要两欧元。" },
      { de: "für", pos: "Präp", zh: "以（某价格）；为了；给", example: "Vier Kiwis für achtzig Cent!", exampleZh: "四个猕猴桃只要 80 分！" },
      { de: "aus", pos: "Präp", zh: "来自（产地、国家）", example: "Die Äpfel sind aus Südtirol.", exampleZh: "这些苹果来自南蒂罗尔。", notes: "Ich komme aus China. 也是这个 aus" },
      { de: "na", pos: "Partikel", zh: "那么；嗯（口语开头）", example: "Na, was brauchst du denn?", exampleZh: "那么，你需要什么呀？", notes: "denn 在问句里是语气词，让问句更自然，不翻译成“因为”" },
      { de: "einundzwanzig", pos: "Zahl", zh: "21", example: "Das Brötchen kostet einundzwanzig Cent.", exampleZh: "小面包 21 分。", notes: "⚠ eins 去掉 s：**ein**undzwanzig" },
      { de: "dreißig", pos: "Zahl", zh: "30", example: "Ein Brötchen kostet dreißig Cent.", exampleZh: "一个小面包 30 分。", notes: "⚠ 用 **ß**，不是 dreizig；≠ dreizehn（13）" },
      { de: "sechzig", pos: "Zahl", zh: "60", example: "Das kostet sechzig Cent.", exampleZh: "这个 60 分。", notes: "⚠ 没有 s：sech-zig（和 sechzehn 一样）" },
      { de: "siebzig", pos: "Zahl", zh: "70", example: "Das kostet siebzig Cent.", exampleZh: "这个 70 分。", notes: "⚠ 没有 en：sieb-zig（和 siebzehn 一样）" },
      { de: "hundert", pos: "Zahl", zh: "100", example: "Hundert Cent sind ein Euro.", exampleZh: "100 分是 1 欧元。", notes: "也说 einhundert" }
    ],
    phrases: [
      { de: "Was kostet ein Kilo Orangen?", zh: "一公斤橙子多少钱？" },
      { de: "Wie viel kostet ein Kilo Hackfleisch?", zh: "一公斤肉末多少钱？" },
      { de: "Was kosten hundert Gramm Käse?", zh: "100 克奶酪多少钱？" },
      { de: "Hundert Gramm Käse kosten zwei Euro fünfundvierzig.", zh: "100 克奶酪 2.45 欧。" },
      { de: "Ein Kilo Hackfleisch kostet sechs Euro neunundneunzig.", zh: "一公斤肉末 6.99 欧。" },
      { de: "Na, was brauchst du denn?", zh: "那么，你需要什么呀？" },
      { de: "Ein Becher kostet neunundvierzig Cent, fünf kosten zwei Euro.", zh: "一杯 49 分，五杯两欧元。" },
      { de: "Nein, danke.", zh: "不了，谢谢。" },
      { de: "Sechs Eier nur zwei Euro!", zh: "六个鸡蛋只要两欧元！" }
    ],
    grammar: [
      {
        title: "数字 21–100：个位 + und + 十位",
        explanation: "**20** zwanzig · **30** drei**ß**ig · **40** vierzig · **50** fünfzig · **60** sech**zig** · **70** sieb**zig** · **80** achtzig · **90** neunzig · **100** (ein)hundert\n" +
          "**两位数倒着说**，写成一个词：41 = **ein**undvierzig · 85 = fünf**und**achtzig · 99 = neunundneunzig\n" +
          "⚠ **-zehn = 十几**（dreizehn 13），**-zig = 几十**（dreißig 30）\n" +
          "🎧 **听的时候先写个位，再在前面补十位**。",
        examples: ["einundzwanzig", "dreißig", "einundvierzig", "fünfundachtzig", "sechzig", "siebzig", "hundert"]
      },
      {
        title: "价格怎么读",
        explanation: "德语用**逗号**当小数点：**2,49 €** = **zwei Euro neunundvierzig**（不说 Komma，分的部分不再说 Cent）\n" +
          "不到 1 欧元：**0,75 €** = fünfundsiebzig Cent\n" +
          "**1,00 €** = **ein** Euro · **1,09 €** = ein Euro neun · **12,00 €** = zwölf Euro\n" +
          "Euro、Cent 在数字后**不加复数**：zwei Euro, fünfzig Cent",
        examples: ["zwei Euro neunundvierzig", "fünfundsiebzig Cent", "ein Euro neun", "sechs Euro neunundneunzig", "zwölf Euro"]
      },
      {
        title: "kostet 还是 kosten？Was 还是 Wie viel？",
        explanation: "**单数**主语（der/die/das、ein Kilo、eine Flasche、ein Pfund …）→ **kostet**\n" +
          "**复数**主语（sechs Eier、zehn Brötchen、100 Gramm Käse …）→ **kosten**\n" +
          "⚠ 看的是主语：**ein Kilo** Orangen → kostet（虽然 Orangen 是复数）\n" +
          "**Was kostet …?** = **Wie viel kostet …?**（……多少钱？）——**Wie** 后面一定要有 **viel**\n" +
          "**单位**：1 kg = ein Kilo(gramm) · 100 g = hundert Gramm · 500 g = ein Pfund · 1 l = ein Liter",
        examples: ["Was kostet eine Packung Kaffee?", "Wie viel kostet ein Pfund Brot?", "Was kosten zehn Brötchen?", "Wie viel kosten sechs Eier?", "Ein Kilo Orangen kostet zwei Euro fünfzig."]
      },
      {
        title: "viel 还是 viele？",
        explanation: "**viele** + 可数名词**复数**：viele Bananen · viele Äpfel · viele Orangen · viele Tomaten\n" +
          "**viel** + **不可数**名词：viel Obst · viel Gemüse · viel Liebe · viel Milch",
        examples: ["Ich esse viele Äpfel.", "Ich esse viel Obst.", "Wir brauchen viel Milch."]
      },
      {
        title: "名词复数（练习册：菜市场价签）",
        explanation: "die Birne → **Birnen** · die Kiwi → **Kiwis** · die Kartoffel → **Kartoffeln** · die Tomate → **Tomaten**\n" +
          "der Apfel → **Äpfel** · das Ei → **Eier** · der Sohn → **Söhne** · das Kind → **Kinder**\n" +
          "数字（2 以上）后面用复数：vier Kiwis · sechs Eier · zwei Söhne\n" +
          "⚠ 但 **Kilo · Gramm · Liter · Pfund · Euro · Cent** 数字后不变：zwei Kilo, zwei Euro",
        examples: ["Birnen aus Deutschland", "Vier Kiwis für achtzig Cent!", "Äpfel aus Südtirol", "Sechs Eier nur zwei Euro.", "Sie hat vier Kinder, zwei Söhne und zwei Töchter."]
      }
    ],
    exercises: [
      { type: "cloze", q: "Was ___ ein Kilo Orangen?", a: ["kostet"], hint: "kosten", explain: "主语 ein Kilo 是单数" },
      { type: "cloze", q: "Was ___ sechs Eier?", a: ["kosten"], hint: "kosten", explain: "sechs Eier 复数" },
      { type: "cloze", q: "Was ___ 200 Gramm Käse?", a: ["kosten"], hint: "kosten", explain: "200 Gramm 是复数 → kosten（练习册 27d）" },
      { type: "cloze", q: "Und wie viel ___ eine Flasche Wein?", a: ["kostet"], hint: "kosten", explain: "练习册 27e：你写成 Kotet，少了 s" },
      { type: "choice", q: "___ kosten zehn Brötchen?", options: ["Wie viel", "Wie", "Wer"], a: "Wie viel", explain: "Wie 后面要有 viel；也可以说 Was kosten …?" },
      { type: "choice", q: "2,49 € = ?", options: ["zwei Euro neunundvierzig", "zwei Euro vierundneunzig", "zwei Komma vier neun Euro"], a: "zwei Euro neunundvierzig" },
      { type: "choice", q: "0,75 € = ?", options: ["fünfundsiebzig Cent", "siebenundfünfzig Cent", "null Euro fünfundsiebzig"], a: "fünfundsiebzig Cent" },
      { type: "choice", q: "85 = ?", options: ["fünfundachtzig", "achtundfünfzig", "achtzigfünf"], a: "fünfundachtzig", explain: "先个位，再十位" },
      { type: "choice", q: "16 oder 60? „sechzig“ = ?", options: ["60", "16", "66"], a: "60", explain: "-zig = 几十；-zehn = 十几" },
      { type: "cloze", q: "30 = ___", a: ["dreißig"], explain: "用 ß，不是 dreizig" },
      { type: "cloze", q: "21 = ___", a: ["einundzwanzig"], explain: "eins 去掉 s" },
      { type: "cloze", q: "1,00 € = ___ Euro", a: ["ein"], explain: "不说 eins Euro" },
      { type: "choice", q: "Ich esse ___ Obst.", options: ["viel", "viele"], a: "viel", explain: "Obst 不可数" },
      { type: "choice", q: "Ich esse ___ Äpfel.", options: ["viel", "viele"], a: "viele", explain: "Äpfel 是可数复数" },
      { type: "cloze", q: "das Ei → sechs ___", a: ["Eier"] },
      { type: "cloze", q: "der Apfel → zwei ___", a: ["Äpfel"] },
      { type: "choice", q: "eine ___ Saft", options: ["Flasche", "Packung", "Becher"], a: "Flasche", explain: "复习：Flasche 你错过 4 次" },
      { type: "choice", q: "___ Butter", options: ["der", "die", "das"], a: "die", explain: "复习：错过 3 次" },
      { type: "choice", q: "___ Mineralwasser", options: ["der", "die", "das"], a: "das", explain: "复习：跟 das Wasser" },
      { type: "order", q: "100 克奶酪多少钱？", a: "Was kosten 100 Gramm Käse?" },
      { type: "order", q: "那么，你需要什么呀？", a: "Na, was brauchst du denn?" },
      { type: "translate", q: "一公斤肉末多少钱？（用 Was）", a: "Was kostet ein Kilo Hackfleisch?" },
      { type: "translate", q: "六个鸡蛋只要两欧元。", a: "Sechs Eier kosten nur zwei Euro." }
    ]
  },
  {
    id: "2026-12-07",
    date: "2026-12-07",
    title: "Essen & Wohnen：Lieblingsessen · 餐具 · MHD · Wohnung und Zimmer · er/sie/es 指物 · Wie gefällt dir …?",
    topics: ["Was ist dein Lieblingsessen?", "餐具 Besteck / Geschirr", "MHD · kühl und trocken lagern", "Haus / Wohnung / WG · 房间", "in der Stadt / auf dem Land", "der → er · die → sie · das → es（指物）", "Wie gefällt dir …? = Wie findest du …?", "schon ≠ schön · hier / da / dort"],
    notes: "**今天的重点：**\n" +
      "① **代词也能指东西**：der Balkon → **er**，die Wohnung → **sie**，das Haus → **es**，die Blumen（复数）→ **sie**。看名词的冠词选代词，不看是不是人。\n" +
      "② **Wie gefällt dir …?** = **Wie findest du …?**（你觉得……怎么样）。gefallen 的主语是**东西**：Das Zimmer gefällt **mir**. 复数：Die Blumen **gefallen** mir.\n" +
      "③ **住在哪**：in **einem** Haus / in **einer** Wohnung / in **einer** WG；in **der** Stadt / auf **dem** Land（都是第三格）。\n" +
      "④ **schon** = 已经，**schön** = 好看——只差两点，意思完全不同。\n\n" +
      "**📝 笔记要改的地方：**\n" +
      "• **die Teller** ✗ → **der** Teller（阳性），复数 die Teller。\n" +
      "• 叉子：**die Gabel**，复数 die **Gabeln**（你写成 Gebeln）。\n" +
      "• 壶：复数是 die **Kannen**（你写成 die Kanne）。\n" +
      "• Pfanne、Kanne 是名词，要**大写**。\n" +
      "• Spezi**a**l**i**tät：中间是 -ali-，不是 Spezialtät。\n" +
      "• 「Wohnen Sie in der Stadt oder auf **den** Land?」→ auf **dem** Land（das Land 第三格 = dem）。\n" +
      "• 「… **order** in einer Wohnung」→ **oder**（order 是英语）。\n" +
      "• 「Ich gehn dann mal」→ **Ich gehe dann mal.**（口语可说 Ich geh dann mal.；gehn 是 gehen 的口语缩写，不配 ich）。\n" +
      "• 复数「Bibler」→ **Bilder**。\n" +
      "• beim = bei + dem ✓，**Viel Erfolg beim Deutschlernen!**（Deutschlernen 是名词化，大写，连写）。\n\n" +
      "**已学过的词（今天没有重复建卡）**：Haus, Küche, Bad, Glas, Tasse, Stadt, Land, schön, hier, finden, zeigen, geschieden —— 练习里会用到它们。",
    vocab: [
      { de: "Lieblingsessen", gender: "n", plural: "-", zh: "最喜欢的食物", example: "Was ist dein Lieblingsessen?", exampleZh: "你最喜欢吃什么？", notes: "Liebling-（最喜欢的）+ das Essen" },
      { de: "Lieblingsgericht", gender: "n", plural: "-e", zh: "最喜欢的一道菜", example: "Mein Lieblingsgericht ist Pizza.", exampleZh: "我最喜欢的菜是披萨。", notes: "das Gericht = 一道菜" },
      { de: "Spezialität", gender: "f", plural: "-en", zh: "特色菜；特产", example: "Printen sind eine Spezialität aus Aachen.", exampleZh: "Printen 是亚琛的特产。", notes: "拼写：Spezi-a-li-tät" },
      { de: "Besteck", gender: "n", plural: "-e", zh: "（一套）刀叉餐具", example: "Das Besteck liegt auf dem Tisch.", exampleZh: "刀叉放在桌上。", notes: "一般用单数，总称：Löffel + Gabel + Messer" },
      { de: "Löffel", gender: "m", plural: "-", zh: "勺子", example: "Ich esse die Suppe mit einem Löffel.", exampleZh: "我用勺子喝汤。" },
      { de: "Gabel", gender: "f", plural: "-n", zh: "叉子", example: "Die Gabel liegt links.", exampleZh: "叉子放在左边。", notes: "复数 Gabeln（不是 Gebeln）" },
      { de: "Messer", gender: "n", plural: "-", zh: "刀", example: "Das Messer liegt rechts.", exampleZh: "刀放在右边。" },
      { de: "Geschirr", gender: "n", zh: "餐具（碗盘杯等）", example: "Das Geschirr ist schmutzig.", exampleZh: "碗盘脏了。", notes: "总称，没有复数" },
      { de: "Topf", gender: "m", plural: "Töpfe", zh: "锅（汤锅）", example: "Die Suppe ist im Topf.", exampleZh: "汤在锅里。" },
      { de: "Pfanne", gender: "f", plural: "-n", zh: "平底锅", example: "Ich mache Pfannkuchen in der Pfanne.", exampleZh: "我在平底锅里做煎饼。" },
      { de: "Kanne", gender: "f", plural: "-n", zh: "壶", example: "Eine Kanne Tee, bitte.", exampleZh: "请来一壶茶。", notes: "复数 Kannen" },
      { de: "Teller", gender: "m", plural: "-", zh: "盘子", example: "Der Teller ist leer.", exampleZh: "盘子空了。", notes: "**der** Teller（笔记里写成 die，错）" },
      { de: "Schüssel", gender: "f", plural: "-n", zh: "碗；盆", example: "Der Salat ist in der Schüssel.", exampleZh: "沙拉在碗里。" },
      { de: "Deckel", gender: "m", plural: "-", zh: "盖子", example: "Wo ist der Deckel vom Topf?", exampleZh: "锅盖在哪儿？" },
      { de: "Mindesthaltbarkeitsdatum", gender: "n", plural: "Mindesthaltbarkeitsdaten", zh: "保质期（最短保存日期）", example: "Das Mindesthaltbarkeitsdatum steht auf der Packung.", exampleZh: "保质期写在包装上。", notes: "缩写 MHD = mindest（最少）+ haltbar（可保存的）+ -keit + s + Datum（日期）" },
      { de: "kühl", pos: "Adj", zh: "凉爽的；阴凉的", example: "Kühl und trocken lagern.", exampleZh: "阴凉干燥处存放。", notes: "↔ warm" },
      { de: "dunkel", pos: "Adj", zh: "暗的；避光的", example: "Kühl und dunkel lagern.", exampleZh: "阴凉避光存放。", notes: "↔ hell" },
      { de: "trocken", pos: "Adj", zh: "干燥的", example: "Kühl und trocken lagern.", exampleZh: "阴凉干燥处存放。" },
      { de: "lagern", pos: "Verb", zh: "存放；储存", example: "Bitte kühl und dunkel lagern.", exampleZh: "请阴凉避光存放。", notes: "包装上常见的不定式命令句" },
      { de: "Wohnung", gender: "f", plural: "-en", zh: "公寓；住宅（楼里的一套）", example: "Die Wohnung ist schön. Sie ist sehr hell.", exampleZh: "这套公寓很漂亮。它很亮。" },
      { de: "WG", gender: "f", plural: "-s", zh: "合租房", example: "Ich wohne in einer WG.", exampleZh: "我住在合租房里。", notes: "= die Wohngemeinschaft" },
      { de: "Zimmer", gender: "n", plural: "-", zh: "房间", example: "Wie findest du das Zimmer?", exampleZh: "你觉得这个房间怎么样？" },
      { de: "Flur", gender: "m", plural: "-e", zh: "走廊；门厅", example: "Die Schuhe sind im Flur.", exampleZh: "鞋在走廊里。" },
      { de: "Schlafzimmer", gender: "n", plural: "-", zh: "卧室", example: "Das Schlafzimmer ist klein.", exampleZh: "卧室很小。", notes: "schlafen + Zimmer" },
      { de: "Wohnzimmer", gender: "n", plural: "-", zh: "客厅", example: "Das Wohnzimmer ist groß.", exampleZh: "客厅很大。", notes: "wohnen + Zimmer" },
      { de: "Balkon", gender: "m", plural: "-e", zh: "阳台", example: "Der Balkon ist fantastisch! Er ist so sonnig.", exampleZh: "阳台太棒了！阳光很好。", notes: "复数也可说 Balkons" },
      { de: "Blume", gender: "f", plural: "-n", zh: "花", example: "Die Blumen sind wunderschön. Sie sind bunt.", exampleZh: "花很美，五颜六色的。" },
      { de: "hell", pos: "Adj", zh: "明亮的", example: "Die Wohnung ist sehr hell.", exampleZh: "公寓很明亮。", notes: "↔ dunkel" },
      { de: "sonnig", pos: "Adj", zh: "阳光充足的", example: "Der Balkon ist so sonnig.", exampleZh: "阳台阳光很充足。", notes: "die Sonne + -ig" },
      { de: "bunt", pos: "Adj", zh: "彩色的；五颜六色的", example: "Die Blumen sind bunt.", exampleZh: "花是五颜六色的。" },
      { de: "wunderschön", pos: "Adj", zh: "非常美的", example: "Die Blumen sind wunderschön.", exampleZh: "花非常美。" },
      { de: "fantastisch", pos: "Adj", zh: "极好的；太棒了", example: "Der Balkon ist fantastisch!", exampleZh: "阳台太棒了！" },
      { de: "Schreibtischlampe", gender: "f", plural: "-n", zh: "台灯", example: "Wie gefällt dir die Schreibtischlampe?", exampleZh: "你觉得这台灯怎么样？", notes: "der Schreibtisch（书桌）+ die Lampe → 跟最后一个词：die" },
      { de: "gefallen", pos: "Verb", zh: "使……喜欢", example: "Das Zimmer gefällt mir.", exampleZh: "我喜欢这个房间。", notes: "主语是被喜欢的东西，人用第三格（mir / dir / Ihnen）；a → ä：es gefällt" },
      { de: "schenken", pos: "Verb", zh: "赠送；送（礼物）", example: "Ich schenke dir Blumen.", exampleZh: "我送你花。" },
      { de: "glauben", pos: "Verb", zh: "认为；相信", example: "Ich glaube, das Zimmer ist zu klein.", exampleZh: "我觉得这个房间太小了。" },
      { de: "denken", pos: "Verb", zh: "想；认为", example: "Ich denke, das ist gut.", exampleZh: "我认为这很好。" },
      { de: "schon", pos: "Adv", zh: "已经", example: "Ich wohne schon in Aachen.", exampleZh: "我已经住在亚琛了。", notes: "≠ schön（好看）" },
      { de: "Erfolg", gender: "m", plural: "-e", zh: "成功", example: "Viel Erfolg beim Deutschlernen!", exampleZh: "祝你学德语一切顺利！" },
      { de: "Mond", gender: "m", plural: "-e", zh: "月亮", example: "Der Mond ist hell.", exampleZh: "月亮很亮。" },
      { de: "Sonne", gender: "f", plural: "-n", zh: "太阳", example: "Die Sonne scheint.", exampleZh: "太阳照耀着。" },
      { de: "Himmel", gender: "m", plural: "-", zh: "天空", example: "Der Himmel ist blau.", exampleZh: "天空是蓝的。" },
      { de: "Stern", gender: "m", plural: "-e", zh: "星星", example: "Am Himmel sind viele Sterne.", exampleZh: "天上有很多星星。" },
      { de: "dort", pos: "Adv", zh: "那里", example: "Dort ist der Balkon.", exampleZh: "那边是阳台。" },
      { de: "da", pos: "Adv", zh: "那里；这儿（离得近一点）", example: "Da ist die Küche.", exampleZh: "那儿是厨房。", notes: "hier（这里）→ da（近一点的那里）→ dort（远一点的那里）" },
      { de: "Vorsicht", gender: "f", zh: "小心", example: "Vorsicht! Der Topf ist heiß!", exampleZh: "小心！锅很烫！" },
      { de: "Achtung", gender: "f", zh: "注意", example: "Achtung! Hier ist eine Stufe.", exampleZh: "注意！这里有台阶。" },
      { de: "Foto", gender: "n", plural: "-s", zh: "照片", example: "Ich zeige dir ein Foto.", exampleZh: "我给你看一张照片。" },
      { de: "Bild", gender: "n", plural: "-er", zh: "图画；图片", example: "Das Bild ist schön.", exampleZh: "这幅画很好看。", notes: "复数 Bilder（不是 Bibler）" },
      { de: "links", pos: "Adv", zh: "左边", example: "Die Gabel liegt links.", exampleZh: "叉子在左边。" },
      { de: "rechts", pos: "Adv", zh: "右边", example: "Das Messer liegt rechts.", exampleZh: "刀在右边。" },
      { de: "toll", pos: "Adj", zh: "太棒了；很好", example: "Toll! Das Zimmer ist so hell.", exampleZh: "太棒了！房间这么亮。" },
      { de: "krass", pos: "Adj", zh: "牛；太厉害了（口语）", example: "Krass! Die Wohnung ist so groß!", exampleZh: "厉害！公寓这么大！", notes: "年轻人口语，正式场合别用" }
    ],
    phrases: [
      { de: "Was ist dein Lieblingsessen?", zh: "你最喜欢吃什么？" },
      { de: "Was ist Ihr Lieblingsgericht?", zh: "您最喜欢的菜是什么？" },
      { de: "Mein Lieblingsessen ist Nudeln.", zh: "我最喜欢吃面条。" },
      { de: "Was essen Sie gern?", zh: "您喜欢吃什么？" },
      { de: "Kühl und trocken lagern.", zh: "阴凉干燥处存放。" },
      { de: "Kühl und dunkel lagern.", zh: "阴凉避光存放。" },
      { de: "Wohnen Sie in einem Haus oder in einer Wohnung?", zh: "您住独栋房子还是公寓？" },
      { de: "Ich wohne in einer WG.", zh: "我住合租房。" },
      { de: "Wohnen Sie in der Stadt oder auf dem Land?", zh: "您住城里还是乡下？" },
      { de: "Wie gefällt dir die Schreibtischlampe? – Ganz schön.", zh: "你觉得这台灯怎么样？——挺好看的。" },
      { de: "Wie findest du das Zimmer?", zh: "你觉得这个房间怎么样？" },
      { de: "Ich glaube, die Wohnung ist zu teuer.", zh: "我觉得这公寓太贵了。" },
      { de: "Ich gehe dann mal.", zh: "那我走了。" },
      { de: "Viel Erfolg beim Deutschlernen!", zh: "祝你学德语一切顺利！" },
      { de: "Komm rein!", zh: "进来！" },
      { de: "Geh raus!", zh: "出去！" },
      { de: "Boah! Krass! Toll!", zh: "哇！牛！太棒了！" }
    ],
    conj: [
      { de: "gefallen", zh: "使……喜欢", rule: "a → ä（du, er/sie/es）", forms: ["gefalle", "gefällst", "gefällt", "gefallen", "gefallt", "gefallen"], notes: "最常用的是 gefällt（单数东西）和 gefallen（复数东西）：Das Bild gefällt mir. / Die Fotos gefallen mir." }
    ],
    grammar: [
      { title: "代词指东西：der → er · die → sie · das → es · 复数 → sie", explanation: "第二次说到一个东西，用代词代替，**按冠词选**：\n**der** Balkon → **er**\n**die** Wohnung → **sie**\n**das** Haus → **es**\n**die** Blumen（复数）→ **sie**（动词用 sind）", examples: ["Die Wohnung ist schön. Sie ist sehr hell.", "Das Haus ist super. Es ist sehr groß.", "Der Balkon ist fantastisch! Er ist so sonnig.", "Die Blumen sind wunderschön. Sie sind bunt."] },
      { title: "Wie gefällt dir …? = Wie findest du …?", explanation: "两句意思一样：你觉得……怎么样？\n**finden**：人是主语 → **Ich finde** das Zimmer schön.\n**gefallen**：东西是主语，人用第三格 → Das Zimmer **gefällt mir**.\n东西是复数时用 **gefallen**：Die Blumen **gefallen** mir.\n您：Wie gefällt **Ihnen** …?", examples: ["Wie findest du das Zimmer?", "Wie gefällt dir das Zimmer?", "Das Zimmer gefällt mir.", "Die Fotos gefallen mir."] },
      { title: "住在哪：in einem Haus / in einer Wohnung · in der Stadt / auf dem Land", explanation: "表示**在哪里**，in / auf 后面用第三格：\nder/das → **dem / einem**\ndie → **der / einer**\nWohnen Sie in **einem** Haus oder in **einer** Wohnung?\nIch wohne in **der** Stadt. / Ich wohne auf **dem** Land.（乡下固定用 auf）", examples: ["Ich wohne in einem Haus.", "Ich wohne in einer Wohnung.", "Ich wohne in einer WG.", "Ich wohne auf dem Land."] },
      { title: "schon ≠ schön · hier / da / dort", explanation: "**schon** = 已经；**schön** = 好看、美。\n**ganz schön** = 挺好看的、很不错。\n**hier** 这里 → **da** 那里（近）→ **dort** 那里（远）。\n**beim** = bei + dem：Viel Erfolg **beim** Deutschlernen!", examples: ["Ich bin schon hier.", "Das Bild ist ganz schön.", "Hier ist die Küche, da ist das Bad und dort ist das Schlafzimmer."] }
    ],
    exercises: [
      { type: "choice", q: "Der Balkon ist toll. ___ ist sehr sonnig.", options: ["Er", "Sie", "Es"], a: "Er", explain: "der → er" },
      { type: "choice", q: "Das Zimmer ist klein. ___ ist aber hell.", options: ["Es", "Er", "Sie"], a: "Es", explain: "das → es" },
      { type: "choice", q: "Die Küche ist neu. ___ ist sehr schön.", options: ["Sie", "Er", "Es"], a: "Sie", explain: "die → sie" },
      { type: "cloze", q: "Die Blumen sind schön. Sie ___ bunt.", a: ["sind"], explain: "复数 sie → sind" },
      { type: "cloze", q: "Wie ___ dir die Schreibtischlampe?", a: ["gefällt"], hint: "gefallen", explain: "主语 die Schreibtischlampe 单数 → gefällt" },
      { type: "cloze", q: "Die Fotos ___ mir sehr.", a: ["gefallen"], hint: "gefallen", explain: "主语 die Fotos 复数" },
      { type: "cloze", q: "Wie ___ du das Zimmer?", a: ["findest"], hint: "finden", explain: "d 结尾加 e：du findest" },
      { type: "choice", q: "Wohnen Sie in der Stadt oder auf ___ Land?", options: ["dem", "den", "das"], a: "dem", explain: "das Land 第三格 → dem（笔记里写成 den）" },
      { type: "choice", q: "Ich wohne in ___ Wohnung.", options: ["einer", "einem", "eine"], a: "einer" },
      { type: "choice", q: "___ Teller", options: ["der", "die", "das"], a: "der", explain: "笔记里写成 die，错" },
      { type: "choice", q: "___ Messer", options: ["der", "die", "das"], a: "das" },
      { type: "choice", q: "___ Gabel", options: ["der", "die", "das"], a: "die" },
      { type: "cloze", q: "die Gabel → zwei ___", a: ["Gabeln"] },
      { type: "cloze", q: "der Topf → zwei ___", a: ["Töpfe"] },
      { type: "cloze", q: "das Bild → zwei ___", a: ["Bilder"] },
      { type: "cloze", q: "Kühl und ___ lagern.（干燥）", a: ["trocken"] },
      { type: "choice", q: "Ich wohne ___ in Aachen.（已经）", options: ["schon", "schön"], a: "schon" },
      { type: "choice", q: "___ Salz", options: ["der", "die", "das"], a: "das", explain: "复习：错过 6 次" },
      { type: "choice", q: "___ Hunger", options: ["der", "die", "das"], a: "der", explain: "复习：错过 7 次。Ich habe Hunger." },
      { type: "choice", q: "Die Suppe ist sehr ___. Vorsicht!（辣）", options: ["scharf", "schwierig", "schmutzig"], a: "scharf", explain: "复习 scharf（辣）、schwierig（难）、schmutzig（脏）" },
      { type: "order", q: "你最喜欢吃什么？", a: "Was ist dein Lieblingsessen?" },
      { type: "order", q: "您住城里还是乡下？", a: "Wohnen Sie in der Stadt oder auf dem Land?" },
      { type: "order", q: "祝你学德语一切顺利！", a: "Viel Erfolg beim Deutschlernen!" },
      { type: "translate", q: "我住在合租房里。", a: "Ich wohne in einer WG." },
      { type: "translate", q: "这套公寓很漂亮。它很亮。", a: "Die Wohnung ist schön. Sie ist sehr hell." },
      { type: "translate", q: "我喜欢这个房间。（用 gefallen）", a: "Das Zimmer gefällt mir." }
    ]
  },
  {
    id: "2026-12-09",
    date: "2026-12-09",
    title: "Räume im Haus：房间 + 在里面做什么 · Lieblingszimmer · nicht 还是 kein",
    topics: ["14 个房间（看图）", "房间 + 活动：Im Bad dusche ich.", "Wo sind die Personen am liebsten?", "Was ist Ihr Lieblingszimmer?", "Zeit mit der Familie verbringen", "nicht ↔ kein / keine", "否定句：变位动词在第二位"],
    listen: "wohnen.html",
    listenTitle: "Wohnen 听读测试",
    listenDesc: "Wohnen 听读测试：听词选房间、听句子猜房间、听写、听人物短文、阅读理解、朗读，最后给出听力/阅读/朗读成绩",
    notes: "**今天的重点：**\n" +
      "① **每个房间做什么**：im Bad → duschen, baden, Hände waschen, die Zähne putzen；in der Küche → kochen, backen, essen；auf dem Balkon → rauchen, in der Sonne sitzen, Kaffee trinken, Blumen gießen；im Keller → die Wäsche waschen；in der Garage → das Auto parken / abstellen。\n" +
      "② **在哪个房间**用第三格：**im** (= in dem) Wohnzimmer / Bad / Keller / Flur / Garten，**in der** Küche / Garage，**auf dem** Balkon，**auf der** Terrasse。\n" +
      "③ **nicht 还是 kein**：否定**名词**（前面本来是 ein/eine 或没有冠词）用 **kein/keine**；否定**动词、形容词、整句**用 **nicht**。\n" +
      "④ kein 跟 ein 一样要变格：Ich habe **keinen** Hunger.（der Hunger → 第四格 keinen）\n" +
      "⑤ 可分动词：fern|sehen, an|ziehen, aus|ziehen, ab|stellen → Ich **sehe** am Abend **fern**.（前缀放句末）\n\n" +
      "**📝 笔记要改的地方：**\n" +
      "• **fernsehen**：f 开头、连写（笔记写成 tern sehen）。\n" +
      "• **die Kleidung**（衣服），笔记写成 Heidung。\n" +
      "• 名词都要**大写**：das **W**ohnzimmer, das **S**chlafzimmer, die **K**üche, die **Z**ähne。\n" +
      "• **in der** Sonne sitzen（两个词，笔记连成 inder）。\n" +
      "• Blumen **gießen**（ß，笔记写成 gieken）；**Würstchen** grillen。\n" +
      "• 题目「Was machen **Sie** dort?」→ 这里问的是“他们”，应该小写 **sie**：Was machen **sie** dort?（大写 Sie = 您）\n" +
      "• 「Mein Lieblingszimmer ist das Wohnzimmer, ich dort Musik hören und lesen kann.」**语序错**。两种改法：\n" +
      "  → …, **denn ich kann dort** Musik hören und lesen.（denn 后正常语序）\n" +
      "  → …, **weil ich dort** Musik hören und lesen **kann**.（weil 后动词放最后）\n" +
      "• 「Ich spreche **English**」→ **Englisch**（English 是英语拼法）。\n" +
      "• Süßigkeiten（不是 Sübigkeiten）。\n" +
      "• 笔记里「kein Apfel」作宾语时要变 **keinen**：Ich habe **keinen** Apfel.（Das ist kein Apfel. 是第一格，不变）\n" +
      "• 小补充：带**定冠词**的名词用 nicht 否定：Das ist **nicht** das Auto von Peter.；kein 只替代 ein/eine 或“无冠词”。\n\n" +
      "**已学过的词（没有重复建卡）**：Küche, Bad, Flur, Wohnzimmer, Schlafzimmer, Balkon, Garten, Blume, backen, essen, lesen, schlafen, spielen, arbeiten, duschen, waschen, Zahn, putzen, Schuh, anziehen, sitzen, Würstchen, Auto, Musik, hören, Zeit, Familie, heiß, krank, gesund, breit, Englisch, fahren —— 练习和听读测试里都会用到。",
    vocab: [
      { de: "Esszimmer", gender: "n", plural: "-", zh: "餐厅（家里吃饭的房间）", example: "Im Esszimmer essen wir zusammen.", exampleZh: "我们在餐厅一起吃饭。", notes: "essen + Zimmer" },
      { de: "Kinderzimmer", gender: "n", plural: "-", zh: "儿童房", example: "Im Kinderzimmer spielen die Kinder.", exampleZh: "孩子们在儿童房里玩。", notes: "Kinder + Zimmer" },
      { de: "Arbeitszimmer", gender: "n", plural: "-", zh: "书房；工作室", example: "Ella arbeitet im Arbeitszimmer.", exampleZh: "Ella 在书房工作。", notes: "Arbeit + s + Zimmer" },
      { de: "Gästezimmer", gender: "n", plural: "-", zh: "客房", example: "Im Gästezimmer schlafen unsere Gäste.", exampleZh: "客人睡在客房里。", notes: "der Gast → die Gäste（客人）" },
      { de: "Keller", gender: "m", plural: "-", zh: "地下室", example: "Im Keller wasche ich die Wäsche.", exampleZh: "我在地下室洗衣服。" },
      { de: "Terrasse", gender: "f", plural: "-n", zh: "露台", example: "Auf der Terrasse grillen wir Würstchen.", exampleZh: "我们在露台上烤香肠。", notes: "两个 r、两个 s" },
      { de: "Abstellraum", gender: "m", plural: "Abstellräume", zh: "储藏室；杂物间", example: "Der Staubsauger ist im Abstellraum.", exampleZh: "吸尘器在储藏室里。", notes: "abstellen（放下）+ der Raum → der" },
      { de: "Garage", gender: "f", plural: "-n", zh: "车库", example: "Ich parke das Auto in der Garage.", exampleZh: "我把车停在车库里。", notes: "读音像法语：ga-RA-sche" },
      { de: "Lieblingszimmer", gender: "n", plural: "-", zh: "最喜欢的房间", example: "Was ist Ihr Lieblingszimmer?", exampleZh: "您最喜欢哪个房间？", notes: "Liebling + s + Zimmer" },
      { de: "Sofa", gender: "n", plural: "-s", zh: "沙发", example: "Stefan liegt auf dem Sofa und sieht fern.", exampleZh: "Stefan 躺在沙发上看电视。" },
      { de: "Pflanze", gender: "f", plural: "-n", zh: "植物", example: "Ich gieße die Pflanzen auf dem Balkon.", exampleZh: "我在阳台上浇植物。" },
      { de: "Hand", gender: "f", plural: "Hände", zh: "手", example: "Im Bad wasche ich die Hände.", exampleZh: "我在浴室洗手。", notes: "复数 Hände（a → ä）" },
      { de: "Kleidung", gender: "f", zh: "衣服（总称）", example: "Im Flur ziehe ich die Kleidung an.", exampleZh: "我在门厅穿衣服。", notes: "总称，只用单数；笔记写成 Heidung" },
      { de: "Wäsche", gender: "f", zh: "要洗的衣物；洗好的衣物", example: "Ich wasche die Wäsche im Keller.", exampleZh: "我在地下室洗衣服。", notes: "die Wäsche waschen = 洗衣服；die Wäsche trocknen = 晾衣服" },
      { de: "Hausaufgabe", gender: "f", plural: "-n", zh: "家庭作业", example: "Rabia macht in der Küche Hausaufgaben.", exampleZh: "Rabia 在厨房写作业。", notes: "常用复数：Hausaufgaben machen；缩写 HA" },
      { de: "Person", gender: "f", plural: "-en", zh: "人（个人）", example: "Wo sind die Personen am liebsten?", exampleZh: "这些人最喜欢待在哪里？" },
      { de: "Sonntag", gender: "m", plural: "-e", zh: "星期日", example: "Am Sonntag arbeitet er nicht.", exampleZh: "他星期天不工作。", notes: "所有星期都是 der；am Sonntag = 在星期天" },
      { de: "Cola", gender: "f", plural: "-s", zh: "可乐", example: "Er trinkt keine Cola.", exampleZh: "他不喝可乐。", notes: "南德/奥地利也说 das Cola" },
      { de: "fernsehen", pos: "Verb", zh: "看电视", example: "Ich sehe im Wohnzimmer fern.", exampleZh: "我在客厅看电视。", notes: "可分动词：ich sehe … fern；e → ie：du siehst fern" },
      { de: "chillen", pos: "Verb", zh: "放松；休息（口语）", example: "Im Wohnzimmer chille ich.", exampleZh: "我在客厅放松。", notes: "来自英语 chill，年轻人口语" },
      { de: "kochen", pos: "Verb", zh: "做饭；煮", example: "In der Küche koche ich.", exampleZh: "我在厨房做饭。" },
      { de: "baden", pos: "Verb", zh: "泡澡", example: "Am Abend bade ich.", exampleZh: "晚上我泡澡。", notes: "duschen 淋浴 ↔ baden 泡澡；d 结尾：du badest, er badet" },
      { de: "ausziehen", pos: "Verb", zh: "脱（衣服）", example: "Im Flur ziehe ich die Schuhe aus.", exampleZh: "我在门厅脱鞋。", notes: "可分：ich ziehe … aus；↔ anziehen 穿" },
      { de: "rauchen", pos: "Verb", zh: "抽烟", example: "Auf dem Balkon raucht er.", exampleZh: "他在阳台上抽烟。" },
      { de: "gießen", pos: "Verb", zh: "浇（花）", example: "Ich gieße die Blumen.", exampleZh: "我浇花。", notes: "ß！du gießt, er gießt" },
      { de: "grillen", pos: "Verb", zh: "烧烤；烤", example: "Wir grillen Würstchen im Garten.", exampleZh: "我们在花园里烤香肠。" },
      { de: "trocknen", pos: "Verb", zh: "晾干；弄干", example: "Auf der Terrasse trocknet die Wäsche.", exampleZh: "衣服在露台上晾着。", notes: "trocken（干的）→ trocknen；er trocknet" },
      { de: "abstellen", pos: "Verb", zh: "（把车）停放；放下", example: "Ich stelle das Auto in der Garage ab.", exampleZh: "我把车停在车库里。", notes: "可分：ich stelle … ab" },
      { de: "parken", pos: "Verb", zh: "停车", example: "Ich parke das Auto in der Garage.", exampleZh: "我把车停在车库。" },
      { de: "liegen", pos: "Verb", zh: "躺；位于", example: "Ich liege gern auf dem Sofa.", exampleZh: "我喜欢躺在沙发上。" },
      { de: "verbringen", pos: "Verb", zh: "度过（时间）", example: "Ich verbringe Zeit mit der Familie.", exampleZh: "我和家人共度时光。", notes: "Zeit mit … verbringen" },
      { de: "verstehen", pos: "Verb", zh: "懂；理解", example: "Du verstehst mich nicht.", exampleZh: "你不懂我。" }
    ],
    phrases: [
      { de: "Was ist Ihr Lieblingszimmer?", zh: "您最喜欢哪个房间？" },
      { de: "Mein Lieblingszimmer ist das Wohnzimmer, denn ich kann dort Musik hören und lesen.", zh: "我最喜欢客厅，因为我可以在那里听音乐、看书。" },
      { de: "Wo sind die Personen am liebsten? Was machen sie dort?", zh: "这些人最喜欢待在哪里？他们在那里做什么？" },
      { de: "Stefan ist am liebsten im Wohnzimmer. Er liegt auf dem Sofa und sieht fern.", zh: "Stefan 最喜欢待在客厅。他躺在沙发上看电视。" },
      { de: "Ich verbringe Zeit mit der Familie.", zh: "我和家人共度时光。" },
      { de: "Im Bad putze ich die Zähne.", zh: "我在浴室刷牙。" },
      { de: "Auf dem Balkon sitze ich in der Sonne.", zh: "我在阳台上晒太阳。" },
      { de: "Im Flur ziehe ich die Schuhe aus.", zh: "我在门厅脱鞋。" },
      { de: "Ich spreche kein Englisch.", zh: "我不会说英语。" },
      { de: "Ich komme nicht aus China.", zh: "我不是从中国来的。" }
    ],
    conj: [
      { de: "fernsehen", zh: "看电视", rule: "可分动词 · e → ie（du, er/sie/es）", forms: ["sehe fern", "siehst fern", "sieht fern", "sehen fern", "seht fern", "sehen fern"], notes: "句子里 fern 放最后：Ich sehe am Abend fern." }
    ],
    grammar: [
      { title: "房间 + 活动：在哪个房间做什么", explanation: "说“在某个房间”用第三格：\n**im** (= in dem) Wohnzimmer / Schlafzimmer / Bad / Keller / Flur / Garten\n**in der** Küche / Garage\n**auf dem** Balkon，**auf der** Terrasse（阳台、露台用 auf）\n地点放句首时，动词仍在第二位，主语跑到动词后面：\n**Im Bad dusche ich.** = Ich dusche im Bad.", examples: ["Im Wohnzimmer sehe ich fern.", "In der Küche koche ich.", "Auf dem Balkon trinke ich Kaffee.", "Im Keller wasche ich die Wäsche.", "In der Garage parke ich das Auto."] },
      { title: "nicht 还是 kein / keine", explanation: "**kein / keine** 否定名词——这个名词原来前面是 **ein/eine** 或**没有冠词**：\nIch habe ein Auto. → Ich habe **kein** Auto.\nWir haben Kinder. → Wir haben **keine** Kinder.\n**nicht** 否定动词、形容词、整句，或带定冠词的名词：\nIch schlafe **nicht**. / Das Haus ist **nicht** groß. / Das ist **nicht** das Auto von Peter.\nkein 的词尾跟 ein 一样：第一格 kein / keine / kein / keine（复数）；第四格阳性 **keinen**：Ich habe **keinen** Hunger.", examples: ["Ich habe kein Auto.", "Das ist keine Orange.", "Wir haben keine Kinder.", "Ich habe keinen Hunger.", "Der Kaffee ist nicht heiß.", "Ich bin nicht krank."] },
      { title: "nicht 放在哪", explanation: "陈述句里**变位动词永远在第二位**，nicht 一般放在后面：\nIch komme aus China. → Ich komme **nicht** aus China.\n否定整句时 nicht 尽量靠后，但在形容词、地点（aus China / nach Frankfurt）、可分前缀和句末的不定式**前面**：\nSie kommt heute **nicht**. / Wir fahren **nicht** nach Frankfurt. / Ich sehe heute **nicht** fern.", examples: ["Ich komme nicht aus China.", "Sie kommt heute nicht.", "Wir fahren nicht nach Frankfurt.", "Am Sonntag arbeitet er nicht.", "Du verstehst mich nicht."] },
      { title: "可分动词：fern|sehen · an|ziehen · aus|ziehen · ab|stellen", explanation: "前缀要拆开**放到句末**，变位部分在第二位：\nfernsehen → Ich **sehe** am Abend **fern**.\nanziehen → Ich **ziehe** die Schuhe **an**.\nausziehen → Im Flur **ziehe** ich die Schuhe **aus**.\nabstellen → Ich **stelle** das Auto in der Garage **ab**.", examples: ["Ich sehe im Wohnzimmer fern.", "Im Flur ziehe ich die Schuhe aus.", "Ich stelle das Auto in der Garage ab."] },
      { title: "Lieblings- · am liebsten · denn / weil", explanation: "**Lieblings-** + 名词 = 最喜欢的……，冠词跟最后的名词：das **Lieblingszimmer**, das Lieblingsessen。\n**am liebsten** = 最喜欢（gern → lieber → am liebsten）：Wo bist du **am liebsten**?\n说原因：\n**denn** + 正常语序：…, **denn** ich **kann** dort Musik hören.\n**weil** + 动词放最后：…, **weil** ich dort Musik hören **kann**.", examples: ["Was ist Ihr Lieblingszimmer?", "Mein Lieblingszimmer ist das Wohnzimmer, denn ich kann dort Musik hören.", "Ich bin am liebsten auf dem Balkon."] }
    ],
    exercises: [
      { type: "choice", q: "___ Keller", options: ["der", "die", "das"], a: "der" },
      { type: "choice", q: "___ Terrasse", options: ["der", "die", "das"], a: "die" },
      { type: "choice", q: "___ Abstellraum", options: ["der", "die", "das"], a: "der", explain: "跟最后一个词 der Raum" },
      { type: "choice", q: "___ Garage", options: ["der", "die", "das"], a: "die" },
      { type: "choice", q: "___ Gästezimmer", options: ["der", "die", "das"], a: "das", explain: "所有 -zimmer 都是 das" },
      { type: "choice", q: "Ich parke das Auto in ___ Garage.", options: ["der", "dem", "die"], a: "der", explain: "die Garage 第三格 → der" },
      { type: "choice", q: "Ich sitze gern ___ Balkon.", options: ["auf dem", "im", "in der"], a: "auf dem", explain: "阳台用 auf：auf dem Balkon" },
      { type: "cloze", q: "___ Bad putze ich die Zähne.", a: ["Im"], explain: "in + dem = im" },
      { type: "cloze", q: "Ich ___ im Wohnzimmer fern.（看电视）", a: ["sehe"], hint: "fernsehen", explain: "可分动词：sehe 在第二位，fern 放句末" },
      { type: "cloze", q: "Im Flur ziehe ich die Schuhe ___.（脱）", a: ["aus"] },
      { type: "cloze", q: "Ich gieße die ___ auf dem Balkon.（花，复数）", a: ["Blumen"] },
      { type: "choice", q: "Ich habe ___ Auto.", options: ["kein", "keine", "nicht"], a: "kein", explain: "das Auto → kein" },
      { type: "choice", q: "Der Kaffee ist ___ heiß.", options: ["nicht", "kein", "keine"], a: "nicht", explain: "否定形容词用 nicht" },
      { type: "choice", q: "Sie hat heute ___ Zeit.", options: ["keine", "kein", "nicht"], a: "keine", explain: "die Zeit → keine" },
      { type: "choice", q: "Ich habe ___ Hunger.", options: ["keinen", "kein", "keine"], a: "keinen", explain: "复习：der Hunger（你错过 7 次）→ 第四格 keinen" },
      { type: "choice", q: "Ich brauche ___ Salz.", options: ["kein", "keinen", "keine"], a: "kein", explain: "复习：das Salz（你错过 6 次）" },
      { type: "choice", q: "Wir haben ___ Butter.", options: ["keine", "kein", "keinen"], a: "keine", explain: "复习：die Butter" },
      { type: "cloze", q: "Am Sonntag arbeitet er ___.", a: ["nicht"] },
      { type: "choice", q: "Ich lebe mit ___ Partner zusammen.", options: ["meinem", "meinen", "mein"], a: "meinem", explain: "复习：mit + 第三格，der Partner → meinem（错过 5 次）" },
      { type: "order", q: "我不是从中国来的。", a: "Ich komme nicht aus China." },
      { type: "order", q: "我在地下室洗衣服。", a: "Im Keller wasche ich die Wäsche." },
      { type: "order", q: "您最喜欢哪个房间？", a: "Was ist Ihr Lieblingszimmer?" },
      { type: "translate", q: "我和家人共度时光。", a: "Ich verbringe Zeit mit der Familie." },
      { type: "translate", q: "我不会说英语。", a: "Ich spreche kein Englisch." },
      { type: "translate", q: "我在厨房做饭。", a: "Ich koche in der Küche." }
    ]
  },
  {
    id: "2026-12-10",
    date: "2026-12-10",
    title: "Möbel & Geräte：家具 · 纺织品 · 灯 · 浴室用品 · 装饰品 · 电器 · Gefällt dir …?",
    topics: ["die Möbel 家具", "die Textilien 纺织品", "das Licht 灯 · 插座 · 开关", "die Badeartikel 浴室用品", "die Dekoartikel 装饰品", "die Geräte 电器", "名词复数", "Gefällt dir …? – Ja, er/sie/es gefällt mir.", "Gefallen dir …? – Ja, sie gefallen mir."],
    notes: "**今天的重点：**\n" +
      "① **gefallen 看“东西”是单数还是复数**：一个东西 → **gefällt**；多个东西 → **gefallen**。人用第三格 **dir / Ihnen / mir**。\n" +
      "  Gefällt dir **die Küche**? → Ja, **sie gefällt** mir. / Nein, sie gefällt mir **nicht**.\n" +
      "  Gefallen dir **die Bücher**? → Ja, **sie gefallen** mir. / Nein, sie gefallen mir nicht.\n" +
      "② 回答时用代词指东西：**der → er**，**die → sie**，**das → es**，复数 → **sie**：Gefällt dir der Sessel? – Ja, **er** gefällt mir.\n" +
      "③ **复合词的冠词跟最后一个词**：der Kühl**schrank**（der Schrank）、die Wand**uhr**（die Uhr）、das Hand**tuch**（das Tuch）、die Steh**lampe**、die Spül**maschine**。\n" +
      "④ 复数要跟单词一起记（见语法“复数规律”）。\n\n" +
      "**📝 笔记要改的地方：**\n" +
      "• 「→ ya, sie gefällt mir」→ 德语是 **Ja**（ya 是西班牙语/英语拼法）。\n" +
      "• das Handtuch 的复数是 **Handtücher**（有 **ü**，结尾有 **-er**），笔记里少了 r。\n" +
      "• **die Möbel** 一般只用复数（家具总称）；一件家具说 **das Möbelstück**。所以 Die Möbel **sind** schön.\n" +
      "• 笔记写 die Gardinen、die Vorhänge 是复数形式，单数是 **die Gardine**（薄纱帘）、**der Vorhang**（厚窗帘，注意是 der！），复数 die Gardinen / die **Vorhänge**。\n" +
      "• der Kaffeeautomat 的复数 **Kaffeeautomaten** ✓——它是“弱变化名词”，单数第四格也是 **den Kaffeeautomaten**。\n" +
      "• **die Decke** 还有一个意思：天花板。der **Boden** 是地面/地板（复数 Böden）。\n\n" +
      "**已学过的词（没有重复建卡，看图页里照样有图）**：Sofa, Tisch, Bett, Regal, Lampe, Schreibtischlampe, Bild, Blume, Pflanze, Kühlschrank, stehen, gefallen。",
    vocab: [
      { de: "Möbel", gender: "pl", plural: "（总称，只用复数；一件：das Möbelstück）", zh: "家具", example: "Die Möbel sind neu.", exampleZh: "家具是新的。", notes: "动词用复数：Die Möbel gefallen mir." },
      { de: "Sessel", gender: "m", plural: "-", zh: "扶手椅；单人沙发", example: "Der Sessel steht im Wohnzimmer.", exampleZh: "扶手椅在客厅里。", notes: "-el 结尾，复数不变：die Sessel" },
      { de: "Stuhl", gender: "m", plural: "Stühle", zh: "椅子", example: "Am Tisch stehen vier Stühle.", exampleZh: "桌边放着四把椅子。", notes: "u → ü + e" },
      { de: "Schrank", gender: "m", plural: "Schränke", zh: "柜子；衣柜", example: "Die Kleidung ist im Schrank.", exampleZh: "衣服在柜子里。", notes: "a → ä + e；der Kühlschrank 也跟它变" },
      { de: "Textilien", gender: "pl", plural: "（只用复数）", zh: "纺织品；布艺", example: "Kissen und Decken sind Textilien.", exampleZh: "靠垫和毯子都是纺织品。" },
      { de: "Kissen", gender: "n", plural: "-", zh: "靠垫；枕头", example: "Auf dem Sofa liegen drei Kissen.", exampleZh: "沙发上放着三个靠垫。", notes: "-en 结尾，复数不变" },
      { de: "Decke", gender: "f", plural: "-n", zh: "毯子；被子；天花板", example: "Die Decke liegt auf dem Sofa.", exampleZh: "毯子在沙发上。" },
      { de: "Handtuch", gender: "n", plural: "Handtücher", zh: "毛巾", example: "Das Handtuch ist im Bad.", exampleZh: "毛巾在浴室里。", notes: "die Hand + das Tuch → das；复数 Handtücher（ü + er）" },
      { de: "Teppich", gender: "m", plural: "-e", zh: "地毯", example: "Der Teppich liegt auf dem Boden.", exampleZh: "地毯铺在地上。" },
      { de: "Gardine", gender: "f", plural: "-n", zh: "纱帘（薄窗帘）", example: "Die Gardinen sind weiß.", exampleZh: "纱帘是白色的。", notes: "常用复数 die Gardinen" },
      { de: "Vorhang", gender: "m", plural: "Vorhänge", zh: "（厚）窗帘", example: "Die Vorhänge sind grau.", exampleZh: "窗帘是灰色的。", notes: "单数是 der！复数 a → ä + e" },
      { de: "Boden", gender: "m", plural: "Böden", zh: "地面；地板；土壤", example: "Der Teppich liegt auf dem Boden.", exampleZh: "地毯铺在地上。" },
      { de: "Licht", gender: "n", plural: "-er", zh: "光；灯光（总称）", example: "Das Licht ist an.", exampleZh: "灯开着。" },
      { de: "Stehlampe", gender: "f", plural: "-n", zh: "落地灯", example: "Die Stehlampe steht neben dem Sofa.", exampleZh: "落地灯在沙发旁边。", notes: "stehen（站）+ die Lampe" },
      { de: "Steckdose", gender: "f", plural: "-n", zh: "插座", example: "Wo ist die Steckdose?", exampleZh: "插座在哪儿？" },
      { de: "Schalter", gender: "m", plural: "-", zh: "开关；（银行、邮局的）柜台", example: "Der Schalter ist an der Tür.", exampleZh: "开关在门边。" },
      { de: "Badeartikel", gender: "m", plural: "-", zh: "洗浴用品", example: "Seife und Handtücher sind Badeartikel.", exampleZh: "肥皂和毛巾都是洗浴用品。", notes: "常用复数：die Badeartikel" },
      { de: "Spiegel", gender: "m", plural: "-", zh: "镜子", example: "Der Spiegel ist im Bad.", exampleZh: "镜子在浴室里。" },
      { de: "Seife", gender: "f", plural: "-n", zh: "肥皂", example: "Ich wasche die Hände mit Seife.", exampleZh: "我用肥皂洗手。" },
      { de: "Zahnbürste", gender: "f", plural: "-n", zh: "牙刷", example: "Ich putze die Zähne mit der Zahnbürste.", exampleZh: "我用牙刷刷牙。", notes: "der Zahn + die Bürste → die" },
      { de: "Föhn", gender: "m", plural: "-e", zh: "吹风机", example: "Der Föhn ist im Bad.", exampleZh: "吹风机在浴室里。", notes: "也写作 Fön" },
      { de: "Dekoartikel", gender: "m", plural: "-", zh: "装饰品", example: "Kerzen und Vasen sind Dekoartikel.", exampleZh: "蜡烛和花瓶都是装饰品。", notes: "Deko = Dekoration；常用复数" },
      { de: "Wanduhr", gender: "f", plural: "-en", zh: "挂钟", example: "Die Wanduhr ist schön.", exampleZh: "这个挂钟很好看。", notes: "die Wand（墙）+ die Uhr" },
      { de: "Vase", gender: "f", plural: "-n", zh: "花瓶", example: "Die Blumen sind in der Vase.", exampleZh: "花插在花瓶里。" },
      { de: "Kerze", gender: "f", plural: "-n", zh: "蜡烛", example: "Auf dem Tisch steht eine Kerze.", exampleZh: "桌上放着一支蜡烛。" },
      { de: "Dekoobjekt", gender: "n", plural: "-e", zh: "装饰摆件", example: "Das Dekoobjekt gefällt mir.", exampleZh: "我喜欢这个装饰摆件。", notes: "das Objekt → das" },
      { de: "Gerät", gender: "n", plural: "-e", zh: "电器；设备；器具", example: "Der Kühlschrank ist ein Gerät.", exampleZh: "冰箱是一种电器。" },
      { de: "Herd", gender: "m", plural: "-e", zh: "炉灶", example: "In der Küche steht ein Herd.", exampleZh: "厨房里有一个炉灶。" },
      { de: "Mikrowelle", gender: "f", plural: "-n", zh: "微波炉", example: "Die Mikrowelle ist neu.", exampleZh: "微波炉是新的。" },
      { de: "Wasserkocher", gender: "m", plural: "-", zh: "烧水壶；电热水壶", example: "Der Wasserkocher steht in der Küche.", exampleZh: "电热水壶在厨房里。", notes: "das Wasser + kochen + -er → der" },
      { de: "Waschmaschine", gender: "f", plural: "-n", zh: "洗衣机", example: "Die Waschmaschine ist im Keller.", exampleZh: "洗衣机在地下室。" },
      { de: "Trockner", gender: "m", plural: "-", zh: "烘干机", example: "Der Trockner ist neben der Waschmaschine.", exampleZh: "烘干机在洗衣机旁边。", notes: "trocken（干的）→ trocknen → der Trockner" },
      { de: "Spülmaschine", gender: "f", plural: "-n", zh: "洗碗机", example: "Die Spülmaschine ist in der Küche.", exampleZh: "洗碗机在厨房里。", notes: "也叫 der Geschirrspüler" },
      { de: "Kaffeemaschine", gender: "f", plural: "-n", zh: "咖啡机", example: "Die Kaffeemaschine ist kaputt.", exampleZh: "咖啡机坏了。" },
      { de: "Kaffeeautomat", gender: "m", plural: "-en", zh: "自动咖啡机；咖啡自动售卖机", example: "Der Kaffeeautomat ist im Flur.", exampleZh: "自动咖啡机在走廊里。", notes: "弱变化：den Kaffeeautomaten；复数 die Kaffeeautomaten" },
      { de: "Fernseher", gender: "m", plural: "-", zh: "电视机", example: "Der Fernseher steht im Wohnzimmer.", exampleZh: "电视机在客厅里。", notes: "fernsehen（看电视）→ der Fernseher" },
      { de: "Staubsauger", gender: "m", plural: "-", zh: "吸尘器", example: "Der Staubsauger ist im Abstellraum.", exampleZh: "吸尘器在储藏室里。", notes: "der Staub（灰尘）+ saugen（吸）" }
    ],
    phrases: [
      { de: "Gefällt dir die Küche?", zh: "你喜欢这个厨房吗？" },
      { de: "Ja, sie gefällt mir.", zh: "是的，我喜欢（它）。" },
      { de: "Nein, sie gefällt mir nicht.", zh: "不，我不喜欢（它）。" },
      { de: "Gefallen dir die Bücher?", zh: "你喜欢这些书吗？" },
      { de: "Ja, sie gefallen mir.", zh: "是的，我喜欢（它们）。" },
      { de: "Nein, sie gefallen mir nicht.", zh: "不，我不喜欢（它们）。" },
      { de: "Gefällt Ihnen der Sessel? – Ja, er gefällt mir.", zh: "您喜欢这把扶手椅吗？——是的，我喜欢。" },
      { de: "Gefällt dir das Sofa? – Nein, es gefällt mir nicht.", zh: "你喜欢这个沙发吗？——不，我不喜欢。" },
      { de: "Die Möbel gefallen mir sehr.", zh: "我很喜欢这些家具。" }
    ],
    grammar: [
      { title: "Gefällt dir …? / Gefallen dir …?", explanation: "gefallen 的主语是**被喜欢的东西**，人用第三格（mir / dir / Ihnen）。\n东西是**单数** → **gefällt**：Gefällt dir die Küche?\n东西是**复数** → **gefallen**：Gefallen dir die Bücher?\n回答时用代词指东西：**der → er**，**die → sie**，**das → es**，复数 → **sie**。\nJa, **er** gefällt mir.（der Sessel）/ Ja, **sie** gefällt mir.（die Küche）/ Ja, **es** gefällt mir.（das Sofa）/ Ja, **sie gefallen** mir.（die Bücher）\n否定：nicht 放最后 → Nein, sie gefällt mir **nicht**.", examples: ["Gefällt dir die Küche?", "Ja, sie gefällt mir.", "Gefällt Ihnen der Sessel?", "Nein, er gefällt mir nicht.", "Gefallen dir die Bücher?", "Ja, sie gefallen mir."] },
      { title: "今天名词的复数规律", explanation: "**加 -n / -en**：几乎所有 **-e 结尾的阴性词** → die Lampe**n**, Decke**n**, Vase**n**, Kerze**n**, Seife**n**, Steckdose**n**, Mikrowelle**n**, …maschine**n**；die Wanduhr**en**；der Kaffeeautomat**en**\n**不变（-）**：**-er / -el / -en** 结尾的阳性、中性词 → der Sessel, Spiegel, Schalter, Fernseher, Trockner, Wasserkocher, Staubsauger；das Kissen\n**加 -e**：der Tisch**e**, Teppich**e**, Herd**e**, Föhn**e**；das Regal**e**, Gerät**e**, Dekoobjekt**e**\n**变音 + e**：der Stuhl → St**ü**hl**e**，Schrank → Schr**ä**nk**e**，Kühlschrank → Kühlschr**ä**nk**e**，Vorhang → Vorh**ä**ng**e**\n**加 -er（能变音就变音）**：das Bild**er**, Licht**er**, Handt**ü**ch**er**\n**加 -s**：das Sofa**s**\n复数的冠词**永远是 die**。", examples: ["die Lampen", "die Sessel", "die Tische", "die Stühle", "die Handtücher", "die Sofas"] },
      { title: "复合词：冠词和复数都跟最后一个词", explanation: "der Kühl**schrank** ← der Schrank → 复数 die Kühlschr**ä**nke\ndie Wand**uhr** ← die Uhr → die Wanduhr**en**\ndas Hand**tuch** ← das Tuch → die Handt**ü**cher\ndie Steh**lampe** / Schreibtisch**lampe** ← die Lampe\ndie Spül**maschine** / Wasch**maschine** / Kaffee**maschine** ← die Maschine\ndie Zahn**bürste** ← die Bürste", examples: ["der Kühlschrank", "die Wanduhr", "das Handtuch", "die Waschmaschine"] },
      { title: "东西在哪儿：stehen / liegen", explanation: "**竖着放**的东西用 **stehen**：Der Fernseher **steht** im Wohnzimmer. / Auf dem Tisch **steht** eine Kerze.\n**平放、铺着**的东西用 **liegen**：Der Teppich **liegt** auf dem Boden. / Die Decke **liegt** auf dem Sofa.\n不确定时可以用 **ist**：Der Spiegel **ist** im Bad.", examples: ["Der Fernseher steht im Wohnzimmer.", "Der Teppich liegt auf dem Boden.", "Auf dem Sofa liegen drei Kissen.", "Der Spiegel ist im Bad."] }
    ],
    exercises: [
      { type: "choice", q: "___ Sessel", options: ["der", "die", "das"], a: "der" },
      { type: "choice", q: "___ Kissen", options: ["der", "die", "das"], a: "das" },
      { type: "choice", q: "___ Vorhang", options: ["der", "die", "das"], a: "der", explain: "复数 die Vorhänge，单数是 der" },
      { type: "choice", q: "___ Wanduhr", options: ["der", "die", "das"], a: "die", explain: "跟最后一个词：die Uhr" },
      { type: "choice", q: "___ Handtuch", options: ["der", "die", "das"], a: "das", explain: "跟最后一个词：das Tuch" },
      { type: "choice", q: "___ Staubsauger", options: ["der", "die", "das"], a: "der" },
      { type: "cloze", q: "der Stuhl → die ___", a: ["Stühle"], explain: "u → ü + e" },
      { type: "cloze", q: "der Schrank → die ___", a: ["Schränke"], explain: "a → ä + e" },
      { type: "cloze", q: "das Handtuch → die ___", a: ["Handtücher"], explain: "u → ü + er" },
      { type: "cloze", q: "die Kerze → die ___", a: ["Kerzen"] },
      { type: "cloze", q: "der Fernseher → die ___", a: ["Fernseher"], explain: "-er 结尾，复数不变" },
      { type: "choice", q: "das Sofa → die ___", options: ["Sofas", "Sofen", "Sofa"], a: "Sofas" },
      { type: "cloze", q: "___ dir die Küche?", a: ["Gefällt"], hint: "gefallen", explain: "die Küche 单数 → gefällt" },
      { type: "cloze", q: "___ dir die Bücher?", a: ["Gefallen"], hint: "gefallen", explain: "die Bücher 复数 → gefallen" },
      { type: "choice", q: "Gefällt dir der Sessel? – Ja, ___ gefällt mir.", options: ["er", "sie", "es"], a: "er", explain: "der → er" },
      { type: "choice", q: "Gefällt dir das Sofa? – Nein, ___ gefällt mir nicht.", options: ["es", "er", "sie"], a: "es", explain: "das → es" },
      { type: "choice", q: "Die Möbel ___ mir sehr.", options: ["gefallen", "gefällt", "gefalle"], a: "gefallen", explain: "die Möbel 是复数" },
      { type: "choice", q: "Der Teppich ___ auf dem Boden.", options: ["liegt", "steht", "sitzt"], a: "liegt", explain: "平铺的东西用 liegen" },
      { type: "choice", q: "Ich kaufe ___ Flasche Wasser.", options: ["eine", "einen", "ein"], a: "eine", explain: "复习：die Flasche（你错过 4 次）" },
      { type: "choice", q: "Ich habe ___ Hunger.", options: ["keinen", "kein", "keine"], a: "keinen", explain: "复习：der Hunger（错过 7 次）→ 第四格 keinen" },
      { type: "order", q: "你喜欢这个厨房吗？", a: "Gefällt dir die Küche?" },
      { type: "order", q: "不，我不喜欢它们。", a: "Nein, sie gefallen mir nicht." },
      { type: "order", q: "电视机在客厅里。", a: "Der Fernseher steht im Wohnzimmer." },
      { type: "translate", q: "您喜欢这把扶手椅吗？", a: "Gefällt Ihnen der Sessel?" },
      { type: "translate", q: "洗衣机在地下室。", a: "Die Waschmaschine ist im Keller." }
    ]
  },
  {
    id: "2026-12-11",
    date: "2026-12-11",
    title: "Wohnung mieten：租房 · 房租 · 看房 · 广告缩写 · die Farben",
    topics: ["die Miete 房租：Kaltmiete + Nebenkosten = Warmmiete", "mieten / vermieten · der Mieter / der Vermieter", "der Mietvertrag · die Kaution · der Makler", "die Wohnungsbesichtigung 看房", "Wohnungsanzeigen 的缩写", "die Farben 颜色"],
    notes: "**今天的重点：**\n" +
      "① **Kaltmiete + Nebenkosten = Warmmiete**：600 € + 400 € = 1000 €。Nebenkosten = Wasser、Strom、Heizung、Müll ……\n" +
      "② **mieten ↔ vermieten**：der **Mieter**（租客）租房，der **Vermieter**（房东）出租。-er 结尾表示“做这件事的人”，复数不变。\n" +
      "③ **die Kaution** 押金：德国法律规定最多 **3 个月 Kaltmiete**（冷租，不是暖租）。\n" +
      "④ **der Makler** 拿 **die Provision**（中介费）。补充：德国租房中介费一般按“几个月冷租”算（最多 2 个月冷租 + 税），而且从 2015 年起是“**谁委托谁付**”，通常是房东付。\n" +
      "⑤ **überweisen / unterschreiben** 都是**不可分**动词：Ich **überweise** die Miete. / Ich **unterschreibe** den Mietvertrag.\n" +
      "⑥ 颜色 **rosa, lila, beige, orange, pink** 在名词前一般**不变**：ein **rosa** Kissen, eine **lila** Tasche。\n\n" +
      "**📝 笔记要改的地方：**\n" +
      "• 「die Wohnungs-anzeigen」→ 德语复合词**连写**：die **Wohnungsanzeige**，复数 die Wohnungsanzeige**n**。\n" +
      "• 「der Wohnung Besichtigungstermin」→ 也是一个词：der **Besichtigungstermin**（或 der Wohnungsbesichtigungstermin）。冠词跟最后的 **der Termin**。\n" +
      "• 你划掉 der 改成 die Besichtigung + die Wohnung 是对的 → **die Wohnungsbesichtigung**（跟最后的 die Besichtigung）。\n" +
      "• 「die Kantion」→ 拼写是 **Kaution**（au，不是 an）。\n" +
      "• 「Balk」→ 缩写要加点：**Balk.**\n" +
      "• silber 作颜色形容词正式写法是 **silbern**（ein silbernes Auto），口语也说 silber。\n\n" +
      "**已学过的词（没有重复建卡）**：Wohnung, Zimmer, Balkon, Garten, Telefon, Euro, Wasser, schwarz, weiß, rot, blau。笔记里的电器（Kühlschrank … Staubsauger）12-10 已经有了。\n" +
      "**看图记名词**里新增了主题「🔑 租房」，今天的名词都在里面。",
    vocab: [
      { de: "Zeitung", gender: "f", plural: "-en", zh: "报纸", example: "Ich lese die Wohnungsanzeigen in der Zeitung.", exampleZh: "我在报纸上看住房广告。" },
      { de: "Wohnungsanzeige", gender: "f", plural: "-n", zh: "住房广告；租房广告", example: "Die Wohnungsanzeige ist in der Zeitung.", exampleZh: "住房广告在报纸上。", notes: "die Wohnung + die Anzeige → die；连写，不加连字符" },
      { de: "Mäppchen", gender: "n", plural: "-", zh: "笔袋；小袋子", example: "Mein Stift ist im Mäppchen.", exampleZh: "我的笔在笔袋里。", notes: "-chen → 一律 das，复数不变" },
      { de: "Miete", gender: "f", plural: "-n", zh: "房租；租金", example: "Die Miete ist 1000 Euro.", exampleZh: "房租是 1000 欧元。" },
      { de: "mieten", pos: "Verb", zh: "租；租用", example: "Ich möchte eine Wohnung mieten.", exampleZh: "我想租一套公寓。" },
      { de: "vermieten", pos: "Verb", zh: "出租", example: "Herr Müller vermietet eine Wohnung.", exampleZh: "米勒先生出租一套公寓。", notes: "ver- 不可分：er vermietet" },
      { de: "Mieter", gender: "m", plural: "-", zh: "租客；房客", example: "Der Mieter zahlt die Miete.", exampleZh: "租客付房租。", notes: "女：die Mieterin" },
      { de: "Vermieter", gender: "m", plural: "-", zh: "房东", example: "Der Vermieter wohnt im Erdgeschoss.", exampleZh: "房东住在一楼。", notes: "女：die Vermieterin" },
      { de: "überweisen", pos: "Verb", zh: "转账；汇款", example: "Ich überweise die Miete.", exampleZh: "我转账付房租。", notes: "不可分：ich überweise, du überweist, er überweist" },
      { de: "Mietvertrag", gender: "m", plural: "Mietverträge", zh: "租房合同", example: "Ich unterschreibe den Mietvertrag.", exampleZh: "我签租房合同。", notes: "die Miete + der Vertrag → der；复数 a → ä + e" },
      { de: "unterschreiben", pos: "Verb", zh: "签字；签名（动词）", example: "Bitte unterschreiben Sie hier.", exampleZh: "请您在这里签字。", notes: "不可分：ich unterschreibe" },
      { de: "Unterschrift", gender: "f", plural: "-en", zh: "签名（名词）", example: "Hier fehlt Ihre Unterschrift.", exampleZh: "这里缺您的签名。" },
      { de: "Hausordnung", gender: "f", plural: "-en", zh: "楼规；房屋使用规定", example: "Bitte lesen Sie die Hausordnung.", exampleZh: "请您读一下楼规。", notes: "das Haus + die Ordnung → die" },
      { de: "Kaution", gender: "f", plural: "-en", zh: "押金", example: "Die Kaution ist drei Kaltmieten.", exampleZh: "押金是三个月冷租。", notes: "法律规定最多 3 个月冷租" },
      { de: "Makler", gender: "m", plural: "-", zh: "房产中介；经纪人", example: "Der Makler zeigt die Wohnung.", exampleZh: "中介带看房子。", notes: "女：die Maklerin" },
      { de: "Provision", gender: "f", plural: "-en", zh: "佣金；中介费", example: "Der Makler bekommt eine Provision.", exampleZh: "中介拿一笔中介费。" },
      { de: "Hausverwaltung", gender: "f", plural: "-en", zh: "物业管理公司", example: "Die Heizung ist kaputt. Ich rufe die Hausverwaltung an.", exampleZh: "暖气坏了。我给物业打电话。" },
      { de: "Kaltmiete", gender: "f", plural: "-n", zh: "冷租；基础房租（不含杂费）", example: "Die Kaltmiete ist 600 Euro.", exampleZh: "冷租是 600 欧元。" },
      { de: "Nebenkosten", gender: "pl", plural: "（只用复数）", zh: "（房租外的）杂费：水、电、暖气、垃圾……", example: "Die Nebenkosten sind 400 Euro.", exampleZh: "杂费是 400 欧元。", notes: "动词用复数：Die Nebenkosten sind …" },
      { de: "Warmmiete", gender: "f", plural: "-n", zh: "暖租（冷租 + 杂费）", example: "Die Warmmiete ist 1000 Euro.", exampleZh: "暖租是 1000 欧元。" },
      { de: "Strom", gender: "m", plural: "（一般不用复数）", zh: "电；电流", example: "Der Strom ist teuer.", exampleZh: "电很贵。" },
      { de: "Heizung", gender: "f", plural: "-en", zh: "暖气", example: "Die Heizung ist kaputt.", exampleZh: "暖气坏了。" },
      { de: "Müll", gender: "m", plural: "（不用复数）", zh: "垃圾", example: "Ich bringe den Müll raus.", exampleZh: "我把垃圾拿出去。" },
      { de: "Wohnfläche", gender: "f", plural: "-n", zh: "住房面积", example: "Die Wohnfläche ist 60 Quadratmeter.", exampleZh: "住房面积是 60 平方米。", notes: "wohnen + die Fläche → die" },
      { de: "Quadratmeter", gender: "m", plural: "-", zh: "平方米", example: "Die Wohnung hat 60 Quadratmeter.", exampleZh: "这套公寓有 60 平方米。", notes: "缩写 qm 或 m²；数字后不变：60 Quadratmeter" },
      { de: "Besichtigung", gender: "f", plural: "-en", zh: "参观；看房", example: "Die Besichtigung ist am Montag.", exampleZh: "看房在周一。", notes: "die Wohnungsbesichtigung = 看房" },
      { de: "besichtigen", pos: "Verb", zh: "参观；实地看（房）", example: "Wir besichtigen heute die Wohnung.", exampleZh: "我们今天去看房。", notes: "be- 不可分" },
      { de: "Besichtigungstermin", gender: "m", plural: "-e", zh: "看房预约（时间）", example: "Ich habe einen Besichtigungstermin.", exampleZh: "我约了看房。", notes: "die Besichtigung + s + der Termin → der" },
      { de: "Handynummer", gender: "f", plural: "-n", zh: "手机号", example: "Wie ist Ihre Handynummer?", exampleZh: "您的手机号是多少？", notes: "缩写 Handynr." },
      { de: "möbliert", pos: "Adj", zh: "带家具的", example: "Die Wohnung ist möbliert.", exampleZh: "这套公寓带家具。" },
      { de: "unmöbliert", pos: "Adj", zh: "不带家具的", example: "Das Zimmer ist unmöbliert.", exampleZh: "这个房间不带家具。" },
      { de: "lüften", pos: "Verb", zh: "通风；开窗透气", example: "Bitte lüften Sie jeden Tag.", exampleZh: "请您每天通风。" },
      { de: "streichen", pos: "Verb", zh: "刷（墙）；粉刷", example: "Wir streichen die Wand weiß.", exampleZh: "我们把墙刷成白色。" },
      { de: "malen", pos: "Verb", zh: "画画；（口语）刷墙", example: "Das Kind malt ein Bild.", exampleZh: "孩子画一幅画。" },
      { de: "tapezieren", pos: "Verb", zh: "贴墙纸", example: "Wir tapezieren das Schlafzimmer.", exampleZh: "我们给卧室贴墙纸。" },
      { de: "hängen", pos: "Verb", zh: "挂着（在哪儿）；挂（某物）", example: "Das Bild hängt an der Wand.", exampleZh: "画挂在墙上。", notes: "er hängt" },
      { de: "manchmal", pos: "Adv", zh: "有时候；偶尔", example: "Ich koche manchmal.", exampleZh: "我有时候做饭。" },
      { de: "circa", pos: "Adv", zh: "大约（缩写 ca.）", example: "Die Wohnung hat circa 60 Quadratmeter.", exampleZh: "这套公寓大约 60 平方米。", notes: "≈ ungefähr" },
      { de: "ungefähr", pos: "Adv", zh: "大约；差不多", example: "Die Miete ist ungefähr 1000 Euro.", exampleZh: "房租大约 1000 欧元。" },
      { de: "Farbe", gender: "f", plural: "-n", zh: "颜色", example: "Welche Farbe hat das Sofa?", exampleZh: "沙发是什么颜色的？" },
      { de: "gelb", pos: "Adj", zh: "黄色的", example: "Die Banane ist gelb.", exampleZh: "香蕉是黄色的。" },
      { de: "orange", pos: "Adj", zh: "橙色的", example: "Die Karotte ist orange.", exampleZh: "胡萝卜是橙色的。", notes: "读法像法语：o-RANSCH" },
      { de: "grün", pos: "Adj", zh: "绿色的", example: "Die Pflanze ist grün.", exampleZh: "植物是绿色的。" },
      { de: "hellgrün", pos: "Adj", zh: "浅绿色的", example: "Die Wand ist hellgrün.", exampleZh: "墙是浅绿色的。", notes: "hell- 浅、dunkel- 深：dunkelblau 深蓝" },
      { de: "grau", pos: "Adj", zh: "灰色的", example: "Die Vorhänge sind grau.", exampleZh: "窗帘是灰色的。" },
      { de: "braun", pos: "Adj", zh: "棕色的", example: "Der Tisch ist braun.", exampleZh: "桌子是棕色的。" },
      { de: "beige", pos: "Adj", zh: "米色的；浅卡其色的", example: "Der Teppich ist beige.", exampleZh: "地毯是米色的。" },
      { de: "rosa", pos: "Adj", zh: "粉红色的", example: "Das Kissen ist rosa.", exampleZh: "靠垫是粉红色的。" },
      { de: "pink", pos: "Adj", zh: "亮粉色的", example: "Die Tasche ist pink.", exampleZh: "包是亮粉色的。" },
      { de: "lila", pos: "Adj", zh: "浅紫色的", example: "Die Blume ist lila.", exampleZh: "花是淡紫色的。" },
      { de: "violett", pos: "Adj", zh: "深紫色的；紫罗兰色的", example: "Die Decke ist violett.", exampleZh: "毯子是深紫色的。" },
      { de: "silbern", pos: "Adj", zh: "银色的", example: "Der Kühlschrank ist silbern.", exampleZh: "冰箱是银色的。", notes: "口语也说 silber" }
    ],
    phrases: [
      { de: "Ich möchte eine Wohnung mieten.", zh: "我想租一套公寓。" },
      { de: "Wie hoch ist die Miete?", zh: "房租多少？" },
      { de: "Die Kaltmiete ist 600 Euro, die Nebenkosten sind 400 Euro.", zh: "冷租 600 欧，杂费 400 欧。" },
      { de: "Ist die Wohnung möbliert?", zh: "这套公寓带家具吗？" },
      { de: "Wie groß ist die Wohnung? – Circa 60 Quadratmeter.", zh: "公寓多大？——大约 60 平方米。" },
      { de: "Ich möchte einen Besichtigungstermin.", zh: "我想约个时间看房。" },
      { de: "Welche Farbe hat das Sofa? – Es ist grau.", zh: "沙发是什么颜色的？——是灰色的。" }
    ],
    grammar: [
      { title: "房租怎么算", explanation: "**die Kaltmiete**（冷租，基础房租）600 €\n+ **die Nebenkosten**（杂费：das Wasser, der Strom, die Heizung, der Müll …）400 €\n= **die Warmmiete**（暖租）1000 €\n**die Kaution**（押金）最多 = 3 × Kaltmiete = 1800 €", examples: ["Die Kaltmiete ist 600 Euro.", "Die Nebenkosten sind 400 Euro.", "Die Warmmiete ist 1000 Euro.", "Die Kaution ist drei Kaltmieten."] },
      { title: "mieten ↔ vermieten · -er = 做这件事的人", explanation: "**mieten** 租（进来）→ der **Mieter** 租客\n**vermieten** 出租 → der **Vermieter** 房东\n动词去掉 -en 加 **-er** → 做这件事的人（阳性，复数不变）。女性加 **-in**：die Mieterin, die Vermieterin\n同理：fernsehen → der Fernseher（电器），trocknen → der Trockner", examples: ["Der Mieter mietet eine Wohnung.", "Der Vermieter vermietet eine Wohnung."] },
      { title: "Wohnungsanzeigen 的缩写", explanation: "**Zi.** = das Zimmer　**Whg.** = die Wohnung　**Balk.** = der Balkon　**Gart.** = der Garten\n**ca.** = circa　**qm / m²** = der Quadratmeter　**€** = der Euro\n**Tel.** = das Telefon　**Handynr.** = die Handynummer\n例：3-Zi.-Whg., ca. 60 qm, Balk., 600 € kalt", examples: ["Drei-Zimmer-Wohnung, circa sechzig Quadratmeter, Balkon, sechshundert Euro kalt."] },
      { title: "颜色", explanation: "schwarz, weiß, rot, **gelb**, **orange**, blau, **grün**, **grau**, **braun**, **beige**, **rosa**, **pink**, **lila**, **violett**, **silbern**\n问：Welche **Farbe** hat …? → Es ist grau. / Er ist braun.\n浅/深：**hell**grün, **dunkel**blau\n**rosa, lila, beige, orange, pink** 放在名词前一般不变：ein **rosa** Kissen。", examples: ["Welche Farbe hat das Sofa?", "Das Sofa ist grau.", "Die Wand ist hellgrün.", "Das Kissen ist rosa."] }
    ],
    exercises: [
      { type: "choice", q: "___ Mietvertrag", options: ["der", "die", "das"], a: "der", explain: "跟最后一个词：der Vertrag" },
      { type: "choice", q: "___ Kaution", options: ["der", "die", "das"], a: "die", explain: "-tion 结尾一律 die" },
      { type: "choice", q: "___ Besichtigungstermin", options: ["der", "die", "das"], a: "der", explain: "跟最后一个词：der Termin" },
      { type: "choice", q: "___ Mäppchen", options: ["der", "die", "das"], a: "das", explain: "-chen → das" },
      { type: "cloze", q: "Die Kaltmiete ist 600 Euro, die Nebenkosten sind 400 Euro. Die ___ ist 1000 Euro.", a: ["Warmmiete"] },
      { type: "cloze", q: "Der Vermieter ___ eine Wohnung.", a: ["vermietet"], hint: "vermieten" },
      { type: "cloze", q: "Ich ___ die Miete.", a: ["überweise"], hint: "überweisen" },
      { type: "cloze", q: "Bitte ___ Sie hier.", a: ["unterschreiben"], hint: "签字" },
      { type: "choice", q: "Die Nebenkosten ___ 400 Euro.", options: ["sind", "ist", "bin"], a: "sind", explain: "Nebenkosten 只有复数" },
      { type: "choice", q: "Zi. = ?", options: ["das Zimmer", "die Zeitung", "der Zins"], a: "das Zimmer" },
      { type: "choice", q: "Whg. = ?", options: ["die Wohnung", "der Weg", "das Wasser"], a: "die Wohnung" },
      { type: "cloze", q: "Welche ___ hat das Sofa? – Es ist grau.", a: ["Farbe"] },
      { type: "choice", q: "Gefällt dir die Heizung? – Nein, ___ gefällt mir nicht.", options: ["sie", "er", "es"], a: "sie", explain: "复习 12-10：die → sie" },
      { type: "choice", q: "Ich habe ___ Besichtigungstermin.", options: ["einen", "ein", "eine"], a: "einen", explain: "der Termin → 第四格 einen（复习：Ich habe keinen Hunger.）" },
      { type: "order", q: "我想租一套公寓。", a: "Ich möchte eine Wohnung mieten." },
      { type: "order", q: "这套公寓带家具吗？", a: "Ist die Wohnung möbliert?" },
      { type: "translate", q: "押金是三个月冷租。", a: "Die Kaution ist drei Kaltmieten." },
      { type: "translate", q: "暖气坏了。", a: "Die Heizung ist kaputt." }
    ]
  },
  {
    id: "2026-12-14",
    date: "2026-12-14",
    title: "Im Zimmer: Tür, Wand, Ecke · Blumentopf · Gedächtnis",
    topics: ["房间的组成", "复合名词", "复数变音"],
    notes: "**今天的重点**\n① 房间的组成：das Fenster、die **Tür**、die **Wand**、die **Ecke**\n② 复合名词：die Blume + n + der Topf = **der Blumentopf**（冠词、复数都跟最后一个词：der Topf → die Töpfe → die Blumen**töpfe**）\n③ 复数加变音：die Wand → die **Wände**，der Topf → die **Töpfe**\n④ 词尾规律：**-e** 结尾多为 die（die Ecke）；**-nis** 结尾多为 das（das Gedächtnis）\n\n**📝 笔记要改的地方**\n① „die wände“ → **die Wände**：名词（包括复数）首字母一律大写。\n② „Blumentopf“ 漏了冠词和复数 → **der Blumentopf / die Blumentöpfe**。\n③ „Das Gedächtnis“ 冠词在词表里写小写 **das**；复数 die Gedächtnisse（很少用）。\n④ Tür 那一行冠词有涂改，正确是 **die Tür / die Türen**。\n⑤ 照片最下面一行被切掉了，看不清——请补拍。\n\n已学过的词：Fenster（11-18）、Blume、Topf、Pflanze（没有重复建卡）。",
    vocab: [
      { de: "Tür", gender: "f", plural: "-en", zh: "门", example: "Das Zimmer hat eine Tür und zwei Fenster.", exampleZh: "这个房间有一扇门和两扇窗。" },
      { de: "Wand", gender: "f", plural: "Wände", zh: "墙", example: "Das Bild hängt an der Wand.", exampleZh: "画挂在墙上。", notes: "复数变音：die Wände · an der Wand 在墙上" },
      { de: "Ecke", gender: "f", plural: "-n", zh: "角落；拐角", example: "Die Pflanze steht in der Ecke.", exampleZh: "植物放在角落里。", notes: "in der Ecke 在（屋里）角落 · an der Ecke 在（街）拐角" },
      { de: "Blumentopf", gender: "m", plural: "Blumentöpfe", zh: "花盆", example: "Die Blume ist im Blumentopf.", exampleZh: "花在花盆里。", notes: "die Blume + n + der Topf → der Blumentopf" },
      { de: "Gedächtnis", gender: "n", plural: "-se（很少用）", zh: "记忆；记忆力", example: "Mein Gedächtnis ist nicht gut.", exampleZh: "我的记忆力不好。", notes: "-nis 结尾多为 das" },
      { de: "Einkaufszettel", gender: "m", plural: "-", zh: "购物清单", example: "Ich schreibe einen Einkaufszettel.", exampleZh: "我写一张购物清单。", notes: "der Einkauf（购物）+ s + der Zettel（纸条）→ der Einkaufszettel，连写" }
    ],
    phrases: [
      { de: "Das Bild hängt an der Wand.", zh: "画挂在墙上。" },
      { de: "Die Pflanze steht in der Ecke.", zh: "植物放在角落里。" },
      { de: "Mein Gedächtnis ist nicht gut.", zh: "我的记忆力不好。" }
    ],
    grammar: [
      { title: "复合名词 Blumentopf", explanation: "die **Blume** + n + der **Topf** = **der Blumentopf**\n① 连写成一个词，不加空格或连字符\n② 冠词跟**最后一个词**：der Topf → **der** Blumentopf\n③ 复数也只变最后一个词：die Töpfe → die Blumen**töpfe**\n④ 中间的 **-n** 是连接音（Blume**n**topf），不是复数", examples: ["der Blumentopf", "die Blumentöpfe", "Die Blume ist im Blumentopf."] },
      { title: "复数加变音（Umlaut）", explanation: "有些名词变复数时 a → **ä**、o → **ö**、u → **ü**：\ndie Wand → die **Wände**\nder Topf → die **Töpfe**\nder Apfel → die **Äpfel**\n复数要和单词一起背！", examples: ["eine Wand, zwei Wände", "ein Topf, zwei Töpfe"] }
    ],
    exercises: [
      { type: "choice", q: "___ Blumentopf", options: ["der", "die", "das"], a: "der", explain: "跟最后一个词：der Topf" },
      { type: "choice", q: "___ Gedächtnis", options: ["der", "die", "das"], a: "das", explain: "-nis 结尾多为 das" },
      { type: "choice", q: "___ Ecke", options: ["der", "die", "das"], a: "die", explain: "-e 结尾多为 die" },
      { type: "choice", q: "___ Tür", options: ["der", "die", "das"], a: "die" },
      { type: "cloze", q: "Das Zimmer hat zwei ___.（窗户）", a: ["Fenster"], explain: "das Fenster → die Fenster（复数不变）" },
      { type: "cloze", q: "Die Wohnung hat drei ___.（门）", a: ["Türen"] },
      { type: "cloze", q: "Die ___ sind weiß.（墙，复数）", a: ["Wände"], explain: "die Wand → die Wände（加变音）" },
      { type: "choice", q: "ein Blumentopf, zwei ___", options: ["Blumentöpfe", "Blumentopfe", "Blumentopfen"], a: "Blumentöpfe", explain: "der Topf → die Töpfe" },
      { type: "cloze", q: "Das Bild hängt an der ___.（墙）", a: ["Wand"] },
      { type: "cloze", q: "Die Pflanze steht in der ___.（角落）", a: ["Ecke"] },
      { type: "choice", q: "Gefällt dir der Blumentopf? – Ja, ___ gefällt mir.", options: ["er", "sie", "es"], a: "er", explain: "der → er" },
      { type: "order", q: "这个房间有一扇门和两扇窗。", a: "Das Zimmer hat eine Tür und zwei Fenster." },
      { type: "translate", q: "我的记忆力不好。", a: "Mein Gedächtnis ist nicht gut." },
      { type: "choice", q: "___ Hunger", options: ["der", "die", "das"], a: "der", explain: "复习：Hunger 的冠词（错过 7 次）· Ich habe Hunger." },
      { type: "choice", q: "___ Salz", options: ["der", "die", "das"], a: "das", explain: "复习：Salz 的冠词（错过 6 次）" },
      { type: "choice", q: "单身的、未婚的 = ?", options: ["ledig", "verheiratet", "geschieden"], a: "ledig", explain: "复习：ledig（错过 5 次）· verheiratet 已婚，geschieden 离婚" }
    ]
  },
  {
    id: "2026-12-15",
    date: "2026-12-15",
    title: "Trennbare Verben: aufstehen, einkaufen, anrufen · müssen",
    reading: "trennbare-verben.html",
    listen: "trennbare-verben-uebung.html",
    listenTitle: "可分动词 · 情态动词练习",
    listenDesc: "练习版：听音、意思、拼写、变位、句子里的变位（有 / 没有情态动词）",
    topics: ["可分动词变位", "müssen + 原形", "Wann? Wo?", "mich（第四格）"],
    notes: "**今天的重点**\n① 可分动词：变位的部分在第 2 位，**前缀放句末**：Ich **stehe** um 6:30 **auf**. / Ich **kaufe** bei REWE **ein**.\n② 情态动词 **müssen**（必须）：ich **muss** … + **原形放句末**，这时可分动词**不拆开**：Ich muss morgen um 6:30 **aufstehen**.\n③ 问句：**Wann** stehen Sie auf? / **Wo** kaufen Sie ein? / **Wer** ruft an?\n④ normalerweise、am Samstag、morgen 放句首 → 动词仍在第 2 位，主语挪到动词后：**Normalerweise stehe ich** um sieben Uhr auf.\n⑤ mich = 我（第四格）：Mein Freund ruft **mich** an. / Mein Mann holt **mich** ab.\n\n**📝 笔记要改的地方**\n① „Mantag“ → **Montag**。\n② „Ich stehe jeden Morgen, von Montag bis Freitag …“ → 中间**不要逗号**：Ich stehe jeden Morgen von Montag bis Freitag um 6:30 auf.\n③ „Wer rufe an?“ → **Wer ruft an?**：wer 当主语时动词用第三人称单数（和 er 一样）。\n④ „Ich muss meinen chef anrufen“ → **Chef**：名词首字母大写。\n⑤ „auBer“ → **außer**：ß 是一个字母，别写成大写 B。\n⑥ „Am wochenende“ → **Am Wochenende**（名词大写）。\n⑦ „Nikita sieht den ganzen Tag fern“ 的中文不是「今天看电视了」，而是「Nikita **一整天**都在看电视」（den ganzen Tag = 一整天）。\n⑧ 最后一行 „müssen/will/dürfen/kann“ 把原形和变位混在一起了。原形是 **müssen / wollen / dürfen / können**；ich 的形式是 ich **muss / will / darf / kann**。\n⑨ „von der Arbeiten“ 你已经改成 **von der Arbeit** 了，对 ✔。\n\n已学过的词：aufstehen、stehen、kaufen、machen、sehen、fernsehen（变位表在 12-10）、normalerweise、Freund、Mann、Buch、neu、Fenster、Tür、Küche、Wohnzimmer、Samstag、Morgen、Abend、Tag、Uhr、Arbeit、bis、ganz（没有重复建卡）。",
    vocab: [
      { de: "einkaufen", pos: "Verb", zh: "购物；采购（可分）", example: "Normalerweise kaufe ich bei REWE ein.", exampleZh: "我通常在 REWE 买东西。", notes: "ein 放句末：ich kaufe … ein" },
      { de: "anrufen", pos: "Verb", zh: "打电话（可分）", example: "Mein Freund ruft mich an.", exampleZh: "我男朋友给我打电话。", notes: "jemanden anrufen：给某人打电话（第四格：mich, dich, meinen Chef）" },
      { de: "aufräumen", pos: "Verb", zh: "收拾；整理（可分）", example: "Oleg räumt heute die Küche auf.", exampleZh: "Oleg 今天收拾厨房。" },
      { de: "aufmachen", pos: "Verb", zh: "打开（可分）", example: "Ich mache das Fenster auf.", exampleZh: "我打开窗户。", notes: "↔ zumachen" },
      { de: "zumachen", pos: "Verb", zh: "关上；合上（可分）", example: "Ich mache die Tür zu.", exampleZh: "我关上门。", notes: "↔ aufmachen；变位同 aufmachen：ich mache … zu" },
      { de: "abholen", pos: "Verb", zh: "接（人）；领取（东西）（可分）", example: "Mein Mann holt mich von der Arbeit ab.", exampleZh: "我丈夫下班来接我。", notes: "Morgen muss ich mein neues Buch abholen. 明天我得去取我的新书。" },
      { de: "müssen", pos: "Verb", zh: "必须；得（情态动词）", example: "Ich muss morgen um 6:30 aufstehen.", exampleZh: "我明天必须 6:30 起床。", notes: "ich/er **muss**（没有词尾 -e / -t！）· 原形放句末" },
      { de: "morgen", pos: "Adv", zh: "明天", example: "Morgen muss ich mein neues Buch abholen.", exampleZh: "明天我得去取我的新书。", notes: "小写 morgen = 明天；大写 der Morgen = 早晨" },
      { de: "morgens", pos: "Adv", zh: "每天早上；在早上", example: "Normalerweise stehe ich morgens um sieben Uhr auf.", exampleZh: "我通常早上七点起床。", notes: "= jeden Morgen" },
      { de: "Montag", gender: "m", plural: "-e", zh: "星期一", example: "Ich stehe von Montag bis Freitag um 6:30 auf.", exampleZh: "我周一到周五 6:30 起床。", notes: "星期几都是 der · am Montag 在周一" },
      { de: "Freitag", gender: "m", plural: "-e", zh: "星期五", example: "Von Montag bis Freitag arbeite ich.", exampleZh: "周一到周五我上班。" },
      { de: "Wochenende", gender: "n", plural: "-n", zh: "周末", example: "Am Wochenende möchte Oleg das Wohnzimmer aufräumen.", exampleZh: "周末 Oleg 想收拾客厅。", notes: "die Woche + n + das Ende → das Wochenende（跟最后一个词）· am Wochenende 在周末" },
      { de: "Chef", gender: "m", plural: "-s", zh: "老板；上司", example: "Ich muss meinen Chef anrufen.", exampleZh: "我必须给老板打电话。", notes: "女上司：die Chefin" },
      { de: "außer", pos: "Präp", zh: "除……之外", example: "Außer Montag arbeite ich jeden Tag.", exampleZh: "除了周一我每天都工作。" }
    ],
    phrases: [
      { de: "Wann stehen Sie auf?", zh: "您什么时候起床？" },
      { de: "Wann stehst du auf?", zh: "你什么时候起床？" },
      { de: "Ich stehe jeden Morgen um halb sieben auf.", zh: "我每天早上六点半起床。" },
      { de: "Wo kaufen Sie ein?", zh: "您在哪里买东西？" },
      { de: "Am Samstag möchte ich bei ALDI einkaufen.", zh: "周六我想去 ALDI 买东西。" },
      { de: "Wer ruft an?", zh: "谁打来的电话？" },
      { de: "Nikita sieht den ganzen Tag fern.", zh: "Nikita 一整天都在看电视。" },
      { de: "Ich möchte heute Abend fernsehen.", zh: "我今天晚上想看电视。" },
      { de: "Oleg, du musst das Fenster aufmachen.", zh: "Oleg，你得把窗户打开。" },
      { de: "Nikita, du musst die Tür zumachen.", zh: "Nikita，你得把门关上。" }
    ],
    conj: [
      { de: "aufstehen", zh: "起床", rule: "可分动词 · 规则", forms: ["stehe auf", "stehst auf", "steht auf", "stehen auf", "steht auf", "stehen auf"] },
      { de: "einkaufen", zh: "购物", rule: "可分动词 · 规则", forms: ["kaufe ein", "kaufst ein", "kauft ein", "kaufen ein", "kauft ein", "kaufen ein"] },
      { de: "anrufen", zh: "打电话", rule: "可分动词 · 规则", forms: ["rufe an", "rufst an", "ruft an", "rufen an", "ruft an", "rufen an"] },
      { de: "aufräumen", zh: "收拾", rule: "可分动词 · 规则", forms: ["räume auf", "räumst auf", "räumt auf", "räumen auf", "räumt auf", "räumen auf"] },
      { de: "aufmachen", zh: "打开", rule: "可分动词 · 规则（zumachen 同理）", forms: ["mache auf", "machst auf", "macht auf", "machen auf", "macht auf", "machen auf"] },
      { de: "abholen", zh: "接；取", rule: "可分动词 · 规则", forms: ["hole ab", "holst ab", "holt ab", "holen ab", "holt ab", "holen ab"] },
      { de: "müssen", zh: "必须", rule: "情态动词 · ich/er 没有词尾", forms: ["muss", "musst", "muss", "müssen", "müsst", "müssen"], notes: "单数 ü → u：ich muss, du musst, er muss" }
    ],
    grammar: [
      { title: "可分动词：前缀放句末", explanation: "auf|stehen、ein|kaufen、an|rufen、auf|räumen、auf|machen、zu|machen、ab|holen、fern|sehen\n① 变位的部分在**第 2 位**，前缀（auf / ein / an / zu / ab / fern）放到**句末**\n② 问句也一样：**Wann stehen** Sie **auf**? **Wo kaufen** Sie **ein**?\n③ 重音在前缀上：**AUF**stehen、**AN**rufen", examples: ["Ich stehe um 6:30 auf.", "Oleg räumt heute die Küche auf.", "Wo kaufen Sie ein?", "Mein Mann holt mich von der Arbeit ab."] },
      { title: "müssen + 原形放句末", explanation: "情态动词（müssen、möchten、wollen、können、dürfen）= **动词 1**，放第 2 位并变位；\n另一个动词 = **动词 2**，用**原形**放**句末**。\n可分动词做动词 2 时**不拆开**，连在一起放句末：\nIch stehe um 6:30 **auf**. → Ich **muss** um 6:30 **aufstehen**.\nmüssen：ich **muss**, du **musst**, er **muss**, wir **müssen**, ihr **müsst**, sie **müssen**", examples: ["Ich muss morgen um 6:30 aufstehen.", "Ich muss meinen Chef anrufen.", "Am Wochenende möchte Oleg das Wohnzimmer aufräumen.", "Nikita, du musst die Tür zumachen."] },
      { title: "时间放句首：动词还在第 2 位", explanation: "**Normalerweise** / **Morgen** / **Am Samstag** 放句首时，动词仍是第 2 个成分，主语挪到动词后面：\nIch stehe normalerweise um sieben Uhr auf.\n→ **Normalerweise stehe ich** um sieben Uhr auf.\n时间词：jeden Morgen（每天早上）、morgens（早上）、morgen（明天）、heute Abend（今晚）、am Wochenende（周末）、von Montag bis Freitag（周一到周五）", examples: ["Normalerweise stehe ich morgens um sieben Uhr auf.", "Morgen muss ich mein neues Buch abholen.", "Am Samstag möchte ich bei ALDI einkaufen."] }
    ],
    exercises: [
      { type: "cloze", q: "Wann ___ du auf?（aufstehen）", a: ["stehst"] },
      { type: "cloze", q: "Ich stehe um 6:30 ___.", a: ["auf"], explain: "前缀放句末" },
      { type: "cloze", q: "Wo ___ Sie ein?（einkaufen）", a: ["kaufen"] },
      { type: "cloze", q: "Wer ___ an?（anrufen）", a: ["ruft"], explain: "wer 做主语 → 第三人称单数，像 er" },
      { type: "cloze", q: "Oleg ___ heute die Küche auf.（aufräumen）", a: ["räumt"] },
      { type: "cloze", q: "Nikita ___ den ganzen Tag fern.（fernsehen）", a: ["sieht"], explain: "e → ie：er sieht" },
      { type: "cloze", q: "Mein Mann ___ mich von der Arbeit ab.（abholen）", a: ["holt"] },
      { type: "cloze", q: "Ich mache die Tür ___.（关上）", a: ["zu"] },
      { type: "cloze", q: "Ich ___ morgen um 6:30 aufstehen.（müssen）", a: ["muss"], explain: "ich muss（没有 -e）" },
      { type: "cloze", q: "Oleg, du ___ das Fenster aufmachen.（müssen）", a: ["musst"] },
      { type: "cloze", q: "Ich muss meinen Chef ___.（打电话）", a: ["anrufen"], explain: "情态动词后用原形，可分动词不拆开" },
      { type: "choice", q: "Ich muss morgen um 6:30 ___.", options: ["aufstehen", "stehe auf", "auf stehen"], a: "aufstehen", explain: "müssen + 原形放句末，连写" },
      { type: "choice", q: "Normalerweise ___ bei REWE ein.", options: ["kaufe ich", "ich kaufe", "ich einkaufe"], a: "kaufe ich", explain: "normalerweise 在句首 → 动词第 2 位，主语在后" },
      { type: "choice", q: "Mein Freund ruft ___ an.（我）", options: ["mich", "ich", "mir"], a: "mich", explain: "anrufen + 第四格：mich" },
      { type: "choice", q: "星期一 = ?", options: ["Montag", "Freitag", "Samstag"], a: "Montag" },
      { type: "choice", q: "___ Wochenende", options: ["der", "die", "das"], a: "das", explain: "跟最后一个词：das Ende" },
      { type: "order", q: "我通常早上七点起床。", a: "Normalerweise stehe ich morgens um sieben Uhr auf." },
      { type: "order", q: "周末 Oleg 想收拾客厅。", a: "Am Wochenende möchte Oleg das Wohnzimmer aufräumen." },
      { type: "order", q: "明天我得去取我的新书。", a: "Morgen muss ich mein neues Buch abholen." },
      { type: "translate", q: "我今天晚上想看电视。", a: "Ich möchte heute Abend fernsehen." },
      { type: "translate", q: "我打开窗户。", a: "Ich mache das Fenster auf." },
      { type: "cloze", q: "Das Essen ist sehr ___.（辣）", a: ["scharf"], explain: "复习：scharf（错过 4 次）" },
      { type: "choice", q: "困难的 = ?", options: ["schwierig", "einfach", "schmutzig"], a: "schwierig", explain: "复习：schwierig（错过 4 次）· einfach 简单，schmutzig 脏" },
      { type: "choice", q: "___ Butter", options: ["der", "die", "das"], a: "die", explain: "复习：Butter 的冠词（错过 3 次）" }
    ]
  },
  {
    id: "2026-12-17",
    date: "2026-12-17",
    title: "Wie spät ist es? Uhrzeit · im / am / um · anfangen · wissen",
    reading: "uhrzeit.html",
    listen: "uhrzeit-uebung.html",
    listenTitle: "Uhrzeit 出题练习",
    listenDesc: "看钟说时间、听时间选钟点、im/am/um、anfangen 和 wissen 的变位、连词成句",
    topics: ["说时间（Viertel / halb / vor / nach / kurz）", "im + 月份/季节 · am + 星期/时段 · um + 钟点", "von … bis …", "anfangen · wissen 变位"],
    notes: "**今天的重点**\n① 口语说时间：**Viertel nach** sieben（7:15）、**Viertel vor** sieben（6:45）、**zehn nach** sieben（7:10）、**zwanzig vor** acht（7:40）。\n② **halb + 下一个钟点**：halb sieben = **6:30**（不是 7:30！）。\n③ 25 / 35 分用 halb 来说：**fünf vor halb** zwölf = 11:25，**fünf nach halb** elf = 10:35。\n④ 差一两分钟用 **kurz**：10:03 = **kurz nach** zehn，15:58 = **kurz vor** vier。口语一般用 1–12 点。\n⑤ **im** + 月份 / 季节（im Januar, im Winter）· **am** + 星期 / 一天的时段（am Montag, am Nachmittag）· **um** + 钟点（um 8:30）· 例外：**in der Nacht**。\n⑥ **von … bis …** = 从……到……：von Montag bis Freitag, von 8:30 bis 12:30。\n⑦ **anfangen**：可分动词 + a → ä（du **fängst** an, er **fängt** an）；**wissen**：ich / er **weiß**，du **weißt**（单数不规则）。\n\n**📝 笔记要改的地方**\n① „**das** Wettbewerb“ → **der** Wettbewerb（复数 die Wettbewerbe）。\n② „Mörz“ → **März**（是 ä，上面两点）。\n③ „usw“ → **usw.**（缩写要加点，= und so weiter 等等）。\n④ „Am Nachmittag geheich spazieren“ → **gehe ich**，两个词分开写（你已经在上面补了 ich ✔）。\n⑤ „Der **u**nterricht fängt um 8:30 an“ → **Unterricht**（名词首字母大写）；„1 **s**tunde“ → **Stunde**。\n⑥ 说时间时 **Viertel** 是名词，要大写：**Viertel** nach sieben（笔记里很多写成小写 viertel）。\n⑦ „10:03 = kurz nach 4“ → **kurz nach zehn**（或 drei nach zehn）；和 15:58 = zwei vor vier（**kurz vor vier**）弄混了。\n⑧ 12:35 你已经改成 fünf nach halb **eins** ✔（halb 后面是下一个钟点：12 → 1）。\n⑨ ihr **fangt** an 是对的（ihr 没有变音），别改成 fängt。\n\n已学过的词：Uhr、spät（Wie spät ist es?）、Morgen、Nachmittag、Abend、Nacht、Montag、Freitag、Samstag、Monat、bis、zeigen、kurz（这里是「刚刚」的用法：kurz nach / kurz vor）（没有重复建卡）。",
    vocab: [
      { de: "Uhrzeit", gender: "f", plural: "-en", zh: "钟点；时间", example: "Wie spät ist es?", exampleZh: "几点了？", notes: "die Uhr + die Zeit → die Uhrzeit" },
      { de: "Stunde", gender: "f", plural: "-n", zh: "小时；课时", example: "Eine Stunde hat sechzig Minuten.", exampleZh: "一小时有六十分钟。" },
      { de: "Minute", gender: "f", plural: "-n", zh: "分钟", example: "Ein Viertel sind fünfzehn Minuten.", exampleZh: "一刻钟是十五分钟。" },
      { de: "Viertel", gender: "n", plural: "-", zh: "一刻钟；四分之一", example: "Es ist Viertel nach sieben.", exampleZh: "现在七点一刻。", notes: "**大写**：Viertel nach / Viertel vor" },
      { de: "halb", pos: "Adj", zh: "半（halb + 下一个钟点）", example: "Es ist halb sieben.", exampleZh: "现在六点半。", notes: "halb sieben = 6:30（还差半小时到 7 点）" },
      { de: "nach", pos: "Präp", zh: "（时间）过……；在……之后", example: "Es ist zehn nach sieben.", exampleZh: "现在七点十分。" },
      { de: "vor", pos: "Präp", zh: "（时间）差……；在……之前", example: "Es ist zehn vor neun.", exampleZh: "现在差十分九点（8:50）。" },
      { de: "von", pos: "Präp", zh: "从……（von … bis … 从……到……）", example: "Von Montag bis Freitag habe ich Unterricht.", exampleZh: "我周一到周五上课。" },
      { de: "Unterricht", gender: "m", plural: "-e（一般不用复数）", zh: "课；上课", example: "Der Unterricht fängt um 8:30 an.", exampleZh: "课 8:30 开始。", notes: "名词，**大写 U**" },
      { de: "anfangen", pos: "Verb", zh: "开始（可分）", example: "Der Unterricht fängt um 8:30 an.", exampleZh: "课 8:30 开始。", notes: "a → ä：du fängst an, er fängt an；ihr fangt an" },
      { de: "wissen", pos: "Verb", zh: "知道；了解", example: "Ich weiß es nicht.", exampleZh: "我不知道。", notes: "ich weiß, du weißt, er weiß（单数不规则）" },
      { de: "spazieren gehen", pos: "Verb", zh: "去散步", example: "Am Nachmittag gehe ich spazieren.", exampleZh: "下午我去散步。", notes: "gehen 变位，spazieren 放句末" },
      { de: "erzählen", pos: "Verb", zh: "讲；讲述", example: "Erzählen Sie bitte!", exampleZh: "请您讲讲！", notes: "规则：ich erzähle, du erzählst, er erzählt" },
      { de: "Wecker", gender: "m", plural: "-", zh: "闹钟", example: "Der Wecker klingelt um sechs Uhr.", exampleZh: "闹钟六点响。", notes: "wecken（叫醒）+ -er → der Wecker" },
      { de: "wecken", pos: "Verb", zh: "叫醒", example: "Der Wecker weckt mich um sechs Uhr.", exampleZh: "闹钟六点叫醒我。" },
      { de: "Wettbewerb", gender: "m", plural: "-e", zh: "比赛；竞赛", example: "Wir machen einen Wettbewerb.", exampleZh: "我们来比赛。", notes: "**der**（笔记写成 das 了）" },
      { de: "endlich", pos: "Adv", zh: "终于；总算", example: "Endlich ist Freitag!", exampleZh: "终于到周五了！" },
      { de: "Januar", gender: "m", plural: "-e", zh: "一月", example: "Im Januar ist es kalt.", exampleZh: "一月很冷。", notes: "月份都是 der · im Januar" },
      { de: "Februar", gender: "m", plural: "-e", zh: "二月", example: "Der Februar hat 28 Tage.", exampleZh: "二月有 28 天。" },
      { de: "März", gender: "m", plural: "-e", zh: "三月", example: "Im März kommt der Frühling.", exampleZh: "三月春天来了。", notes: "ä（笔记写成 Mörz 了）" },
      { de: "April", gender: "m", plural: "-e", zh: "四月" },
      { de: "Mai", gender: "m", plural: "-e", zh: "五月" },
      { de: "Juni", gender: "m", plural: "-s", zh: "六月", notes: "读 [ˈjuːni]；电话里常说 Juno 防止和 Juli 混" },
      { de: "Juli", gender: "m", plural: "-s", zh: "七月", notes: "读 [ˈjuːli]；电话里常说 Julei" },
      { de: "August", gender: "m", plural: "-e", zh: "八月", notes: "重音在后：Au**GUST**" },
      { de: "September", gender: "m", plural: "-", zh: "九月" },
      { de: "Oktober", gender: "m", plural: "-", zh: "十月" },
      { de: "November", gender: "m", plural: "-", zh: "十一月" },
      { de: "Dezember", gender: "m", plural: "-", zh: "十二月", example: "Im Dezember ist es kalt.", exampleZh: "十二月很冷。" },
      { de: "Jahreszeit", gender: "f", plural: "-en", zh: "季节", example: "Welche Jahreszeit ist es?", exampleZh: "现在是什么季节？", notes: "das Jahr + s + die Zeit → die Jahreszeit" },
      { de: "Frühling", gender: "m", plural: "-e", zh: "春天", example: "Im Frühling ist es warm.", exampleZh: "春天很暖和。", notes: "季节都是 der · im Frühling" },
      { de: "Sommer", gender: "m", plural: "-", zh: "夏天", example: "Im Sommer ist es heiß.", exampleZh: "夏天很热。" },
      { de: "Herbst", gender: "m", plural: "-e", zh: "秋天", example: "Im Herbst ist es kühl.", exampleZh: "秋天很凉快。" },
      { de: "Winter", gender: "m", plural: "-", zh: "冬天", example: "Im Winter ist es kalt.", exampleZh: "冬天很冷。" }
    ],
    phrases: [
      { de: "Bis wann haben wir Unterricht?", zh: "我们上课上到几点？" },
      { de: "Bis wann geht der Unterricht?", zh: "课上到几点结束？" },
      { de: "Der Unterricht fängt um halb neun an.", zh: "课八点半开始。" },
      { de: "Von Montag bis Freitag", zh: "从周一到周五" },
      { de: "von halb neun bis halb eins", zh: "从八点半到十二点半" },
      { de: "Es ist Viertel nach sieben.", zh: "现在七点一刻（7:15）。" },
      { de: "Es ist Viertel vor sieben.", zh: "现在差一刻七点（6:45）。" },
      { de: "Es ist fünf vor halb zwölf.", zh: "现在 11:25。" },
      { de: "Es ist fünf nach halb elf.", zh: "现在 10:35。" },
      { de: "Es ist kurz vor vier.", zh: "现在快四点了（如 3:58）。" },
      { de: "und so weiter", zh: "等等（缩写 usw.）" }
    ],
    conj: [
      { de: "anfangen", zh: "开始", rule: "可分动词 · a → ä（du, er/sie/es）", forms: ["fange an", "fängst an", "fängt an", "fangen an", "fangt an", "fangen an"], notes: "ihr fangt an —— 没有变音" },
      { de: "wissen", zh: "知道", rule: "不规则 · 单数 weiß", forms: ["weiß", "weißt", "weiß", "wissen", "wisst", "wissen"], notes: "ich / er 都是 weiß，没有词尾" }
    ],
    grammar: [
      { title: "说时间：Viertel · halb · vor · nach", explanation: "问：**Wie spät ist es?** / Wie viel Uhr ist es? → Es ist …\n**nach** = 过……：7:10 zehn **nach** sieben · 7:15 **Viertel nach** sieben · 7:20 zwanzig **nach** sieben\n**vor** = 差……：6:45 **Viertel vor** sieben · 8:50 zehn **vor** neun · 7:40 zwanzig **vor** acht\n**halb + 下一个钟点**：6:30 = **halb sieben**，10:30 = **halb elf**\n25 / 35 分：11:25 = fünf **vor halb** zwölf · 10:35 = fünf **nach halb** elf\n差一两分钟：10:03 **kurz nach** zehn · 15:58 **kurz vor** vier\n口语用 1–12 点：18:30 = halb sieben；正式说法：achtzehn Uhr dreißig。", examples: ["Es ist Viertel nach sieben.", "Es ist Viertel vor sieben.", "Es ist halb sieben.", "Es ist fünf vor halb zwölf.", "Es ist fünf nach halb elf.", "Es ist kurz vor vier."] },
      { title: "im / am / um + 时间", explanation: "**im** + 月份 / 季节：im Januar, im März, im Winter, im Sommer\n**am** + 星期 / 一天的时段：am Montag, am Freitag, am Morgen, am Nachmittag, am Abend（例外：**in der Nacht**）\n**um** + 钟点：um 8 Uhr, um halb neun, um Viertel nach sieben\n**von … bis …** 从……到……：von Montag bis Freitag, von 8:30 bis 12:30\n时间放句首，动词还在第 2 位：**Am Nachmittag gehe ich** spazieren.", examples: ["Im Winter ist es kalt.", "Am Montag habe ich Unterricht.", "Der Unterricht fängt um halb neun an.", "Am Nachmittag gehe ich spazieren.", "Von Montag bis Freitag habe ich Unterricht."] },
      { title: "anfangen 和 wissen 的变位", explanation: "**anfangen**（开始）= 可分动词 + a → ä：\nich fange an · du **fängst** an · er **fängt** an · wir fangen an · ihr **fangt** an · sie fangen an\n问句：**Wann fängt** der Unterricht **an**? · 回答：Der Unterricht **fängt** um 8:30 **an**.\n**wissen**（知道）单数不规则：\nich **weiß** · du **weißt** · er **weiß** · wir wissen · ihr wisst · sie wissen\nIch weiß es nicht. = 我不知道。", examples: ["Wann fängt der Unterricht an?", "Der Unterricht fängt um 8:30 an.", "Ich weiß es nicht.", "Weißt du das?"] }
    ],
    exercises: [
      { type: "cloze", q: "7:15 = Viertel ___ sieben.", a: ["nach"] },
      { type: "cloze", q: "6:45 = Viertel ___ sieben.", a: ["vor"] },
      { type: "cloze", q: "18:30 = ___ sieben.", a: ["halb"], explain: "halb + 下一个钟点" },
      { type: "cloze", q: "11:25 = fünf vor halb ___.", a: ["zwölf", "12"], explain: "11:25 = 11:30（halb zwölf）差 5 分" },
      { type: "cloze", q: "17:35 = fünf nach halb ___.", a: ["sechs", "6"], explain: "17:30 = halb sechs，再过 5 分" },
      { type: "cloze", q: "Der Unterricht ___ um 8:30 an.（anfangen）", a: ["fängt"], explain: "er/sie/es fängt —— a → ä" },
      { type: "cloze", q: "Wann ___ du an?（anfangen）", a: ["fängst"] },
      { type: "cloze", q: "Ihr ___ um neun Uhr an.（anfangen）", a: ["fangt"], explain: "ihr 没有变音：ihr fangt an" },
      { type: "cloze", q: "Ich ___ es nicht.（wissen）", a: ["weiß"] },
      { type: "cloze", q: "___ du das?（wissen）", a: ["Weißt"] },
      { type: "choice", q: "9:30 = ?", options: ["halb zehn", "halb neun", "Viertel nach neun"], a: "halb zehn", explain: "halb + 下一个钟点：9:30 = halb zehn" },
      { type: "choice", q: "10:03 = ?", options: ["kurz nach zehn", "kurz vor zehn", "halb zehn"], a: "kurz nach zehn" },
      { type: "choice", q: "15:58 = ?", options: ["kurz vor vier", "kurz nach vier", "zwei nach vier"], a: "kurz vor vier" },
      { type: "choice", q: "___ Januar", options: ["im", "am", "um"], a: "im", explain: "im + 月份" },
      { type: "choice", q: "___ Nachmittag", options: ["am", "im", "um"], a: "am", explain: "am + 一天的时段" },
      { type: "choice", q: "___ halb neun", options: ["um", "am", "im"], a: "um", explain: "um + 钟点" },
      { type: "choice", q: "___ Wettbewerb", options: ["der", "die", "das"], a: "der", explain: "der Wettbewerb（笔记写成 das 了）" },
      { type: "choice", q: "___ Viertel", options: ["der", "die", "das"], a: "das" },
      { type: "order", q: "下午我去散步。", a: "Am Nachmittag gehe ich spazieren." },
      { type: "order", q: "课上到几点结束？", a: "Bis wann geht der Unterricht?" },
      { type: "order", q: "我周一到周五上课。", a: "Von Montag bis Freitag habe ich Unterricht." },
      { type: "translate", q: "课八点半开始。", a: "Der Unterricht fängt um halb neun an." },
      { type: "choice", q: "___ Hunger", options: ["der", "die", "das"], a: "der", explain: "复习：Hunger 的冠词（错过 7 次）" },
      { type: "choice", q: "___ Salz", options: ["der", "die", "das"], a: "das", explain: "复习：Salz 的冠词（错过 6 次）" },
      { type: "cloze", q: "Ich bin nicht verheiratet, ich bin ___.（单身）", a: ["ledig"], explain: "复习：ledig（错过 5 次）" }
    ]
  }
];
