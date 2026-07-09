import { Router } from "express";

const router = Router();

router.get("/", (_req, res) => {
  res.json({ message: "working" });
});
router.post("/", (_req, res) => {
  res.json({ message: "working" });
});
router.get("/:id", (_req, res) => {
  res.json({ message: "working" });
});
router.put("/:id", (_req, res) => {
  res.json({ message: "working" });
});
router.delete("/:id", (_req, res) => {
  res.json({ message: "working" });
});

export { router };
