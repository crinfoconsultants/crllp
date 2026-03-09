const Team = require("../models/Team.model");

exports.getTeam = async(req,res)=>{

const team = await Team.find({active:true});

res.json(team);

};

exports.getAllTeam = async(req,res)=>{

const team = await Team.find();

res.json(team);

};

exports.createMember = async(req,res)=>{

const member = await Team.create({

name:req.body.name,
position:req.body.position,
bio:req.body.bio,
email:req.body.email,
linkedin:req.body.linkedin,
photo:req.file?.path

});

res.json(member);

};

exports.deleteMember = async(req,res)=>{

await Team.findByIdAndDelete(req.params.id);

res.json({message:"Member deleted"});

};