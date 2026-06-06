import mongoose from "mongoose";

const connectDB = () => {
  try {
    mongoose.connect(process.env.MONGO_URI);
    console.log("Database Connected Successfully!");
  } catch (error) {
    console.log("Database Connection Failed!", error);
  }
};

export default connectDB;
