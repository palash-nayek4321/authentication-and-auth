exports.getHome = (req, res) => {
  res.render("home", { user: req.user || null });
};

exports.getRegister = (req, res) => {
  res.render("register", {
    error: null,
    user: req.user || null
  });
};

exports.getLogin = (req, res) => {
  res.render("login", {
    error: null,
    user: req.user || null
  });
};

exports.getDashboard = (req, res) => {
  res.render("dashboard", { user: req.user });
};

exports.getAdmin = (req, res) => {
  res.render("admin", { user: req.user });
};

exports.getAboutYou = (req, res) => {
  res.render("about-you", { user: req.user || null });
};

exports.getAboutMe = (req, res) => {
  res.render("about-me", { user: req.user || null });
};
