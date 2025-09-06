import { Queue } from "bullmq";
import Redis from "ioredis";

const connection = new Redis({ maxRetriesPerRequest: null });

const QueueMap = {
  PLAN_NOTIFICATION_REMINDER: "PLAN NOTIFICATION REMINDER",
  REVIEW_REMINIDER: "REVIEW REMINIDER",
} as const;

// BullMQ is a queue implementattion over Redis

const planNotificationReminderQueue = new Queue(
  QueueMap.PLAN_NOTIFICATION_REMINDER,
  // automatically redis-port is adapted
  //   {
  //     connection: {
  //       host: "localhost",
  //       port: 6379,
  //     },
  //   },
  { connection }
);

const reviewReminderQueue = new Queue(QueueMap.REVIEW_REMINIDER, {
  connection,
});

export {
  planNotificationReminderQueue,
  reviewReminderQueue,
  QueueMap,
  connection,
};
