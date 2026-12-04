
const test = require("node:test");
const assert = require("node:assert/strict");

const db = require("../config/db");
const accessoriesModel = require("../models/accessoriesModel");

let originalExecute;

test.beforeEach(() => {
    originalExecute = db.execute;
});

test.afterEach(() => {
    db.execute = originalExecute;
});

// ========================================
// getStudentIdCardData()
// ========================================

test("getStudentIdCardData - should return student ID card data", async () => {
    const mockData = [{ student_id: 1, full_name: "Rahim" }];

    db.execute = async () => [mockData];

    const result = await accessoriesModel.getStudentIdCardData(1);

    assert.deepEqual(result, mockData[0]);
});

test("getStudentIdCardData - should return undefined when student is not found", async () => {
    db.execute = async () => [[]];

    const result = await accessoriesModel.getStudentIdCardData(999);

    assert.equal(result, undefined);
});

// ========================================
// getTeacherIdCardData()
// ========================================

test("getTeacherIdCardData - should return teacher ID card data", async () => {
    const mockData = [{ teacher_id: 1, full_name: "Karim" }];

    db.execute = async () => [mockData];

    const result = await accessoriesModel.getTeacherIdCardData(1);

    assert.deepEqual(result, mockData[0]);
});

test("getTeacherIdCardData - should return undefined when teacher is not found", async () => {
    db.execute = async () => [[]];

    const result = await accessoriesModel.getTeacherIdCardData(999);

    assert.equal(result, undefined);
});

// ========================================
// getStaffIdCardData()
// ========================================

test("getStaffIdCardData - should return staff ID card data", async () => {
    const mockData = [{ staff_id: 1, full_name: "Hasan" }];

    db.execute = async () => [mockData];

    const result = await accessoriesModel.getStaffIdCardData(1);

    assert.deepEqual(result, mockData[0]);
});

test("getStaffIdCardData - should return undefined when staff is not found", async () => {
    db.execute = async () => [[]];

    const result = await accessoriesModel.getStaffIdCardData(999);

    assert.equal(result, undefined);
});

// ========================================
// getCertificateData()
// ========================================

test("getCertificateData - should return student certificate data", async () => {
    const mockData = [{ student_id: 1, full_name: "Rahim" }];

    db.execute = async () => [mockData];

    const result = await accessoriesModel.getCertificateData(1);

    assert.deepEqual(result, mockData[0]);
});

test("getCertificateData - should return undefined when student is not found", async () => {
    db.execute = async () => [[]];

    const result = await accessoriesModel.getCertificateData(999);

    assert.equal(result, undefined);
});

// ========================================
// getAdmitCardData()
// ========================================

test("getAdmitCardData - should return admit card schedule data", async () => {
    const mockData = [
        { student_id: 1, exam_id: 2, subject_name: "Mathematics" },
        { student_id: 1, exam_id: 2, subject_name: "English" }
    ];

    db.execute = async () => [mockData];

    const result = await accessoriesModel.getAdmitCardData(1, 2);

    assert.deepEqual(result, mockData);
    assert.equal(result.length, 2);
});

test("getAdmitCardData - should return an empty array when no schedule is found", async () => {
    db.execute = async () => [[]];

    const result = await accessoriesModel.getAdmitCardData(999, 999);

    assert.deepEqual(result, []);
});

// ========================================
// getInstituteSettings()
// ========================================

test("getInstituteSettings - should return institute settings", async () => {
    const mockData = [{ institute_name: "ABC School", eiin: "123456" }];

    db.execute = async () => [mockData];

    const result = await accessoriesModel.getInstituteSettings();

    assert.deepEqual(result, mockData[0]);
});

test("getInstituteSettings - should return undefined when settings are unavailable", async () => {
    db.execute = async () => [[]];

    const result = await accessoriesModel.getInstituteSettings();

    assert.equal(result, undefined);
});
