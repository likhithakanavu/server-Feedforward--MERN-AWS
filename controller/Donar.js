const donarSchema  = require('../Model/Donar');
const bcrypt = require("bcrypt");
const jwt= require("jsonwebtoken");
const SECRETE_KEY = "PLACEMENT";

const Userreg = async (req,res)=>{
    try {

        const { name, email,phone, password, address, role} = req.body;
        let checkemail = await donarSchema.findOne({email:email});
       
        if(checkemail){

            console.log("Email already exists!");
            res.json({success: false, message: "Email already exists"});
        }else{

            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(password, salt);
            let newUser = await new donarSchema({
                name,
                email,
                password: hashedPassword,
                phone,
                address,
                role,
            });

            let savedUser = await newUser.save();
            console.log("New user registered Successfully");
            res.json({
                success:true,
                message: " new user reqistered successfully ",
                user: savedUser,
                
            })

        }
    } catch (error) {
        
        console.log("Error occurred", error);
        res.json({error: error})

    }
}


const Login = async (req, res)=>{

    try {
        const { email, password } = req.body;
        let user = await donarSchema.findOne({email:email});
        if(!user){

            // console.log("Already existed Email!");
            res.json({ success: false, message: "Invalid credential!" });
        }else{

            let checkpass = await bcrypt.compare(password, user.password);
            if(!checkpass){

                console.log("Invalid Password!");
        res.json({ success: false, message: "Invalid credential!" });
            }else{
                let userid = user.id;
                let userrole = user.role;
                let tocken = await jwt.sign(userid, SECRETE_KEY);
                console.log(tocken,"ssss")
                console.log(" Login successfully ");
                res.json({
                    message:"Login Successfully",
                    success: true,
                    loggedInUser: user,
                    userTocken: tocken,
                    role:userrole,
                })
            }

        }
        
    } catch (error) {

        console.log("Error occurred", error);
        res.json({error: error})
        
    }

}

const Usera = async(req,res)=>{
    try {
        const role = req.query.role;
        const data = await donarSchema.find({role:role});
        console.log(data);
        res.json(data)
    } catch (error) {

        console.error("Some error Occured"+error);
        res.status(500).json("Some internal error!!!")
        
    }
}

const User = async(req,res)=>{
    try {
        const uid = req.donar;
        const data = await donarSchema.findById(uid);
        console.log(data);
        res.json(data)
    } catch (error) {

        console.error("Some error Occured"+error);
        res.status(500).json("Some internal error!!!")
        
    }
}



const Orph = async(req,res)=>{
    try {
        console.log(req.body)
        // const { status } = req.query;
    //    console.log(status,"ss")
        const data = await donarSchema.find({role:"Orphanage"});
        console.log(data);
        res.json(data)
    } catch (error) {

        console.error("Some error Occured"+error);
        res.status(500).json("Some internal error!!!")
        
    }
}



const Delete  = async(req,res)=>{

    try {

        let data  = await donarSchema.findById(req.params.id);
        if(!data){
            console.log("Data not found with this ID");
            return res.status(404).send("Data does not exists with this ID!")
        }else{
            data = await donarSchema.findByIdAndDelete(req.params.id);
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
   
    let Statusdata = await donarSchema.findById(id);
  
    if(!Statusdata){
        return res.json({ success: false, message: "Data is not found" })
    }
    let action = req.body.action;
    console.log(action,"hhhh")
    if (action === "Accept") {
        status = action ;
    } else if (action === "Reject") {
        status = action ;
    } else {
        return res.json({ success: false, message: "Invalid action" });
    }
   
    let newData = {}
    if(status){newData.status = status}

    let updatestatus = await donarSchema.findByIdAndUpdate(id,  { $set: newData }, { new: true })
    res.json({ success: true, updatestatus })
   
    
    } catch (error) {
        res.json({ success: false, message: "Internal server error!!!" })
        console.log(error)
        
    }

}



const ProUpdate = async (req, res)=>{
    try {
        let id = req.params.id;
        const  { name,image,phone,address, email, num, about }= req.body;
    
        let Statusdata = await donarSchema.findById(id);
        if(!Statusdata){
            return res.json({ success: false, message: "Data is not found" })
        }
        let newData = {}
        if(name){newData.name = name}
        if(image){newData.image = image}
        if(phone){newData.phone = phone}
        if(address){newData.address = address}
        if(email){newData.email = email}
        if(num){newData.num = num}
        if(about){newData.about = about}


       
    
        let updatestatus = await donarSchema.findByIdAndUpdate(id,  { $set: newData }, { new: true })
        res.json({ success: true, updatestatus })
       
        
        } catch (error) {
            res.json({ success: false, message: "Internal server error!!!" })
            console.log(error)
            
        }

}
const Single = async (req, res) => {
    try {
      let orph = await donarSchema.findById(req.params.id).lean(); // Use lean() to avoid circular structure
      if (!orph) {
        console.log("orph not found with this ID!");
        return res.json({
          success: false,
          message: "orph not found with this ID!",
        });
      } else {
        return res.json({
          success: true,
          message: "orph fetched successfully",
          data: orph,
        });
      }
    } catch (err) {
      console.log("Error occurred: " + err);
      return res.json({ error: err });
    }
  };
  


module.exports={
    Userreg, Login, User, Delete, Usera, Update,ProUpdate,Orph, Single
}