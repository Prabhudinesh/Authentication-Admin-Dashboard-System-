import express from "express";
import ContactForm from "../controller/contact-controller.js";


const c_router = express.Router();

c_router.route("/contact").post(ContactForm)


export default c_router;