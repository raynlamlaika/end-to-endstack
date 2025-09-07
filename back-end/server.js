import express from "express";
import bodyParser from "body-parser";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
const port = 3000;

// Fix __dirname for ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(cors());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json()); // allow JSON too

app.post("/search", (req, res) => {
  const userInput = req.body.query;

  if (userInput) {
    res.sendFile(path.join(__dirname, "image.png"));
  } else {
    res.send(`You searched for: ${userInput}`);
  }
});

app.listen(port, () => {
  console.log(`✅ Backend running at http://localhost:${port}`);
});
