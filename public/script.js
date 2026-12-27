
"use strict";

const homePage = document.getElementById("homePage");
const appPage = document.getElementById("appPage");
const sidebar = document.getElementById("sidebar");
const pageContainer = document.getElementById("pageContainer");
const topbarTitle = document.getElementById("topbarTitle");

const descriptions = {
  "Overview": "Your AI-powered creator command centre.",
  "My Channels": "Connect and manage your YouTube channels.",
  "Idea Generator": "Discover new video concepts for your channel.",
  "Script Studio": "Write and organize your video scripts.",
  "Video Studio": "Organize your video production workflow.",
  "Thumbnail Studio": "Plan and manage video thumbnails.",
  "Content Calendar": "Organize your upcoming content.",
  "Analytics": "Understand your channel performance.",
  "Automation": "Configure your creator workflows.",
  "Settings": "Manage your CreatorX preferences."
};

function showHome() {
  homePage.classList.remove("hidden");
  appPage.classList.add("hidden");
  window.scrollTo(0, 0);
}

function showDashboard() {
  homePage.classList.add("hidden");
  appPage.classList.remove("hidden");
  navigate("Overview");
  window.scrollTo(0, 0);
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

document.querySelectorAll(".side-link[data-page]").forEach(button => {
  button.addEventListener("click", () => {
    navigate(button.dataset.page);
  });
});

document.getElementById("menuToggle").addEventListener("click", () => {
  sidebar.classList.toggle("open");
});

function navigate(page) {
  topbarTitle.textContent = page;

  document.querySelectorAll(".side-link[data-page]").forEach(button => {
    button.classList.toggle("active", button.dataset.page === page);
  });

  sidebar.classList.remove("open");

  if (page === "Overview") renderOverview();
  else if (page === "Idea Generator") renderIdeaGenerator();
  else if (page === "My Channels") renderChannels();
  else if (page === "Script Studio") renderScriptStudio();
  else if (page === "Video Studio") renderVideoStudio();
  else if (page === "Thumbnail Studio") renderThumbnailStudio();
  else if (page === "Content Calendar") renderCalendar();
  else if (page === "Analytics") renderAnalytics();
  else if (page === "Automation") renderAutomation();
  else if (page === "Settings") renderSettings();

  window.scrollTo(0, 0);
}

function pageHeader(title, subtitle) {
  return `
    <h1 class="page-heading">${escapeHTML(title)}</h1>
    <p class="page-subtitle">${escapeHTML(subtitle)}</p>
  `;
}

function renderOverview() {
  pageContainer.innerHTML = `
    ${pageHeader("Welcome to CreatorX", descriptions.Overview)}

    <div class="stats-grid">
      <div class="dash-stat"><small>Subscribers</small><strong>—</strong></div>
      <div class="dash-stat"><small>Total Views</small><strong>—</strong></div>
      <div class="dash-stat"><small>Ideas Created</small><strong>${getIdeas().length}</strong></div>
      <div class="dash-stat"><small>Saved Scripts</small><strong>${getScripts().length}</strong></div>
    </div>

    <div class="content-grid">
      <div class="panel">
        <h3>Creator Engine</h3>
        <p>Start organizing your channel and creating content with CreatorX.</p>
        <div class="notice">Your YouTube channel is not connected to this prototype yet.</div>
        <button class="btn btn-primary" style="margin-top:18px"
          onclick="navigate('My Channels')">Connect Channel →</button>
      </div>

      <div class="panel">
        <h3>Quick Actions</h3>
        <p>Start your next creator project.</p>
        <button class="btn btn-primary" style="margin-top:18px"
          onclick="navigate('Idea Generator')">Generate Ideas →</button>
        <button class="btn btn-outline" style="margin-top:10px"
          onclick="navigate('Script Studio')">Open Script Studio</button>
      </div>
    </div>
  `;
}

/* IDEA GENERATOR */

const topics = [
  {
    hook: [
      "Most people overlook this important detail:",
      "Here is something surprising about this topic:",
      "What happens when you try this challenge?",
      "Three things beginners usually get wrong:",
      "Could this simple experiment change everything?"
    ],
    story: [
      "Introduce the subject, explain the challenge and reveal the most interesting result.",
      "Compare two approaches, demonstrate the difference and explain the winner.",
      "Start with a common problem, investigate it and share a practical solution.",
      "Build curiosity with a question, provide evidence and finish with a useful takeaway.",
      "Show a surprising example, explain why it happens and invite viewers to think about it."
    ],
    ending: [
      "Ask viewers what they would try next.",
      "Invite viewers to share their experience.",
      "End with one practical lesson.",
      "Ask an interesting follow-up question.",
      "Suggest another experiment for the next video."
    ]
  }
];

const ideaFormats = {
  Shorts: [
    "A 30-second myth-busting video",
    "A quick experiment with an unexpected result",
    "Three useful facts in under a minute",
    "A before-and-after demonstration",
    "A common mistake explained quickly",
    "A surprising question answered",
    "A rapid comparison of two approaches",
    "A mini challenge for viewers",
    "A one-minute beginner tutorial",
    "A little-known fact explained visually"
  ],
  "Long-form": [
    "An in-depth beginner's guide",
    "A detailed comparison and review",
    "A complete experiment and results",
    "A documentary-style investigation",
    "A step-by-step tutorial",
    "A challenge with multiple stages",
    "An analysis of common misconceptions",
    "A case study with practical lessons",
    "A complete history and explanation",
    "A detailed question-and-answer episode"
  ]
};

function getIdeas() {
  try {
    return JSON.parse(localStorage.getItem("creatorx_ideas") || "[]");
  } catch {
    return [];
  }
}

function saveIdeas(ideas) {
  localStorage.setItem("creatorx_ideas", JSON.stringify(ideas));
}

function renderIdeaGenerator() {
  const saved = getIdeas();

  pageContainer.innerHTML = `
    ${pageHeader("Idea Generator", descriptions["Idea Generator"])}

    <div class="panel">
      <h3>Generate Video Concepts</h3>
      <p>Enter your channel topic and choose a video format.</p>

      <form class="tool-form" id="ideaForm">
        <div class="field">
          <label for="ideaTopic">Channel niche or topic</label>
          <input id="ideaTopic" maxlength="100"
            placeholder="Example: Cricket, technology, science..." required>
        </div>

        <div class="field">
          <label for="ideaFormat">Video format</label>
          <select id="ideaFormat">
            <option>Shorts</option>
            <option>Long-form</option>
          </select>
        </div>

        <button class="btn btn-primary" type="submit">Generate 10 Ideas →</button>
      </form>

      <div class="notice">
        Prototype mode: ideas are assembled from varied creative frameworks.
        Live AI generation will be connected through a secure backend later.
      </div>
    </div>

    <div id="ideaResults">
      ${saved.length ? saved.map(renderIdeaCard).join("") :
        '<div class="empty-state">Your generated ideas will appear here.</div>'}
    </div>
  `;

  document.getElementById("ideaForm").addEventListener("submit", generateIdeas);
}

function renderIdeaCard(idea, index) {
  const content = `${idea.title}\nHook: ${idea.hook}\nStoryline: ${idea.story}\nEnding: ${idea.ending}`;

  return `
    <div class="result-card">
      <h4>${index + 1}. ${escapeHTML(idea.title)}</h4>
      <p><strong>Hook:</strong> ${escapeHTML(idea.hook)}</p>
      <p><strong>Storyline:</strong> ${escapeHTML(idea.story)}</p>
      <p><strong>Ending:</strong> ${escapeHTML(idea.ending)}</p>
      <button class="copy-btn" data-copy="${escapeHTML(content)}">Copy Idea</button>
    </div>
  `;
}

function generateIdeas(event) {
  event.preventDefault();

  const topic = document.getElementById("ideaTopic").value.trim();
  const format = document.getElementById("ideaFormat").value;

  if (!topic) return;

  const formats = ideaFormats[format];
  const framework = topics[0];

  const ideas = Array.from({ length: 10 }, (_, index) => {
    const formatIdea = formats[index];

    return {
      title: `${formatIdea}: ${topic}`,
      hook: `${framework.hook[index % 5]} ${topic}.`,
      story: framework.story[index % 5],
      ending: framework.ending[index % 5],
      format,
      topic
    };
  });

  saveIdeas(ideas);

  document.getElementById("ideaResults").innerHTML =
    ideas.map(renderIdeaCard).join("");

  bindCopyButtons();

  const result = document.getElementById("ideaResults");
  result.scrollIntoView({ behavior: "smooth", block: "start" });
}

/* COPY FUNCTION */

function bindCopyButtons() {
  document.querySelectorAll("[data-copy]").forEach(button => {
    button.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(button.dataset.copy);
        button.textContent = "Copied!";
        setTimeout(() => button.textContent = "Copy Idea", 1500);
      } catch {
        button.textContent = "Copy unavailable";
      }
    });
  });
}

/* SCRIPT STUDIO */

function getScripts() {
  try {
    return JSON.parse(localStorage.getItem("creatorx_scripts") || "[]");
  } catch {
    return [];
  }
}

function renderScriptStudio() {
  pageContainer.innerHTML = `
    ${pageHeader("Script Studio", descriptions["Script Studio"])}
    <div class="panel">
      <h3>Script Workspace</h3>
      <form id="scriptForm" class="tool-form">
        <div class="field">
          <label for="scriptTitle">Script title</label>
          <input id="scriptTitle" maxlength="120" placeholder="Enter your video title" required>
        </div>
        <div class="field">
          <label for="scriptText">Your script</label>
          <textarea id="scriptText" placeholder="Write your video script here..." required></textarea>
        </div>
        <button class="btn btn-primary">Save Script</button>
      </form>
    </div>
    <div id="scriptList"></div>
  `;

  document.getElementById("scriptForm").addEventListener("submit", event => {
    event.preventDefault();

    const scripts = getScripts();
    scripts.push({
      title: document.getElementById("scriptTitle").value.trim(),
      text: document.getElementById("scriptText").value.trim(),
      date: new Date().toLocaleDateString()
    });

    localStorage.setItem("creatorx_scripts", JSON.stringify(scripts));
    renderScriptStudio();
  });

  const scripts = getScripts();

  document.getElementById("scriptList").innerHTML =
    scripts.length ? scripts.map((script, index) => `
      <div class="result-card">
        <h4>${escapeHTML(script.title)}</h4>
        <p>${escapeHTML(script.text)}</p>
        <p class="muted small">Saved ${escapeHTML(script.date)}</p>
        <button class="copy-btn" data-copy="${escapeHTML(script.text)}">Copy Script</button>
        <button class="copy-btn" onclick="deleteScript(${index})">Delete</button>
      </div>
    `).join("") : '<div class="empty-state">No saved scripts yet.</div>';

  bindCopyButtons();
}

function deleteScript(index) {
  const scripts = getScripts();
  scripts.splice(index, 1);
  localStorage.setItem("creatorx_scripts", JSON.stringify(scripts));
  renderScriptStudio();
}

/* OTHER WORKSPACE MODULES */

function renderChannels() {
  pageContainer.innerHTML = `
    ${pageHeader("My Channels", descriptions["My Channels"])}
    <div class="panel">
      <h3>YouTube Channel Connection</h3>
      <p>Your channel connection will be configured through secure Google OAuth.</p>
      <div class="notice">Not connected. YouTube integration has not been configured yet.</div>
      <button class="btn btn-primary" disabled style="margin-top:18px;opacity:.5">
        YouTube Connection Coming Soon
      </button>
    </div>
  `;
}

function renderVideoStudio() {
  pageContainer.innerHTML = `
    ${pageHeader("Video Studio", descriptions["Video Studio"])}
    <div class="panel">
      <h3>Video Production Workspace</h3>
      <p>Manage video concepts, assets and production tasks here.</p>
      <div class="notice">Video rendering and AI media generation will be connected in a future development stage.</div>
    </div>
  `;
}

function renderThumbnailStudio() {
  pageContainer.innerHTML = `
    ${pageHeader("Thumbnail Studio", descriptions["Thumbnail Studio"])}
    <div class="panel">
      <h3>Thumbnail Workspace</h3>
      <p>Plan your thumbnail concepts and creative direction.</p>
      <div class="notice">Image generation integration is not connected yet.</div>
    </div>
  `;
}

function renderCalendar() {
  pageContainer.innerHTML = `
    ${pageHeader("Content Calendar", descriptions["Content Calendar"])}
    <div class="panel">
      <h3>Publishing Planner</h3>
      <p>Organize upcoming content and production deadlines.</p>
      <div class="empty-state">No scheduled videos yet.</div>
    </div>
  `;
}

function renderAnalytics() {
  pageContainer.innerHTML = `
    ${pageHeader("Analytics", descriptions.Analytics)}
    <div class="stats-grid">
      <div class="dash-stat"><small>Views</small><strong>—</strong></div>
      <div class="dash-stat"><small>Subscribers</small><strong>—</strong></div>
      <div class="dash-stat"><small>Watch Time</small><strong>—</strong></div>
      <div class="dash-stat"><small>CTR</small><strong>—</strong></div>
    </div>
    <div class="notice">Connect YouTube and configure YouTube Analytics API to display real statistics.</div>
  `;
}

function renderAutomation() {
  pageContainer.innerHTML = `
    ${pageHeader("Automation", descriptions.Automation)}
    <div class="panel">
      <h3>AI Workflow Controls</h3>
      <p>Configure how CreatorX manages your content workflow.</p>
      <div class="notice">Publishing automation is not active. Future workflows will include explicit authorization, approval settings and publishing safeguards.</div>
    </div>
  `;
}

function renderSettings() {
  pageContainer.innerHTML = `
    ${pageHeader("Settings", descriptions.Settings)}
    <div class="panel">
      <h3>Workspace Settings</h3>
      <p>CreatorX prototype version 1.0</p>
      <p style="margin-top:10px">Account authentication and subscription management will be added later.</p>
    </div>
  `;
}

/* INITIALIZE */

showHome();
