const mongoose = require("mongoose");
const {Schema} = mongoose;

const orderSchema = new Schema(

    {
      orph_id:{
          type: mongoose.Schema.Types.ObjectId,
            ref:"donar"
      },
        d_id:{
            type: mongoose.Schema.Types.ObjectId,
            ref:"donar"
        },
        p_id:{
            type: mongoose.Schema.Types.ObjectId,
            ref:"package"
        },
        no_of_server:{
        type:String,
      },
      date:{
        type:String,
      },
      price:{
        type:String,
      },
      mealType:{
        type:String,
      },
        defdate:{
            type: String,
            default: Date.now,
        },
        status:{
            type:String,
            default: "active",
        }
    }

);
module.exports = mongoose.model("order",orderSchema);