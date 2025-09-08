const mongoose = require("mongoose");
const {Schema} = mongoose;

const packagesSchema = new Schema(

    {
        name: {
            type: String,
            required: true,
        },

        image:{
            type:String,
            required:true,
        },
   
      amount:{
        type:String,
      },
     
      description:{
        type:String,
      },
     
      data:{

            type: String,
            default: Date.now,

        },
      status:{
            type:String,
            default: "active",
        }
    }

);
module.exports = mongoose.model("package",packagesSchema);