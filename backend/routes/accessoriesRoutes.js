
const express = require("express");
const router = express.Router();

const accessoriesController = require("../controllers/accessoriesController");

const {
    authenticateToken,
    authorizePermission
} = require("../middleware/authMiddleware");

// All Accessories routes require authentication
router.use(authenticateToken);

// Student ID card
router.get(
    "/student-id/:studentId",
    authorizePermission("accessories:generate"),
    accessoriesController.generateStudentIdCard
);

// Teacher ID card
router.get(
    "/teacher-id/:teacherId",
    authorizePermission("accessories:generate"),
    accessoriesController.generateTeacherIdCard
);

// Staff ID card
router.get(
    "/staff-id/:staffId",
    authorizePermission("accessories:generate"),
    accessoriesController.generateStaffIdCard
);

// Student certificate
router.get(
    "/certificate/:studentId",
    authorizePermission("accessories:generate"),
    accessoriesController.generateCertificate
);

// Examination admit card
router.get(
    "/admit-card/:studentId/:examId",
    authorizePermission("accessories:generate"),
    accessoriesController.generateAdmitCard
);

// Institute information
router.get(
    "/institute-settings",
    authorizePermission("accessories:generate"),
    accessoriesController.getInstituteSettings
);

module.exports = router;
