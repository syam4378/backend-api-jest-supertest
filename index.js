const express = require("express");
const app = express();
const mongoose = require('mongoose');

app.use(express.json());

mongoose.connect("mongodb://localhost:27017/devopsCSE")
.then(() => {
    console.log("connected to mongodb");
})
.catch((err) => {
    console.log("error connecting to mongodb", err);
});



let cse1 = mongoose.Schema({
    _id: Number,
    name: String,
    branch: String,
    college: String,
    marks: Number
});



let csem1 = new mongoose.model("cserocks", cse1, "devopsmarks");



app.get("/data/:id", async (req, res) => {

    const id = Number(req.params.id);

    const data = await csem1.findOne({ _id: id });

    res.send(data);
});


app.post("/data", async (req, res) => {

    await csem1.deleteOne({ _id: req.body._id });
    const data = new csem1(req.body);
    await data.save();

    res.send(data);

});



app.put("/data/:id", async (req, res) => {
    const id = Number(req.params.id);

    const data = await csem1.findOneAndUpdate(
        { _id: id },
        req.body,
        { new: true }
    );

    res.send(data);
});


app.delete("/data/:id", async (req, res) => {
    const id = Number(req.params.id);
    await csem1.findOneAndDelete({ _id: id });

    res.send({ message: "Deleted" });
});


app.get("/", (req, res) => {

    res.status(200).json({ message: "welcome to cse" });

});


module.exports = app;