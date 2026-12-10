const router = require("express").Router();
const { getCurrentUser, updateProfile } = require("../controllers/users");
const { validateUserId } = require("../middlewares/validation");

router.get("/me", getCurrentUser);
router.patch("/me", updateProfile);
router.get("/:userId", validateUserId, getUser);

module.exports = router;
