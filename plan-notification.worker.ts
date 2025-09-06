import planNotificationReminderWorker from "./jobs/planNotificationReminder";

async function init() {
  await planNotificationReminderWorker.run();
}

init();
