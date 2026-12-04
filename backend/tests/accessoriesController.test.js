
const test = require("node:test");
const assert = require("node:assert/strict");

const controller = require("../controllers/accessoriesController");
const model = require("../models/accessoriesModel");
const factory = require("../utils/accessoryFactory");

function createResponse() {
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
}

let originalCreateGenerator;
let originalModelMethods;

test.beforeEach(() => {
    originalCreateGenerator = factory.createGenerator;

    originalModelMethods = {
        getStudentIdCardData: model.getStudentIdCardData,
        getTeacherIdCardData: model.getTeacherIdCardData,
        getStaffIdCardData: model.getStaffIdCardData,
        getCertificateData: model.getCertificateData,
        getAdmitCardData: model.getAdmitCardData,
        getInstituteSettings: model.getInstituteSettings
    };
});

test.afterEach(() => {
    factory.createGenerator = originalCreateGenerator;

    Object.assign(model, originalModelMethods);
});

// ========================================
// generateDocument()
// ========================================

test("generateDocument - should generate a valid document", async () => {
    factory.createGenerator = () => ({
        generate: async () => ({
            student_id: 1,
            full_name: "Rahim"
        })
    });

    const res = createResponse();

    await controller.generateDocument(
        "student_id",
        { studentId: "1" },
        res
    );

    assert.equal(res.statusCode, 200);
    assert.equal(res.body.success, true);
    assert.equal(res.body.data.full_name, "Rahim");
});

test("generateDocument - should reject an invalid document type", async () => {
    const res = createResponse();

    await controller.generateDocument(
        "invalid",
        {},
        res
    );

    assert.equal(res.statusCode, 400);
    assert.equal(res.body.success, false);
});

test("generateDocument - should reject invalid parameters", async () => {
    const res = createResponse();

    await controller.generateDocument(
        "student_id",
        { studentId: "abc" },
        res
    );

    assert.equal(res.statusCode, 400);
    assert.deepEqual(
        res.body.errors,
        ["Valid student ID is required"]
    );
});

test("generateDocument - should return 404 when document data is missing", async () => {
    factory.createGenerator = () => ({
        generate: async () => undefined
    });

    const res = createResponse();

    await controller.generateDocument(
        "student_id",
        { studentId: "1" },
        res
    );

    assert.equal(res.statusCode, 404);
});

test("generateDocument - should return 500 when generation throws an error", async () => {
    factory.createGenerator = () => ({
        generate: async () => {
            throw new Error("Database error");
        }
    });

    const res = createResponse();

    await controller.generateDocument(
        "student_id",
        { studentId: "1" },
        res
    );

    assert.equal(res.statusCode, 500);
});

// ========================================
// generateStudentIdCard()
// ========================================

test("generateStudentIdCard - should generate student ID card", async () => {
    factory.createGenerator = () => ({
        generate: async () => ({ full_name: "Rahim" })
    });

    const res = createResponse();

    await controller.generateStudentIdCard(
        { params: { studentId: "1" } },
        res
    );

    assert.equal(res.statusCode, 200);
});

test("generateStudentIdCard - should reject invalid student ID", async () => {
    const res = createResponse();

    await controller.generateStudentIdCard(
        { params: { studentId: "abc" } },
        res
    );

    assert.equal(res.statusCode, 400);
});

// ========================================
// generateTeacherIdCard()
// ========================================

test("generateTeacherIdCard - should generate teacher ID card", async () => {
    factory.createGenerator = () => ({
        generate: async () => ({ full_name: "Karim" })
    });

    const res = createResponse();

    await controller.generateTeacherIdCard(
        { params: { teacherId: "1" } },
        res
    );

    assert.equal(res.statusCode, 200);
});

test("generateTeacherIdCard - should reject invalid teacher ID", async () => {
    const res = createResponse();

    await controller.generateTeacherIdCard(
        { params: { teacherId: "abc" } },
        res
    );

    assert.equal(res.statusCode, 400);
});

// ========================================
// generateStaffIdCard()
// ========================================

test("generateStaffIdCard - should generate staff ID card", async () => {
    factory.createGenerator = () => ({
        generate: async () => ({ full_name: "Hasan" })
    });

    const res = createResponse();

    await controller.generateStaffIdCard(
        { params: { staffId: "1" } },
        res
    );

    assert.equal(res.statusCode, 200);
});

test("generateStaffIdCard - should reject invalid staff ID", async () => {
    const res = createResponse();

    await controller.generateStaffIdCard(
        { params: { staffId: "abc" } },
        res
    );

    assert.equal(res.statusCode, 400);
});

// ========================================
// generateCertificate()
// ========================================

test("generateCertificate - should generate certificate", async () => {
    factory.createGenerator = () => ({
        generate: async () => ({ full_name: "Rahim" })
    });

    const res = createResponse();

    await controller.generateCertificate(
        { params: { studentId: "1" } },
        res
    );

    assert.equal(res.statusCode, 200);
});

test("generateCertificate - should reject invalid student ID", async () => {
    const res = createResponse();

    await controller.generateCertificate(
        { params: { studentId: "abc" } },
        res
    );

    assert.equal(res.statusCode, 400);
});

// ========================================
// generateAdmitCard()
// ========================================

test("generateAdmitCard - should generate admit card", async () => {
    factory.createGenerator = () => ({
        generate: async () => [
            { subject_name: "Mathematics" }
        ]
    });

    const res = createResponse();

    await controller.generateAdmitCard(
        { params: { studentId: "1", examId: "2" } },
        res
    );

    assert.equal(res.statusCode, 200);
    assert.equal(res.body.data.length, 1);
});

test("generateAdmitCard - should reject invalid student and exam IDs", async () => {
    const res = createResponse();

    await controller.generateAdmitCard(
        { params: { studentId: "abc", examId: "xyz" } },
        res
    );

    assert.equal(res.statusCode, 400);
});

// ========================================
// getInstituteSettings()
// ========================================

test("getInstituteSettings - should return institute settings", async () => {
    model.getInstituteSettings = async () => ({
        institute_name: "ABC School"
    });

    const res = createResponse();

    await controller.getInstituteSettings({}, res);

    assert.equal(res.statusCode, 200);
    assert.equal(res.body.data.institute_name, "ABC School");
});

test("getInstituteSettings - should return 404 when settings are missing", async () => {
    model.getInstituteSettings = async () => undefined;

    const res = createResponse();

    await controller.getInstituteSettings({}, res);

    assert.equal(res.statusCode, 404);
});

test("getInstituteSettings - should return 500 when model throws an error", async () => {
    model.getInstituteSettings = async () => {
        throw new Error("Database error");
    };

    const res = createResponse();

    await controller.getInstituteSettings({}, res);

    assert.equal(res.statusCode, 500);
});
