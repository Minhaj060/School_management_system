
const InstituteSettingsModel = require("../models/instituteSettingsModel");

// Validate email
const validEmail = email => {
    if (!email) return true;

    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

// Send error response
const sendError = (res, error) => {
    console.error(error);

    return res.status(500).json({
        success: false,
        message: "Server error."
    });
};


// ================= INSTITUTE SETTINGS =================

// Get institute settings
exports.getInstituteSettings = async (req, res) => {
    try {
        const data = await InstituteSettingsModel.getInstituteSettings();

        res.json({
            success: true,
            data
        });

    } catch (error) {
        sendError(res, error);
    }
};


// Create or update institute settings
exports.updateInstituteSettings = async (req, res) => {
    try {
        const {
            institute_name,
            eiin,
            address,
            phone,
            email,
            website,
            logo_path,
            academic_year
        } = req.body;

        // Required field validation
        if (!institute_name || !institute_name.trim()) {
            return res.status(400).json({
                success: false,
                message: "Institute name is required."
            });
        }

        // Field length validation
        if (
            institute_name.trim().length > 200 ||
            (eiin && String(eiin).length > 50) ||
            (phone && String(phone).length > 20) ||
            (email && String(email).length > 100) ||
            (website && String(website).length > 200) ||
            (logo_path && String(logo_path).length > 255) ||
            (academic_year && String(academic_year).length > 20)
        ) {
            return res.status(400).json({
                success: false,
                message: "One or more fields exceed the allowed length."
            });
        }

        // Email validation
        if (!validEmail(email)) {
            return res.status(400).json({
                success: false,
                message: "Please provide a valid email address."
            });
        }

        const settingsData = {
            institute_name: institute_name.trim(),
            eiin: eiin?.trim() || null,
            address: address?.trim() || null,
            phone: phone?.trim() || null,
            email: email?.trim() || null,
            website: website?.trim() || null,
            logo_path: logo_path?.trim() || null,
            academic_year: academic_year?.trim() || null
        };

        const result = await InstituteSettingsModel.saveInstituteSettings(
            settingsData
        );

        res.json({
            success: true,
            message: "Institute settings saved successfully.",
            data: result
        });

    } catch (error) {
        sendError(res, error);
    }
};
