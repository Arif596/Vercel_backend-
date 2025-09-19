const fs = require("fs");
const index = fs.readFileSync("index.html", "utf-8");
const data = JSON.parse(fs.readFileSync("data.json", "utf-8"));
const user = data.user;
exports.CreateUser=(req, res) => {
  console.log(req.body);
  user.push(req.body);
  res.json(req.body);
}
exports.ReadUser=(req, res) => {
  res.json(user);
  console.log(user);
}
exports.ReadUserWithID=(req, res) => {
  const UserID = +req.params.id;
  const singleUser = user.find((p) => p.id === UserID);
  res.json(singleUser);
  console.log(singleUser);
}
exports.updateUser=(req, res) => {
  const UserID = +req.params.id;
  const singleUserIndex = user.findIndex((p) => p.id === UserID);
  user.splice(singleUserIndex,1,{...req.body,id:UserID})
  res.status(201).json();
 
}
exports.patchUser=(req, res) => {
  const UserID = +req.params.id;
  const singleUserIndex = user.findIndex((p) => p.id === UserID);
  const oldUser=user[singleUserIndex];
  user.splice(singleUserIndex,1,{oldProduct: oldUser,...req.body,id:UserID})
  res.status(201).json();
  
}
exports.DeleteUser= (req, res) => {
  const UserID = +req.params.id;
  const singleUserIndex = user.findIndex((p) => p.id === UserID);
  const oldUser=user[singleUserIndex];
  user.splice(singleUserIndex,1)
  res.status(201).json(oldUser);
 
}
