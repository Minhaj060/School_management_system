
const test = require("node:test");
const assert = require("node:assert/strict");

const Exam = require("../models/examModel");
const examController = require("../controllers/examController");

const mockResponse = () => {
    return {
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
    };
};

test("getAllExams should return all exams", async () => {
    const original = Exam.getAllExams;

    try {
        Exam.getAllExams = async () => [
            { exam_id: 1, exam_name: "Final Exam" }
        ];

        const res = mockResponse();

        await examController.getAllExams({}, res);

        assert.equal(res.statusCode, 200);
        assert.equal(res.body.success, true);
        assert.equal(res.body.data.length, 1);
    } finally {
        Exam.getAllExams = original;
    }
});

test("getAllExams should return 500 when model fails", async () => {
    const original = Exam.getAllExams;

    try {
        Exam.getAllExams = async () => {
            throw new Error("Database error");
        };

        const res = mockResponse();

        await examController.getAllExams({}, res);

        assert.equal(res.statusCode, 500);
    } finally {
        Exam.getAllExams = original;
    }
});

test("getExamById should return exam by ID", async () => {
    const original = Exam.getExamById;

    try {
        Exam.getExamById = async () => ({
            exam_id: 1,
            exam_name: "Final Exam"
        });

        const res = mockResponse();

        await examController.getExamById(
            { params: { id: "1" } },
            res
        );

        assert.equal(res.statusCode, 200);
        assert.equal(res.body.data.exam_id, 1);
    } finally {
        Exam.getExamById = original;
    }
});

test("getExamById should return 400 for invalid ID", async () => {
    const res = mockResponse();

    await examController.getExamById(
        { params: { id: "abc" } },
        res
    );

    assert.equal(res.statusCode, 400);
});

test("getExamById should return 404 when exam does not exist", async () => {
    const original = Exam.getExamById;

    try {
        Exam.getExamById = async () => undefined;

        const res = mockResponse();

        await examController.getExamById(
            { params: { id: "99" } },
            res
        );

        assert.equal(res.statusCode, 404);
    } finally {
        Exam.getExamById = original;
    }
});

test("createExam should create exam successfully", async () => {
    const original = Exam.createExam;

    try {
        Exam.createExam = async () => 10;

        const res = mockResponse();

        await examController.createExam(
            {
                body: {
                    exam_name: "Final Exam",
                    class_id: 1,
                    academic_year: "2026"
                }
            },
            res
        );

        assert.equal(res.statusCode, 201);
        assert.equal(res.body.success, true);
        assert.equal(
            res.body.exam_id ?? res.body.data?.exam_id,
            10
        );
    } finally {
        Exam.createExam = original;
    }
});

test("createExam should reject empty exam name", async () => {
    const res = mockResponse();

    await examController.createExam(
        {
            body: {
                exam_name: "",
                class_id: 1
            }
        },
        res
    );

    assert.equal(res.statusCode, 400);
});

test("createExam should reject invalid class ID", async () => {
    const res = mockResponse();

    await examController.createExam(
        {
            body: {
                exam_name: "Final Exam",
                class_id: 0
            }
        },
        res
    );

    assert.equal(res.statusCode, 400);
});

test("updateExam should update exam successfully", async () => {
    const original = Exam.updateExam;

    try {
        Exam.updateExam = async () => 1;

        const res = mockResponse();

        await examController.updateExam(
            {
                params: { id: "1" },
                body: {
                    exam_name: "Updated Exam",
                    class_id: 1
                }
            },
            res
        );

        assert.equal(res.statusCode, 200);
        assert.equal(res.body.success, true);
    } finally {
        Exam.updateExam = original;
    }
});

test("updateExam should reject invalid exam ID", async () => {
    const res = mockResponse();

    await examController.updateExam(
        {
            params: { id: "abc" },
            body: {
                exam_name: "Updated Exam",
                class_id: 1
            }
        },
        res
    );

    assert.equal(res.statusCode, 400);
});

test("updateExam should return 404 when exam does not exist", async () => {
    const original = Exam.updateExam;

    try {
        Exam.updateExam = async () => 0;

        const res = mockResponse();

        await examController.updateExam(
            {
                params: { id: "99" },
                body: {
                    exam_name: "Updated Exam",
                    class_id: 1
                }
            },
            res
        );

        assert.equal(res.statusCode, 404);
    } finally {
        Exam.updateExam = original;
    }
});

test("deleteExam should delete exam successfully", async () => {
    const original = Exam.deleteExam;

    try {
        Exam.deleteExam = async () => 1;

        const res = mockResponse();

        await examController.deleteExam(
            { params: { id: "1" } },
            res
        );

        assert.equal(res.statusCode, 200);
    } finally {
        Exam.deleteExam = original;
    }
});

test("deleteExam should return 404 when exam does not exist", async () => {
    const original = Exam.deleteExam;

    try {
        Exam.deleteExam = async () => 0;

        const res = mockResponse();

        await examController.deleteExam(
            { params: { id: "99" } },
            res
        );

        assert.equal(res.statusCode, 404);
    } finally {
        Exam.deleteExam = original;
    }
});

test("publishExamResult should publish result successfully", async () => {
    const original = Exam.publishExamResult;

    try {
        Exam.publishExamResult = async () => 1;

        const res = mockResponse();

        await examController.publishExamResult(
            { params: { id: "1" } },
            res
        );

        assert.equal(res.statusCode, 200);
    } finally {
        Exam.publishExamResult = original;
    }
});

test("publishExamResult should return 404 when exam does not exist", async () => {
    const original = Exam.publishExamResult;

    try {
        Exam.publishExamResult = async () => 0;

        const res = mockResponse();

        await examController.publishExamResult(
            { params: { id: "99" } },
            res
        );

        assert.equal(res.statusCode, 404);
    } finally {
        Exam.publishExamResult = original;
    }
});

test("unpublishExamResult should unpublish result successfully", async () => {
    const original = Exam.unpublishExamResult;

    try {
        Exam.unpublishExamResult = async () => 1;

        const res = mockResponse();

        await examController.unpublishExamResult(
            { params: { id: "1" } },
            res
        );

        assert.equal(res.statusCode, 200);
    } finally {
        Exam.unpublishExamResult = original;
    }
});

test("unpublishExamResult should return 404 when exam does not exist", async () => {
    const original = Exam.unpublishExamResult;

    try {
        Exam.unpublishExamResult = async () => 0;

        const res = mockResponse();

        await examController.unpublishExamResult(
            { params: { id: "99" } },
            res
        );

        assert.equal(res.statusCode, 404);
    } finally {
        Exam.unpublishExamResult = original;
    }
});
