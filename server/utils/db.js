import mongoose from "mongoose";

const URI = process.env.MONGODB_URI;

const connectDb = async () => {
    try {
        await mongoose.connect(URI,{dbName:"DBRegister"});

        console.log("Connected to DB:", mongoose.connection.name);
       
        console.log('MongoDb connected successfully!');
        
    } catch (error) {
        console.error('db connection failed!!');
        // if process fail aithe exit aipo ani..
        process.exit(0);
        
    }
}

export default connectDb;