import mongoose from "mongoose";
import { DBURL } from "../../config/config.service.js";

export default async function connectToDatabase() {
  console.log(DBURL);

  try {
    mongoose.connection.on("connected", () => {
      console.log("Connected to the database");
    });
    mongoose.connect(DBURL, {
      serverSelectionTimeoutMS: 5000,
    });
  } catch (error) {
    console.error("Error connecting to the database:", error);
  }
}
