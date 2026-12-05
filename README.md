# Study Garden / 慢慢有序

一个面向考研备考的个人计划与复盘工具。当前版本包含每日任务打卡、近七日完成记录和本地浏览器存储。后续计划加入知识点复盘、智能复习提问与每日总结。

## 本地运行

需要 Node.js 20 或更高版本。克隆项目后，在项目目录运行：

```bash
npm start
```

打开 http://localhost:3000 。也可以直接用浏览器打开 `index.html` 使用不含 AI 的本地版本。

## AI 接口配置（可选）

后端预留 OpenAI-compatible Chat Completions 接口。复制 `.env.example` 为 `.env`，填写模型服务商提供的 API 地址、模型名和密钥，然后运行服务。密钥只由后端读取，切勿提交 `.env`。

```bash
# PowerShell 示例：当前终端临时设置
$env:AI_API_KEY = "你的密钥"
$env:AI_BASE_URL = "https://api.example.com/v1"
$env:AI_MODEL = "你的模型名称"
npm start
```

不要把密钥写进前端 HTML、截图或 GitHub 仓库。AI 请求仅发送用户主动提交的复盘文字。

## 项目方向

- 今日计划：任务新增、完成打卡、完成进度
- 日常回顾：实际完成、未完成原因、下一步
- 知识复盘：科目、章节、知识点、主动回忆、错因与疑问、下次复习时间
- AI 学习搭子：根据复盘记录提问、协助拆解计划、总结当天学习

## 开源

本项目采用 MIT License。欢迎提 Issue、建议和 Pull Request。个人学习记录保存在当前浏览器的 localStorage；清理浏览器数据会删除这些记录，当前版本没有云同步。
