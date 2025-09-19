// //  "/product":
// //       res.setHeader("Content-Type", "text/html");
// //       const modifiedIndex = index
// //         .replace("**title**", product.title)
// //         .replace("**Description**", product.description)
// //         .replace("**Price**", product.price)
// //         .replace("**discount**", product.discountPercentage)
// //         .replace("**thumnail**", product.images);
// //       res.end(modifiedIndex);
// //       break;
// const server = http.createServer((req, res) => {
//   console.log(res.url);
//  if (req.url.startsWith("/product")) {
//   const id = req.url.split("/")[2];
//   const pd = product.find((p) => p.id == +id);

//   if (pd) {
//     res.setHeader("Content-Type", "text/html");

//     const modifiedIndex = index
//       .replace("**title**", pd.title)
//       .replace("**Description**", pd.description)
//       .replace("**Price**", pd.price.toString())
//       .replace("**discount**", pd.discountPercentage.toString())
//       .replace("**thumnail**", pd.thumbnail);

//     res.end(modifiedIndex);
//     return;
//   }
// }
//   switch (req.url) {
//     case "/":
//       res.setHeader("Content-Type", "text/html");
//       res.end(index);
//       break;
//     case "/api":
//       res.setHeader("Content-Type", "application/json");
//       res.end(JSON.stringify(data));
//       break;

//     default:
//       res.writeHead(404);
//       res.end();
//   }
// });
// // async function fileread() {
// //   try {
// //     const data = await fs.readFile("new.text", "utf-8");
// //     console.log(data);
// //   } catch (error) {
// //     console.log(error, "error in reading File");
// //   }
// // }
// // fileread();
//
// arifjamal0011_db_user
// mongodb+srv://arifjamal0011_db_user:<db_password>@cluster0.w43pkea.mongodb.net/
// server.listen(2000);

const morgan = require("morgan");
require("dotenv").config();
const express = require("express");
const ConnectDb = require("./Config/Db");
const cors=require('cors');
const app = express();
// Middleware should come first
app.use(express.json());
app.use(cors())
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));
// Routes
const ProductRouter = require("./Routes/ProductRoute");
const UserRouter = require("./Routes/User");
app.use("/products", ProductRouter.router);
app.use("/users", UserRouter.router);
const path=require('path')
// server.use(express.static(path.join(__dirname, "dist")));
// server.get("*", (req, res) => {
//   res.sendFile(path.resolve(__dirname, "dist", "index.html"));
// });
// Connect DB
ConnectDb();

const PORT = process.env.PORT || 2000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
