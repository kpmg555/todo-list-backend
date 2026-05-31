const { Router } = require("express");
const { body } = require("express-validator");
const { firebaseLogin, me } = require("../controllers/auth.controller");
const authMiddleware = require("../middleware/auth");
const validate = require("../middleware/validate");

const router = Router();

router.post(
  "/firebase-login",
  [body("idToken").notEmpty().withMessage("idToken requerido")],
  validate,
  firebaseLogin
);

router.get("/me", authMiddleware, me);

module.exports = router;
