const { Router } = require("express");
const { search } = require("../controllers/search.controller");
const authMiddleware = require("../middleware/auth");

const router = Router();

router.use(authMiddleware);
router.get("/", search);

module.exports = router;
