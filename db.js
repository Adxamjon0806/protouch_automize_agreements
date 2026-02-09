import { MongoClient } from "mongodb";
import dotenv from "dotenv";

dotenv.config();

const MONGO_URL = process.env.MONGO_URL;
const DB_NAME = "counter";

const client = new MongoClient(MONGO_URL);
let db;

export async function connectDB() {
  if (db) return db;

  await client.connect();
  db = client.db(DB_NAME);
  console.log("✅ MongoDB connected");

  return db;
}
