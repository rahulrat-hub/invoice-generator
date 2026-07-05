import mongoose from "mongoose";

const connectDB = async () => {
  try {
   await mongoose.connect(process.env.MONGO_URL);
    console.log("MongoDB Connceted");
  } catch (error) {
    console.log("MongoDB error :", error.message);
    process.exit(1)  // stop the server if database does't open
  }
};
