
import express from "express";
import cors from "cors";
import taskRoutes from "./routes/taskRoutes.js";

const app = express();

const allowedOrigins = [
    "https://taskflow-frontend-nine-flame.vercel.app/",
    process.env.FRONTEND_URL
].filter(Boolean);

app.use(cors({
    origin: (origin, callback) => {
        if (!origin || allowedOrigins.includes(origin)) {
            return callback(null, true);
        }

        callback(new Error("Origin not allowed by CORS"));
    }
}));

app.use(express.json());

app.get("/api/health", (req, res) => {
    res.json({
        message: "TaskFlow backend is running!",
        status: "success"
    });
});

app.use("/api/tasks", taskRoutes);

app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).json({
        message: "Internal server error"
    });
});

// Local development
if (process.env.NODE_ENV !== "production") {
    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
        console.log(`Backend running on port ${PORT}`);
    });
}

// Vercel deployment
export default app;
