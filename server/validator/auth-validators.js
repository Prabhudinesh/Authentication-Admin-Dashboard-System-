import z from "zod";
import { de } from "zod/v4/locales";

const loginSchema = z.object({
    email:z
        .string({required_error:"Email is required"})
        .trim()
        .min(3,{message:"Email must be atleast 3 chars"})
        .max(255,{message:"Email must not be morethen 255 chars!"})
        .refine((val) => /\S+@\S+\.\S+/.test(val), {
        message: "Enter proper email"})
        .refine((val) => val.endsWith("@gmail.com"), {
        message: "Only Gmail allowed"}),
    
    password:z
        .string({required_error:"password is required"})
        .min(6,{message:"Password must be atleast 6 chars"})
        .max(12,{message:"Passwprd must not be morethen 12 chars!"}),
})

const signUpSchema = loginSchema.extend({
    username:z
        .string({required_error:"Name is required"})
        .trim()
        .min(3,{message:"Name must be atleast 3 chars"})
        .max(255,{message:"Name must not be morethen 255 chars!"}),
    

    phone:z
        .string({required_error:"Number is required"})
        .trim() 
        .min(10,{message:"Number must be atleast 10 chars"})
        .max(20,{message:"Number must not be exceed 20 chars!"}),
    

})

export  {signUpSchema,loginSchema};