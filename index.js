const express = require("express");
const redis = require("redis");
require("dotenv").config();

const app = express();
app.use(express.json());

const cors = require("cors");
app.use(cors());

const client = redis.createClient({
  url: process.env.REDIS_URL
});

client.connect();

app.get("/data", async (req, res) => {
  const cached = await client.get("data");

  if (cached) {
    return res.json({ source: "cache", data: cached });
  }

  const data = "Fresh data " + new Date();

  await client.set("data", data, { EX: 60 });

  res.json({ source: "server", data });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});