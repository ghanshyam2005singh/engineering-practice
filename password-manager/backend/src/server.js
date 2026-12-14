
import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";

const app = express();

const PORT = 3000;

// Get the current directory
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Middleware
app.use(express.json());

// Serve frontend files
const frontendPath = path.resolve(__dirname, "../../frontend");

app.use(express.static(frontendPath));

// Test route
app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "SecureVault backend is running!"
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`SecureVault running at http://localhost:${PORT}`);
});
