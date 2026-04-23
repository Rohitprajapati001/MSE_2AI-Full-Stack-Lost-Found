const express = require("express");
const Item = require("../models/Item");
const jwt = require("jsonwebtoken");

const router = express.Router();

function auth(req, res, next) {
  const token = req.header("Authorization");
  if (!token) return res.status(401).send("Access Denied");

  try {
    const verified = jwt.verify(token, "secretkey");
    req.user = verified;
    next();
  } catch {
    res.status(400).send("Invalid Token");
  }
}

router.post("/", auth, async (req, res) => {
  const item = new Item({ ...req.body, userId: req.user.id });
  await item.save();
  res.send(item);
});

router.get("/", async (req, res) => {
  const items = await Item.find();
  res.send(items);
});

router.delete("/:id", auth, async (req, res) => {
  await Item.findByIdAndDelete(req.params.id);
  res.send("Deleted");
});

module.exports = router;
