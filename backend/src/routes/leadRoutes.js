const router = require("express").Router();

const authMiddleware = require("../middleware/authMiddleware");

const roleMiddleware = require("../middleware/roleMiddleware");

const {
  createLead,
  getLeads,
  updateLead,
  deleteLead,
  getStats,
} = require("../controllers/leadController");

router.post(
  "/",
  authMiddleware,
  roleMiddleware("manager", "admin"),
  createLead
);

router.get(
  "/",
  authMiddleware,
  getLeads
);

router.put(
  "/:id",
  authMiddleware,
  updateLead
);

router.delete(
  "/:id",
  authMiddleware,
  deleteLead
);

router.get(
  "/stats/dashboard",
  authMiddleware,
  getStats
);

module.exports = router;