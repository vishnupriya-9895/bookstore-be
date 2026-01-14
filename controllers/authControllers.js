const userModel = require("../models/usermodel");
const jwt = require("jsonwebtoken");
exports.registerUser = async (req, res) => {
  try {
    let userName = req.body.userName;
    let password = req.body.password;
    let email = req.body.email;
    // completa all email pass etc
    if (userName && password && email) {
      // already exsiting
      let existingUser = await userModel.findOne({ email: email });
      if (existingUser) {
        res
          .status(409)
          .json({ message: "user with this email id already registered" });
      } else {
        let newUser = new userModel({ userName, email, password });
        await newUser.save();
        res.status(201).json({ message: "succesfully resgisterd", newUser });
      }
    } else {
      res.status(400).json({ message: "please fill the field" });
    }
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "something went wrong" });
  }
};

// login
exports.loginUsers = async (req, res) => {
  try {
    // let email=req.body.email
    let { email } = req.body;
    let { password } = req.body;

    let existingUser = await userModel.findOne({ email: email });
    if (existingUser) {
      // login
      if (existingUser.password == password) {
        let payload = {
          userName: existingUser.userName,
          email: existingUser.email,
          userType: existingUser.userType,
        };
        let token = jwt.sign(payload, process.env.jwtSecretKey);
        res
          .status(200)
          .json({ message: "login succesfully", token, existingUser });
      } else {
        res.status(400).json({ message: "invalid password" });
      }
    } else {
      res
        .status(400)
        .json({ message: "user with this emailid doesnot existing" });
    }
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "error occured in server" });
  }
};
exports.googleLoginApi = async (req, res) => {
  try {
    let { email, userName, proPic } = req.body;
    let existingUser = await userModel.findOne({ email: email });
    if (existingUser) {
      // login
      let payload = {
        userName: existingUser.userName,
        email: existingUser.email,
        userType: existingUser.userType,
      };
      let token = jwt.sign(payload, process.env.jwtSecretKey);
      res
        .status(200)
        .json({ message: "login succesfully", token, existingUser });
    } else {
      // resiter logic
      let newUser = new userModel({
        userName,
        email,
        password: "googlePswd",
        proPic,
      });
      await newUser.save();
      let payload = {
        userName: newUser.userName,
        email: newUser.email,
        userType: newUser.userType,
      };
      let token = jwt.sign(payload, process.env.jwtSecretKey);
      res.status(201).json({ message: "login succesfully", token });
    }
  } catch (error) {
    res.status(500).json({ message: "somtheing went wrong in server" });
    console.log(error);
  }
};
