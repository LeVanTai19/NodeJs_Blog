// cú pháp tạo server với Express.js
const path = require('path');
const express = require('express');
const morgan = require('morgan');
const {engine} = require('express-handlebars');
const app = express();
const port = 3000;

// cho trình duyệt truy cập thư mục public chứa các file tĩnh như CSS, JS, hình ảnh
app.use(express.static(path.join(__dirname, 'public'))); 

// Sử dụng morgan để log các yêu cầu HTTP
app.use(morgan('combined'));

// Cấu hình Handlebars làm Template engine
app.engine('hbs', engine({
  extname: '.hbs' // Đặt đuôi file template handlebars ngắn gọn là .hbs
}));
app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'resources/views'));

app.get('/', (req, res) => {
  res.render('home');
});

app.get('/news', (req, res) => {
  res.render('news');
});

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});