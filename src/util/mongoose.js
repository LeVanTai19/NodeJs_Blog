//file giải quyết việc chuyển đổi Mongoose document 
// thành plain JavaScript object để có thể sử dụng trong view engine như Handlebars

module.exports = {
    mutipleMongooseToObject: function (mongooseArrays) {
        return mongooseArrays.map(mongoose => mongoose.toObject());
    },

    mongooseToObject: function (mongoose) {
        return mongoose ? mongoose.toObject() : mongoose;
    }
};
