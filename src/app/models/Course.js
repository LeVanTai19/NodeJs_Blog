const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const slug = require('mongoose-slug-updater');
const mongooseDelete = require('mongoose-delete');


const Course = new Schema({

    name: { type: String, maxlength: 255, required: true },
    description: { type: String,maxlength: 400, required: true },
    image: { type: String, required: true },
    videoId: { type: String, required: true },
    level: { type: String, required: true },
    slug: { type: String, slug: 'name', unique: true },

}, {
    timestamps: true,
});


// ---- Area: Add plugins ----
mongoose.plugin(slug);
Course.plugin(slug);


Course.plugin(mongooseDelete, {
    deletedAt: true, // add deletedAt field
    overrideMethods: 'all',
});

module.exports = mongoose.model('Course', Course); 