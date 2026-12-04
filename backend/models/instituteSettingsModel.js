
const db = require("../config/db");

class InstituteSettingsModel {

    // ================= INSTITUTE SETTINGS =================

    // Get institute settings
    async getInstituteSettings() {
        const [rows] = await db.query(
            `SELECT *
             FROM institute_settings
             ORDER BY setting_id ASC
             LIMIT 1`
        );

        return rows[0] || null;
    }


    // Create or update institute settings
    async saveInstituteSettings(data) {

        // Check whether institute settings already exist
        const existingSettings = await this.getInstituteSettings();

        if (existingSettings) {

            // Update existing settings
            const [result] = await db.query(
                `UPDATE institute_settings
                 SET institute_name = ?,
                     eiin = ?,
                     address = ?,
                     phone = ?,
                     email = ?,
                     website = ?,
                     logo_path = ?,
                     academic_year = ?
                 WHERE setting_id = ?`,
                [
                    data.institute_name,
                    data.eiin,
                    data.address,
                    data.phone,
                    data.email,
                    data.website,
                    data.logo_path,
                    data.academic_year,
                    existingSettings.setting_id
                ]
            );

            return await this.getInstituteSettings();
        }

        // Create new institute settings
        const [result] = await db.query(
            `INSERT INTO institute_settings
             (
                institute_name,
                eiin,
                address,
                phone,
                email,
                website,
                logo_path,
                academic_year
             )
             VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
            [
                data.institute_name,
                data.eiin,
                data.address,
                data.phone,
                data.email,
                data.website,
                data.logo_path,
                data.academic_year
            ]
        );

        // Return newly created settings
        return await this.getInstituteSettings();
    }

}

module.exports = new InstituteSettingsModel();
