# 谁是卧底 · 局域网聚会游戏

<p>
  <img src="assets/wordmark.svg" alt="谁是卧底？" width="320">
</p>

和朋友一起玩谁是卧底。一台电脑启动，朋友们用手机连同一 Wi-Fi 扫码加入。手机私密看词，面对面描述和投票，系统自动判定胜负。

**推荐 4–12 人 · 约 15 分钟一局 · 无需安装 App**

[![免费下载 v1.0](https://img.shields.io/badge/免费下载-v1.0-ffce31?style=flat-square&labelColor=211f1c&color=ffce31)](https://github.com/XP-WW/spy/releases/download/v1.0/spy-1.0.zip)
[![官网](https://img.shields.io/badge/官网-spy.xpww.cn-211f1c?style=flat-square&labelColor=ffce31&color=211f1c)](https://spy.xpww.cn/)
[![版本记录](https://img.shields.io/badge/版本记录-Releases-211f1c?style=flat-square)](https://github.com/XP-WW/spy/releases)

## 游戏界面

| 创建房间 | 邀请好友 |
| --- | --- |
| ![创建房间](assets/shot-desktop.png) | ![邀请好友](assets/shot-lobby.png) |

| 私下看词 | 揭晓身份 |
| --- | --- |
| ![私下看词](assets/shot-wordcard.png) | ![揭晓身份](assets/shot-result.png) |

## 怎么玩

1. 房主在电脑上创建房间，设置身份数量，自己出题或随机选词。
2. 朋友用手机扫码或输入 4 位房间号加入。
3. 开局后每人轻点词卡私下看词——平民和卧底拿到相似的词，白板没有词。
4. 轮流用一句话描述自己的词，面对面讨论和投票，房主按投票结果点「淘汰」。
5. 胜负判定：卧底全部出局时白板仍在场则白板胜，否则平民胜；卧底人数不少于平民人数时卧底胜。

## 下载与启动

1. 从 [Releases](https://github.com/XP-WW/spy/releases) 下载 `spy-1.0.zip`（本仓库为发布仓库，源码不公开）。
2. 解压到可写的文件夹。包内已包含游戏网页和运行依赖。
3. 任选一台电脑安装 [Node.js](https://nodejs.org/)（LTS 版本即可），然后：
   - **macOS**：双击 `start.command`
   - **Windows**：双击 `start.cmd`
   - **任意系统**：在目录里打开终端执行 `node src/index.js` 或 `npm start`
4. 在电脑浏览器打开 `http://localhost:3000`，填写昵称创建房间，点击「邀请好友」让同一 Wi-Fi 下的朋友扫码加入。
5. 对局期间保持终端开启，结束后按 `Ctrl+C` 停止。若 3000 端口被占用，可设置环境变量 `PORT` 后再启动。

### 校验值

`spy-1.0.zip` 的 SHA-256：

```
f72acb57bd1875b6fe3559209811bee41cdb222eb26f45fc3a30ea5104be72a0
```

## 特色

- **扫码入座** — 手机浏览器直接进房，不用装 App，也不用注册
- **私密发词** — 每人只看自己的词卡，轻点翻开，8 秒后自动盖回
- **断线续局** — 锁屏或断线后回到原浏览器，找回座位、词卡和本局进度
- **自动判胜** — 投票后房主点淘汰，系统自动判定胜负并揭晓身份

## 更多

- 官网与互动试玩：<https://spy.xpww.cn/>
- 问题与建议：请在 [Issues](https://github.com/XP-WW/spy/issues) 留言

---

© 程序员苏禾
