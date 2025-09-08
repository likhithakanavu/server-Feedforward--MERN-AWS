const feedSchema = require('../Model/feedback');
const packagesSchema = require('../Model/Packages');
const orderSchema = require('../Model/Order')

const Insert = async (req, res) => {
    try {
        const { orderId, subject, message } = req.body;
        console.log(req.user, "jjjjj");

        // Find the order data using the order ID
        const orderdata = await orderSchema.findById(orderId);
        if (!orderdata) {
            return res.status(404).json({ error: "Order not found" });
        }

        const d_id = orderdata.d_id;
        const orph_id = req.donar;
        const p_id = orderdata.p_id;
        console.log(d_id, "ggh");

        // Create new feedback entry
        const data = new feedSchema({
            d_id: d_id,
            orph_id: orph_id,
            p_id: p_id,
            subject: subject,
            feedback: message,
            o_id: orderId
        });

        const savedata = await data.save();
        console.log("Insertion Successful");
        const success = "success";
        res.send({ "Insertion Success": true, data: savedata, success: success });

    } catch (error) {
        console.error("Some error Occurred: " + error);
        res.status(500).json({ error: "Some internal error!!!" });
    }
}



const View = async(req,res)=>{
    try {
        
        const data = await feedSchema
            .find()
            .populate('d_id') // Populate the u_id field
            .populate('orph_id');
        console.log(data);
        res.json(data)
    } catch (error) {

        console.error("Some error Occured"+error);
        res.status(500).json("Some internal error!!!")
        
    }
}


const Delete  = async(req,res)=>{

    try {

        let data  = await feedSchema.findById(req.params.id);
        if(!data){
            console.log("Data not found with this ID");
            return res.status(404).send("Data does not exists with this ID!")
        }else{
            data = await feedSchema.findByIdAndDelete(req.params.id);
            console.log("Data deleted successfully...");
            res.json({"Success":true, "Deleted Data":data})
        }
        
    } catch (error) {

        console.error("Some error Occured"+error);
        res.status(500).json("Some internal error!!!")
        
    }

}

module.exports = {Insert, View, Delete}