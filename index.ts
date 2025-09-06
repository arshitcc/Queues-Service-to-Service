import express from "express";
import { reviewReminderQueue } from "./jobs";

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const PORT = +(process.env.PORT ?? 8000);

app.get("/", (req, res) => {
  return res.status(200).json({ message: "Server is up and running" });
});

app.post("/notify", async (req, res) => {
  console.log(req.body)
  const { planID, userID, left } = req.body;

  const job = await reviewReminderQueue.add(`notify-${userID}`, {
    userID,
    plan: planID,
    message: "Your Plan is about to expire. Please renew your plan.",
    left,
  });
  res.status(200).json({ message: "Notification Enqueued", job });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
