const applicationModel = require("../models/applicationModel");

exports.applyJob=async(req,res)=>{
    try {
        
        let {fullName,email,PhoneNumber,jobId,
jobRole}= req.body;
        let resume=req.file.filename

        let existingApplication=await applicationModel.findOne({email,jobId})
        if(existingApplication){
  res.status(409)
          .json({ message: "already applied to this job role" });
        }else{

            let newApplication=new applicationModel({fullName,email,PhoneNumber,jobId,
jobRole,resume})
          await newApplication.save()
           res.status(201).json({ message: "succesfully applied", newApplication });
        }
    } catch (error) {
        console.log(error)
         res.status(500).json({ message: "something went wrong in the server" });
    }
}
exports.getAllApplication=async(req,res)=>{
    try {
        let allApplication=await applicationModel.find()
        res.status(200).json(allApplication)
        } catch (error) {
            console.log(error)
        res.status(500).json({ message: "something went wrong in the server" });
    }
}