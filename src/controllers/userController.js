import bcrypt from "bcryptjs";
import User from "../models/userModel.js";
import {
  generateAccessToken,
  generateRefreshToken,
  setToken,
} from "../utilities/generateTokens.js";


export const registerUser = async (req, res, next) => {
  try {
    const { username, email, password } = req.body;
    // validate requesr coming from the body
    if (!username || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }
    // check if the password is not less than 6
    if (password.length < 6) {
      return res
        .status(400)
        .json({ message: "Password must be at least 6 characters long" });
    }
    // check if the user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }
    //  check if the username already exists
    const existingUsername = await User.findOne({ username });
    if (existingUsername) {
      return res.status(400).json({ message: "Username already exists" });
    }
    // create a new user
    const newUser = await User.create({ username, email, password });
    return res.status(201).json({
      message: "User registered successfully",
      user: {
        username: newUser.username,
        email: newUser.email,
        role: newUser.role,
        _id: newUser._id,
      },
    });
  } catch (error) {
    return next(error);
  }
};

export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    // validate request coming from the body
    if (!email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }
    // find user by email
    const user = await User.findOne({ email });
    if (!user) {
      return res
        .status(400)
        .json({ message: "User does not exist, please register" });
    }
    // check if the password is correct
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: "Invalid credentials" });
    }
    // generate a jwt token
    const tokenPayload = {
      id: user._id,
      role: user.role,
      email: user.email,
      username: user.username,
    };
    // generate access token
    const accessToken = generateAccessToken(tokenPayload);
    //  generate refresh token
    const refreshToken = generateRefreshToken(tokenPayload);
    // set the tokens in the cookies
    setToken(res, accessToken, refreshToken);
    return res
      .status(200)
      .json({ message: "Login successful", accessToken, refreshToken });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const viewProfile = async (req, res) => { 
  try {
    const userId = req.user.id;
    if (!userId) {
      return res.status(400).json({ message: "Invalid user" });
    }
    const user = await User.findById(userId).select("-password");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    return res.status(200).json({ user });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
}
  

// export const updateProfile = async (req, res) => {
//   try {
//     const userId = req.user.id;
//     const { username, email } = req.body;
//     const user = await userModel.findByIdAndUpdate(
//       userId,
//       { username, email },
//       { new: true }
//     ).select("-password");
//     return res.status(200).json({ user });
//   } catch (error) {
//     return res.status(500).json({ message: "Internal server error" });
//   }
// };

// export const changePassword = async (req, res) => {
//   try {
//     const { oldPassword, newPassword } = req.body;

//     if (!oldPassword || !newPassword) {
//       return res.status(400).json({ message: "Both passwords are required" });
//     }

//     if (newPassword.length < 6) {
//       return res
//         .status(400)
//         .json({ message: "New password must be at least 6 characters" });
//     }

//     if (newPassword === oldPassword) {
//       return res
//         .status(400)
//         .json({ message: "New password must be different from old password" });
//     }
    
//     const user = await userModel.findById(req.user.id);
//     if (!user) {
//       return res.status(404).json({ message: "User not found" });
//     }

//     // Check old password before saving new one
//     const isMatch = await bcrypt.compare(oldPassword, user.password);
//     if (!isMatch) {
//       return res.status(401).json({ message: "Old password is incorrect" });
//     }

//     user.password = newPassword;
//     await user.save();

//     return res.status(200).json({ message: "Password changed successfully" });
//   } catch (error) {
//     return res.status(500).json({ message: "Internal server error" });
//   }
// };

export const logOut = async (req, res) => {
  try {
    
  } catch (error) {}
};
