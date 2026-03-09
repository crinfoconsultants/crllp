const mongoose = require("mongoose");

const blogSchema = new mongoose.Schema(
{
title:{
type:String,
required:true
},

slug:{
type:String,
unique:true
},

excerpt:String,

content:{
type:String,
required:true
},

coverImage:String,

author:{
type:mongoose.Schema.Types.ObjectId,
ref:"User"
},

tags:[String],

status:{
type:String,
enum:["draft","published"],
default:"draft"
}

},
{timestamps:true}
);

module.exports = mongoose.model("Blog",blogSchema);