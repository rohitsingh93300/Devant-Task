import mongoose from "mongoose";


const connectDB = async()=>{
    try {
        await mongoose.connect('mongodb://localhost:27017/rohit')
        console.log("Mongo connected")
    } catch (error) {
        console.log('Mongo connection failed', error)
    }
}

export default connectDB;