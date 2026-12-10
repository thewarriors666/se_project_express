const router = require("express").Router();
const { validateId } = require("../middlewares/validation");

const {
  createItem,
  getItems,
  deleteItem,
  likeItem,
  dislikeItem,
} = require("../controllers/clothingItem");
const { validateCardBody, validateId } = require("../middlewares/validation");

router.post("/", validateCardBody, createItem);

router.get("/", getItems);

router.put("/:itemId/likes", validateId, likeItem);

router.delete("/:itemId", validateId, deleteItem);
router.delete("/:itemId/likes", validateId, dislikeItem);

module.exports = router;
