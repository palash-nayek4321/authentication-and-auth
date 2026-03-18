module.exports = (req, res, next) => {
  if (req.user.role !== "admin") {
    return res.render("error", { message: "Access denied" });
  }
  next();
};