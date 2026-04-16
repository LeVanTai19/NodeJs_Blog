const newsRouter = require('./news');
const siteRouter = require('./site');
const courseRouter = require('./course');
const meRouter = require('./me');

function route(app) {

    app.use('/news', newsRouter); // Sử dụng newsRouter cho các route bắt đầu bằng /news

    app.use('/me', meRouter); // Sử dụng meRouter cho các route bắt đầu bằng /me

    app.use('/courses', courseRouter); // Sử dụng courseRouter cho các route bắt đầu bằng /courses


    app.use('/', siteRouter);
}

module.exports = route;