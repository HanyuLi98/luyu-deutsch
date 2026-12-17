# 德语每日复习项目（鲁豫德语）

> 这是给**任何 Claude 账号 / 新会话**看的完整说明。即使没有任何记忆（memory），只读这一个文件也应该能接手全部工作。
> **所有回复一律用中文**（包括 git、部署、报错等技术话题）。

---

## 0. 一句话总结

用户在 **RWTH Aachen 上德语语言班（A1 水平）**，每天把课堂内容（自己的手写笔记、板书、课本、讲义）拍照发来。
你的工作是：**把照片整理成结构化数据 → 追加到 `data/lessons.js` → 网页 `index.html` 用间隔重复（SRS）自动安排复习 → 推送到 GitHub Pages**。
另外还维护：问题本（`data/questions.js`）、看图记名词（`bilder.html`）和若干听力 / 朗读专项页。

---

## 1. 用户是谁、怎么跟他沟通

- 母语中文，德语 **A1 初学者**。解释要**简洁、用中文**，例子要短、只用学过的词。
- 照片大多是**手写笔记**（黑笔写德语、蓝笔写中文、红笔标词性）。笔记里**常有拼写 / 冠词 / 复数 / 连写错误**，必须指出并更正，**绝不能照抄错误**。
  常见错误类型（以前出现过）：Ya→**Ja**、wohen→**wohnen**、复合词被拆开或加连字符（Wohnungs-anzeigen→**Wohnungsanzeige**）、
  复数漏字母（Handtüche→**Handtücher**）、字母看错（Kantion→**Kaution**）、缩写漏点（Balk→**Balk.**）、单复数混淆（die Vorhänge 的单数是 **der** Vorhang）。
- 看不清、拿不准的地方：**问用户，不要猜**。日期不确定时可以按"上一课的下一个上课日"推定，但要在回复里说明。
- 用户说"都是同一天"才合并成一课；否则**每天一条课程**。
- 用户的要求经常是短句（"把颜色也写到看图记单词里"），要结合本项目的已有结构去理解。

---

## 2. 文件地图

| 路径 | 作用 |
|---|---|
| `index.html` | 主页：每日复习（SRS）、各课详情、练习、词库、问题本、设置（进度文件 / 云同步 / 每日新卡数 / 语速 / 声音 / 卡片类型） |
| `data/lessons.js` | `window.LESSONS = [...]`，每天一课。**核心数据** |
| `data/questions.js` | `window.QUESTIONS = [...]`，问题本的解答（每个问题一张复习卡 + 练习） |
| `bilder.html` | 🖼 看图记名词：按主题（食品 / 房间+餐具 / 家具电器 / 租房 / 颜色）看图学、听→选图、听→选冠词、看图→说出来（语音识别） |
| `nomen.html` | 📚 名词表：从 lessons.js 自动汇总所有名词（按词性上色） |
| `antonyme.html` | 🔁 反义词闯关（读课程里的 `pairs`） |
| `adjektive-test.html` | 反义词测试卷 |
| `verben-arbeitsblatt.html` | 动词变位练习卷 |
| `ein-ganz-normaler-tag.html` | 📖 课文朗读页（可用 `#freunde` 等锚点跳到某篇） |
| `hoeren.html` | 🎧 自我介绍听力：问答和人物数据都写在页面里 |
| `zahlen.html` | 🎧 数字与价格听力 |
| `preise.html` | 价格与购物对话（朗读页） |
| `wohnen.html` | 🎧 Wohnen 听读测试（房间、家具） |
| `trennbare-verben.html` | 📘 12-15 课学习页（语法、单词、变位、例句朗读、练习），独立页面，不读 lessons.js |
| `trennbare-verben-uebung.html` | ✏️ 12-15 课练习版：⭐ 重点（9 个动词 + 变位表）= 拼写选择（单词 / 前缀 / 变位）、语法题（哪一句对、句末前缀、规则）、重点综合，可用 `#spw` `#spc` `#gram` `#focus` 直接进入；其他：听音选意思、德↔中、拼写/听写、人称变位、句子里的变位（有/没有情态动词）、句子选择+连词成句、综合；错题加权，localStorage 键 `deutsch-trennbar-uebung` |
| `uhrzeit.html` | 🕐 12-17 课学习页：可拨动的钟表、说时间规则、im/am/um、月份季节、anfangen/wissen 变位、笔记里的时间、例句（独立页面） |
| `uhrzeit-uebung.html` | ✏️ 12-17 课出题页：看钟选说法、数字→说法、听音选钟点、拼说法、im/am/um、变位、连词成句、单词词性、综合；时间题随机生成，可用 `#clock` `#hear` `#build` 等直接进入；localStorage 键 `deutsch-uhrzeit-uebung` |
| `bilder-uk.html`、`trennbare-verben-uk.html` | 🇺🇦 给乌克兰同学的**乌克兰语版**（完全独立：数据写在页面里、不读 lessons.js；原有页面**不要**链接到它们；localStorage 键 `deutsch-bilder-uk`） |
| `img/wohnen/`、`img/haus/` | 看图页用的小照片（每张约 5–15 KB 的 jpg） |
| `tools/serve.ps1` | 本地预览用的 PowerShell 静态服务器（见第 9 节） |
| `publish.bat` | 双击发布：`git add -A` → `commit` → `push` |
| `README.md` | 给人看的发布 / 同步说明 |
| `deutsch-progress.json` | **个人进度文件，已被 `.gitignore` 排除，绝不能加入仓库** |
| `德语名词 + 量词总表.docx` | 用户自己的文件，未跟踪；**没让你提交就别提交** |

各专项页的记录只存在**本页自己的 localStorage**（键名：`deutsch-bilder`、`deutsch-trennbar-uebung`、`deutsch-hoeren-v1`、`deutsch-zahlen-v1`、`deutsch-antonyme-v1`、`deutsch-wohnen`、`deutsch-nomen`、`deutsch-uhrzeit-uebung`），**不碰**主复习进度 `deutsch-srs-v1`。

---

## 3. 收到照片时的完整流程

1. **读进度**（见第 6 节）：找出错得多 / 遗忘多的卡，准备在新课练习里针对性复习。
2. **识别**照片里的单词、短语、语法点、练习。看不清就问。
3. **查重**：先在 `data/lessons.js` 里 grep 每个词的 `de: "词"`，**已学过的词不要重复建卡**（在 `notes` 里写"已学过的词：……"即可）。
4. 在 `window.LESSONS` 数组**末尾追加**一条新课（同一天已有一条就合并进去）。
   **不要改动旧课的 `id` 和单词的 `de` 字段**——它们是进度记录的键。
5. 内容要求：
   - 解释一律用中文、简洁；**名词必须标 `gender` 和 `plural`**；尽量给每个词一个简单例句（优先用课上出现过的句子）。
   - `notes` 里写：**今天的重点**（①②③…）+ **📝 笔记要改的地方**（逐条指出用户笔记里的错误并更正）+ 已学过没重复建卡的词。
   - 根据当天语法点出练习（一般 **8–25 道**）：`cloze` 填空为主，配 `choice`、`order`、`translate`；只用学过的词；**混入 2–4 道旧课复习题**（优先用进度里错得多的词，`explain` 里注明"复习：……（错过 N 次）"）。
6. 有课文时，可以像 `ein-ganz-normaler-tag.html` 那样做单独的朗读页，并在课程里写 `reading: "文件名.html"`。
   听力练习页写 `listen: "文件名.html"`（可选 `listenTitle` 主页按钮文字、`listenDesc` 课程页链接说明）。
7. 如果有适合看图的名词（物品、房间、食物……），**同时加进 `bilder.html` 的看图记名词**（见第 7 节）。用户经常会主动要求这一步。
8. **在浏览器里验证**（见第 9 节），然后**发布**（见第 10 节）。
9. 回复用户：新增了多少词 / 语法 / 练习、笔记里要改的地方、刷新网页即可；并给出**今天的复习计划**（今天该复习第几天的哪些内容、重点是什么；参考进度文件的 `days` 和 `lapses`）。

---

## 4. 德语准确性（硬性要求）

- 拼写、变位、冠词、复数都要核对。复合词**连写**、冠词和复数**跟最后一个词**。
- 所有会被 🔊 朗读的文本——`de`、`example`、语法 `examples`、问题 `examples[].de`、练习答案 `a` 和选项 `options`——**只能是德语，不要混入中文**。
  中文提示放在**末尾括号**里（网页会在朗读前去掉末尾括号），例如 `q: "Er ___ ein Kilo Lauch.（möchten）"`。
- 不要出答案是中文的选择题（选项会被朗读）。想考词义，就改成"中文在题干、德语在选项"。
- 发现自己以前写错的德语：**不要改 `de`**；如必须更正拼写，给该词加 `was: "旧拼写"`，网页会把进度迁移过去。

---

## 5. 数据格式

### 5.1 课程 `data/lessons.js`

```js
{
  id: "2026-11-18",            // 唯一且永不修改，一般用日期
  date: "2026-11-18",
  title: "Lektion 3: Essen und Trinken",
  topics: ["点餐", "möchten"],
  reading: "xxx.html",         // 可选，课文朗读页（可带 #锚点）
  listen: "xxx.html",          // 可选，听力页；listenTitle / listenDesc 可选
  drill: "antonyme.html",      // 可选，反义词闯关；配合 pairs: [["groß","klein"], ...]
  notes: "老师强调……",          // 可选，支持 **加粗** 和 \n 换行
  vocab: [
    { de: "Apfel", gender: "m", plural: "Äpfel", zh: "苹果", example: "Ich esse einen Apfel.", exampleZh: "我吃一个苹果。", notes: "可选" },
    { de: "trinken", pos: "Verb", zh: "喝", example: "...", exampleZh: "..." }
    // gender: "m" | "f" | "n" | "pl"(仅复数)；de 不带冠词
    // plural 写 "-e" 这类后缀、"-"（不变）或完整形式（"Äpfel"）；可加括号说明："（一般不用复数）"
    // 非名词写 pos: "Verb" | "Adj" | "Adv" 等，不写 gender
    // was: "旧拼写"  —— 仅在更正 de 拼写时用
  ],
  phrases: [ { de: "Ich hätte gern einen Kaffee.", zh: "我想要一杯咖啡。" } ],
  // 动词变位表（可选）：forms 顺序 = ich, du, er/sie/es, wir, ihr, sie/Sie。网页会给每个人称加 🔊，
  // 生成一张"变位表"复习卡（六格全写对才算过），并在该动词的单词卡背面显示整张表。
  conj: [ { de: "sprechen", zh: "说", rule: "e → i", forms: ["spreche","sprichst","spricht","sprechen","sprecht","sprechen"], notes: "可选" } ],
  grammar: [ { title: "möchten 的变位", explanation: "ich **möchte** ...\n第二行", examples: ["Ich möchte Tee."] } ],
  exercises: [
    { type: "cloze", q: "Ich ___ Tee.", a: ["möchte"], hint: "möchten", explain: "可选" },  // ___ 处填空，a 可多个答案
    { type: "choice", q: "___ Apfel ist rot.", options: ["Der","Die","Das"], a: "Der" },
    { type: "translate", q: "我想喝水。", a: "Ich möchte Wasser trinken." },
    { type: "order", q: "我想喝茶。", a: "Ich möchte Tee trinken." }   // 按空格拆词打乱，句末标点自动保留
  ]
}
```

### 5.2 卡片 id（= 进度的键，千万别动）

| 卡 | id |
|---|---|
| 单词 德→中 / 中→德 / 冠词 | `<课id>:v:<de>:dz` / `:zd` / `:art` |
| 短语 | `<课id>:p:<de>:dz` / `:zd` |
| 变位表 | `<课id>:c:<动词>` |
| 语法 | `<课id>:g:<grammar.title>` |
| 练习 | `<课id>:x:<type>:<q>` |
| 问题本 | `<问题id>:q`，练习同上 |

所以：**改旧课的 `id`、单词 `de`、语法 `title`、练习 `q` 都会让对应进度丢失**。要修正旧内容时，只改 `zh`、`example`、`notes`、`explain` 这类非键字段。

### 5.3 问题本 `data/questions.js`

用户问语法 / 用法问题时（在聊天里问，或在网页"问题"页记下后说"回答我的问题"）：
1. 先在聊天里用中文简洁回答（可以用表格、分组）。
2. 读进度文件的 `inbox`（`del` 为 true 的跳过），找出还没解答的问题（`data/questions.js` 里没有 `inbox` 指向它的）。
3. 在 `window.QUESTIONS` **末尾追加**：
   ```js
   { id: "2026-12-12-komposita-wohnung", date: "2026-12-12", q: "问题原文", answer: "支持 **加粗** 和 \n 换行",
     examples: [{ de: "只能是德语", zh: "中文解释" }], exercises: [ /* 格式同课程 */ ], inbox: "网页里的问题 id（可选）" }
   ```
   `id` 用 `日期-英文短名`，永不修改。
4. 网页会把每个问题做成一张复习卡 + 练习题，按 SRS 每天安排复习。

---

## 6. 进度文件（最重要：绝对不能丢）

- 网页把进度存在 localStorage（键 `deutsch-srs-v1`），并（绑定后）每答一题自动写入绑定的 `deutsch-progress.json`。
- **在用户的主电脑上，实际绑定的是桌面上的 `C:\Users\Administrator\Desktop\deutsch-progress.json`（项目文件夹外）**；项目文件夹里那份只到 2026-11-21，已过时，仅作旧备份。读进度时先读桌面那份，两份都在时以 `savedAt`（毫秒时间戳）较新的为准。
- **云同步**：网页「设置 → 云同步」可把进度存到用户的 GitHub **私有**仓库（默认 `HanyuLi98/luyu-progress` 里的 `deutsch-progress.json`），所有设备共用。开了云同步后，读进度时也尝试用 git 把这个私有仓库 clone 到 scratchpad（**只读，绝不 push 改它**），和桌面文件比 `savedAt` 取较新的。没有权限时（"Repository not found"）就只用桌面文件，并告诉用户。
- **绝不修改、覆盖或删除 `deutsch-progress.json`**，也绝不把它加入 git（`.gitignore` 已排除 `deutsch-progress.json` 和 `deutsch-progress-*.json`）。
- 导入 / 打开进度文件都是"合并"（取每张卡最近的记录），不会覆盖。

结构：
- `cards[卡id]` = `{ reps, ease, ivl, lapses, first, due, last }`（SM-2 风格；`lapses` = 遗忘次数；`due` 毫秒时间戳）。
- `stats[卡id]` = `{ seen, wrong }`：答过次数 / 答错次数，包含复习和所有练习；网页据此把单词分为 未学 / 不熟 / 学习中 / 熟悉 / 已掌握。
- `days[日期]` = `{ reviews, fresh, again, practice, forgot:[卡id…] }`。
- `inbox` = 用户在网页里记下的问题。
- `settings` = 每日新卡数、语速、声音、卡片类型开关等。

**怎么读**（这台 Windows 电脑**没有 node，也没有 python**，用 PowerShell）：
```powershell
$p = Get-Content "C:\Users\Administrator\Desktop\deutsch-progress.json" -Raw -Encoding utf8 | ConvertFrom-Json
"savedAt: $($p.savedAt)"
$p.days.PSObject.Properties | Select-Object -Last 5 | % { "$($_.Name) reviews=$($_.Value.reviews) fresh=$($_.Value.fresh) again=$($_.Value.again)" }
$p.stats.PSObject.Properties | ? { $_.Value.wrong -ge 3 } | Sort-Object { $_.Value.wrong } -Descending | Select-Object -First 20 | % { "$($_.Name) $($_.Value.wrong)/$($_.Value.seen)" }
```
每次整理新课或给复习计划前都先读一遍，找出薄弱词（例：`Hunger:art` 错 7 次、`Salz:art`、`Flasche`、`ledig`、`schwierig`、`halten` 的变位），在新课练习里针对性复习。
如果进度文件明显过时（`days` 最后日期离今天很远），在回复里提醒用户在网页「设置」里重新绑定 / 导出进度。

---

## 7. 看图记名词 `bilder.html`

### 7.1 数据结构

```js
const SW = c => `<span class="sw" style="background:${c}"></span>`;   // 颜色色块当"图"
const PICS = [
  // [中文分类名, 德语分类名（点击朗读）, [[德语词, 图, 同义词?, 补充信息?], ...]]
  ["水果", "das Obst", [["Apfel","🍎"], ["Orange","🍊",["Apfelsine"]]]],
  ["房间 1 · 生活区", "die Räume im Haus · Teil 1", [
    ["Küche","img/wohnen/kueche.jpg",null,{ acts:[["kochen","做饭"],["backen","烤"]] }]]],
  ["颜色", "die Farben", [["rot", SW("#e11d2a"), null, { g:"adj" }]]],
];
```
- **图**：emoji 字符串，或以 `img/` 开头的照片路径，或一段 HTML（如色块 `SW(...)`）。
- **词性 / 中文 / 复数从 `lessons.js` 自动读**（按 `de` 匹配），所以**词要先在某一课的 vocab 里**。课程里没有的词用补充信息 `{ g, zh, note }` 自己写。
- 补充信息：`g`（覆盖词性）、`zh`（覆盖中文）、`note`（小字注释）、`acts`（房间里能做的事，`[德语, 中文]`，可点读）。
- **没有冠词的词（动词、形容词、颜色）用 `g:"adj"`**：只读单词本身、"看图说"不要求冠词、"选 der/die/das"题自动跳过。中文从课程 vocab 里没有 gender 的条目读。
- **同一个词不要在 PICS 里出现两次**（如 Balkon 已在"房间"里，就别再放进"租房"）。

### 7.2 主题

```js
const TOPICS = { all:"全部", food:"🍎 食品", home:"🏠 房间 + 餐具", moebel:"🛋 家具 · 用品 · 电器", miete:"🔑 租房", farben:"🎨 颜色" };
const topicOf = cat => /^(房间|餐具)/.test(cat) ? "home" : /^(家具|纺织|灯|浴室|装饰|电器|总称)/.test(cat) ? "moebel"
  : /^租房/.test(cat) ? "miete" : /^颜色/.test(cat) ? "farben" : "food";
```
加新主题时：在 `TOPICS` 加一项，并在 `topicOf` 里按**中文分类名开头**匹配。分类名不匹配任何正则就会落进"食品"。

### 7.3 图片

- 有照片就放 `img/<主题>/`，文件名用小写 ASCII（ä→ae、ö→oe、ü→ue、ß→ss），压到 5–15 KB 左右。
- 没有照片就用 **1–2 个 emoji** 组合（3 个会在窄格子里折行），比如 Kaution 💰🔒、Nebenkosten 💧⚡🔥🗑️（这种纯并列的可以多几个）。
- 不要从网上随意下载图片（版权 + 安全）；用户提供的照片可以用。

---

## 8. 网页的其他约定

- 朗读只用德语声音（`lang="de-DE"`）。用户的 Windows 电脑**没装德语语音包**，需要用 Edge（自带在线德语语音）或 Chrome，或让用户自己安装 Windows 德语语音包。
- 纯静态网站（HTML + 原生 JS，无构建步骤、无依赖）。新页面照着现有页面的风格写：`:root` 颜色变量 + `prefers-color-scheme: dark`，`.wrap { max-width:760px }`，词性配色 **蓝 = der、红 = die、绿 = das、紫 = 只有复数**。
- 新专项页要在相关课程里用 `reading` / `listen` / `drill` 字段挂上，主页会自动出现入口。
- localStorage 读写一律包在 `try/catch` 里。

---

## 9. 本地验证

- **用 `file://` 在 Claude 的浏览器面板里打开只会得到静态快照，脚本 / `data/*.js` 不会加载**——必须起本地服务器。
- 这台电脑没有 node / python，用仓库里的 `tools/serve.ps1`。`.claude/launch.json`（已被 gitignore，没有就新建）：
  ```json
  {
    "version": "0.0.1",
    "configurations": [
      { "name": "deutsch", "runtimeExecutable": "powershell",
        "runtimeArgs": ["-NoProfile", "-ExecutionPolicy", "Bypass", "-File", "tools/serve.ps1", "-Root", "."],
        "port": 8765 }
    ]
  }
  ```
  路径要用**正斜杠** `tools/serve.ps1`（写 `tools\\serve.ps1` 时反斜杠会被吞掉，启动失败）。
  然后 `preview_start {name:"deutsch"}`。端口被占用时会自动换成 8766 等（脚本会读 `$env:PORT`），按返回的端口打开 `/index.html` 或 `/bilder.html`。
- 检查：console 没有报错；`window.LESSONS.slice(-1)[0].id` 是新课；看图页 `WORDS.filter(w => topicOf(w.cat) === "主题")` 数量对；必要时截图。
- 修改 `lessons.js` 后最常见的错误是**漏逗号 / 括号不配对**，会导致整个网站白屏——验证这一步不能省。

---

## 10. 发布到网站（GitHub Pages）

- 仓库：`https://github.com/HanyuLi98/luyu-deutsch`（**Public**，`main` 分支根目录发布）。网站内容公开可见，所以**不要把个人信息、进度文件、令牌放进仓库**。
- 整理完、验证通过后直接提交并推送（用户已经长期授权这一步）：
  ```bash
  git add data/lessons.js bilder.html        # 只加你改过的文件；别加 deutsch-progress*.json 和用户的 docx
  git commit -m "Lesson 2026-12-11: ..."     # 英文提交信息，写清楚加了什么
  git push
  ```
  没装 git 就提醒用户双击 `publish.bat`。推送后约 1 分钟网站更新，用户刷新即可。
- 提交信息风格（看 `git log`）：`Lesson <日期>: <内容>` / `Picture trainer: <内容>` / `Q&A: <内容>` / `Hoeren: <内容>`。

---

## 11. 课程时间线（截至 2026-12-17）

| 课 id | 内容 |
|---|---|
| 2026-11-17 | 自我介绍 · 婚姻状况 · 语言 · 形容词反义词（drill: antonyme.html） |
| 2026-11-18 | 课文 Ein schöner Tag mit Freunden · 可分动词 · ein/einen · 时间 |
| 2026-11-19 | sprechen · 反义词（二）· 问候语 · sein · kein/nicht |
| 2026-11-21 | 名词词性与复数 · 国家城市 · Wer? · Herr/Frau |
| 2026-11-22 | 六个强变化动词完整变位表 |
| 2026-11-23 | schlafen/fahren/helfen/treffen · seit · 拼读 · 地址（listen: hoeren.html） |
| 2026-11-24 | Wie geht's? · 家庭成员 · mein/dein/Ihr · 表格信息 |
| 2026-11-26 | 动词位置 · 状语前置 · -t/-d 动词 · 道谢 · 数字 0–20（listen: zahlen.html） |
| 2026-11-28 | Lektion 3 Einkaufen：食品 · kein/nicht · möchten · ADUSO |
| 2026-11-30 | Lektion 3 Lebensmittel：zum Frühstück · ein → der · 数量 |
| 2026-12-02 | 16 个食物名词按 der/die/das 分类 |
| 2026-12-04 | Preise und Mengenangaben · 数字 21–100（reading: preise.html） |
| 2026-12-07 | Lieblingsessen · 餐具 · MHD · Wohnung und Zimmer |
| 2026-12-09 | 房间 + 活动 · nicht/kein（listen: wohnen.html） |
| 2026-12-10 | 家具 · 纺织品 · 灯 · 浴室用品 · 装饰品 · 电器 · Gefällt dir …? |
| 2026-12-11 | 租房（Miete、Kaution、Makler、看房、广告缩写）· 颜色 |
| 2026-12-14 | Tür · Wand · Ecke · Blumentopf · Gedächtnis · 复合名词 · 复数变音 |
| 2026-12-15 | 可分动词（aufstehen, einkaufen, anrufen, aufräumen, auf-/zumachen, abholen）· müssen + 原形 · 时间词前置（reading: trennbare-verben.html · listen: trennbare-verben-uebung.html） |
| 2026-12-17 | Wie spät ist es? 说时间（Viertel / halb / vor / nach / kurz）· im/am/um · von…bis · 月份季节 · anfangen · wissen（reading: uhrzeit.html · listen: uhrzeit-uebung.html） |

新课加完后顺手更新这张表。

---

## 12. 不能做的事（汇总）

- ❌ 改旧课 `id`、单词 `de`、语法 `title`、练习 `q`（会丢进度）。
- ❌ 修改 / 覆盖 / 删除 / 提交 `deutsch-progress.json`；push 到进度私有仓库。
- ❌ 在朗读字段里写中文；照抄用户笔记里的错误。
- ❌ 不验证就推送（`lessons.js` 一个逗号错误就会让整站白屏）。
- ❌ 提交用户没让你提交的文件（如 `德语名词 + 量词总表.docx`）。
- ❌ 在公开仓库里写入用户的邮箱、令牌等个人信息。
