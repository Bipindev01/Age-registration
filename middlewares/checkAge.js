// middlewares/checkAge.js
function checkAge(req, res, next) {
  const age = parseInt(req.query.age);

  if (!age || age < 18) {
    return res.send("not allowed");
  }

  next(); // continue to controller
}

module.exports = checkAge;
