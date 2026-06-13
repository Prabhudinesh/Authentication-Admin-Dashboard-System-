import mongoose from "mongoose";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";


const userSchema = new mongoose.Schema({
    username: {
        type:String,
        required:true
    },
    email: {
        type:String,
        required:true
    },
    phone: {
        type:String,
        required:true
    },
    password: {
        type:String,
        required:true
    },
    isAdmin: {
        type:Boolean,
        default:false
    },
})


// ee code aneadhi middleware la work avutundhi.
userSchema.pre('save',async function (next){

    const user = this;
    //here this aneadhi total datamodel ne represent chestundhi.

    if(!user.isModified("password")){
        next();
    }

    try {
        const saltRound = await bcrypt.genSalt(10);
        const hash_password = await bcrypt.hash(user.password,saltRound);
        user.password = hash_password

    } catch (error) {
        next(error)
    }
})

//json web token
userSchema.methods.generateToken = function () {
        try {
            return jwt.sign({
                userId:this._id.toString(),
                email:this.email,
                is_Admin:this.isAdmin
            },
            process.env.JWT_SECRET_KEY ,
            {
                expiresIn:"20d"
            },
        )
        } catch (error) {
            console.error("error from jwt token",error);
            
        }
}



//Here we define the model and collection name ..usermodel and collection userSchema collection.-
const User = new mongoose.model("User",userSchema);


export  default User;