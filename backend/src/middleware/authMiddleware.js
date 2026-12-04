
import User from "../models/User.js";
import { verifyToken } from "../utils/tokenUtils.js";

const authMiddleware = async (req, res, next) => {
  try {
    const token = req.cookies?.cyberquest_token;

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Authentication required. Please log in.",
      });
    }

    const decoded = verifyToken(token);

    const user = await User.findById(decoded.userId).select(
      "-password -__v"
    );

    if (!user || !user.isActive) {
      return res.status(401).json({
        success: false,
        message: "User not found or account is inactive.",
      });
    }

    req.user = user;

    next();
  } catch (error) {
    if (
      error.name === "JsonWebTokenError" ||
      error.name === "TokenExpiredError"
    ) {
      return res.status(401).json({
        success: false,
        message: "Invalid or expired authentication token.",
      });
    }

    next(error);
  }
};

export default authMiddleware;
