module.exports = function sortMiddleware(req, res, next) {

    // Khởi tạo object res.locals._sort sẽ được sử dụng để lưu trữ thông tin về việc sắp xếp dữ liệu
    res.locals._sort = {
        enabled: false,  
        type: 'default',  
    }

    // Nếu có query _sort thì sẽ bật enabled thành true và 
    // gán type bằng giá trị của query type từ Url 
    // (Url có dạng: ?_sort&column=name&type=asc hoặc ?_sort&column=name&type=desc)
    // và gán column bằng giá trị của query column từ Url
    if (Object.hasOwn(req.query, '_sort')) {
        res.locals._sort.enabled = true;
        res.locals._sort.type = req.query.type;
        res.locals._sort.column = req.query.column;
    }

    next();
}