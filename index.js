const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const { Resend } = require("resend");

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const resend = new Resend(process.env.RESEND_API_KEY);

app.post("/send-jobs", async (req, res) => {
  try {
    const { jobs } = req.body;

    if (!jobs || !jobs.length) {
      return res.status(400).json({ error: "No jobs provided" });
    }

    const html = `
      <h2>Daily Fresher Tech Jobs (Last 48 Hours)</h2>
      <p>Total Jobs: ${jobs.length}</p>
      <hr/>
      ${jobs.map(job => `
        <div style="margin-bottom:16px">
          <b>${job.role}</b><br/>
          ${job.company} · ${job.location}<br/>
          <a href="${job.link}">Apply</a>
        </div>
      `).join("")}
    `;

    await resend.emails.send({
      from: "Job Scout <onboarding@resend.dev>",
      to: process.env.EMAIL_TO,
      subject: "Daily Fresher Tech Jobs – Last 48 Hours",
      html
    });

    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Email failed" });
  }
});

app.listen(process.env.PORT || 4000, () => {
  console.log("Email backend running");
});
