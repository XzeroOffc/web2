const express = require("express");
const fs = require("fs");
const multer = require("multer");
const app = express();
const upload = multer({ dest:"uploads/" });

app.use(express.static("public"));
app.use(express.json());

app.get("/products", (req,res)=>{
  res.json(JSON.parse(fs.readFileSync("products.json")));
});

app.post("/order", upload.single("proof"), (req,res)=>{
  const orders = JSON.parse(fs.readFileSync("orders.json"));
  const id = Date.now();

  orders.push({
    id,
    name:req.body.name,
    username:req.body.username,
    product:req.body.product,
    status:"pending"
  });

  fs.writeFileSync("orders.json", JSON.stringify(orders,null,2));

  res.json({ success:true, id });
});

app.listen(3000,()=>console.log("Server ON"));