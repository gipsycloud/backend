import compression from 'compression';
import express from "express";
import helmet from "helmet";
import router from "./routes/root";
import listEndpoints from "express-list-endpoints";

const morgon = require("morgan");
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(morgon("combined"));

// Security Headers
app.use(helmet());

// Gzip compression
app.use(compression());

app.get("/", (req, res) => {
  res.send("Hello, World!");
});

app.use("/api/v1/", router)

app.use((error: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error(error);
  res.status(400).json({ message: error.message || "Request failed" });
});
console.table(listEndpoints(router));

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
