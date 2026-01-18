// server.js

const express = require('express'); // 导入Express框架
const path = require('path');       // Node.js 内置模块，用于处理路径
const app = express();
const port = 3000;

let counter = 0; // 初始化计数器变量

// 设置静态文件目录，这样客户端可以请求 index.html 等文件
app.use(express.static(path.join(__dirname, 'public')));

// 定义一个路由，当客户端访问 /get-count 时，返回当前计数器的值
app.get('/get-count', (req, res) => {
    console.log(`Counter requested. Current value: ${counter}`);
    // 设置响应头，告诉客户端这是一个JSON响应
    res.setHeader('Content-Type', 'application/json');
    // 返回包含计数值的JSON对象
    res.json({ count: counter });
});

// 定义一个路由，当客户端访问 /increment 时，增加计数器并返回新值
app.get('/increment', (req, res) => {
    counter++; // 增加计数器
    console.log(`Counter incremented. New value: ${counter}`);
    // 设置响应头
    res.setHeader('Content-Type', 'application/json');
    // 返回包含新计数值的JSON对象
    res.json({ count: counter });
});



/*to check whether update github repository*/
console.log("update!");
console.log("update!");
// 启动服务器监听指定端口
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}/`);
});