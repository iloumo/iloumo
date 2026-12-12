# 极简卡片写作模板（10 分钟更新一次网站）

每次新增卡片，只需要在 `content/cards/` 目录下新建一个 `.md` 文件（如 `09-my-new-quest.md`），复制下面对应的模板填空即可。每张卡片建议总字数控制在 **100～180 字**。

> 可用的 `artwork` 封面代号：`recon-map` | `heracles-myth` | `chess-endgame` | `air-car` | `tank-armor` | `east-wind` | `reaction-radar` | `jump-rope`  
> 可用的 `size` 方块尺寸：`2x2`（旗舰大图） | `2x1`（横长图） | `1x1`（方格小图）

---

## 模板 A：实验与创造卡片（`real-lab`）

```yaml
---
order: 9
size: "1x1"
category: "real-lab"
template: "A"
artwork: "air-car"
date: "2026-12-19"
badgeZh: "现实实验室"
badgeEn: "Real Lab"
titleZh: "我用[材料]造出了[作品]，结果居然……"
titleEn: "I Built [Project] Using [Material] — Here Is What Happened"
hookZh: "1 句话钩子：写最让人好奇的结果。"
hookEn: "One-line hook explaining the surprising result."
sectionsZh:
  - label: "1. 我想挑战什么"
    text: "（1 句话说明白你要做什么）"
  - label: "2. 遇到的最大麻烦"
    text: "（1 句话写制作过程中翻车或卡壳的地方）"
  - label: "3. 我是怎么搞定的"
    text: "（1 句话写出解决办法和最终效果）"
sectionsEn:
  - label: "1. The Challenge"
    text: "(1 sentence explaining the goal)"
  - label: "2. Biggest Trouble"
    text: "(1 sentence on what broke or got stuck)"
  - label: "3. How I Solved It"
    text: "(1 sentence on the fix and final result)"
---
```

---

## 模板 B：棋局与游戏卡片（`maker-chess`）

```yaml
---
order: 10
size: "1x1"
category: "maker-chess"
template: "B"
artwork: "chess-endgame"
date: "2026-12-20"
badgeZh: "创造与棋局"
badgeEn: "Maker & Chess"
titleZh: "看似必输的残局！第 [X] 步一招逆转"
titleEn: "Down on the Board — One Move Flipped the Endgame"
hookZh: "1 句话钩子：点出最惊险的那一步。"
hookEn: "One-line hook about the turning-point move."
sectionsZh:
  - label: "1. 局势有多险"
    text: "（1 句话描述当时落后或危险的情况）"
  - label: "2. 破局关键手"
    text: "（1 句话指出最关键的一步棋或玩法技巧）"
  - label: "3. 给你的启示"
    text: "（1 句话总结这盘棋教会的道理）"
sectionsEn:
  - label: "1. How Tight Was It"
    text: "(1 sentence on the dangerous position)"
  - label: "2. The Winning Move"
    text: "(1 sentence on the decisive move or rule)"
  - label: "3. Key Takeaway"
    text: "(1 sentence on the lesson learned)"
---
```

---

## 模板 C：军事与双语神话卡片（`tactics-lore`）

```yaml
---
order: 11
size: "2x1"
category: "tactics-lore"
template: "C"
artwork: "heracles-myth"
date: "2026-12-21"
badgeZh: "战术与神话"
badgeEn: "Tactics & Lore"
titleZh: "[神话人物/军事装备]：为什么它能成为传奇？"
titleEn: "[Hero or Tech]: Why Did It Become a Legend?"
hookZh: "1 句话钩子：抛出一句酷炫的反常识观点。"
hookEn: "One-line hook with a cool insight."
englishSpark: "Write 1-2 natural English sentences here."
coolTranslation: "用有气势的中文把它演绎出来。"
sectionsZh:
  - label: "指挥官点评"
    text: "（1 句话说说你觉得它最厉害的地方）"
sectionsEn:
  - label: "Commander's Note"
    text: "(1 sentence on why it stands out)"
---
```

---

## 模板 D：走出屏幕挑战卡（`step-out`）

```yaml
---
order: 12
size: "2x2"
category: "step-out"
template: "D"
artwork: "recon-map"
questCode: "QUEST #02"
date: "2026-12-22"
badgeZh: "行动召集令"
badgeEn: "Step Out"
titleZh: "QUEST #02：[动作 + 目标]"
titleEn: "QUEST #02: [Action + Real-World Target]"
hookZh: "1 句话发出热血号召！"
hookEn: "One-line call to action!"
rulesZh:
  - "不能看手机或平板"
  - "必须完成……"
  - "拍下或记录……"
rulesEn:
  - "No phone or tablet screens"
  - "Complete..."
  - "Sketch or capture..."
rewardZh: "获得“现实探索者”勋章 + 能量满格！"
rewardEn: "Earn the Real-World Explorer badge + full energy!"
---
```
