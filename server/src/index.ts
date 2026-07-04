import express from "express";
import { router } from "./router.ts";

const app = express();

app.use(router);
app.listen(3030, () => {
  console.log("server running");
});

app.get("/ping", (_req, res) => {
  res.json({ message: "pong" });
});

// stats
// get
// stock
// get
// sales?recent
// get

// green-beans
// CRUD
// roast-beans
// CRUD
// roasts
// CRUD
// sales
// CRUD
// providers
// CRUD
