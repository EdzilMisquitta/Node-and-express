const fs = require("fs");
exports.loggermiddlerwear = function (req, res, next) {
  let log = `\n${Date.now()} Method: ${req.method} Url:${req.url}`;
  fs.appendFileSync("log.txt", log, "utf-8");
  next();
};
