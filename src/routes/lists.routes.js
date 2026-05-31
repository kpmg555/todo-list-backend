const { Router } = require("express");
const { body } = require("express-validator");
const { getLists, getList, createList, updateList, deleteList } = require("../controllers/lists.controller");
const { getTasks, createTask } = require("../controllers/tasks.controller");
const authMiddleware = require("../middleware/auth");
const validate = require("../middleware/validate");

const router = Router();

router.use(authMiddleware);

router.get("/", getLists);
router.get("/:id", getList);

router.post(
  "/",
  [body("title").trim().notEmpty().withMessage("Título requerido")],
  validate,
  createList
);

router.put(
  "/:id",
  [body("title").optional().trim().notEmpty().withMessage("Título no puede estar vacío")],
  validate,
  updateList
);

router.delete("/:id", deleteList);

// Tareas anidadas en lista
router.get("/:listId/tasks", getTasks);

router.post(
  "/:listId/tasks",
  [body("title").trim().notEmpty().withMessage("Título requerido")],
  validate,
  createTask
);

module.exports = router;
