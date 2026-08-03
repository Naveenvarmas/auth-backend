import User from "../models/User.js";
import bcrypt from "bcryptjs";
import validator from "validator";
import generateToken from "../utils/generateToken.js";

export const registerUser= async (req,res)=>{
  try {
    const {name,email,phone,password,city,education}=req.body;

    if(!name || !email || !phone || !password || !city || !education){
      return res.status(400).json({
        success:false,
        message:"All fields required",
      });
    }

    if(!validator.isEmail(email)){
      return res.status(400).json({
        success:false,
        message:"Invalid email format",
      });
    }

    if(!/^[0-9]{10}$/.test(phone)){
      return  res.status(400).json({
        success:false,
        message:"Phone number must be 10 digits",
      });
    }

    if(password.length<6){
      return res.status(400).json({
        success:false,
        message:"Password must be at least 6 characters",
      });
    }

    const existingEmail= await User.findOne({email});

    if(existingEmail){
      return res.status(400).json({
        success:false,
        message:"Email already registered",
      });
    }
      const existingPhone = await User.findOne({phone});

      if(existingPhone){
        return res.status(400).json({
        success:false,
        message:"Phone number already existed",
      });
      }

   const salt = await bcrypt.genSalt(10);
   const hashedPassword= await bcrypt.hash(password,salt);

   const user = await User.create({
    name,
    email,
    phone,
    password:hashedPassword,
    city,
    education,
   });

   res.status(201).json({
    success:true,
    message:"User Registered Successfully",
    user:{
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        city: user.city,
        education: user.education,
        role:user.role,

    }
   })
    
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success:false,
      message:"Internal Server Error",
    })
  }
};

export const loginUser = async (req,res)=>{
  
  try {
    const {login,password}=req.body;

    if(!login || !password){
      return res.status(400).json({
        success:false,
        message:"Login And Password Are required",
      })
    }

    let user;

    if(validator.isEmail(login)){
       user= await User.findOne({email:login.toLowerCase()});
    }
    else{
       user= await User.findOne({phone:login});
    }

    if(!user){
      return res.status(401).json({
        success:false,
        message:"Invalid Credentials",
      });
    }

    const isMatch= await bcrypt.compare(password,user.password);

    if(!isMatch){
      return res.status(401).json({
        success:false,
        message:"Invalid Credentials",
      });
    }
    
    const token = generateToken(user._id);

    res.status(200).json({
      success:true,
      message:"Login Successful",
      token,
      user:{
        id:user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        city: user.city,
        education: user.education,
        role:user.role,
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({success:false,message:"Internal server error"});
  }
};

export const logoutUser = (req, res) => {
  res.status(200).json({
    success: true,
    message: "Logout successful"
  });
};