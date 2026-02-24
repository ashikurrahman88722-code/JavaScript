const jobs = [
  {
    id: 1,
    company: "Mobile First Corp",
    role: "React Native Developer",
    location: "Remote · Full-time · $130,000 - $175,000",
    description: "Build cross-platform mobile applications using React Native. Work on products used by millions of users worldwide.",
    status: "NotApplied"
  },
  {
    id: 2,
    company: "WebFlow Agency",
    role: "Web Designer & Developer",
    location: "Los Angeles, CA · Part-time · $80,000-$120,000",
    description: "Create stunning web experiences for high-profile clients.",
    status: "NotApplied"
  },
  {
    id: 3,
    company: "CloudFirst Inc",
    role: "Backend Developer",
    location: "Seattle, WA · Full-time · $140,000-$190,000",
    description: "Design and maintain scalable backend systems using Python and AWS.",
    status: "NotApplied"
  },
  {
    id: 4,
    company: "DataViz Solutions",
    role: "Data Visualization Specialist",
    location: "Boston, MA · Full-time · $125,000-$165,000",
    description: "Transform complex data into compelling visualizations.",
    status: "NotApplied"
  },
  {
    id: 5,
    company: "Innovation Labs",
    role: "UI/UX Engineer",
    location: "Austin, TX · Full-time · $110,000-$150,000",
    description: "Create beautiful and functional user interfaces for our suite of products.",
    status: "NotApplied"
  },
  {
    id: 6,
    company: "MegaCrop Solutions",
    role: "JavaScript Developer",
    location: "New York, NY · Full-time · $130,000-$170,000",
    description: "Build enterprise applications with JavaScript and modern frameworks.",
    status: "NotApplied"
  },
  {
    id: 7,
    company: "TechCrop Industries",
    role: "Senior Frontend Developer",
    location: "San Francisco, CA · Full-time · $140,000-$175,000",
    description: "Build scalable web applications using React and TypeScript.",
    status: "NotApplied"
  },
  {
    id: 8,
    company: "StartupXYZ",
    role: "Full Stack Engineer",
    location: "Remote · Full-time · $120,000-$155,000",
    description: "Join our fast-growing startup and work on our core platform.",
    status: "NotApplied"
  }
];
let currentTab = "all";

function renderJobs() {

  const container = document.getElementById("jobContainer");
  container.innerHTML = "";

  const filteredJobs = jobs.filter(job => {
    if (currentTab === "all") return true;
    return job.status === currentTab;
  });

  document.getElementById("tabCount").innerText =
    filteredJobs.length + 0;

  if (filteredJobs.length === 0) {
    container.innerHTML = `
      <div class="max-w-4xl mx-auto my-auto grid grid-rows-3 items-center justify-center bg-white">
        <div class="mt-40 mx-auto h-[10%]"><img src="jobs.png" alt=""></div>
        <div class="mx-auto h-[5%]"><h3>No jobs available</h3></div>
        <div class="mx-auto mb-60 h-[5%]"><p class="text-gray-500">Check back soon for new job opportunities</p></div>
    </div>
    `;
    updateDashboard();
    return;
  }

  filteredJobs.forEach(job => {

    container.innerHTML += `
      <div class="bg-white rounded-lg shadow p-6 relative mb-6">

        <button onclick="deleteJob(${job.id})"
          class="absolute top-4 right-4 text-gray-400 hover:text-red-500">
          🗑
        </button>

        <h3 class="text-lg font-bold text-indigo-600">
          ${job.company}
        </h3>

        <p class="text-gray-500">${job.role}</p>

        <p class="text-sm text-gray-500 mt-2">
          ${job.location}
        </p>

        <div class="mt-4">
          <span class="text-xs px-3 py-1 rounded
            ${job.status === "interview"
              ? "bg-green-100 text-green-700"
              : job.status === "rejected"
              ? "bg-red-100 text-red-700"
              : "bg-gray-200 text-gray-700"}">
            ${job.status.toUpperCase()}
          </span>
        </div>

        <p class="text-gray-600 mt-6">
          ${job.description}
        </p>

        <div class="flex gap-3 mt-5">

          <button onclick="updateStatus(${job.id}, 'interview')"
            class="border border-green-500 text-green-600 px-4 py-1 rounded hover:bg-green-50">
            Interview
          </button>

          <button onclick="updateStatus(${job.id}, 'rejected')"
            class="border border-red-500 text-red-600 px-4 py-1 rounded hover:bg-red-50">
            Rejected
          </button>

        </div>
      </div>
    `;
  });

  updateDashboard();
}

function updateStatus(id, newStatus) {

  const job = jobs.find(job => job.id === id);

  if (job.status === newStatus) {
    job.status = "NotApplied";
  } else {
    job.status = newStatus;
  }

  renderJobs();
}

function deleteJob(id) {

  const index = jobs.findIndex(job => job.id === id);

  if (index !== -1) {
    jobs.splice(index, 1);
  }

  renderJobs();
}

function updateDashboard() {

  const interviewCount =
    jobs.filter(job => job.status === "interview").length;

  const rejectedCount =
    jobs.filter(job => job.status === "rejected").length;

  document.getElementById("intCount").innerText =
    interviewCount;

  document.getElementById("rejCount").innerText =
    rejectedCount;

  document.getElementById("total").innerText =
    jobs.length;
}
function changeTab(tab) {

  currentTab = tab;

  // Active tab style
  document.getElementById("allTab").className =
    tab === "all"
      ? "px-4 py-1 rounded bg-blue-600 text-white"
      : "px-4 py-1 rounded border";

  document.getElementById("interviewTab").className =
    tab === "interview"
      ? "px-4 py-1 rounded bg-blue-600 text-white"
      : "px-4 py-1 rounded border";

  document.getElementById("rejectedTab").className =
    tab === "rejected"
      ? "px-4 py-1 rounded bg-blue-600 text-white"
      : "px-4 py-1 rounded border";

  renderJobs();
}

renderJobs();