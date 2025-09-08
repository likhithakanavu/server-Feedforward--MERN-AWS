

const donarSchema = require('../Model/Donar');
const orderSchema = require('../Model/Order');

const Count = async (req, res) => {
    try {
        // Get today's date in YYYY-MM-DD format
        const today = new Date();
        const todayStr = today.toISOString().split('T')[0];
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);
        const tomorrowStr = tomorrow.toISOString().split('T')[0];
    
        // Count documents
        const totaldonar = await donarSchema.countDocuments({ role: "Donar" });
        const totalorph = await donarSchema.countDocuments({ role: "Orphanage" });
        const TotaltodayOrder = await orderSchema.countDocuments({
          date: { $gte: todayStr, $lt: tomorrowStr }
        });
        const TotalOrder = await orderSchema.countDocuments();
    
        res.json({
          success: true,
          Donar: totaldonar,
          Orphanage: totalorph,
          todayOrder: TotaltodayOrder,
          TotalOrder: TotalOrder,
        });
    
      } catch (err) {
        console.log("Error occurred" + err);
        res.json({ error: err });
      }
};


const Order = async (req, res) => {
    try {
      // Get today's date in YYYY-MM-DD format
      const today = new Date();
      const todayStr = today.toISOString().split('T')[0];
  
      // Find orders with date equal to today's date and populate fields
      const data = await orderSchema
        .find({
          date: todayStr
        })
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


const Counts = async(req, res)=>{ 

    try {

        const sid = req.super

       ;
        const totalFeed = await orderSchema.countDocuments();
       
        res.json({
          
            success: true,
        
            Feed: totalFeed,
        })
        
    } catch (err) {
        console.log("Error occurred" + err);
        res.json({ error: err });
    }
}

module.exports = {Count, Counts, Order}
