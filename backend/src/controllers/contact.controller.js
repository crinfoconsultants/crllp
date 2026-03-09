const Contact = require("../models/Contact.model");
const resend = require("../config/resend");

exports.submitContact = async (req,res)=>{

try{

const { name,email,phone,subject,message } = req.body;

const contact = await Contact.create({
name,
email,
phone,
subject,
message
});

await resend.emails.send({
from:"CR Advocates <noreply@cradvocates.com>",
to:"info@cradvocatesllp.com",
subject:`New Contact: ${subject}`,
html:`
<h3>New Website Inquiry</h3>
<p><b>Name:</b> ${name}</p>
<p><b>Email:</b> ${email}</p>
<p><b>Phone:</b> ${phone}</p>
<p><b>Message:</b></p>
<p>${message}</p>
`
});

res.json({
message:"Message sent successfully"
});

}catch(error){

res.status(500).json({
message:error.message
});

}

};