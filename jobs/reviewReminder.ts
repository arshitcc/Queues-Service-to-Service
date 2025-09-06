import { Worker } from "bullmq";
import { QueueMap, connection, planNotificationReminderQueue } from ".";

const hold = (s: number) => new Promise((res) => setTimeout(res, s * 1000));

const reviewReminderWorker = new Worker(
  QueueMap.REVIEW_REMINIDER,
  async (job) => {
    try {
      console.log(`Collecting Expiring Plans for ${job.name}`);

      await planNotificationReminderQueue.add(`notify-${job.name}`, {
        userID: job.data.userID,
        plan: job.data.plan,
        message: "Your Plan is about to expire. Please renew your plan.",
        left: job.data.left,
      });

      return true;
    } catch (error) {
      console.log(
        `Error while processing Notification Reminder`,
        job.name,
        error
      );
    }
  },
  {
    autorun: false,
    connection,
  }
);

export default reviewReminderWorker;
