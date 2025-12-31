chrome.storage.local.get(["jobs"], (data) => {
  const list = document.getElementById("jobList");
  const jobs = data.jobs || [];

  if (!jobs.length) {
    list.innerHTML = "<p>No new jobs found.</p>";
    return;
  }

  jobs.forEach(job => {
    const div = document.createElement("div");
    div.className = "job";
    div.innerHTML = `
      <strong>${job.role}</strong><br/>
      ${job.company} · ${job.location}<br/>
      <a href="${job.link}" target="_blank">Apply</a>
    `;
    list.appendChild(div);
  });
});
