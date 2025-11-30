import JWT from "jsonwebtoken";
import UserModel from "../models/UserModel.js";
// import userModel from "../models/userModel.js";
// protoced Routes

export const requireSignIn = async (req, res, next) => {
  try {
    // const authHeader = req.headers.authorization;

    // if (!authHeader || !authHeader.startsWith("Bearer ")) {
    //   return res
    //     .status(401)
    //     .send({ success: false, message: "No token provided" });
    // }

    // const token = authHeader.split(" ")[1]; 
    const decode = JWT.verify(req.headers.authorization, process.env.JWT_SECRET);   

    req.user = decode;
    next();
  } catch (e) {
    console.log(e);
    res.status(401).send({
      success: false,
      message: "Invalid or expired token",
      error: e.message,
    });
  }
};

// admin access

export const isAdmin = async (req, res, next) => {
  try {
    const user = await UserModel.findById(req.user._id);
    console.log(user);
    if (user.role !== 1) {
      return res.status(401).send({
        success: false,
        message: "UnAuthorized Access",
      });
    } else {
      next();
    }
  } catch (e) {
    console.log(e);
    res
      .status(401)
      .send({ success: false, e, message: "Error in admin   middlewave" });
  }
};
