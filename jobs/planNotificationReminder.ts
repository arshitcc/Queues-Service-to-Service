import { Worker } from "bullmq";
import { QueueMap, connection } from ".";

const hold = (s: number) => new Promise((res) => setTimeout(res, s * 1000));

const planNotificationReminderWorker = new Worker(
  QueueMap.PLAN_NOTIFICATION_REMINDER,
  async (job) => {
    // JOB TODO
    try {
      // console.log(`Sending... Notification Reminder for ${job.data.userID}`);

      // await hold(2);

      console.log(`Notification Reminder sent for ${job.data.userID}`);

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
    concurrency: 5,
    limiter: {
      max: 10,
      duration: 10 * 1000,
    },
  }
);

/*
    1. concurrency : This setting determines how many jobs this single worker instance can process at the same time (in parallel).
    2. limiter : This is a rate limiter. It controls the maximum number of jobs that can be processed within a specific time window, 
                regardless of concurrency. This is different from concurrency, which is about processing at the same instant.
*/

export default planNotificationReminderWorker;
