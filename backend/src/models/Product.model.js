const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({

title:{
type:String,
required:true
},

description:String,

category:{
type:String,
enum:[
"affidavits",
"contracts",
"business",
"intellectual_property",
"employment",
"succession",
"property",
"service"
]
},

price:{
type:Number,
required:true
},

coverImage:String,

fileUrl:String,

previewUrl:String,

active:{
type:Boolean,
default:true
}

},{timestamps:true});

module.exports = mongoose.model("Product",productSchema);