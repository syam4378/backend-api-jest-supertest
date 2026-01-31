const request = require("supertest");
const app = require("./index");
const mongoose = require("mongoose");

mongoose.connect("mongodb://localhost:27017/devopscse");

const student = {
  _id: 503,
  name: "syam",
  branch: "CSE",
  college: "ACET",
  marks: 90
};


describe("GET /", () => {
  it("should return welcome message", async () => {
    const res = await request(app).get("/");
    expect(res.statusCode).toBe(200);
    expect(res.body.message).toBe("Welcome to CSE");
  });
});


describe("POST /data", () => {
  it("should add student", async () => {
    const res = await request(app).post("/data").send(student);
    expect(res.statusCode).toBe(200);
    expect(res.body.name).toBe("syam");
  });
});


describe("GET /data/:id", () => {
  it("should return student details", async () => {
    const res = await request(app).get("/data/503");
    expect(res.statusCode).toBe(200);
    expect(res.body.name).toBe("syam");
  });
});


describe("PUT /data/:id", () => {
  it("should update marks", async () => {
    const res = await request(app).put("/data/503").send({ marks: 95 });
    expect(res.statusCode).toBe(200);
    expect(res.body.marks).toBe(95);
  });
});


describe("DELETE /data/:id", () => {
  it("should delete student", async () => {
    const res = await request(app).delete("/data/503");
    expect(res.statusCode).toBe(200);
    expect(res.body.message).toBe("Deleted");
  });
});

afterAll(async () => {
  await mongoose.connection.close();
});