// cú pháp tạo server với Express.js
const path = require('path');
const express = require('express');

const morgan = require('morgan');
const methodOverride = require('method-override');
const {engine} = require('express-handlebars');

const sortMiddleware = require('./app/middlewares/SortMiddleware');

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

// ---- Middlewware tự tạo ra -----
app.use(sortMiddleware); // Middleware để xử lý sắp xếp dữ liệu dựa trên query parameter _sort

// Cấu hình Handlebars làm Template engine
app.engine('hbs', engine({
  extname: '.hbs', // Đặt đuôi file template handlebars ngắn gọn là .hbs
  helpers: {
    sum: (a, b) => a + b, 

    sortable: (field, sort) => {

      // Kiểm tra: Cột đang render có trùng với cột đang sort trên URL không?
      // Nếu trùng -> Lấy type trên URL. Nếu không trùng -> Trả về 'default'
       const sortType = field === sort.column ? sort.type : 'default'; 
      
      // Định nghĩa các biểu tượng và kiểu sắp xếp tương ứng
      const icons = {
        default: 'bi bi-arrow-down-up',
        asc: 'bi bi-arrow-up',
        desc: 'bi bi-arrow-down',
      }

      // Định nghĩa hành động tiếp theo dựa trên kiểu sắp xếp hiện tại 
      // (vd: nếu trên url hiện tại type đang là desc, thì lần click tiếp theo type sẽ thành asc)
      const types = {
        default: 'desc',
        asc: 'desc',
        desc: 'asc',
      }

      const icon = icons[sortType]
      const type = types[sortType]

      // Thẻ a đại diện cho type ở tương lai - khi  click vào icon hiện tại thì url sẽ này được cập nhật lên 
      // thẻ i chứa icon đại diện cho icon ở view hiện tại
      return `<a href="?_sort&column=${field}&type=${type}">
                <i class="${icon}"></i>
              </a>`

    }
  }
}));
app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'resources','views'));

route(app); // Gọi hàm route và truyền app vào để thiết lập các route


app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});