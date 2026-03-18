const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");
const pageController = require("../controllers/pageController");
const isAuth = require("../middleware/isAuth");
const isAdmin = require("../middleware/isAdmin");

router.get("/", pageController.getHome);

router.get("/register", pageController.getRegister);
router.post("/register", authController.postRegister);

router.get("/login", pageController.getLogin);
router.post("/login", authController.postLogin);

router.get("/dashboard", isAuth, pageController.getDashboard);
router.get("/admin", isAuth, isAdmin, pageController.getAdmin);
router.get("/about-you", pageController.getAboutYou);
router.get("/about-me", isAuth, pageController.getAboutMe);

router.get("/logout", authController.logout);

module.exports = router;
