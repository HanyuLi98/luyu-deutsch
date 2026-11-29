# 德语每日复习项目

用户在上德语语言班（RWTH Aachen），每天把课堂内容（板书、课本、讲义）拍照发来。
你的工作：把照片内容整理成结构化数据，追加到 `data/lessons.js`，网页 `index.html` 会自动用间隔重复（SRS）安排复习。

**所有回复一律用中文**（包括 git、部署等技术话题）。

## 收到照片时的流程

1. 识别照片里的单词、短语、语法点、练习。看不清或不确定的地方，问用户，不要猜。
2. 在 `data/lessons.js` 的 `window.LESSONS` 数组**末尾追加**一条新课（不要改动旧课的 `id` 和单词的 `de` 字段，它们是进度记录的键）。
   如果同一天已有一条，就合并进那一条，而不是新建。
3. 解释一律用中文，简洁；名词必须标 `gender` 和 `plural`；尽量给每个词一个简单例句（优先用课上出现过的句子）。
4. 根据当天语法点出 3–8 道练习（`cloze` 填空为主，配 `choice` 和 `translate`），只用学过的词。
5. 有课文时，可以像 `ein-ganz-normaler-tag.html` 那样做单独的朗读页，并在课程里写 `reading: "文件名.html"`。
   听力练习页写 `listen: "文件名.html"`（例：`hoeren.html` 自我介绍听力，问答和人物数据都在页面里；它的记录只存本页 localStorage，不碰复习进度）。
6. 完成后告诉用户：新增了多少词/语法/练习，刷新网页即可；并给出**今天的复习计划**（今天该复习第几天的哪些内容、重点是什么；如果有导出的进度文件就参考其中的 `days` 和 `lapses`）。
   每天一条课程（按日期拆分），用户说"都是同一天"时才合并。
7. **发布到网站**：项目通过 GitHub Pages 发布（见 `README.md`）。如果本文件夹已是 git 仓库且装了 git，整理完后运行 `publish.bat`（等价于 `git add -A; git commit; git push`）推送更新；没装 git 就提醒用户双击 `publish.bat`。`deutsch-progress.json` 已被 `.gitignore` 排除，绝不要把它加入仓库。
8. **德语必须准确**：拼写、变位、冠词、复数都要核对；用户笔记里的错误要在 `notes` 和回复里指出并更正，不要照抄错误。
   所有 🔊 朗读的文本（`de`、`example`、语法 `examples`、练习答案）只能是德语，不要混入中文；中文提示放在括号里，网页会在朗读前去掉末尾括号。
9. 练习题要多样：填空 `cloze`、选择 `choice`、连词成句 `order`、翻译 `translate`，并适当复习前几天的内容（可以在新课的练习里混入旧词）。

## 用户的问题（问题本）

用户问语法/用法问题时（在聊天里问，或在网页“问题”页记下后说“回答我的问题”）：
1. 先在聊天里用中文简洁回答。
2. 读 `deutsch-progress.json` 的 `inbox`（`del` 为 true 的跳过），找出还没解答的问题（`data/questions.js` 里没有 `inbox` 指向它的）。
3. 在 `data/questions.js` 的 `window.QUESTIONS` **末尾追加**：`{ id, date, q, answer, examples:[{de, zh}], exercises:[...], inbox:"网页里的问题 id（可选）" }`。
   `id` 永不修改；`answer` 支持 **加粗** 和换行；`examples[].de` 只能是德语；练习格式同课程。
4. 网页会把每个问题做成一张复习卡 + 练习题，按 SRS 每天安排复习。

## 数据格式

```js
{
  id: "2026-11-18",            // 唯一且永不修改，一般用日期
  date: "2026-11-18",
  title: "Lektion 3: Essen und Trinken",
  topics: ["点餐", "möchten"],
  reading: "xxx.html",         // 可选，课文朗读页
  notes: "老师强调……",          // 可选，支持 **加粗** 和换行
  vocab: [
    { de: "Apfel", gender: "m", plural: "Äpfel", zh: "苹果", example: "Ich esse einen Apfel.", exampleZh: "我吃一个苹果。", notes: "可选" },
    { de: "trinken", pos: "Verb", zh: "喝", example: "...", exampleZh: "..." }
    // gender: "m" | "f" | "n" | "pl"(仅复数)；plural 写 "-e" 这类后缀或完整形式；de 不带冠词
  ],
  phrases: [ { de: "Ich hätte gern einen Kaffee.", zh: "我想要一杯咖啡。" } ],
  // 动词变位表（可选）：forms 顺序 = ich, du, er/sie/es, wir, ihr, sie/Sie。网页会给每个人称加 🔊，
  // 生成一张"变位表"复习卡（六格全写对才算过），并在该动词的单词卡背面显示整张表。卡 id = 课id:c:动词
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

## 进度文件

**用户的学习进度绝对不能丢。** 网页把进度存在 localStorage，并（绑定后）每答一题自动写入绑定的 `deutsch-progress.json`。
**实际绑定的是桌面上的 `C:\Users\Administrator\Desktop\deutsch-progress.json`（本文件夹外）**；本文件夹里那份只到 2026-11-21，已过时，仅作旧备份。读进度时先读桌面那份，两份都在时以 `savedAt` 较新的为准。
**云同步**：网页「设置 → 云同步」可把进度存到用户的 GitHub **私有**仓库（默认 `HanyuLi98/luyu-progress` 里的 `deutsch-progress.json`），所有设备共用。开了云同步后，读进度时也用 git 拉取这个私有仓库（clone 到 scratchpad，只读，绝不 push 改它），和桌面文件比 `savedAt` 取较新的。
每次整理新课或给复习计划前，先读这个文件（如果存在），找出不熟/错得多的词，在新课练习里针对性地复习它们。
- 绝不修改、覆盖或删除 `deutsch-progress.json`。
- 卡片 id 由 `课id + 德语原文` 组成：**不要改旧课的 `id`；不要随意改 `de`**。如果必须更正拼写，给该词加 `was: "旧拼写"`，网页会把进度迁移过去。
- 导入/打开进度文件都是"合并"（取每张卡最近的记录），不会覆盖。
`stats[卡id]` = { seen（答过次数）, wrong（答错次数）}，包含复习和所有练习；网页据此把单词分为 未学/不熟/学习中/熟悉/已掌握。
`days` 按日期记录：reviews（复习数）、fresh（新学）、again（忘记次数）、practice（速复习/综合练习数）、forgot（当天忘了的卡 id）。
朗读只用德语声音；这台电脑（Windows）没装德语语音，需用 Edge/Chrome 或安装 Windows 德语语音包（让用户自己装）。
其中 `cards` 的键形如 `<课id>:v:<德语词>:dz|zd|art`，`lapses` = 遗忘次数。可据此找出薄弱词，出针对性练习或加进新课的练习里。
