const mongoose = require("mongoose");
const { Schema } = mongoose;
// Schema
const ProductsSchema = new Schema({
  title:{type:String,required:true,unique:true},
  description:{type:String,required:true},
  category: {type:String,required:true},
  price: {type:Number,min:[0,'Wrong Price'],required:true},
  discountPercentage: {
    type: Number,
    min: [0, "wrong Discount"],
    max: [30, "Wrong Max Discount"],
  },
  rating: { type: Number, min: [0, "Rating Wrong"], max: [6, "Rating Wrong"],default:0 },
  images: [String],
  thumbnail: String,
  brand: String,

  // title: String,
  // author: String,
  // body: String,
  // comments: [{ body: String, date: Date }],
  // date: { type: Date, default: Date.now },
  // hidden: Boolean,
  // meta: {
  //   votes: Number,
  //   favs: Number
  // }
});
exports.Product = mongoose.model("Product", ProductsSchema);
