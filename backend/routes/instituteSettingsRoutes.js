
const express = require("express");
const router = express.Router();

const {
    getInstituteSettings,
    updateInstituteSettings
} = require("../controllers/instituteSettingsController");

const {
    authenticateToken,
    authorizePermission
} = require("../middleware/authMiddleware");

// All institute settings routes require authentication
router.use(authenticateToken);


// ================= INSTITUTE SETTINGS =================

// View institute settings
router.get(
    "/",
    authorizePermission("institute-settings:read"),
    getInstituteSettings
);

// Create or update institute settings (Admin only)
router.put(
    "/",
    authorizePermission("institute-settings:update"),
    updateInstituteSettings
);


module.exports = router;
