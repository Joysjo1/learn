import mongoose from "mongoose";

const MONGODB_URL = "mongodb://127.0.0.1:27017/learn";

if (!MONGODB_URL) {
  throw new Error("MongoDB URL not found!");
}

export const connectDB = async () => {
  try {
    if (mongoose.connection.readyState === 1) {
      return mongoose.connection.asPromise();
    }
    return mongoose.connect(MONGODB_URL);
  } catch (err) {
    console.log("MongoDB connection failed", err);
  }
};
