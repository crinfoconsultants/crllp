const mongoose = require("mongoose");

const subscriptionSchema = new mongoose.Schema(
{
user:{
type:mongoose.Schema.Types.ObjectId,
ref:"User",
required:true
},

plan:{
type:String,
enum:["micro","small","medium"],
required:true
},

amount:Number,

paystackCustomer:String,

paystackSubscription:String,

status:{
type:String,
enum:["active","cancelled","expired"],
default:"active"
},

startDate:Date,

endDate:Date

},
{timestamps:true}
);

module.exports = mongoose.model("Subscription",subscriptionSchema);