const jwt = require("jsonwebtoken");
const SECRETE_KEY = "PLACEMENT";

const authOrphanage = (req,res,next)=>{
    const token= req.header("auth-token");
    if(!token){
        res.send("token not found");
    } 
    try{
console.log(token , "token")
const Orphanageid = jwt.verify(token,SECRETE_KEY)
        req.Orphanage = Orphanageid;
        next();
    }catch(err){

        console.log(err)

    }
};

module.exports = authOrphanage;