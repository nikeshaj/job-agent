// const cron = require("node-cron");

// // Function to generate job search links
// function findJobs() {
//   console.log("Running Job Agent...");

//   const jobs = [
//     {
//       title: "React Developer - Mumbai",
//       link: "https://www.indeed.com/jobs?q=react+developer+mumbai",
//     },
//     {
//       title: "Frontend Developer - Remote",
//       link: "https://www.indeed.com/jobs?q=frontend+developer+remote",
//     },
//     {
//       title: "Node.js Developer - Pune",
//       link: "https://www.indeed.com/jobs?q=nodejs+developer+pune",
//     },
//     {
//       title: "Fresher IT Jobs",
//       link: "https://www.naukri.com/fresher-react-developer-jobs",
//     },
//   ];

//   console.log("Today's Job Links:");
//   jobs.forEach((job) => {
//     console.log(job.title);
//     console.log(job.link);
//     console.log("-------------------");
//   });
// }

// // Cron Job – runs every day at 8 AM
// // cron.schedule("0 8 * * *", () => {
// cron.schedule("*/1 * * * *", () => {
//   findJobs();
// });

// console.log("AI Job Agent Started... Running 24x7");

const cron = require("node-cron");
const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

// Keep server alive
app.get("/", (req, res) => {
  res.send("AI Job Agent is running");
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

// Job function
function findJobs() {
  console.log("Running Job Agent...");

  const jobs = [
    {
      title: "React Developer - Mumbai",
      link: "https://www.indeed.com/jobs?q=react+developer+mumbai",
    },
    {
      title: "Frontend Developer - Remote",
      link: "https://www.indeed.com/jobs?q=frontend+developer+remote",
    },
  ];

  console.log("Today's Job Links:");
  jobs.forEach((job) => {
    console.log(job.title, job.link);
  });
}

// Run daily at 8 AM
// cron.schedule("0 8 * * *", () => {
cron.schedule("*/1 * * * *", () => {
  findJobs();
});

console.log("AI Job Agent Started...");
