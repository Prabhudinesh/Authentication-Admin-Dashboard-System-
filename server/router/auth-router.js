import express from "express";
import {register} from "../controller/auth-controller.js";
import {home} from "../controller/auth-controller.js";
import {login} from "../controller/auth-controller.js";
import contactRoute from "./contact-router.js";

// this imports for middleware validators..
import {signUpSchema,loginSchema }from "../validator/auth-validators.js";
import validate from "../middleware/validate-middleware.js";

import { user1 } from "../controller/auth-controller.js";
import { authMiddleware } from "../middleware/auth-middleware.js";
const authRouter = express.Router()
      

// router.route("/").get( (req, res) => {
//   res.status(202).send('This is  personal webpage from Ro Router!!!')
// })

// router.route("/register").get((req,res)=>{  //# its your action and its your dispatch.Controllers
//     res.status(200).send(`This is personal webpage fromRouter register auth-router,js`);
// } )

authRouter.route("/form").post(contactRoute) 
authRouter.route("/").get(home);
authRouter.route("/register").get(register);
authRouter.route("/register").post(validate(signUpSchema),register);

authRouter.route("/user").get(authMiddleware,user1)


authRouter.route("/login").post(validate(loginSchema),login); //Here validate is a middleware.

// validate(signUpSchema)





export default authRouter;