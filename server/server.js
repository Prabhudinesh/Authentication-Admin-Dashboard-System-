import 'dotenv/config';
// ee dotenv import denikosam ante idhi leakapothe doenv ne manam access acheskunna avi work avvavu.

import express from "express";
import cors from "cors";

const app = express()

import authRouter from './router/auth-router.js';
import c_router from './router/contact-router.js';
import serviceRouter from './router/service-router.js';
import {adminRouter} from './router/admin-router.js';

import connectDb from "./utils/db.js";
import errorMiddleware from './middleware/error-middleware.js';


// Here we are handling cors Policy
const corsOptions = {
  origin: "http://localhost:5173",  // ✅ only the base URL
  methods: ["GET", "POST", "PATCH", "DELETE", "PUT", "HEAD"],
  credentials: true,
};


app.use(cors(corsOptions))

//This is a middleware yendukante post methodlo manam json files pampistam but dhanilo data manaki kanipinchadu kani manaki data kanipinchali antea inbetween manam express ni adugutham like licence so adhi data ni istundhi..like permission granted!!

app.use(express.json());

//This is a Express Error middleware

// app.post("/register", (req, res) => {
//   console.log(req.body); // see what frontend is sending
// }); 



app.use("/",authRouter);

app.use("/",c_router);

app.use("/",serviceRouter);

app.use(errorMiddleware);

//Here we tackle our admin route

app.use("/admin",adminRouter)

app.use("/admin",adminRouter)


const port = 5000

// app.get('/', (req, res) => {
//   res.status(202).send('Hello World I am prabhu dinesh i am becoming best version of my self!!!')
// })
// app.get('/dinesh', (req, res) => {
//   res.status(202).send('This is dineshs personal webpage go ra babu!!!')
// })


// if db connection set aithe then app aneadhi listen avutundhi means ..adhi run avutundhi .. great right.
connectDb().then(() =>{
  app.listen(port, () => {

    console.log(`Example app listening on port ${port}`)
  })
}) 
