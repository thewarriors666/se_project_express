const router = require("express").Router();
const { NOT_FOUND } = require("../utils/error");
const { login, createUser } = require("../controllers/users");
const { getItems } = require("../controllers/clothingItem");
const auth = require("../middlewares/auth");
const {
  validateCreateUser,
  validateUserInfo,
} = require("../middlewares/validation");

const userRouter = require("./users");
const clothingItem = require("./clothingItem");

router.post("/signin", validateUserInfo, login);
router.post("/signup", validateCreateUser, createUser);
router.get("/items", getItems);

router.use(auth);
router.use("/users", userRouter);
router.use("/items", clothingItem);

router.use((req, res) => {
  res.status(NOT_FOUND).send({ message: "Router not found" });
});

module.exports = router;
