const mongoose = require("mongoose");
const {Schema} = mongoose;

const orphanageSchema = new Schema(

    {
        name: {
            type: String,
            required: true,
        },
        phone: {
            type: String,
            required: true,
        },
        email: {
            type: String,
            required: true,
        },
        password: {
            type: String,
            required: true,
        },
        address: {
            type: String,
            required: true,
        },
        status:{
            type:String,
        },
        data:{
            type:String,
            default: Date.now,
        },
      

    }

);
module.exports = mongoose.model("orphanage",orphanageSchema);