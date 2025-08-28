import express, { Application, Request, Response, NextFunction } from "express";
import morgan from "morgan";
import cors from "cors";
import helmet from "helmet";
import dotenv from "dotenv";
import sequelize from "./config/mysql";
import "./models/sql/association.model";
// import connectMongoDB from "./config/mongodb";
// import { connectCassandra } from "./config/cassandra";
import routes from "./routes";

// Load env vars
dotenv.config();

const app: Application = express();

// ✅ Middlewares
app.use(express.json()); // parse JSON body
app.use(express.urlencoded({ extended: true })); // parse URL-encoded body
app.use(morgan("dev"));
app.use(cors());
app.use(helmet());

// ✅ Database connections

(async () => {
  try {
    // MySQL (Sequelize)
    await sequelize.authenticate();
    console.log("✅ MySQL connected successfully!");

    // Auto-create tables if not exist
    await sequelize.sync({ alter: true });
    console.log("✅ All tables are synced (created/updated)!");

    // MongoDB
    // await connectMongoDB();

    // Cassandra
    // await connectCassandra();
  } catch (err) {
    console.error("❌ Database connection error:", err);
    process.exit(1); // stop server if DB fails
  }
})();

// Routes
app.use("/api", routes);


// ✅ Health check route
app.get("/health", (req: Request, res: Response) => {
  res.json({ status: "OK", message: "Server is running 🚀" });
});

// ✅ Global error handler
app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  console.error(err.stack);
  res.status(500).json({
    status: "error",
    message: err.message || "Something went wrong!",
  });
});

export default app;
