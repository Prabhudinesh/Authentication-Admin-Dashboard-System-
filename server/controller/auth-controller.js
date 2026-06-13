import User from "../models/user-model.js"
import bcrypt from "bcrypt";

// THIS  IS A HOME PAGE LIKE
export const home = async (req,res) => {
    try {
        res
            .status(202)
                .send('This is  personal webpage from auth-controller!!!')
    } catch (error) {
        console.log(error)
    }
}

// THIS IS A REGISTRATION PAGE.
 export const register = async(req,res) => {
    try {
       console.log("BODY",  req.body);
            const { username,email,phone,password } = req.body
            
            const userExist =  await User.findOne({email})

            if(userExist){
                return res.status(400).json({message:"user already exist!"})
            }
            //hash the password
            // const saltRound = 10 ;
            // const hash_password = await bcrypt.hash(password,saltRound);

             const userCreated= await User.create({username,email,phone,password})
                         
             console.log("User created successfully!!okay",userCreated);
             


             /*message daggara manam userCreated kuda print cheyyochu adhi entire data ne print chestundhi as we seen before manaki anthe vodhu kabatti simple ga msg */

        res
        .status(200)     
        .send({msg:"Registration successful",token:await userCreated.generateToken(),userId:userCreated._id.toString()})
        
    } catch (error) {
        console.error("Registration error:", error);

        res.status(500).send({msg:'internal server error'})
    }
}

/*----- This is a user login logic------*/

export const login = async (req,res) => {
    try {
        console.log("login body");
        
        //her req.body antea postman lo json lo istam ga adhi.
        const {email,password} = req.body;
        const userExist = await User.findOne({email});

        if(!userExist){
            return res.status(400).json({message:"Invalid Credentials!"})
        }

        const isMatch = await bcrypt.compare(password,userExist.password);

        if(isMatch){
             
        res.status(201)
             .json({msg:"Login successful",token:await userExist.generateToken(),userId:userExist._id.toString()})
        }else{
            res.status(401).json({message:"Invalid Email or Password"})
        }

    } catch (error) {
        console.error("Login error:", error.message);
        res.status(500).json("internal server Error!")
        
    }
}

//----To send user data-user logic-----

export const user1 = (req,res) =>{
    try {
        //Here userdata comes from user-middleware..that will cook for us@ then give wat we wnt.
        const userData = req.user;
        console.log(userData);
        res.status(200).json({userData })
    } catch (error) {

        console.log(`error from the user route ${error}`);
        
    }
}





// export default {home,register};