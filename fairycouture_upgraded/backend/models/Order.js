const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({

    email:{

        type:String,

        required:true

    },

    name:{

        type:String,

        required:true

    },

    phone:{

        type:String,

        required:true

    },

    address:{

        type:String,

        required:true

    },

    city:{

        type:String,

        required:true

    },

    pincode:{

        type:String,

        required:true

    },

    paymentMethod:{

        type:String,

        required:true

    },

    status:{

        type:String,

        default:"Pending"

    },

    date:{

        type:Date,

        default:Date.now

    }

});

module.exports = mongoose.model("Order", orderSchema);
