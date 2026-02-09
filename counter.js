import { connectDB } from "./db.js";

export async function incrementCounter() {
  const db = await connectDB();
  const counters = db.collection("counters");

  const result = await counters.findOneAndUpdate(
    { _id: "main" },
    { $inc: { value: 1 } },
    { upsert: true, returnDocument: "after" },
  );

  return result.value;
}
