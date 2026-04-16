// cú pháp tạo server với Express.js
const path = require('path');
const express = require('express');
const morgan = require('morgan');
const methodOverride = require('method-override');
const {engine} = require('express-handlebars');

const app = express();
const port = 3000;

const route = require('./routes'); // Import module route từ file routes/index.js
const db = require('./config/db'); // Import module db từ file config/db/index.js

db.connect(); // Kết nối đến MongoDB

// cho trình duyệt truy cập thư mục public chứa các file tĩnh như CSS, JS, hình ảnh
app.use(express.static(path.join(__dirname, 'public'))); 

app.use(express.urlencoded()); // Middleware để phân tích dữ liệu từ form
app.use(express.json()); // Middleware để phân tích dữ liệu JSON từ client

// Sử dụng morgan để log các yêu cầu HTTP
app.use(morgan('combined'));

app.use(methodOverride('_method')); // Middleware để hỗ trợ HTTP PUT và DELETE thông qua query parameter _method

// Cấu hình Handlebars làm Template engine
app.engine('hbs', engine({
  extname: '.hbs', // Đặt đuôi file template handlebars ngắn gọn là .hbs
  helpers: {
    sum: (a, b) => a + b, 
  }
}));
app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'resources','views'));

route(app); // Gọi hàm route và truyền app vào để thiết lập các route


app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});