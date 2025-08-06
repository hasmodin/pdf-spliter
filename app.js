import 'dotenv/config'
import express from "express";
import pdfRoutes from "./routes/pdfRoutes.js"
import multer from 'multer';
import path from "path";
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const upload = multer({dest: "uploads/"})

const app = express();

const PORT = process.env || 3000

// set EJS as view engine

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// server static files from the public folder
app.use(express.static(path.join(__dirname, "public")))

// Render pdf file form uploader
app.get("/", (req, res) => {
    res.render("index");
});

// Handle file upload and splitting
app.use("/split", upload.single("pdf"),  pdfRoutes)


app.listen(8080, () => {
    console.log("Server is running on port 8080");
})