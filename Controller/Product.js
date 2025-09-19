const fs = require("fs");
// const index = fs.readFileSync("index.html", "utf-8");
// const data = JSON.parse(fs.readFileSync("data.json", "utf-8"));
// const product = data.products;
const model=require('../Model/Product');
const { default: mongoose } = require("mongoose");
const Product=model.Product
exports.CreateProduct = async (req, res) => {
  const product = new Product(req.body);
  // product.title = "Redmi Note 14 plus";
  // product.price = 123499;
  // product.rating = 5.9;
  const doc=await product.save()
  console.log(doc)
  res.status(201).json(doc);
};
exports.ReadProduct = async (req, res) => {
  const products=await Product.find();
  res.json(products)
  console.log(products);
};
exports.ReadProductWithID = async (req, res) => {
  try {
    const productID = req.params.id;

    const product = await Product.findById(productID);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    return res.status(200).json(product);

  } catch (error) {
    return res.status(400).json({ message: "Invalid ID format", error: error.message });
  }
};

exports.updateProduct = async(req, res) => {
  const productID = req.params.id;
  try{
    const document=await Product.findOneAndReplace({_id:productID},req.body,{new:true})
    res.status(200).json(document);
  }
  catch(error){
    res.status(404).json(error);
  }
};
 exports.patchProduct = async(req, res) => {
  const productID = req.params.id;
  try{
    const document=await Product.findOneAndUpdate({_id:productID},req.body,{new:true})
    res.status(200).json(document);
  }
  catch(error){
    res.status(404).json(error);
  }
};
exports.DeleteProduct =async (req, res) => {
  const productID = req.params.id;
  try{
    const document=await Product.findOneAndDelete({_id:productID},{new:true})
    res.status(200).json(document);
  }
  catch(error){
    res.status(404).json(error);
  }
};
