
const test = require("node:test");
const assert = require("node:assert/strict");

const db = require("../config/db");
const Result = require("../models/resultModel");

const validData = {
    exam_id: 1,
    student_id: 2,
    subject_id: 3,
    marks: 85,
    grade: "A",
    grade_point: 4.0,
    remarks: "Good"
};

test("getAllResults should return all results", async () => {
    const originalQuery = db.query;

    db.query = async () => [[
        { result_id: 1, student_id: 2, marks: 85 },
        { result_id: 2, student_id: 3, marks: 90 }
    ]];

    try {
        const results = await Result.getAllResults();

        assert.equal(results.length, 2);
        assert.equal(results[0].result_id, 1);
    } finally {
        db.query = originalQuery;
    }
});

test("getResultById should return a result", async () => {
    const originalQuery = db.query;

    db.query = async () => [[
        { result_id: 1, student_id: 2, marks: 85 }
    ]];

    try {
        const result = await Result.getResultById(1);

        assert.equal(result.result_id, 1);
        assert.equal(result.marks, 85);
    } finally {
        db.query = originalQuery;
    }
});

test("getResultById should return undefined when result does not exist", async () => {
    const originalQuery = db.query;

    db.query = async () => [[]];

    try {
        const result = await Result.getResultById(999);

        assert.equal(result, undefined);
    } finally {
        db.query = originalQuery;
    }
});

test("getResultsByStudentId should return student results", async () => {
    const originalQuery = db.query;

    db.query = async () => [[
        { result_id: 1, student_id: 2, marks: 85 },
        { result_id: 2, student_id: 2, marks: 90 }
    ]];

    try {
        const results = await Result.getResultsByStudentId(2);

        assert.equal(results.length, 2);
        assert.equal(results[0].student_id, 2);
    } finally {
        db.query = originalQuery;
    }
});

test("getResultsByExamId should return exam results", async () => {
    const originalQuery = db.query;

    db.query = async () => [[
        { result_id: 1, exam_id: 1, marks: 85 },
        { result_id: 2, exam_id: 1, marks: 90 }
    ]];

    try {
        const results = await Result.getResultsByExamId(1);

        assert.equal(results.length, 2);
        assert.equal(results[0].exam_id, 1);
    } finally {
        db.query = originalQuery;
    }
});

test("createResult should return the inserted result ID", async () => {
    const originalQuery = db.query;

    db.query = async () => [{ insertId: 10 }];

    try {
        const resultId = await Result.createResult(validData);

        assert.equal(resultId, 10);
    } finally {
        db.query = originalQuery;
    }
});

test("updateResult should return affected rows", async () => {
    const originalQuery = db.query;

    db.query = async () => [{ affectedRows: 1 }];

    try {
        const affectedRows = await Result.updateResult(1, validData);

        assert.equal(affectedRows, 1);
    } finally {
        db.query = originalQuery;
    }
});

test("deleteResult should return affected rows", async () => {
    const originalQuery = db.query;

    db.query = async () => [{ affectedRows: 1 }];

    try {
        const affectedRows = await Result.deleteResult(1);

        assert.equal(affectedRows, 1);
    } finally {
        db.query = originalQuery;
    }
});
