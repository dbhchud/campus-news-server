const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

// 导入路由
const newsRoutes = require('./routes/news');
const userRoutes = require('./routes/user');
const commentRoutes = require('./routes/comment');

const app = express();
const PORT = process.env.PORT || 3000;

// 中间件
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use('/uploads', express.static('uploads'));

// 路由
app.use('/api/news', newsRoutes);
app.use('/api/user', userRoutes);
app.use('/api/comment', commentRoutes);

// 根路径
app.get('/', (req, res) => {
  res.json({ message: '校园资讯小程序API服务运行中', version: '1.0.0' });
});

// 404处理
app.use((req, res) => {
  res.status(404).json({ code: 404, message: '接口不存在' });
});

// 错误处理
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ code: 500, message: '服务器内部错误' });
});

app.listen(PORT, () => {
  console.log(`✅ 服务器启动成功: http://localhost:${PORT}`);
});

// Vercel serverless 导出
module.exports = app;
