const cntSchema = require('../model/cntSchema')

exports.createContact = async(req,res)=>{
    try {
        let {fname,lname,nmbr,loc} = req.body
        if(!fname || !lname || !nmbr || !loc){
            res
              .status(401)
              .json({success:false , message: 'All filds are mandatory'})
        }else{
             // let contact = { fname , lname, nmbr, loc}
            // await cntSchema.create(contact)
            await cntSchema.create(req.body)
            res 
              .status(201)
              .json({ success:true , message: 'contact saved successfully'})
        }
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

exports.getAllContact = async (req,res)=>{
    try {
        let payload = await cntSchema.find({});
        if(!payload){
            return res
              .status(404)
              .json({success:false, message:"No Contact found"})
        }else{
    return res
     .status(200)
     .json({success:true, message:"All contact fetch", payload})}
    } catch (error) {
        return res.status(400).json({success:false,message:error.message})
    }
}

exports.getSingleContact = async (req,res)=>{
    try {
        let payload = await cntSchema.findOne({_id:req.params.id});
        if(!payload){
            return res
              .status(400)
              .json({success:false, message:"No Contact found"})
        }else{
            return res.status(200).json({
                success: true,
                message: ' Single Contact fetched successfully',
                payload,
            })
        }
    } catch (error) {
        return res.status(400).json({success:false,message:error.message})
    }
}

exports.updateContact = async (req, res) => {
    try {
        let payload = await cntSchema.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        if (!payload) {
            return res.status(404).json({
                success: false,
                message: "No Contact found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Contact updated successfully",
            payload
        });

    } catch (error) {
        return res.status(400).json({
            success: false,
            message: error.message
        });
    }
};
exports.deleteContact = async (req, res) => {
    try {
        let payload = await cntSchema.findByIdAndDelete(req.params.id);

        if (!payload) {
            return res.status(404).json({
                success: false,
                message: "No Contact found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Contact deleted successfully"
        });

    } catch (error) {
        return res.status(400).json({
            success: false,
            message: error.message
        });
    }
};