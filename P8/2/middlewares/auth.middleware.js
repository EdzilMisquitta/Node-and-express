import jwt from "jsonwebtoken";
export const authmiddleware = (req, res, next) => {
  try {
    const TokenHeader = req.headers["authorization"];
    if (!TokenHeader) {
      return next();
    }
    if (!TokenHeader.startsWith("Bearer ")) {
      return res
        .status(400)
        .json({ error: "authorization header must start with Bearer" });
    }

    const Token = TokenHeader.split(" ")[1];
    const decode = jwt.verify(Token, process.env.JWT_SECRET);
    console.log("The message is ", decode);
    req.user = decode;
    next();
  } catch (error) {
    console.log("ERROR NAME:", error.name);
    console.log("ERROR MESSAGE:", error.message);
    console.log("ERROR STACK:", error.stack);
    return res.status(401).json({
      error_Message: error.message,
    });
  }
};

export const ensureAuthenticated = async (req, res, next) => {
  console.log(req.user);
  if (!req.user) {
    return res
      .status(401)
      .json({ error: "You must be authenticated to access this" });
  }
  next();
};

export const restrictRole = (role) => {
  return (req, res, next) => {
    if (req.user.role !== role) {
      return res
        .status(401)
        .json({ error: "You are not authorized to access this resource" });
    }
    return next();
  };
};
