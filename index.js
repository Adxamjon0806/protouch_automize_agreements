import express from "express";
import cors from "cors";
import router from "./router.js";
import bot from "./botInstance.js";

const app = express();
app.use(cors());
app.use(express.json());
app.use("", router);

const port = 8888;

const start = () => {
  try {
    app.listen(port, () => {
      console.log("Server started at http://localhost:8888");
    });
  } catch (error) {
    console.error("Failed to start server of bot", error);
  }
};

bot.on("message", (msg) => {
  console.log(msg);
});

start();
