const mongoose = require("mongoose");

const teamSchema = new mongoose.Schema(
{
name:{
type:String,
required:true
},

position:String,

bio:String,

photo:String,

email:String,

linkedin:String,

active:{
type:Boolean,
default:true
}

},
{timestamps:true}
);

module.exports = mongoose.model("Team",teamSchema);