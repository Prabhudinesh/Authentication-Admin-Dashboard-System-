

//This is a middleware validator like mana User send chesina data and Zod validator data sync lo vunchela chsetundhi..

//  userSchema → validate(userSchema) → Schema parameter lo receive avutundi
const validate = (Schema) => async(req,res,next) => {

    try {
        // "Frontend nundi vachina data correct aa kaadha ani check chesi, correct aithe return cheyyi, lekapothe error throw cheyyi"  parseasync()function calidate chestundhi.
        
        const parseBody = await Schema.parseAsync(req.body)
        req.body = parseBody;
        next()

    } catch (err) {
        console.log(err.issues[0].message);
        

        const status = 422;
        const message = "Fill the input properly"
        const extraDetails= err.issues[0].message;

        const error = {
            status,
            message,
            extraDetails
        }

        console.log(error);
        
        // res.status(400).json({message: err.issues[0].message})

        next(error)
    }

}

export default validate;