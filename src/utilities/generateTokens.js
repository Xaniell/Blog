import jwt from "jsonwebtoken";
import "dotenv/config";

export const generateAccessToken = (user) => {
    return jwt.sign(user, process.env.JWT_ACCESS_TOKEN_SECRET, {
      expiresIn: "15m",
    });
};

export const generateRefreshToken = (user) => {
    return jwt.sign(user, process.env.JWT_REFRESH_TOKEN_SECRET, {
      expiresIn: "7d",
    });
};

export const setToken = (res, accessToken, refreshToken) => {
    res.cookie("accessToken", accessToken, {
        httpOnly: true,  
        secure: process.env.NODE_ENV === "production",
        maxAge: 15 * 60 * 1000, // 15 minutes
    });
    res.cookie("refreshToken", refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    }); 
};

export const clearToken = (res) => {
    res.clearCookie("accessToken");
    res.clearCookie("refreshToken");
}