const express = require("express");
const multer = require("multer");
const path = require("path");
const File = require("../models/fileModel");

const router = express.Router();

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "uploads/");
    },
    filename: (req, file, cb) => {
        const uniqueName = Date.now() + path.extname(file.originalname);
        cb(null, uniqueName);
    }
});

const fileFilter = (req, file, cb) => {
    const allowedTypes = ["image/jpeg", "image/png", "application/pdf"];

    if (!allowedTypes.includes(file.mimetype)) {
        return cb(new Error("Invalid file type"), false);
    }

    cb(null, true);
};

const upload = multer({
    storage,
    limits: { fileSize: 5 * 1024 * 1024 },
    fileFilter
});


// ✅ Upload File
router.post("/upload", upload.single("file"), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: "No file uploaded" });
        }

        const file = await File.create({
            name: req.file.originalname,
            type: req.file.mimetype,
            size: req.file.size,
            path: req.file.path
        });

        res.json({ success: true, data: file });

    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});


// ✅ List Files
router.get("/", async (req, res) => {
    try {
        let {
            type,
            minSize,
            maxSize,
            page = 1,
            limit = 10,
            sortBy = "uploadedAt",
            order = "desc"
        } = req.query;

        page = Math.max(1, Number(page) || 1);
        limit = Math.max(1, Number(limit) || 10);

        const allowedSortFields = ["uploadedAt", "size", "name"];
        if (!allowedSortFields.includes(sortBy)) {
            return res.status(400).json({ error: "Invalid sort field" });
        }

        const query = {};

        if (type) query.type = type;

        if (minSize || maxSize) {
            query.size = {};
            if (minSize) query.size.$gte = Number(minSize);
            if (maxSize) query.size.$lte = Number(maxSize);
        }

        const sortOptions = {};
        sortOptions[sortBy] = order === "asc" ? 1 : -1;

        const skip = (page - 1) * limit;

        const [files, total] = await Promise.all([
            File.find(query).sort(sortOptions).skip(skip).limit(limit),
            File.countDocuments(query)
        ]);

        res.json({
            success: true,
            totalRecords: total,
            totalPages: Math.ceil(total / limit),
            currentPage: page,
            data: files
        });

    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});


// ✅ Get File By ID
router.get("/:id", async (req, res) => {
    try {
        const file = await File.findById(req.params.id);

        if (!file) {
            return res.status(404).json({ error: "File not found" });
        }

        res.json({ success: true, data: file });

    } catch (err) {
        res.status(400).json({ error: "Invalid ID" });
    }
});


// ✅ CRITICAL EXPORT (Fixes your crash)
module.exports = router;