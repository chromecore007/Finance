const router = require("express").Router();
const auth = require("../middleware/auth");
const authorize = require("../middleware/role");

const {
  createRecord,
  getRecords,
  updateRecord,
  deleteRecord
} = require("../controllers/recordController");

router.post("/", auth, authorize(["admin"]), createRecord);
router.get("/", auth, getRecords);
router.put("/:id", auth, authorize(["admin"]), updateRecord);
router.delete("/:id", auth, authorize(["admin"]), deleteRecord);

module.exports = router;