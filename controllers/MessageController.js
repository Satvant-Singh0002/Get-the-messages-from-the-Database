
const Message=require('../models/Message');

const addMessages=async(req,res)=>{
    try{
          const{userId,messages}=req.body;
          const newMessage=await Message.create({
            userId,
            messages
          });
          res.status(201).json({
            message:"message stored succeessfully"
          });

    }catch(err){
      console.log(err);
        res.status(500).json({
            message:"something went wrong"
        });
        


    }

}
const showMessage=async(req,res)=>{
    try {
      const messages=await Message.findAll({
        where:{
          userId:req.params.userId
        }
      });
      res.status(200).json(messages);
      
    } catch (error) {
      console.log(error);
        res.status(500).json({
          message:"server error"
        });
        
      
    }

}
module.exports={addMessages,
  showMessage
};