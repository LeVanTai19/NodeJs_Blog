// cú pháp tạo server với Express.js
const express = require('express');
const app = express();
const port = 3000;

app.get('/Home', (req, res) => {
  res.send('Hello, World!');
});

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});