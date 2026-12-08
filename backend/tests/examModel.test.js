
const test = require("node:test");
const assert = require("node:assert/strict");

const db = require("../config/db");
const Exam = require("../models/examModel");

test("getAllExams should return all exams", async () => {
    const original = db.query;

    try {
        db.query = async () => [[
            { exam_id: 1, exam_name: "Final Exam" },
            { exam_id: 2, exam_name: "Midterm Exam" }
        ]];

        const result = await Exam.getAllExams();

        assert.equal(result.length, 2);
        assert.equal(result[0].exam_name, "Final Exam");
    } finally {
        db.query = original;
    }
});

test("getExamById should return exam by ID", async () => {
    const original = db.query;

    try {
        db.query = async () => [[
            { exam_id: 1, exam_name: "Final Exam" }
        ]];

        const result = await Exam.getExamById(1);

        assert.equal(result.exam_id, 1);
        assert.equal(result.exam_name, "Final Exam");
    } finally {
        db.query = original;
    }
});

test("getExamById should return undefined when exam does not exist", async () => {
    const original = db.query;

    try {
        db.query = async () => [[]];

        const result = await Exam.getExamById(99);

        assert.equal(result, undefined);
    } finally {
        db.query = original;
    }
});

test("createExam should insert a new exam and return insert ID", async () => {
    const original = db.query;

    try {
        db.query = async () => [{
            insertId: 10,
            affectedRows: 1
        }];

        const result = await Exam.createExam({
            exam_name: "Final Exam",
            class_id: 1,
            academic_year: "2026",
            start_date: "2026-12-10",
            end_date: "2026-12-20",
            status: "scheduled"
        });

        assert.equal(result, 10);
    } finally {
        db.query = original;
    }
});

test("updateExam should return affected rows", async () => {
    const original = db.query;

    try {
        db.query = async () => [{
            affectedRows: 1
        }];

        const result = await Exam.updateExam(1, {
            exam_name: "Updated Exam",
            class_id: 1,
            academic_year: "2026",
            start_date: "2026-12-10",
            end_date: "2026-12-20",
            status: "scheduled"
        });

        assert.equal(result, 1);
    } finally {
        db.query = original;
    }
});

test("deleteExam should return affected rows", async () => {
    const original = db.query;

    try {
        db.query = async () => [{
            affectedRows: 1
        }];

        const result = await Exam.deleteExam(1);

        assert.equal(result, 1);
    } finally {
        db.query = original;
    }
});

test("publishExamResult should return affected rows", async () => {
    const original = db.query;

    try {
        db.query = async () => [{
            affectedRows: 1
        }];

        const result = await Exam.publishExamResult(1);

        assert.equal(result, 1);
    } finally {
        db.query = original;
    }
});

test("unpublishExamResult should return affected rows", async () => {
    const original = db.query;

    try {
        db.query = async () => [{
            affectedRows: 1
        }];

        const result = await Exam.unpublishExamResult(1);

        assert.equal(result, 1);
    } finally {
        db.query = original;
    }
});
