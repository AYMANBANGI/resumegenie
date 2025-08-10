const express = require("express");
const cors = require("cors");
const multer = require("multer");
const pdf = require("pdf-parse");
const dotenv = require("dotenv");
const { MongoClient } = require("mongodb");
const fs = require("fs");

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

const upload = multer({ dest: "uploads/" });

let db;
(async () => {
  const client = new MongoClient(process.env.MONGO_URI);
  await client.connect();
  db = client.db();
  console.log("✅ MongoDB connected");
})();

app.post("/upload", upload.single("resume"), async (req, res) => {
  try {
    const dataBuffer = fs.readFileSync(req.file.path);
    const pdfData = await pdf(dataBuffer);

    const record = {
      filename: req.file.originalname,
      text: pdfData.text,
      uploadedAt: new Date()
    };

    await db.collection("resumes").insertOne(record);
    res.json({ message: "Uploaded and saved!", text: pdfData.text });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(process.env.PORT, () => {
  console.log(`🚀 Server running on port ${process.env.PORT}`);
});
