const { json } = require('express');
const productSchema = require('../Model/product');


const Insert = async(req, res)=>{ 

    try {
        console.log(req.body,"hhhhhh")
        const { name, c_id,qty,unit, price, stock,description  } = req.body;
    console.log(c_id,"mmmmmmm")
    
        const image= req.file.filename
        const sid = req.super

     console.log(req.super, "super");
     console.log(sid, "superiii");

        const data  = await new productSchema({ name, c_id,qty,unit, price, stock,description,image,s_id:sid });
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
        const sid = req.super
        const data = await productSchema.find({s_id:sid}).populate('c_id');
        console.log(data,"jj");
        res.json(data)
    } catch (error) {

        console.error("Some error Occured"+error);
        res.status(500).json("Some internal error!!!")
        
    }
}

const Viewu = async(req,res)=>{
    try {
       
        const data = await productSchema.find().populate('c_id');
        console.log(data,"jj");
        res.json(data)
    } catch (error) {

        console.error("Some error Occured"+error);
        res.status(500).json("Some internal error!!!")
        
    }
}


const ViewSingle = async (req, res) => {
    try {
      let job = await productSchema.findById(req.params.id).populate('c_id');
      if (!job) {
        console.log("Job not found with this ID!");
        res.json({
          success: false,
          message: "Job not found with this ID!",
        });
      } else {
        res.json({
          success: true,
          message: "Job fetched successfully",
          data: job,
        });
      }
    } catch (err) {
      console.log("Error occurred" + err);
      res.json({ error: err });
    }
  };


const Delete  = async(req,res)=>{

    try {

        let data  = await productSchema.findById(req.params.id);
        if(!data){
            console.log("Data not found with this ID");
            return res.status(404).send("Data does not exists with this ID!")
        }else{         
            data = await productSchema.findByIdAndDelete(req.params.id);
            console.log("Data deleted successfully...");
            res.json({"Success":true, "Deleted Data":data})
        }
        
    } catch (error) {

        console.error("Some error Occured"+error);
        res.status(500).json("Some internal error!!!")
        
    }

}

const StatusUpdate = async (req, res)=>{
    try {
    let id = req.params.id;
    const  {name, c_id,qty,unit, price, stock,description,image }= req.body;

    let Statusdata = await productSchema.findById(id);
    if(!Statusdata){
        return res.json({ success: false, message: "Data is not found" })
    }
    let newData = {}
    if(name){newData.name = name}
    if(image){newData.image = image}
    if(c_id){newData.c_id = c_id}
    if(qty){newData.qty = qty}
    if(unit){newData.unit = unit}
    if(price){newData.price = price}
    if(stock){newData.stock = stock}
    if(description){newData.description = description}
   

    let updatestatus = await productSchema.findByIdAndUpdate(id,  { $set: newData }, { new: true })
    res.json({ success: true, updatestatus })
   
    
    } catch (error) {
        res.json({ success: false, message: "Internal server error!!!" })
        console.log(error)
        
    }

}


module.exports = {Insert, View,Viewu, Delete, StatusUpdate, ViewSingle}