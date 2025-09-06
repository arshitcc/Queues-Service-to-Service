import reviewReminderWorker from "./jobs/reviewReminder";

async function init() {
  await reviewReminderWorker.run();
}

init();
