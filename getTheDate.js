export default function getTheDate() {
  const now = new Date();

  const day = now.getDate();
  const month = now.toLocaleString("ru-RU", { month: "long" });
  const year = now.getFullYear();

  return { day, month, year };
}
