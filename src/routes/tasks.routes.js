const { Router } = require("express");
const { body } = require("express-validator");
const { getTask, updateTask, toggleTask, deleteTask } = require("../controllers/tasks.controller");
const authMiddleware = require("../middleware/auth");
const validate = require("../middleware/validate");

const router = Router();

router.use(authMiddleware);

router.get("/:id", getTask);

router.put(
  "/:id",
  [body("title").optional().trim().notEmpty().withMessage("Título no puede estar vacío")],
  validate,
  updateTask
);

router.patch("/:id/toggle", toggleTask);

router.delete("/:id", deleteTask);

module.exports = router;
