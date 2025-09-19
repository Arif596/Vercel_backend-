const express=require('express');
const UserController = require("../Controller/User");
const router = express.Router();
router
  .post("/", UserController.CreateUser)
  .get("/", UserController.ReadUser)
  .get("/:id", UserController.ReadUserWithID)
  .put("/:id", UserController.updateUser)
  .delete("/:id", UserController.DeleteUser)
  .patch("/:id", UserController.patchUser);

  exports.router=router;