importScripts("jobs/remoteok.js", "jobs/wellfound.js");

chrome.runtime.onInstalled.addListener(() => {
  chrome.alarms.create("dailyJobFetch", {
    when: getNext1156PM(),
    periodInMinutes: 1440
  });
});

chrome.alarms.onAlarm.addListener(async (alarm) => {
  if (alarm.name === "dailyJobFetch") {
    console.log("Running daily job fetch at 11:56 PM");

    const jobs = await fetchAllJobs();
    chrome.storage.local.set({
      jobs,
      lastUpdated: Date.now()
    });
  }
});

function getNext1156PM() {
  const now = new Date();
  const next = new Date();

  // 23:56 = 11:56 PM
  next.setHours(23, 56, 0, 0);

  // If time already passed today, schedule for tomorrow
  if (now > next) {
    next.setDate(next.getDate() + 1);
  }

  return next.getTime();
}

async function fetchAllJobs() {
  const remoteJobs = await fetchRemoteOK();
  return [...remoteJobs];
}
