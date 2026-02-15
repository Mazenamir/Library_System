const mongoose = require('mongoose');

const AuthorSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim : true, 
    minlengh: 2
  }
}, {timestamps: true});

module.exports = mongoose.model('Author', AuthorSchema);
