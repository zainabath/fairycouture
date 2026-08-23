require("dotenv").config();

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const User = require("./models/User");
const Order = require("./models/Order");
const Product = require("./models/Product");

const app = express();

app.use(cors());
app.use(express.json({ limit: "10mb" }));

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI, {
    serverSelectionTimeoutMS: 10000
})
.then(() => {
    console.log("MongoDB Connected ✅");
})
.catch((err) => {
    console.log("========== ERROR ==========");
    console.log(err);
    console.log("===========================");
});
// Home
app.get("/", (req, res) => {
    res.send("Fairy Couture Backend Running 🚀");
});

// Get Products (optionally filter by category e.g. /products?category=Accessories)
app.get("/products", async (req, res) => {

    try {

        const filter = {};

        if (req.query.category) {
            filter.category = req.query.category;
        }

        const products = await Product.find(filter).sort({ createdAt: -1 });

        res.json(products);

    }

    catch (error) {

        console.log(error);
        res.status(500).json({ message: "Failed To Load Products" });

    }

});

// Get Distinct Categories (for building the collections page)
app.get("/products/categories", async (req, res) => {

    try {

        const categories = await Product.distinct("category");
        res.json(categories);

    }

    catch (error) {

        console.log(error);
        res.status(500).json({ message: "Failed To Load Categories" });

    }

});

// Add Product (used by Admin "Add Product" form)
app.post("/products", async (req, res) => {

    try {

        const product = new Product(req.body);
        await product.save();
        res.json(product);

    }

    catch (error) {

        console.log(error);
        res.status(500).json({ message: "Failed To Add Product" });

    }

});

// Update Product (edit price / stock / details from Admin)
app.put("/products/:id", async (req, res) => {

    try {

        const product = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.json(product);

    }

    catch (error) {

        console.log(error);
        res.status(500).json({ message: "Failed To Update Product" });

    }

});

// Delete Product (from Admin)
app.delete("/products/:id", async (req, res) => {

    try {

        await Product.findByIdAndDelete(req.params.id);
        res.send("Product Deleted ✅");

    }

    catch (error) {

        console.log(error);
        res.status(500).json({ message: "Failed To Delete Product" });

    }

});

// Signup
app.post("/signup", async (req, res) => {

    try {

        const existingUser = await User.findOne({
            email: req.body.email
        });

        if(existingUser){

            return res.send("Email Already Exists ❌");

        }

        const user = new User(req.body);

        await user.save();

        res.send("Signup Successful ✅");

    }

    catch(error){

        console.log(error);

        res.send("Signup Failed ❌");

    }

});

// Login
app.post("/login", async (req, res) => {

    try{

        const user = await User.findOne({

            email:req.body.email,
            password:req.body.password

        });

        if(user){

            res.send("Login Successful ✅");

        }

        else{

            res.send("Invalid Email or Password ❌");

        }

    }

    catch(error){

        console.log(error);

        res.send("Login Failed ❌");

    }

});

// Reset Password (verified by matching email + phone on file)
app.put("/reset-password", async (req, res) => {

    try{

        const user = await User.findOne({

            email: req.body.email,
            phone: req.body.phone

        });

        if(!user){

            return res.send("No Account Found With That Email And Phone ❌");

        }

        user.password = req.body.newPassword;
        await user.save();

        res.send("Password Reset Successful ✅");

    }

    catch(error){

        console.log(error);

        res.send("Password Reset Failed ❌");

    }

});

// View Users
app.get("/users", async (req,res)=>{

    const users = await User.find();

    res.json(users);

});

// Place Order
app.post("/order", async (req,res)=>{

    try{

        const order = new Order({

            email:req.body.email,

            name:req.body.name,

            phone:req.body.phone,

            address:req.body.address,

            city:req.body.city,

            pincode:req.body.pincode,

            paymentMethod:req.body.paymentMethod

        });

        await order.save();

        res.send("Order Placed Successfully ✅");

    }

    catch(error){

        console.log(error);

        res.send("Order Failed ❌");

    }

});

// Get Orders
app.get("/orders", async (req,res)=>{

    const orders = await Order.find().sort({date:-1});

    res.json(orders);

});

// Update Order Status (Admin uses this while manually sourcing/ordering from supplier)
app.put("/orders/:id/status", async (req, res) => {

    try {

        const order = await Order.findByIdAndUpdate(
            req.params.id,
            { status: req.body.status },
            { new: true }
        );

        res.json(order);

    }

    catch (error) {

        console.log(error);
        res.status(500).json({ message: "Failed To Update Order Status" });

    }

});

// Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Server Running On Port", PORT);
});