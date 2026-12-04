
const db = require("../config/db");

// Get all general ledger entries
const getLedger = async () => {
    const [rows] = await db.query(`
        SELECT
            income_id AS id,
            'income' AS type,
            source AS category,
            amount,
            income_date AS transaction_date,
            description
        FROM income

        UNION ALL

        SELECT
            expense_id AS id,
            'expense' AS type,
            category,
            amount,
            expense_date AS transaction_date,
            description
        FROM expenses

        ORDER BY transaction_date DESC, id DESC
    `);

    return rows;
};

// Get general account summary
const getSummary = async () => {
    const [incomeRows] = await db.query(`
        SELECT COALESCE(SUM(amount), 0) AS total_income
        FROM income
    `);

    const [expenseRows] = await db.query(`
        SELECT COALESCE(SUM(amount), 0) AS total_expense
        FROM expenses
    `);

    const totalIncome = Number(incomeRows[0].total_income);
    const totalExpense = Number(expenseRows[0].total_expense);

    return {
        total_income: totalIncome,
        total_expense: totalExpense,
        balance: totalIncome - totalExpense
    };
};

// Get ledger by date range
const getLedgerByDateRange = async (startDate, endDate) => {
    const [rows] = await db.query(`
        SELECT
            income_id AS id,
            'income' AS type,
            source AS category,
            amount,
            income_date AS transaction_date,
            description
        FROM income
        WHERE income_date BETWEEN ? AND ?

        UNION ALL

        SELECT
            expense_id AS id,
            'expense' AS type,
            category,
            amount,
            expense_date AS transaction_date,
            description
        FROM expenses
        WHERE expense_date BETWEEN ? AND ?

        ORDER BY transaction_date DESC, id DESC
    `, [startDate, endDate, startDate, endDate]);

    return rows;
};

module.exports = {
    getLedger,
    getSummary,
    getLedgerByDateRange
};
