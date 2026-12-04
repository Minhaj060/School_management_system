const express = require("express");
const router = express.Router();

const {
    getLedger,
    getSummary,
    getLedgerByDateRange
} = require("../controllers/generalAccountController");

const { authenticateToken } = require("../middleware/authMiddleware");

// General Accounts - Ledger
router.get("/ledger", authenticateToken, getLedger);

// General Accounts - Summary
router.get("/summary", authenticateToken, getSummary);

// General Accounts - Ledger by date range
router.get("/ledger/date-range", authenticateToken, getLedgerByDateRange);

module.exports = router;