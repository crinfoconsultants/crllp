const Blog = require("../models/Blog.model");
const slugify = require("slugify");

exports.createBlog = async(req,res)=>{

try{

const blog = await Blog.create({

title:req.body.title,

slug:slugify(req.body.title,{lower:true}),

excerpt:req.body.excerpt,

content:req.body.content,

coverImage:req.file?.path,

author:req.user.id,

tags:req.body.tags

});

res.status(201).json(blog);

}catch(error){

res.status(500).json({message:error.message});

}

};

exports.getBlogs = async(req,res)=>{

const blogs = await Blog.find({status:"published"})
.sort({createdAt:-1})
.populate("author","fullName");

res.json(blogs);

};

exports.getBlog = async(req,res)=>{

const blog = await Blog.findOne({
slug:req.params.slug
}).populate("author","fullName");

res.json(blog);

};

exports.getAdminBlogs = async(req,res)=>{

const blogs = await Blog.find()
.sort({createdAt:-1});

res.json(blogs);

};

exports.updateBlog = async(req,res)=>{

const blog = await Blog.findByIdAndUpdate(
req.params.id,
req.body,
{new:true}
);

res.json(blog);

};

exports.deleteBlog = async(req,res)=>{

await Blog.findByIdAndDelete(req.params.id);

res.json({message:"Blog deleted"});

};