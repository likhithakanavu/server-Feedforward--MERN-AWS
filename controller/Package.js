const { json } = require('express');
const packagesSchema = require('../Model/Packages');


const Insert = async(req, res)=>{ 

    try {
        console.log(req.body,"hhhhhh")
        const { name,  amount,description  } = req.body;
    
        const image= req.file.filename

        const data  = await new packagesSchema({ name, amount, description,image });
        const savedata = await data.save();
        // console.log(savedata)
        console.log("Insertion Successfull");
        const success="success";
        res.send({"Insertion Success":true, data:savedata,  success: success});
        
    } catch (error) {

        console.error("Some error Occured"+error);
        res.status(500).json("Some internal error!!!")
        
    }

}


const View = async(req,res)=>{
    try {
     
        const data = await packagesSchema.find();
        console.log(data,"jj");
        res.json(data)
    } catch (error) {

        console.error("Some error Occured"+error);
        res.status(500).json("Some internal error!!!")
        
    }
}

// const Viewu = async(req,res)=>{
//     try {
       
//         const data = await packagesSchema.find().populate('c_id');
//         console.log(data,"jj");
//         res.json(data)
//     } catch (error) {

//         console.error("Some error Occured"+error);
//         res.status(500).json("Some internal error!!!")
        
//     }
// }


const ViewSingle = async (req, res) => {
    try {
      let  package = await packagesSchema.findById(req.params.id);
      if (! package) {
        console.log(" package not found with this ID!");
        res.json({
          success: false,
          message: " package not found with this ID!",
        });
      } else {
        res.json({
          success: true,
          message: " package fetched successfully",
          data:  package,
        });
      }
    } catch (err) {
      console.log("Error occurred" + err);
      res.json({ error: err });
    }
  };


const Delete  = async(req,res)=>{

    try {

        let data  = await packagesSchema.findById(req.params.id);
        if(!data){
            console.log("Data not found with this ID");
            return res.status(404).send("Data does not exists with this ID!")
        }else{
            data = await packagesSchema.findByIdAndDelete(req.params.id);
            console.log("Data deleted successfully...");
            res.json({"Success":true, "Deleted Data":data})
        }
        
    } catch (error) {

        console.error("Some error Occured"+error);
        res.status(500).json("Some internal error!!!")
        
    }

}
const StatusUpdate = async (req, res) => {
    try {
        let id = req.params.id;
        const { name, amount,description } = req.body;
       

        let Statusdata = await packagesSchema.findById(id);
        if (!Statusdata) {
            return res.json({ success: false, message: "Data is not found" });
        }

        let newData = {};
        if (name) newData.name = name;
        if (amount) newData.amount = amount;
        if (description) newData.description = description;

    //    if (req.file) { newCategory.image = req.file.filename };
        let updatestatus = await packagesSchema.findByIdAndUpdate(id, { $set: newData }, { new: true });
        res.json({ success: true, updatestatus });

    } catch (error) {
        res.json({ success: false, message: "Internal server error!!!" });
        console.log(error);
    }
};



module.exports = {Insert, View, Delete, StatusUpdate, ViewSingle}