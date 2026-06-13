import User from "../models/user-model.js";
import Contact from "../models/contact-model.js";

// *______________________
//*This is a getUser Logic 
// *______________________
const getAllUsers = async (req,res) => {
    try {
        const users = await User.find({},{password:0})

        // if we don't have users or its not fetched then.
        if(!users || users.length === 0){
            return res.status(404).json({message:"No user found!"})
        }
        return res.status(200).json(users)
    } catch (error) {
        next(error)
    }
}

// *______________________
//*This is a getAllContact Logic 
// *______________________
const getAllContacts = async (req,res) => {
        try {
            const contacts = await Contact.find()

            if(!contacts || contacts.length === 0){
                res.status(404).json({message:"NO message found"})
            }
            res.status(200).json(contacts);
        } catch (error) {
            next(error)
        }
}

export{ getAllUsers,getAllContacts}