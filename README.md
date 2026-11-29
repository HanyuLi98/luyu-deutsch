# 德语每日复习 · Deutsch Daily Review

RWTH Aachen 德语班的每日复习网站：单词卡、动词变位、语法、练习题，按间隔重复（SRS）自动安排复习。
纯静态网页（HTML + JS），不需要服务器，可直接用 GitHub Pages 发布。

## 文件

| 文件 | 内容 |
|---|---|
| `index.html` | 主页：每日复习、练习、词库、问题本、设置 |
| `data/lessons.js` | 每天的课程数据（单词、短语、语法、练习） |
| `data/questions.js` | 问题本的解答 |
| `ein-ganz-normaler-tag.html` 等 | 课文朗读、听力、数字、反义词等专项页 |
| `publish.bat` | 双击：把最新内容推送到 GitHub |

`deutsch-progress.json`（个人进度）已在 `.gitignore` 里，**不会上传**。

## 第一次发布（只做一次）

1. 安装 Git：<https://git-scm.com/download/win>（一路默认即可），装完重新打开终端。
2. 在 GitHub 新建一个 **Public** 仓库，例如 `deutsch-review`，不要勾选 README。
3. 在本文件夹打开 PowerShell，运行（把 `你的用户名` 换掉）：

   ```bash
   git init -b main
   git config user.name "你的名字"
   git config user.email "你的GitHub邮箱"
   git add -A
   git commit -m "First version"
   git remote add origin https://github.com/你的用户名/deutsch-review.git
   git push -u origin main
   ```
   第一次 push 会弹出浏览器让你登录 GitHub。
4. 仓库页面 → **Settings → Pages** → Source 选 **Deploy from a branch**，Branch 选 `main` / `(root)` → Save。
5. 约 1 分钟后网站上线：`https://你的用户名.github.io/deutsch-review/`

## 每天更新

把照片发给 Claude 整理成新课后，**双击 `publish.bat`**（或让 Claude 帮你运行），约 1 分钟后网站自动更新。

## 进度怎么办

进度存在浏览器里，**每个浏览器、每个网址各存一份**。想让所有设备共用一份，用云同步：

- **☁️ 云同步（推荐）**：在 GitHub 新建一个 **Private** 仓库（如 `luyu-progress`，勾选 Add a README），再生成一个 Fine-grained token（只选这个仓库，权限 Contents: Read and write）。打开网站「设置 → 云同步」填用户名、仓库名、令牌 → 连接。之后每答一题约 4 秒自动上传，换设备打开会自动下载合并。每台设备/浏览器各填一次。公开仓库会被拒绝，防止进度公开。

- **电脑（Edge / Chrome）**：在网站的「设置 → 进度保存」点「📂 打开已有进度文件」，选你本地页面一直在用的那个 `deutsch-progress.json`（本机是桌面上那份）。之后网站每答一题都会自动写回这个文件，和本地版共用同一份进度，合并时不会丢记录。
- **手机**：手机浏览器不能直接写文件。在电脑上「导出进度」→ 传到手机 →「导入并合并」；手机上学完再导出，回电脑导入合并。
- 朗读需要德语语音：电脑用 Edge 最好；iPhone/安卓一般自带德语语音。

> 注意：免费账号的 GitHub Pages 只能用 Public 仓库，课程内容（单词、笔记、问题）是公开可见的；进度文件不会上传。
