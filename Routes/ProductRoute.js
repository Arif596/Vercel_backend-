const express=require('express');
const ProductController = require("../Controller/Product");
const router = express.Router();
router
  .post("/", ProductController.CreateProduct)
  .get("/", ProductController.ReadProduct)
  .get("/:id", ProductController.ReadProductWithID)
  .put("/:id", ProductController.updateProduct)
  .delete("/:id", ProductController.DeleteProduct)
  .patch("/:id", ProductController.patchProduct);

  exports.router=router;