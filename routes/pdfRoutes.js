import express, { Router } from "express";
import {splitPdfPages} from "../controller/pdfController.js";

const router = express.Router();

// Get form to upload file

// router.get("/", getPdfUploader);

// Single route to handle PDF split
router.post("/", splitPdfPages);
export default router; 