
const { test, after } = require("node:test");
const assert = require("node:assert/strict");

const db = require("../config/db");
const controller = require("../controllers/generalAccountController");

const createMockResponse = () => {
    return {
        statusCode: null,
        responseData: null,

        status(code) {
            this.statusCode = code;
            return this;
        },

        json(data) {
            this.responseData = data;
            return this;
        }
    };
};

// Test 1: Get Ledger
test("General Account Controller - getLedger should return success response", async () => {
    const req = {};
    const res = createMockResponse();

    await controller.getLedger(req, res);

    assert.equal(res.statusCode, 200);
    assert.equal(res.responseData.success, true);
    assert.ok(Array.isArray(res.responseData.data));
});

// Test 2: Get Summary
test("General Account Controller - getSummary should return success response", async () => {
    const req = {};
    const res = createMockResponse();

    await controller.getSummary(req, res);

    assert.equal(res.statusCode, 200);
    assert.equal(res.responseData.success, true);

    assert.ok(res.responseData.data);
    assert.ok("total_income" in res.responseData.data);
    assert.ok("total_expense" in res.responseData.data);
    assert.ok("balance" in res.responseData.data);
});

// Test 3: Missing Date Validation
test("General Account Controller - getLedgerByDateRange should reject missing dates", async () => {
    const req = {
        query: {}
    };

    const res = createMockResponse();

    await controller.getLedgerByDateRange(req, res);

    assert.equal(res.statusCode, 400);
    assert.equal(
        res.responseData.message,
        "Start date and end date are required"
    );
});

// Test 4: Get Ledger By Date Range
test("General Account Controller - getLedgerByDateRange should return success response", async () => {
    const req = {
        query: {
            start_date: "2026-01-01",
            end_date: "2026-12-31"
        }
    };

    const res = createMockResponse();

    await controller.getLedgerByDateRange(req, res);

    assert.equal(res.statusCode, 200);
    assert.equal(res.responseData.success, true);
    assert.ok(Array.isArray(res.responseData.data));
});

// Close database pool after all tests
after(async () => {
    await db.end();
});
