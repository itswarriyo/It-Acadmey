const mongoose = require("mongoose");

const enquerySchema = new mongoose.Schema({
  name: {
    type: String,
    
    trim: true
  },

  email: {
    type: String,
    required:true,
    trim: true,
    lowercase: true
  },

  pass1: {
    type: String,
    
    trim: true
  },

  pass2: {
    type: String,
    
    trim: true
  },

  country: {
    type: String,
    trim: true
  },

  otp: {
    type: String,
    
    trim: true
  }

}, {
  timestamps: true
});

module.exports = mongoose.model("It-Response", enquerySchema);