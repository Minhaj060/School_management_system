const GeneralAccountModel = require("../models/generalAccountModel");

// Get general account ledger
const getLedger = async (req, res) => {
    try {
        const ledger = await GeneralAccountModel.getLedger();

        res.status(200).json({
            success: true,
            data: ledger
        });
    } catch (error) {
        console.error("Get general account ledger error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to fetch general account ledger"
        });
    }
};

// Get general account summary
const getSummary = async (req, res) => {
    try {
        const summary = await GeneralAccountModel.getSummary();

        res.status(200).json({
            success: true,
            data: summary
        });
    } catch (error) {
        console.error("Get general account summary error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to fetch general account summary"
        });
    }
};

// Get ledger by date range
const getLedgerByDateRange = async (req, res) => {
    try {
        const { start_date, end_date } = req.query;

        if (!start_date || !end_date) {
            return res.status(400).json({
                success: false,
                message: "Start date and end date are required"
            });
        }

        const ledger = await GeneralAccountModel.getLedgerByDateRange(
            start_date,
            end_date
        );

        res.status(200).json({
            success: true,
            data: ledger
        });
    } catch (error) {
        console.error("Get general account ledger by date range error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to fetch ledger by date range"
        });
    }
};

module.exports = {
    getLedger,
    getSummary,
    getLedgerByDateRange
};