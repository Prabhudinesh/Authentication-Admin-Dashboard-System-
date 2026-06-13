export const adminMiddleware = (req , res , next) => {
    try {
        console.log(req.user);
        const adminRole = req.user.isAdmin ;

        // if(!adminRole){
        //     return res
        //         .status(403)
        //         .json({error:"Acess denied.User is not an admin."})
        // }
        res.status(200).json({msg:req.user})

        // next();   

    } catch (error) {
        next(error)
    }
}