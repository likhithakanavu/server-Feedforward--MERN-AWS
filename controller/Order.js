const orderSchema = require('../Model/Order');
const paymentSchema = require('../Model/Payment')

const Insert = async (req, res) => {
    try {
        const uid = req.donar;
        const { orphanageId, numPeople, totalAmount, productId, date, mealType } = req.body;

        console.log(req.body , "body")
    
        // Save order
        const order_data = new orderSchema({  d_id: uid , orph_id:orphanageId, no_of_server:numPeople, price:totalAmount,p_id:productId, date:date, mealType:mealType });
 // Save order
 const payment_data = new paymentSchema({  d_id: uid , orph_id:orphanageId, price:totalAmount,p_id:productId,o_id:order_data, });

        
        const savedata = await order_data.save();
        const savedatap = await payment_data.save();

        console.log("Insertion Successful");
        res.send({ success: true, order_data: savedata, payment: savedatap});

    } catch (error) {
        console.error("Error inserting data:", error);
        res.status(500).json({ success: false, message: "Internal server error" });
    }
}


const Get = async(req,res)=>{
    try {
        let uid = req.donar
        const data = await orderSchema.find({d_id:uid})  .populate('d_id')  // Populate the d_id field
        .populate('p_id')  // Populate the p_id field
        .populate('orph_id');  // Populate the orph_id field

        console.log(data);
        res.json(data)
    } catch (error) {

        console.error("Some error Occured"+error);
        res.status(500).json("Some internal error!!!")
        
    }
}

const View = async (req, res) => {
    try {
        const data = await orderSchema.find()
            .populate('d_id')  // Populate the d_id field
            .populate('p_id')  // Populate the p_id field
            .populate('orph_id');  // Populate the orph_id field

        console.log(data);
        res.json(data);
    } catch (error) {
        console.error("Some error occurred: " + error);
        res.status(500).json("Some internal error!!!");
    }
};


const DonationC = async (req, res) => {
    try {

        orph_id = req.donar

        const data = await orderSchema.find({orph_id:orph_id, status:"Paid"})
            .populate('d_id')  // Populate the d_id field
            .populate('p_id')  // Populate the p_id field
            .populate('orph_id');  // Populate the orph_id field
        console.log(data);
        res.json(data);
    } catch (error) {
        console.error("Some error occurred: " + error);
        res.status(500).json("Some internal error!!!");
    }
};

const DonationH = async (req, res) => {
    try {

        orph_id = req.donar

        const data = await orderSchema.find({orph_id:orph_id,status:"Done"})
            .populate('d_id')  // Populate the d_id field
            .populate('p_id')  // Populate the p_id field
            .populate('orph_id');  // Populate the orph_id field
        console.log(data);
        res.json(data);
    } catch (error) {
        console.error("Some error occurred: " + error);
        res.status(500).json("Some internal error!!!");
    }
};




const PayGet = async (req, res) => {
    try {
        const data = await paymentSchema.find()
            .populate('d_id') // Populate the d_id field
            .populate('orph_id') // Populate the orph_id field
            .populate('p_id')  // Populate the p_id field
            .populate('o_id');  
          

        console.log(data);
        res.json(data);
    } catch (error) {
        console.error("Some error occurred: " + error);
        res.status(500).json("Some internal error!!!");
    }
};


const Check = async (req, res) => {
    try {
        const { orphanageId, date, mealType } = req.query;

        // Convert date string to Date object
        const formattedDate = new Date(date);

        // Find orders matching the specified orphanage, date, and meal type
        const existingOrder = await orderSchema.findOne({
            orph_id: orphanageId,
            date: formattedDate.toISOString().split('T')[0], // Match only the date part
            mealType: mealType
        });

        if (existingOrder) {
            return res.json({
                success: false,
                message: "An order already exists for the selected orphanage, date, and meal type."
            });
        }

        res.json({
            success: true,
            message: "No existing order found for the selected orphanage, date, and meal type."
        });
    } catch (error) {
        console.error("Some error occurred: " + error);
        res.status(500).json({ success: false, message: "Some internal error!!!" });
    }
};

const Delete  = async(req,res)=>{

    try {

        let data  = await orderSchema.findById(req.params.id);
        if(!data){
            console.log("Data not found with this ID");
            return res.status(404).send("Data does not exists with this ID!")
        }else{
            data = await orderSchema.findByIdAndDelete(req.params.id);
            console.log("Data deleted successfully...");
            res.json({"Success":true, "Deleted Data":data})
        }
        
    } catch (error) {

        console.error("Some error Occured"+error);
        res.status(500).json("Some internal error!!!")
        
    }

}


const Update = async (req, res)=>{

    try {
    let id = req.params.id;
   
    let Statusdata = await orderSchema.findById(id);
  
    if(!Statusdata){
        return res.json({ success: false, message: "Data is not found" })
    }
    let action = req.body.action;
    if (action === "Accept") {
        status = action ;
    } else if (action === "Reject") {
        status = action ;
    } else if (action === "Delivered") {
        status = action ;
    }else {
        return res.json({ success: false, message: "Invalid action" });
    }
   
    let newData = {}
    if(status){newData.status = status}

    let updatestatus = await orderSchema.findByIdAndUpdate(id,  { $set: newData }, { new: true })
    res.json({ success: true, updatestatus })
   
    
    } catch (error) {
        res.json({ success: false, message: "Internal server error!!!" })
        console.log(error)
        
    }

}

const Updatep = async (req, res) => {
    try {
        let id = req.params.id;
        
        // Find order and payment by id
        let Statusdata = await orderSchema.findById(id);
        let Statusdatap = await paymentSchema.findOne({ o_id: id });
        
        // Check if both records exist
        if (!Statusdata || !Statusdatap) {
            return res.json({ success: false, message: "Data not found" });
        }

        // Define the action and status
        let action = "Paid";
        let status = action === "Paid" ? "Paid" : null;
        
        if (!status) {
            return res.json({ success: false, message: "Invalid action" });
        }

        // New data to update
        let newData = { status };

        // Update the order and payment status
        let updatestatus = await orderSchema.findByIdAndUpdate(id, { $set: newData }, { new: true });
        let updatestatusp = await paymentSchema.findOneAndUpdate({ o_id: id }, { $set: newData }, { new: true });

        // Respond with success
        res.json({ success: true, updatestatus, updatestatusp });
    } catch (error) {
        res.json({ success: false, message: "Internal server error!!!" });
        console.error(error);
    }
};



const UpDone = async (req, res)=>{

    try {
    let id = req.params.id;
   
    let Statusdata = await orderSchema.findById(id);
   
  
    if(!Statusdata && !Statusdatap){
        return res.json({ success: false, message: "Data is not found" })
    }
    let action = req.body.action;
    if (action === "Done") {
        status = action ;
    } else {
        return res.json({ success: false, message: "Invalid action" });
    }
   
    let newData = {}
    if(status){newData.status = status}

    // **************************************************************

    let updatestatus = await orderSchema.findByIdAndUpdate(id,  { $set: newData }, { new: true })
    
    res.json({ success: true, updatestatus })
   
    
    } catch (error) {
        res.json({ success: false, message: "Internal server error!!!" })
        console.log(error)
        
    }

}


module.exports = { Insert,View, Delete, Update,Get, Check,Updatep,PayGet,DonationC,DonationH ,UpDone }