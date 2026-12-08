
const test = require("node:test");
const assert = require("node:assert/strict");

const Result = require("../models/resultModel");
const controller = require("../controllers/resultController");

const createRes = () => {
    const res = {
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
    return res;
};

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
    const original = Result.getAllResults;
    Result.getAllResults = async () => [{ result_id: 1 }];

    try {
        const res = createRes();
        await controller.getAllResults({}, res);
        assert.equal(res.statusCode, 200);
        assert.equal(res.body.data.length, 1);
    } finally {
        Result.getAllResults = original;
    }
});

test("getAllResults should return 500 when model fails", async () => {
    const original = Result.getAllResults;
    Result.getAllResults = async () => {
        throw new Error("Database error");
    };

    try {
        const res = createRes();
        await controller.getAllResults({}, res);
        assert.equal(res.statusCode, 500);
        assert.equal(res.body.success, false);
    } finally {
        Result.getAllResults = original;
    }
});

test("getResultById should return a result", async () => {
    const original = Result.getResultById;
    Result.getResultById = async () => ({ result_id: 1 });

    try {
        const res = createRes();
        await controller.getResultById({ params: { id: "1" } }, res);
        assert.equal(res.statusCode, 200);
        assert.equal(res.body.data.result_id, 1);
    } finally {
        Result.getResultById = original;
    }
});

test("getResultById should reject invalid ID", async () => {
    const res = createRes();
    await controller.getResultById({ params: { id: "abc" } }, res);
    assert.equal(res.statusCode, 400);
});

test("getResultById should return 404 when result does not exist", async () => {
    const original = Result.getResultById;
    Result.getResultById = async () => undefined;

    try {
        const res = createRes();
        await controller.getResultById({ params: { id: "99" } }, res);
        assert.equal(res.statusCode, 404);
    } finally {
        Result.getResultById = original;
    }
});

test("getResultById should return 500 when model fails", async () => {
    const original = Result.getResultById;
    Result.getResultById = async () => {
        throw new Error("Database error");
    };

    try {
        const res = createRes();
        await controller.getResultById({ params: { id: "1" } }, res);
        assert.equal(res.statusCode, 500);
    } finally {
        Result.getResultById = original;
    }
});

test("getResultsByStudentId should return only published results", async () => {
    const original = Result.getResultsByStudentId;
    Result.getResultsByStudentId = async () => [
        { result_id: 1, result_status: "published" },
        { result_id: 2, result_status: "pending" }
    ];

    try {
        const res = createRes();
        await controller.getResultsByStudentId(
            { params: { studentId: "2" } }, res
        );
        assert.equal(res.statusCode, 200);
        assert.equal(res.body.data.length, 1);
        assert.equal(res.body.data[0].result_status, "published");
    } finally {
        Result.getResultsByStudentId = original;
    }
});

test("getResultsByStudentId should reject invalid student ID", async () => {
    const res = createRes();
    await controller.getResultsByStudentId(
        { params: { studentId: "abc" } }, res
    );
    assert.equal(res.statusCode, 400);
});

test("getResultsByStudentId should return 500 when model fails", async () => {
    const original = Result.getResultsByStudentId;
    Result.getResultsByStudentId = async () => {
        throw new Error("Database error");
    };

    try {
        const res = createRes();
        await controller.getResultsByStudentId(
            { params: { studentId: "2" } }, res
        );
        assert.equal(res.statusCode, 500);
    } finally {
        Result.getResultsByStudentId = original;
    }
});

test("getResultsByExamId should return exam results", async () => {
    const original = Result.getResultsByExamId;
    Result.getResultsByExamId = async () => [{ result_id: 1 }];

    try {
        const res = createRes();
        await controller.getResultsByExamId(
            { params: { examId: "1" } }, res
        );
        assert.equal(res.statusCode, 200);
        assert.equal(res.body.data.length, 1);
    } finally {
        Result.getResultsByExamId = original;
    }
});

test("getResultsByExamId should reject invalid exam ID", async () => {
    const res = createRes();
    await controller.getResultsByExamId(
        { params: { examId: "abc" } }, res
    );
    assert.equal(res.statusCode, 400);
});

test("getResultsByExamId should return 500 when model fails", async () => {
    const original = Result.getResultsByExamId;
    Result.getResultsByExamId = async () => {
        throw new Error("Database error");
    };

    try {
        const res = createRes();
        await controller.getResultsByExamId(
            { params: { examId: "1" } }, res
        );
        assert.equal(res.statusCode, 500);
    } finally {
        Result.getResultsByExamId = original;
    }
});

test("createResult should create result successfully", async () => {
    const original = Result.createResult;
    Result.createResult = async () => 10;

    try {
        const res = createRes();
        await controller.createResult({ body: validData }, res);
        assert.equal(res.statusCode, 201);
        assert.equal(res.body.data.result_id, 10);
    } finally {
        Result.createResult = original;
    }
});

test("createResult should reject invalid IDs", async () => {
    const res = createRes();
    await controller.createResult({
        body: { ...validData, exam_id: 0 }
    }, res);
    assert.equal(res.statusCode, 400);
});

test("createResult should reject missing marks", async () => {
    const { marks, ...data } = validData;
    const res = createRes();
    await controller.createResult({ body: data }, res);
    assert.equal(res.statusCode, 400);
});

test("createResult should reject negative marks", async () => {
    const res = createRes();
    await controller.createResult({
        body: { ...validData, marks: -5 }
    }, res);
    assert.equal(res.statusCode, 400);
});

test("createResult should reject invalid grade point", async () => {
    const res = createRes();
    await controller.createResult({
        body: { ...validData, grade_point: -1 }
    }, res);
    assert.equal(res.statusCode, 400);
});

test("createResult should return 409 for duplicate result", async () => {
    const original = Result.createResult;
    Result.createResult = async () => {
        const error = new Error("Duplicate entry");
        error.code = "ER_DUP_ENTRY";
        throw error;
    };

    try {
        const res = createRes();
        await controller.createResult({ body: validData }, res);
        assert.equal(res.statusCode, 409);
    } finally {
        Result.createResult = original;
    }
});

test("createResult should return 500 when model fails", async () => {
    const original = Result.createResult;
    Result.createResult = async () => {
        throw new Error("Database error");
    };

    try {
        const res = createRes();
        await controller.createResult({ body: validData }, res);
        assert.equal(res.statusCode, 500);
    } finally {
        Result.createResult = original;
    }
});

test("updateResult should update result successfully", async () => {
    const original = Result.updateResult;
    Result.updateResult = async () => 1;

    try {
        const res = createRes();
        await controller.updateResult({
            params: { id: "1" },
            body: validData
        }, res);
        assert.equal(res.statusCode, 200);
    } finally {
        Result.updateResult = original;
    }
});

test("updateResult should reject invalid result ID", async () => {
    const res = createRes();
    await controller.updateResult({
        params: { id: "abc" },
        body: validData
    }, res);
    assert.equal(res.statusCode, 400);
});

test("updateResult should reject invalid IDs", async () => {
    const res = createRes();
    await controller.updateResult({
        params: { id: "1" },
        body: { ...validData, student_id: 0 }
    }, res);
    assert.equal(res.statusCode, 400);
});

test("updateResult should reject missing marks", async () => {
    const { marks, ...data } = validData;
    const res = createRes();
    await controller.updateResult({
        params: { id: "1" },
        body: data
    }, res);
    assert.equal(res.statusCode, 400);
});

test("updateResult should reject negative marks", async () => {
    const res = createRes();
    await controller.updateResult({
        params: { id: "1" },
        body: { ...validData, marks: -1 }
    }, res);
    assert.equal(res.statusCode, 400);
});

test("updateResult should reject invalid grade point", async () => {
    const res = createRes();
    await controller.updateResult({
        params: { id: "1" },
        body: { ...validData, grade_point: -2 }
    }, res);
    assert.equal(res.statusCode, 400);
});

test("updateResult should return 404 when result does not exist", async () => {
    const original = Result.updateResult;
    Result.updateResult = async () => 0;

    try {
        const res = createRes();
        await controller.updateResult({
            params: { id: "99" },
            body: validData
        }, res);
        assert.equal(res.statusCode, 404);
    } finally {
        Result.updateResult = original;
    }
});

test("updateResult should return 409 for duplicate result", async () => {
    const original = Result.updateResult;
    Result.updateResult = async () => {
        const error = new Error("Duplicate entry");
        error.code = "ER_DUP_ENTRY";
        throw error;
    };

    try {
        const res = createRes();
        await controller.updateResult({
            params: { id: "1" },
            body: validData
        }, res);
        assert.equal(res.statusCode, 409);
    } finally {
        Result.updateResult = original;
    }
});

test("updateResult should return 500 when model fails", async () => {
    const original = Result.updateResult;
    Result.updateResult = async () => {
        throw new Error("Database error");
    };

    try {
        const res = createRes();
        await controller.updateResult({
            params: { id: "1" },
            body: validData
        }, res);
        assert.equal(res.statusCode, 500);
    } finally {
        Result.updateResult = original;
    }
});

test("deleteResult should delete result successfully", async () => {
    const original = Result.deleteResult;
    Result.deleteResult = async () => 1;

    try {
        const res = createRes();
        await controller.deleteResult({ params: { id: "1" } }, res);
        assert.equal(res.statusCode, 200);
    } finally {
        Result.deleteResult = original;
    }
});

test("deleteResult should reject invalid result ID", async () => {
    const res = createRes();
    await controller.deleteResult({ params: { id: "abc" } }, res);
    assert.equal(res.statusCode, 400);
});

test("deleteResult should return 404 when result does not exist", async () => {
    const original = Result.deleteResult;
    Result.deleteResult = async () => 0;

    try {
        const res = createRes();
        await controller.deleteResult({ params: { id: "99" } }, res);
        assert.equal(res.statusCode, 404);
    } finally {
        Result.deleteResult = original;
    }
});

test("deleteResult should return 500 when model fails", async () => {
    const original = Result.deleteResult;
    Result.deleteResult = async () => {
        throw new Error("Database error");
    };

    try {
        const res = createRes();
        await controller.deleteResult({ params: { id: "1" } }, res);
        assert.equal(res.statusCode, 500);
    } finally {
        Result.deleteResult = original;
    }
});
