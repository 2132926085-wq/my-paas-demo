const express = require('express')
const app = express()

// 读取环境变量端口（PaaS平台需适配动态端口）
const PORT = process.env.PORT || 3000

// 首页路由，返回应用展示内容
app.get('/', (req, res) => {
  res.send(`
    PaaS平台测试演示应用这是一个运行在云端PaaS平台的简单Web应用当前系统时间：${new Date().toLocaleString()}技术栈：Node.js + Express
  `)
})

// 启动服务，监听指定端口
app.listen(PORT, () => {
  console.log(`服务已成功启动，访问地址：http://localhost:${PORT}`)
})