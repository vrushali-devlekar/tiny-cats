import express from "express";
import catsRoute from "./routes/cat.routes.ts";
import aiRoute from "./routes/ai.routes.ts";
import aiRecommendRoutes from "./routes/aiRecommend.routes.ts";

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.send({
    sucess: true,
    message: "Tiny cats backend",
  });
});

app.use("/api/cats", catsRoute);
app.use("/api/ai", aiRoute);

app.use("/api/aiRecommend", aiRecommendRoutes);

export default app;
