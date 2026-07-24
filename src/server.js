import app from "./app.js";
import dotenv from "dotenv";
import connectDb from "./config/db.js";

dotenv.config();

const PORT= process.env.PORT || 8000;

const startServer= async()=>{

  try {
    await connectDb();

    app.listen(PORT,()=>{
      console.log(`Server running on port ${PORT}`);
    })
  } catch (error) {
    console.error(error);
  }
  
}

startServer();