import express from "express";
import {getAllUsers, getAllContacts } from "../controller/admin-controller.js";
import {authMiddleware} from "../middleware/auth-middleware.js";
import {adminMiddleware} from "../middleware/admin-middleware.js" ;


const adminRouter = express.Router()

adminRouter.route("/user").get(authMiddleware,adminMiddleware,getAllUsers)

adminRouter.route("/contact").get(getAllContacts)

export  {adminRouter};