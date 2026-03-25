const express = require("express");
const app = express();
const PORT = 3000;
app.use(express.json());
app.use(express.static("public"));

let reports = [];
app.get("/reports", (req, res) => {
app.post("/report",(req, res) => {
  const report ={
    id: Date.now(),
    ...req.body,
    timestamp:new Date()
  }});
  reports.push(report);
  res.json({ message:"Report added successfully", report });
});
app.get("/reports", (req, res) => {
    res.json(reports);
});

app.listen(PORT, () => {
    console.log("Server is running on http://localhost:3000");
});