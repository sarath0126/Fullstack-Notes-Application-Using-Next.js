import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URL;

let isConnected = false;

async function dbConnect() {
  if (isConnected) {
    console.log("MongoDB is already Connected");
    return;
  }

  try {
    if (!MONGODB_URI) {
      throw new Error("MONGODB_URL is not defined in environment variables");
    }

    const db = await mongoose.connect(MONGODB_URI);
    isConnected = db.connections[0].readyState === 1;
    console.log("✅ Connected to MongoDB");
    return db;
  } catch (error) {
    console.error("❌ Failed to connect to MongoDB:", error.message);
    throw error;
  }
}
export default dbConnect;