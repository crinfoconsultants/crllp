const Product = require("../models/Product.model");
const Payment = require("../models/Payment.model");

exports.createProduct = async (req,res)=>{

    try{
    
    const product = await Product.create({
    
    title:req.body.title,
    
    description:req.body.description,
    
    category:req.body.category,
    
    price:req.body.price,
    
    coverImage:req.files?.cover?.[0]?.path || null,
    
    fileUrl:req.files?.document?.[0]?.path || null,
    
    previewUrl:req.files?.preview?.[0]?.path || null
    
    });
    
    res.status(201).json(product);
    
    }catch(error){
    
    res.status(500).json({message:error.message});
    
    }
    
    };

exports.getProducts = async (req, res) => {
  const products = await Product.find({ active: true });
  res.json(products);
};

exports.getAllProducts = async (req, res) => {
  const products = await Product.find();
  res.json(products);
};

exports.updateProduct = async (req, res) => {
  const product = await Product.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  res.json(product);
};

exports.deleteProduct = async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json({ message: "Product deleted" });
};

exports.getProductCategories = async (req, res) => {
    const categories = await Product.distinct("category");
    res.json(categories);
    };

exports.getProductSearch = async (req, res) => {
    const { query } = req.query;
    const products = await Product.find({
        name: { $regex: query, $options: "i" },
        active: true,
    });
    res.json(products);
};

exports.downloadDocument = async (req, res) => {

  const { productId } = req.params;

  const payment = await Payment.findOne({
    user: req.user.id,
    purpose: { $regex: productId },
    status: "success"
  });

  if (!payment) {
    return res.status(403).json({
      message: "You must purchase this document first"
    });
  }

  const product = await Product.findById(productId);

  res.json({
    downloadUrl: product.fileUrl
  });

};