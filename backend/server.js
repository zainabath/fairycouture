const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const User = require("./models/User");
const Order = require("./models/Order");
const products = require("./products");

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(
    "mongodb+srv://fairyadmin:fairy123@cluster0.frmeizq.mongodb.net/fairycouture?retryWrites=true&w=majority&appName=Cluster0",
    {
        serverSelectionTimeoutMS:10000
    }
)

.then(() => {
    console.log("MongoDB Connected ✅");
})

.catch((err)=>{

    console.log("========== ERROR ==========");

    console.log(err);

    console.log("===========================");

});

// Home
app.get("/", (req, res) => {
    res.send("Fairy Couture Backend Running 🚀");
});

// Products
app.get("/products", (req, res) => {
    res.json(products);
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

// Server
app.listen(3000, ()=>{

    console.log("Server Running On Port 3000");

});