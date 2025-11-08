const express = require('express')
const cors = require('cors')
const contactsRouter = require('./routes/contacts')

const app = express()
const PORT = 3000

// 关键中间件（必须在路由前注册）
app.use(cors()) // 允许所有跨域请求（开发环境安全）
app.use(express.json()) // 解析JSON请求体（必须有，否则无法获取req.body）

// 注册路由
app.use('/contacts', contactsRouter)

// 启动服务
app.listen(PORT, () => {
  console.log(`🚀 后端服务已启动：http://localhost:${PORT}`)
  console.log('测试接口：POST http://localhost:3000/contacts (添加联系人)')
})