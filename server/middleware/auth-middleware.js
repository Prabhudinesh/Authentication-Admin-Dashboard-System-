import jwt from 'jsonwebtoken';
import User from '../models/user-model.js';
/* NOTE:
    MIDDLEWARE lo next element(parameter) use cheyyakapothe ee middleware function aneadhi route lo vunna next user1 ki velladhu . yea middleware aina anthe.
    so middleware lo next must bigulu!!        
*/
export const authMiddleware = async (req,res,next) => {

    const token = req.header("Authorization")

    //if we attempt to use expired token..then we will get an 401 error unauthorized response
    if(!token){

        return res
            .status(401)
            .json({msg:"unauthorized HTTP ,token not provided!"})
    }
    //token vastundho leadho check chestunnam.

    // console.log("token from auth-middleware",token);

    //we assuming that the jwt token in  the format of "Bearer <jwtToken> ///"

    const jwtToken = token.replace("Bearer","").trim();

    // console.log(jwtToken); for checking

    try {
        
        //ikkada jwt token ni jwt secret tho compare chesi validate chestam
        const isVerified = jwt.verify(jwtToken,process.env.JWT_SECRET_KEY)

        console.log(isVerified);

        //isVerified lo vunna email ne use chesi DB lo vuna total data ni access chestam.

        const userData = await User.findOne({email:isVerified.email}).select({password:0,})

        console.log(userData);

    


        //ikkada manam konni names change chestam..antea cutom properties create chestam so that it will accessed in route handlers
        
        req.user = userData;
        req.token = token;
        req.userID = userData._id;
              
        next();

    } catch (error) {

        res.status(401).json({message:"Unauthorized .Invalid Token"})
    }
    
}