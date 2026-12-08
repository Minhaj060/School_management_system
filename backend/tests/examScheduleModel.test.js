
const test = require("node:test");
const assert = require("node:assert/strict");

const db = require("../config/db");
const examScheduleModel = require("../models/examScheduleModel");

const validSchedule = {
    exam_id: 1,
    subject_id: 2,
    exam_date: "2026-12-15",
    start_time: "09:00",
    end_time: "11:00",
    room: "Room 101"
};

test("getAllExamSchedules should return all schedules", async () => {
    const originalQuery = db.query;

    db.query = async () => [[
        { schedule_id: 1, exam_id: 1, subject_id: 2 },
        { schedule_id: 2, exam_id: 1, subject_id: 3 }
    ]];

    try {
        const result = await examScheduleModel.getAllExamSchedules();
        assert.equal(result.length, 2);
        assert.equal(result[0].schedule_id, 1);
    } finally {
        db.query = originalQuery;
    }
});

test("getExamScheduleById should return a schedule", async () => {
    const originalQuery = db.query;

    db.query = async () => [[
        { schedule_id: 1, exam_id: 1, subject_id: 2 }
    ]];

    try {
        const result = await examScheduleModel.getExamScheduleById(1);
        assert.equal(result.schedule_id, 1);
    } finally {
        db.query = originalQuery;
    }
});

test("getExamScheduleById should return undefined when not found", async () => {
    const originalQuery = db.query;

    db.query = async () => [[]];

    try {
        const result = await examScheduleModel.getExamScheduleById(999);
        assert.equal(result, undefined);
    } finally {
        db.query = originalQuery;
    }
});

test("getSchedulesByExamId should return schedules for an exam", async () => {
    const originalQuery = db.query;

    db.query = async () => [[
        { schedule_id: 1, exam_id: 5 },
        { schedule_id: 2, exam_id: 5 }
    ]];

    try {
        const result = await examScheduleModel.getSchedulesByExamId(5);
        assert.equal(result.length, 2);
        assert.equal(result[0].exam_id, 5);
    } finally {
        db.query = originalQuery;
    }
});

test("createExamSchedule should return the inserted ID", async () => {
    const originalQuery = db.query;

    db.query = async () => [{ insertId: 10 }];

    try {
        const result = await examScheduleModel.createExamSchedule(validSchedule);
        assert.equal(result, 10);
    } finally {
        db.query = originalQuery;
    }
});

test("updateExamSchedule should return affected rows", async () => {
    const originalQuery = db.query;

    db.query = async () => [{ affectedRows: 1 }];

    try {
        const result = await examScheduleModel.updateExamSchedule(1, validSchedule);
        assert.equal(result, 1);
    } finally {
        db.query = originalQuery;
    }
});

test("deleteExamSchedule should return affected rows", async () => {
    const originalQuery = db.query;

    db.query = async () => [{ affectedRows: 1 }];

    try {
        const result = await examScheduleModel.deleteExamSchedule(1);
        assert.equal(result, 1);
    } finally {
        db.query = originalQuery;
    }
});
