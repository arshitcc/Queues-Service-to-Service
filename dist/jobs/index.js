"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.connection = exports.QueueMap = exports.reviewReminderQueue = exports.planNotificationReminderQueue = void 0;
const bullmq_1 = require("bullmq");
const ioredis_1 = __importDefault(require("ioredis"));
const connection = new ioredis_1.default({ maxRetriesPerRequest: null });
exports.connection = connection;
const QueueMap = {
    PLAN_NOTIFICATION_REMINDER: "PLAN NOTIFICATION REMINDER",
    REVIEW_REMINIDER: "REVIEW REMINIDER",
};
exports.QueueMap = QueueMap;
// BullMQ is a queue implementattion over Redis
const planNotificationReminderQueue = new bullmq_1.Queue(QueueMap.PLAN_NOTIFICATION_REMINDER, 
// automatically redis-port is adapted
//   {
//     connection: {
//       host: "localhost",
//       port: 6379,
//     },
//   },
{ connection });
exports.planNotificationReminderQueue = planNotificationReminderQueue;
const reviewReminderQueue = new bullmq_1.Queue(QueueMap.REVIEW_REMINIDER, {
    connection,
});
exports.reviewReminderQueue = reviewReminderQueue;
