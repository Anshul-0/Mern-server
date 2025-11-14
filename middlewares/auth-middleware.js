const jwt = require("jsonwebtoken");
const User = require("../models/user-model");

const authMiddleware = async (req, res, next) => {
  const token = req.header("Authorization").replace("Bearer ", "");

  if (!token) {
    return res.status(401).json({ message: "No token, authorization denied" });
  }
  console.log("token from middleware", token);

  //Assuming token is in the format " Bearer <jwtToken>, Removing the "Bearer" prefix
  const jwtToken = token.replace("Bearer ", "").trim();
  console.log("Token from auth-middleware", jwtToken);
  try {
    const isVerified = jwt.verify(jwtToken, process.env.JWT_SECRET_KEY);
    // console.log("isVerified", isVerified);

    const userData = await User.findOne({email: isVerified.email}).select({
      Password: 0,
    });
    console.log(userData);

    req.user = userData;
    req.token = token;
    req.userID = userData._id;


    next();
  } catch (error) {
    return res.status(401).json({message: "Unauthorized. Invalid token"});
  }
   
};

module.exports = authMiddleware;
