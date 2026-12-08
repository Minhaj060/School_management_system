
const test = require("node:test");
const assert = require("node:assert/strict");

const ExamSchedule = require("../models/examScheduleModel");
const controller = require("../controllers/examScheduleController");

const mockResponse = () => ({
    statusCode: 200,
    body: null,

    status(code) {
        this.statusCode = code;
        return this;
    },

    json(data) {
        this.body = data;
        return this;
    }
});

const validSchedule = {
    exam_id: 1,
    subject_id: 2,
    exam_date: "2026-12-15",
    start_time: "09:00",
    end_time: "11:00",
    room: "Room 101"
};

test("getAllExamSchedules should return all schedules", async () => {
    const original = ExamSchedule.getAllExamSchedules;

    try {
        ExamSchedule.getAllExamSchedules = async () => [
            { schedule_id: 1, exam_id: 1, subject_id: 2 }
        ];

        const res = mockResponse();
        await controller.getAllExamSchedules({}, res);

        assert.equal(res.statusCode, 200);
        assert.equal(res.body.success, true);
        assert.equal(res.body.data.length, 1);
    } finally {
        ExamSchedule.getAllExamSchedules = original;
    }
});

test("getAllExamSchedules should return 500 when model fails", async () => {
    const original = ExamSchedule.getAllExamSchedules;

    try {
        ExamSchedule.getAllExamSchedules = async () => {
            throw new Error("Database error");
        };

        const res = mockResponse();
        await controller.getAllExamSchedules({}, res);

        assert.equal(res.statusCode, 500);
        assert.equal(res.body.success, false);
    } finally {
        ExamSchedule.getAllExamSchedules = original;
    }
});

test("getExamScheduleById should return schedule by ID", async () => {
    const original = ExamSchedule.getExamScheduleById;

    try {
        ExamSchedule.getExamScheduleById = async () => ({
            schedule_id: 1,
            exam_id: 1
        });

        const res = mockResponse();
        await controller.getExamScheduleById(
            { params: { id: "1" } },
            res
        );

        assert.equal(res.statusCode, 200);
        assert.equal(res.body.data.schedule_id, 1);
    } finally {
        ExamSchedule.getExamScheduleById = original;
    }
});

test("getExamScheduleById should reject invalid ID", async () => {
    const res = mockResponse();

    await controller.getExamScheduleById(
        { params: { id: "abc" } },
        res
    );

    assert.equal(res.statusCode, 400);
});

test("getExamScheduleById should return 404 when schedule does not exist", async () => {
    const original = ExamSchedule.getExamScheduleById;

    try {
        ExamSchedule.getExamScheduleById = async () => undefined;

        const res = mockResponse();
        await controller.getExamScheduleById(
            { params: { id: "99" } },
            res
        );

        assert.equal(res.statusCode, 404);
    } finally {
        ExamSchedule.getExamScheduleById = original;
    }
});

test("getSchedulesByExamId should return schedules by exam ID", async () => {
    const original = ExamSchedule.getSchedulesByExamId;

    try {
        ExamSchedule.getSchedulesByExamId = async () => [
            { schedule_id: 1, exam_id: 1 }
        ];

        const res = mockResponse();
        await controller.getSchedulesByExamId(
            { params: { examId: "1" } },
            res
        );

        assert.equal(res.statusCode, 200);
        assert.equal(res.body.data.length, 1);
    } finally {
        ExamSchedule.getSchedulesByExamId = original;
    }
});

test("getSchedulesByExamId should reject invalid exam ID", async () => {
    const res = mockResponse();

    await controller.getSchedulesByExamId(
        { params: { examId: "abc" } },
        res
    );

    assert.equal(res.statusCode, 400);
});

test("createExamSchedule should create schedule successfully", async () => {
    const original = ExamSchedule.createExamSchedule;

    try {
        ExamSchedule.createExamSchedule = async () => 10;

        const res = mockResponse();
        await controller.createExamSchedule(
            { body: validSchedule },
            res
        );

        assert.equal(res.statusCode, 201);
        assert.equal(res.body.success, true);
        assert.equal(res.body.data.schedule_id, 10);
    } finally {
        ExamSchedule.createExamSchedule = original;
    }
});

test("createExamSchedule should reject invalid exam ID", async () => {
    const res = mockResponse();

    await controller.createExamSchedule(
        { body: { ...validSchedule, exam_id: 0 } },
        res
    );

    assert.equal(res.statusCode, 400);
});

test("createExamSchedule should reject invalid subject ID", async () => {
    const res = mockResponse();

    await controller.createExamSchedule(
        { body: { ...validSchedule, subject_id: 0 } },
        res
    );

    assert.equal(res.statusCode, 400);
});

test("createExamSchedule should reject missing exam date", async () => {
    const res = mockResponse();

    await controller.createExamSchedule(
        { body: { ...validSchedule, exam_date: "" } },
        res
    );

    assert.equal(res.statusCode, 400);
});

test("createExamSchedule should reject invalid time range", async () => {
    const res = mockResponse();

    await controller.createExamSchedule(
        {
            body: {
                ...validSchedule,
                start_time: "11:00",
                end_time: "09:00"
            }
        },
        res
    );

    assert.equal(res.statusCode, 400);
});

test("updateExamSchedule should update schedule successfully", async () => {
    const original = ExamSchedule.updateExamSchedule;

    try {
        ExamSchedule.updateExamSchedule = async () => 1;

        const res = mockResponse();
        await controller.updateExamSchedule(
            {
                params: { id: "1" },
                body: validSchedule
            },
            res
        );

        assert.equal(res.statusCode, 200);
        assert.equal(res.body.success, true);
    } finally {
        ExamSchedule.updateExamSchedule = original;
    }
});

test("updateExamSchedule should reject invalid schedule ID", async () => {
    const res = mockResponse();

    await controller.updateExamSchedule(
        {
            params: { id: "abc" },
            body: validSchedule
        },
        res
    );

    assert.equal(res.statusCode, 400);
});

test("updateExamSchedule should reject invalid exam and subject IDs", async () => {
    const res = mockResponse();

    await controller.updateExamSchedule(
        {
            params: { id: "1" },
            body: { ...validSchedule, exam_id: 0 }
        },
        res
    );

    assert.equal(res.statusCode, 400);
});

test("updateExamSchedule should reject missing exam date", async () => {
    const res = mockResponse();

    await controller.updateExamSchedule(
        {
            params: { id: "1" },
            body: { ...validSchedule, exam_date: "" }
        },
        res
    );

    assert.equal(res.statusCode, 400);
});

test("updateExamSchedule should reject invalid time range", async () => {
    const res = mockResponse();

    await controller.updateExamSchedule(
        {
            params: { id: "1" },
            body: {
                ...validSchedule,
                start_time: "12:00",
                end_time: "10:00"
            }
        },
        res
    );

    assert.equal(res.statusCode, 400);
});

test("updateExamSchedule should return 404 when schedule does not exist", async () => {
    const original = ExamSchedule.updateExamSchedule;

    try {
        ExamSchedule.updateExamSchedule = async () => 0;

        const res = mockResponse();
        await controller.updateExamSchedule(
            {
                params: { id: "99" },
                body: validSchedule
            },
            res
        );

        assert.equal(res.statusCode, 404);
    } finally {
        ExamSchedule.updateExamSchedule = original;
    }
});

test("deleteExamSchedule should delete schedule successfully", async () => {
    const original = ExamSchedule.deleteExamSchedule;

    try {
        ExamSchedule.deleteExamSchedule = async () => 1;

        const res = mockResponse();
        await controller.deleteExamSchedule(
            { params: { id: "1" } },
            res
        );

        assert.equal(res.statusCode, 200);
    } finally {
        ExamSchedule.deleteExamSchedule = original;
    }
});

test("deleteExamSchedule should reject invalid schedule ID", async () => {
    const res = mockResponse();

    await controller.deleteExamSchedule(
        { params: { id: "abc" } },
        res
    );

    assert.equal(res.statusCode, 400);
});

test("deleteExamSchedule should return 404 when schedule does not exist", async () => {
    const original = ExamSchedule.deleteExamSchedule;

    try {
        ExamSchedule.deleteExamSchedule = async () => 0;

        const res = mockResponse();
        await controller.deleteExamSchedule(
            { params: { id: "99" } },
            res
        );

        assert.equal(res.statusCode, 404);
    } finally {
        ExamSchedule.deleteExamSchedule = original;
    }
});
