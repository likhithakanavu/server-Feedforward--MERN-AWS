const mongoose = require("mongoose");
const { Schema } = mongoose;

const feedSchema = new Schema(

    {
        o_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "order"
        },
        p_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "package"
        },
        d_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "donar"
        },
        orph_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "donar"
        },
      
        feedback: {
            type: String,
          
        },
        subject: {
            type: String,
          
        },
        status:{
            type: String,
            default:"active",
        },
        date: {
            type: String,
            default: Date.now,
        }

    }

);
module.exports = mongoose.model("feedback", feedSchema);