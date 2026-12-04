
const test = require("node:test");
const assert = require("node:assert/strict");

const accessoryFactory = require("../utils/accessoryFactory");

test("createGenerator - should create student ID generator", () => {
    const generator = accessoryFactory.createGenerator("student_id");

    assert.ok(generator);
    assert.equal(typeof generator.generate, "function");
});

test("createGenerator - should return null for invalid type", () => {
    const generator = accessoryFactory.createGenerator("invalid");

    assert.equal(generator, null);
});

test("createGenerator - should create teacher ID generator", () => {
    const generator = accessoryFactory.createGenerator("teacher_id");

    assert.ok(generator);
    assert.equal(typeof generator.generate, "function");
});

test("createGenerator - should create staff ID generator", () => {
    const generator = accessoryFactory.createGenerator("staff_id");

    assert.ok(generator);
    assert.equal(typeof generator.generate, "function");
});

test("createGenerator - should create certificate generator", () => {
    const generator = accessoryFactory.createGenerator("certificate");

    assert.ok(generator);
    assert.equal(typeof generator.generate, "function");
});

test("createGenerator - should create admit card generator", () => {
    const generator = accessoryFactory.createGenerator("admit_card");

    assert.ok(generator);
    assert.equal(typeof generator.generate, "function");
});
