const axios = require("axios");

const paystack = axios.create({
baseURL:"https://api.paystack.co",
headers:{
Authorization:`Bearer ${process.env.PAYSTACK_SECRET_KEY}`
}
});

exports.createCustomer = async(email)=>{

const res = await paystack.post("/customer",{
email
});

return res.data.data.customer_code;

};

exports.createSubscription = async(customer,planCode)=>{

const res = await paystack.post("/subscription",{
customer,
plan:planCode
});

return res.data.data.subscription_code;

};