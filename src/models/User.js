import mongoose from "mongoose";

const userSchema= new mongoose.Schema({
  name:{
    type:String,
    required:true,
    trim:true,
  },
  email:{
    type:String,
    required:true,
    unique:true,
    lowercase:true,
    trim:true,
  },
  phone:{
    type:String,
    required:true,
    unique:true,
    trim:true,
  },
  password:{
    type:String,
    required:true,
  },
  city:{
    type:String,
    required:true,
    trim:true,
  },
  education:{
    type:String,
    required:true,
    enum:[
      "12th","B.Com","M.com","CA","B.Tech","MBA","Other"
    ],
  }
},
   {timestamps:true}
  )

  const User= mongoose.model("User",userSchema);

  export default User;