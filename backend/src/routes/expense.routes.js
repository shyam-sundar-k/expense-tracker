const router = require("express").Router();
const auth = require("../middleware/auth.middleware");
const ctrl = require("../controllers/expense.controller");

router.get("/", auth, ctrl.getExpenses);
router.post("/", auth, ctrl.addExpense);
router.put("/:id", auth, ctrl.updateExpense);
router.delete("/:id", auth, ctrl.deleteExpense);
router.put("/:id/push", auth, ctrl.pushForApproval);
router.put("/:id/approve", auth, ctrl.approveExpense);
router.put("/:id/reject", auth, ctrl.rejectExpense);

module.exports = router;
