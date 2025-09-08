const mongoose = require("mongoose");
const {Schema} = mongoose;

const paymentSchema = new Schema(

    {
     
        d_id:{
            type: mongoose.Schema.Types.ObjectId,
            ref:"donar"
        },
        p_id:{
            type: mongoose.Schema.Types.ObjectId,
            ref:"package"
        },
        o_id:{
         type: mongoose.Schema.Types.ObjectId,
            ref:"order"
      },
      orph_id:{
        type: mongoose.Schema.Types.ObjectId,
          ref:"donar"
    },
   
      price:{
        type:String,
      },
        defdate:{
            type: String,
            default: Date.now,
        },
        status:{
            type:String,
            default:"Paid",
        },
    
    }

);
module.exports = mongoose.model("payment",paymentSchema);