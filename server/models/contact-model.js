
import { model, Schema } from "mongoose";
import { string } from "zod";

const contactSchema = new Schema ({
    
    username: { type : String , required : true },
    email: {type : String , required : true },
    message:{type : String , required : true}
});

// Now create a model or a collection


//here model daggara new model use cheyyakudadhu normal ga use chesthe chalu if we use , this will behave as a constructor class
const Contact =  model("Contact",contactSchema)

export default Contact;