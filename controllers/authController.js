import { hashedPassword, camparePassword } from "../helpers/authHelper.js";
import JWT from "jsonwebtoken";
import userModel from "../models/UserModel.js";

import dotenv from "dotenv";
dotenv.config();

export const registerController = async (req, res) => {
  try {
    const { name, email, password, phone, address } = req.body;
    if (!name || !email || !phone || !password || !address) {
      return res.send({ message: "All fields are required" });
    }
    const findUsers = await userModel.findOne({ email });
    if (findUsers) {
      return res.status(400).send({
        success: false,
        message: "Already Register please login",
      });
    }
    const user = await userModel.create({
      name,
      email,
      phone,
      address,
      password: await hashedPassword(password),
    });
    res
      .status(200)
      .send({ success: true, message: "User is  Register successfully", user });
  } catch (e) {
    console.log("Error in registerControler", e);
    res.status(500).send({
      success: false,
      message: "Error in Register",
      e,
    });
  }
};

export const loginController = async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log("this is ", req.body)
    if (!email || !password) {
      return res.send({ message: "All fields are required" });
    }

    const user = await userModel.findOne({ email });
    if (!email) {
      return res.status(404).send({ success: false, message: "Invalid Email" });
    }

    const Ismatch = await camparePassword(password, user.password);
    if (!Ismatch) {
      return res
        .status(200)
        .send({ success: false, message: "Invalid Password" });
    }
    const token = await JWT.sign({ _id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });
    console.log("JWT Secret:", process.env.JWT_SECRET);

    const { name, phone, address, role } = user;
    res.status(200).send({
      success: true,
      message: "Login Successfully",
      user: {
        name,
        email,
        phone,
        address,
        role
      },
      token,
    });
  } catch (e) {
    console.log("Error in LoginControler", e);
    res.status(500).send({
      success: false,
      message: "Error in Login",
      e,
    });
  }
};


export const testController = async (req, res) => {
  res.send("Prodected Route");
};



