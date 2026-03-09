const Subscription = require("../models/Subscription.model");
const User = require("../models/User.model");
const {
createCustomer,
createSubscription
} = require("../services/subscription.service");

const plans = {
micro:{price:25000,planCode:process.env.PAYSTACK_MICRO_PLAN},
small:{price:50000,planCode:process.env.PAYSTACK_SMALL_PLAN},
medium:{price:100000,planCode:process.env.PAYSTACK_MEDIUM_PLAN}
};

exports.subscribe = async(req,res)=>{

try{

const {plan} = req.body;

const user = await User.findById(req.user.id);

const customerCode = await createCustomer(user.email);

const subscriptionCode = await createSubscription(
customerCode,
plans[plan].planCode
);

const subscription = await Subscription.create({

user:user._id,

plan,

amount:plans[plan].price,

paystackCustomer:customerCode,

paystackSubscription:subscriptionCode,

startDate:new Date()

});

res.json(subscription);

}catch(error){

res.status(500).json({message:error.message});

}

};