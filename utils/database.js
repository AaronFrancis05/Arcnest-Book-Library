import mongoose from "mongoose";
let isConnected=false;

export const connectToDB=async()=>{
    if(isConnected){
        console.log("Mongoose already coonecetd and is going to shutdown");
        
        return;
    }else{
        try {
            await mongoose.connect(process.env.MONGODB_URI, {
              dbName: "Arcnest_BookLibrary",
              useNewUrlParser: true,
              useUnifiedTopology: true,
                });
                isConnected = true;
                console.log("Mongoose connected successfully");
        } catch (error) {
            console.log(error);
            
        }
    }
}