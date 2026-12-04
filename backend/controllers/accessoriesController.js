
const accessoriesModel = require("../models/accessoriesModel");

const accessoryFactory = require("../utils/accessoryFactory");

const {
    AccessoryValidationContext,
    strategies
} = require("../utils/accessoryValidationStrategy");

class AccessoriesController {


constructor() {
    this.generateStudentIdCard =
        this.generateStudentIdCard.bind(this);

    this.generateTeacherIdCard =
        this.generateTeacherIdCard.bind(this);

    this.generateStaffIdCard =
        this.generateStaffIdCard.bind(this);

    this.generateCertificate =
        this.generateCertificate.bind(this);

    this.generateAdmitCard =
        this.generateAdmitCard.bind(this);

    this.getInstituteSettings =
        this.getInstituteSettings.bind(this);
}


    // ================= COMMON GENERATION METHOD =================

    async generateDocument(type, params, res) {
        try {
            const strategy = strategies[type];

            if (!strategy) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid document type"
                });
            }

            const validation = new AccessoryValidationContext(strategy);
            const errors = validation.validate(params);

            if (errors.length > 0) {
                return res.status(400).json({
                    success: false,
                    errors
                });
            }

            const generator = accessoryFactory.createGenerator(type);

            if (!generator) {
                return res.status(400).json({
                    success: false,
                    message: "Document generator not found"
                });
            }

            const data = await generator.generate(accessoriesModel, params);

            if (!data || (Array.isArray(data) && data.length === 0)) {
                return res.status(404).json({
                    success: false,
                    message: "Document information not found"
                });
            }

            return res.status(200).json({
                success: true,
                document_type: type,
                data
            });

        } catch (error) {
            console.error("Accessories Controller Error:", error);

            return res.status(500).json({
                success: false,
                message: "Failed to generate document"
            });
        }
    }

    // ================= STUDENT ID CARD =================

    async generateStudentIdCard(req, res) {
        return this.generateDocument(
            "student_id",
            { studentId: req.params.studentId },
            res
        );
    }

    // ================= TEACHER ID CARD =================

    async generateTeacherIdCard(req, res) {
        return this.generateDocument(
            "teacher_id",
            { teacherId: req.params.teacherId },
            res
        );
    }

    // ================= STAFF ID CARD =================

    async generateStaffIdCard(req, res) {
        return this.generateDocument(
            "staff_id",
            { staffId: req.params.staffId },
            res
        );
    }

    // ================= CERTIFICATE =================

    async generateCertificate(req, res) {
        return this.generateDocument(
            "certificate",
            { studentId: req.params.studentId },
            res
        );
    }

    // ================= ADMIT CARD =================

    async generateAdmitCard(req, res) {
        return this.generateDocument(
            "admit_card",
            {
                studentId: req.params.studentId,
                examId: req.params.examId
            },
            res
        );
    }

    // ================= INSTITUTE SETTINGS =================

    async getInstituteSettings(req, res) {
        try {
            const data = await accessoriesModel.getInstituteSettings();

            if (!data) {
                return res.status(404).json({
                    success: false,
                    message: "Institute settings not found"
                });
            }

            return res.status(200).json({
                success: true,
                data
            });

        } catch (error) {
            console.error("Institute Settings Error:", error);

            return res.status(500).json({
                success: false,
                message: "Failed to retrieve institute settings"
            });
        }
    }
}

module.exports = new AccessoriesController();
