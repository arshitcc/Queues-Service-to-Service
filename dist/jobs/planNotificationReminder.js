"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
const bullmq_1 = require("bullmq");
const _1 = require(".");
const hold = (s) => new Promise((res) => setTimeout(res, s * 1000));
const planNotificationReminderWorker = new bullmq_1.Worker(_1.QueueMap.PLAN_NOTIFICATION_REMINDER, (job) => __awaiter(void 0, void 0, void 0, function* () {
    // JOB TODO
    try {
        // console.log(`Sending... Notification Reminder for ${job.data.userID}`);
        // await hold(2);
        console.log(`Notification Reminder sent for ${job.data.userID}`);
        return true;
    }
    catch (error) {
        console.log(`Error while processing Notification Reminder`, job.name, error);
    }
}), {
    autorun: false,
    connection: _1.connection,
    concurrency: 5,
    limiter: {
        max: 10,
        duration: 10 * 1000,
    },
});
/*
    1. concurrency : This setting determines how many jobs this single worker instance can process at the same time (in parallel).
    2. limiter : This is a rate limiter. It controls the maximum number of jobs that can be processed within a specific time window,
                regardless of concurrency. This is different from concurrency, which is about processing at the same instant.
*/
exports.default = planNotificationReminderWorker;
