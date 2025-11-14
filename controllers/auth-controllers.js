const User = require("../models/user-model");
const bcrypt = require("bcryptjs");

const home = async (req, res) => {
  try {
    res.status(200).send("Welcome to the server side through controllers");
  } catch (error) {
    console.log(error);
  }
};

//register controller

const register = async (req, res) => {
  try {
    const { username, email, phone, password } = req.body;

    const userExist = await User.findOne({ email: email });

    
    if (userExist) {
      res.status(400).json({ message: "Email already registered" });
    }

    const userCreated = await User.create({
      username,
      email,
      phone,
      password,
    });

    res
      .status(201)
      .json({
        msg: "User registered successfully",
        token: await userCreated.generateToken(),
        userId: userCreated._id.toString(),
      });
  } catch (error) {
    // res.status(500).json({ message: "Internal sever error" });
    next(error);
  }
};

//login controller


const login = async(req,res)=>{
  try {
    const {email, password} = req.body;

    const userExist = await User.findOne({email});

    if(!userExist){
      return res.status(400).json({message: "Invalid credentials"});
    }

    // const user = await bcrypt.compare(password, userExist.password);
    const user = await userExist.comparePassword(password);

    if(user){
      res
      .status(200)
      .json({
        msg: "Login successful",
        token: await userExist.generateToken(),
        userId: userExist._id.toString(),
      });
    }else{
      res.status(401).json({message: "Invalid credentials"});
    }

  } catch (error) {
    next(error)
  }
}

//get user details controller
const user = async (req, res) => {
  try {
    const userData = req.user;
    console.log(userData);
    return res.status(200).json({userData}); 
  } catch (error) {
    console.log(`error from the user route: ${error}`);
  }
};



module.exports = { home, register, login, user };
