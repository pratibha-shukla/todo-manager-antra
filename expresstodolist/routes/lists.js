const express = require("express");
const router = express.Router();
const listsController = require("../controller/list");
const { authMiddleware } = require("../middlewares/auth");

router.use(authMiddleware);

router.get("/",  listsController.getLists);
router.post("/", listsController.createList);
router.get("/:listId", listsController.getListById);
router.put("/:listId", listsController.updateList);
router.delete("/:listId", listsController.deleteList);

module.exports = router;