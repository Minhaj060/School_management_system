
const { test, after } = require("node:test");
const assert = require("node:assert/strict");

const db = require("../config/db");
const generalAccountModel = require("../models/generalAccountModel");

test("General Account Model - getSummary should return income, expense and balance", async () => {
    const result = await generalAccountModel.getSummary();

    assert.ok(result);
    assert.ok("total_income" in result);
    assert.ok("total_expense" in result);
    assert.ok("balance" in result);

    assert.equal(
        result.balance,
        result.total_income - result.total_expense
    );
});

test("General Account Model - getLedger should return an array", async () => {
    const result = await generalAccountModel.getLedger();

    assert.ok(Array.isArray(result));
});

test("General Account Model - ledger records should contain required fields", async () => {
    const result = await generalAccountModel.getLedger();

    if (result.length > 0) {
        const firstRecord = result[0];

        assert.ok("id" in firstRecord);
        assert.ok("type" in firstRecord);
        assert.ok("category" in firstRecord);
        assert.ok("amount" in firstRecord);
        assert.ok("transaction_date" in firstRecord);
        assert.ok("description" in firstRecord);
    }
});

test("General Account Model - getLedgerByDateRange should return an array", async () => {
    const result = await generalAccountModel.getLedgerByDateRange(
        "2026-01-01",
        "2026-12-31"
    );

    assert.ok(Array.isArray(result));
});

// Close database connection after all tests
after(async () => {
    await db.end();
});
