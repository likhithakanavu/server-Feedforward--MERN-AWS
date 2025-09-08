const mongoose = require("mongoose");
const {Schema} = mongoose;

const donarSchema = new Schema(
    {

        name: {
            type: String,
            required: true,
        },

        phone: {
            type:String,
           
        },

        email:{
            type: String,
           
        },
        password: {
            type: String,
           
        },
        address: {
            type:String,
        },
        role:{
            type:String,
        },
        status:{
            type:String,
        },
        num:{
            type:String,
        },
        about:{
            type:String,
        },
        image:{
            type:String,
        },
        data:{
            type:String,
            default: Date.now,
        }
      

    }
)

module.exports = mongoose.model("donar", donarSchema );
