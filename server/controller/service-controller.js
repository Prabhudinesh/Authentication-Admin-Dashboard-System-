import { Service } from "../models/service-model.js";

// @2 controllers lo manam manaku kavalsina main logic rastam. ante oka datamodel create chesam ga service ani aa datamodel lo vunna data ni access cheyyali and status ni send cheyyali so aa part antha ikkadarastha. 

const  services = async (req,res) => {
    try {
        const response = await Service.find();

        //We were handling the case where no documents are found!
        if(!response){
            res.status(404).json({msg:"No service Found!"})
            return;
        }

        res.status(200).json({msg:response});

    } catch (error) {
        console.log("error from services",error);
        
    }
}

export default services;