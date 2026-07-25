/* =========================================================
   EDIT THIS OBJECT TO PERSONALIZE THE PAGE
   ========================================================= */

const profile = {
  name: "Sebastian Cabrera",
  intro:
    "I work at the intersection of business strategy, analytics, and data products. " +
    "My story includes enterprise analytics, graduate study, automation, applied machine learning, " +
    "and personal challenges that keep me learning outside of work.",

  headlineStats: [
    { value: "24", label: "benchmark questions in a recent document-intelligence project" },
    { value: "4×", label: "preferred weekly running frequency" },
    { value: "3", label: "analytics and business education programs" }
  ],

  timeline: [
    {
      year: "2013",
      category: "Education",
      title: "Built a business and analytics foundation",
      summary:
        "Started at Babson College, combining business analytics with operations management.",
      details: [
        "Learned to frame analytical work around business decisions.",
        "Developed an early interest in technology, operations, and strategy."
      ],
      visual: {
        type: "donut",
        title: "A blended foundation",
        caption:
          "A simple way to show how two disciplines shaped the beginning of the journey.",
        data: [
          { label: "Business analytics", value: 55 },
          { label: "Operations management", value: 45 }
        ],
        suffix: "%"
      }
    },
    {
      year: "2017",
      category: "Career",
      title: "Moved from the classroom into enterprise work",
      summary:
        "Began building experience across finance, business analysis, and cross-functional operations.",
      details: [
        "Translated business questions into structured analysis.",
        "Learned how large organizations make decisions across teams."
      ],
      visual: {
        type: "numbers",
        title: "Early-career building blocks",
        caption:
          "Use number cards for accomplishments that do not belong in a conventional chart.",
        data: [
          { value: "3", label: "business functions explored" },
          { value: "1", label: "shared focus: better decisions" },
          { value: "∞", label: "questions worth investigating" }
        ]
      }
    },
    {
      year: "2019",
      category: "Leadership",
      title: "Expanded through a rotational program",
      summary:
        "Completed a multi-quarter sales operations program and presented a capstone to senior leaders.",
      details: [
        "Worked through four rotations and project environments.",
        "Used large-scale Voice of Field survey data to build a leadership story."
      ],
      visual: {
        type: "bar",
        title: "Rotational experience",
        caption:
          "Bars work well for comparing projects, rotations, certifications, or outcomes.",
        data: [
          { label: "Rotations", value: 4 },
          { label: "Capstone", value: 1 },
          { label: "Executive presentation", value: 1 }
        ],
        suffix: ""
      }
    },
    {
      year: "2021",
      category: "Upskilling",
      title: "Deepened the data-science toolkit",
      summary:
        "Completed a postgraduate program in data science and business analytics through UT McCombs.",
      details: [
        "Expanded from reporting into Python, statistical modeling, and machine learning.",
        "Connected technical methods to practical business use cases."
      ],
      visual: {
        type: "skills",
        title: "Technical growth",
        caption:
          "The values below are illustrative proficiency scores. Replace them with your own scale.",
        data: [
          { label: "SQL", value: 82 },
          { label: "Python", value: 76 },
          { label: "Power BI", value: 88 },
          { label: "Statistics", value: 68 }
        ],
        suffix: "%"
      }
    },
    {
      year: "2022",
      category: "Graduate study",
      title: "Started Georgia Tech’s M.S. in Analytics",
      summary:
        "Continued building depth across machine learning, regression, simulation, time series, and visualization.",
      details: [
        "Applied classroom methods to realistic, messy datasets.",
        "Strengthened the ability to explain models to technical and nontechnical audiences."
      ],
      visual: {
        type: "bar",
        title: "Areas of graduate study",
        caption:
          "This example uses course counts by theme; swap in grades, projects, or hours invested.",
        data: [
          { label: "Modeling", value: 4 },
          { label: "Computing", value: 3 },
          { label: "Business", value: 2 },
          { label: "Visualization", value: 2 }
        ],
        suffix: " courses"
      }
    },
    {
      year: "2024",
      category: "Product analytics",
      title: "Shifted toward data products and automation",
      summary:
        "Moved into business strategy and product analytics, building repeatable tools for product transitions and decision support.",
      details: [
        "Combined Python, SQL, Excel, and Power BI into recurring workflows.",
        "Built recommendation logic that turned operational data into actionable choices."
      ],
      visual: {
        type: "flow",
        title: "From raw data to a decision",
        caption:
          "A process visual can explain how your work creates value, not only what tools you use.",
        data: [
          { label: "Collect", detail: "Demand, product, and account data" },
          { label: "Transform", detail: "Python and SQL workflows" },
          { label: "Recommend", detail: "Rules and analytical logic" },
          { label: "Deliver", detail: "Excel and Power BI outputs" }
        ]
      }
    },
    {
      year: "2026",
      category: "Applied AI",
      title: "Built a document-intelligence pipeline",
      summary:
        "Worked on a system that extracts noisy enterprise documents, infers schemas, loads data into DuckDB, and answers questions through text-to-SQL.",
      details: [
        "Generated synthetic ground truth and intentionally messy documents.",
        "Evaluated the query engine using 24 benchmark questions and three accuracy measures."
      ],
      visual: {
        type: "bar",
        title: "Evaluation design",
        caption:
          "Highlight the scale of a project with clear, count-based measures.",
        data: [
          { label: "Benchmark questions", value: 24 },
          { label: "Accuracy measures", value: 3 },
          { label: "Core pipeline stages", value: 6 }
        ],
        suffix: ""
      }
    },
    {
      year: "Now",
      category: "Personal",
      title: "Training consistency outside of work",
      summary:
        "Balancing analytical work with four running days and three strength-training days each week.",
      details: [
        "Long runs are scheduled for Saturdays, with Mondays reserved for rest.",
        "The larger lesson is the same as in analytics: consistency compounds."
      ],
      visual: {
        type: "numbers",
        title: "A week built around consistency",
        caption:
          "Personal statistics can make a professional site feel more human and memorable.",
        data: [
          { value: "4", label: "running days" },
          { value: "3", label: "strength days" },
          { value: "1", label: "full rest day" }
        ]
      }
    }
  ],

  toolkit: [
    {
      title: "Analysis",
      description: "Methods used to move from raw information to evidence.",
      items: ["Regression", "Time series", "Simulation", "Machine learning", "EDA"]
    },
    {
      title: "Engineering",
      description: "Tools used to build repeatable data workflows.",
      items: ["Python", "SQL", "pandas", "DuckDB", "Power Query"]
    },
    {
      title: "Communication",
      description: "Ways the work reaches decision-makers.",
      items: ["Power BI", "Tableau", "Excel", "D3.js", "Executive storytelling"]
    }
  ]
};

/* =========================================================
   PAGE SETUP
   ========================================================= */

const colors = {
  text: "#f3f7fc",
  muted: "#aab8ca",
  line: "rgba(255,255,255,0.14)",
  accent: "#69e2c4",
  accent2: "#8cb4ff",
  accent3: "#f5c26b",
  surface: "#13243b"
};

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const transitionDuration = reduceMotion ? 0 : 650;

let activeIndex = 0;
let resizeTimer;

const timelineCopy = document.querySelector("#timeline-copy");
const chartContainer = document.querySelector("#chart");
const tooltip = createTooltip();

initializePage();

function initializePage() {
  document.title = `${profile.name} | About Me`;
  document.querySelector("#brand-name").textContent = profile.name;
  document.querySelector("#hero-intro").textContent = profile.intro;

  renderHeadlineStats();
  renderTimelineCards();
  renderToolkit();
  observeTimelineCards();
  updateVisualization(0);
  updateScrollProgress();

  window.addEventListener("scroll", updateScrollProgress, { passive: true });
  window.addEventListener("resize", handleResize);
}

function renderHeadlineStats() {
  d3.select("#headline-stats")
    .selectAll("article")
    .data(profile.headlineStats)
    .join("article")
    .attr("class", "stat-card")
    .html(
      (d) =>
        `<strong>${escapeHtml(d.value)}</strong><span>${escapeHtml(d.label)}</span>`
    );
}

function renderTimelineCards() {
  const cards = d3
    .select(timelineCopy)
    .selectAll("article")
    .data(profile.timeline)
    .join("article")
    .attr("class", (_, i) => `timeline-card${i === 0 ? " active" : ""}`)
    .attr("data-index", (_, i) => i)
    .attr("tabindex", 0)
    .attr("role", "button")
    .attr("aria-pressed", (_, i) => (i === 0 ? "true" : "false"))
    .attr("aria-label", (d) => `Show visualization for ${d.year}: ${d.title}`)
    .html(
      (d) => `
        <div class="timeline-meta">
          <span class="year">${escapeHtml(d.year)}</span>
          <span class="category">${escapeHtml(d.category)}</span>
        </div>
        <h3>${escapeHtml(d.title)}</h3>
        <p>${escapeHtml(d.summary)}</p>
        <ul>
          ${d.details.map((detail) => `<li>${escapeHtml(detail)}</li>`).join("")}
        </ul>
      `
    );

  cards
    .on("click", (_, d) => activateCard(profile.timeline.indexOf(d), true))
    .on("keydown", (event, d) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        activateCard(profile.timeline.indexOf(d), true);
      }
    });
}

function renderToolkit() {
  d3.select("#toolkit-grid")
    .selectAll("article")
    .data(profile.toolkit)
    .join("article")
    .attr("class", "toolkit-card")
    .html(
      (d) => `
        <h3>${escapeHtml(d.title)}</h3>
        <p>${escapeHtml(d.description)}</p>
        <div class="tag-list">
          ${d.items.map((item) => `<span class="tag">${escapeHtml(item)}</span>`).join("")}
        </div>
      `
    );
}

function observeTimelineCards() {
  const observer = new IntersectionObserver(
    (entries) => {
      const visibleEntries = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

      if (!visibleEntries.length) return;

      const index = Number(visibleEntries[0].target.dataset.index);
      activateCard(index, false);
    },
    {
      root: null,
      rootMargin: "-32% 0px -42% 0px",
      threshold: [0.15, 0.35, 0.55, 0.75]
    }
  );

  document.querySelectorAll(".timeline-card").forEach((card) => observer.observe(card));
}

function activateCard(index, scrollToCard) {
  if (!Number.isInteger(index) || !profile.timeline[index]) return;

  activeIndex = index;

  document.querySelectorAll(".timeline-card").forEach((card, cardIndex) => {
    const active = cardIndex === index;
    card.classList.toggle("active", active);
    card.setAttribute("aria-pressed", String(active));
  });

  updateVisualization(index);

  if (scrollToCard) {
    document
      .querySelector(`.timeline-card[data-index="${index}"]`)
      ?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
  }
}

function updateVisualization(index) {
  const chapter = profile.timeline[index];
  if (!chapter) return;

  document.querySelector("#visual-eyebrow").textContent =
    `${chapter.year} · ${chapter.category}`;
  document.querySelector("#visual-title").textContent = chapter.visual.title;
  document.querySelector("#visual-caption").textContent = chapter.visual.caption;

  chartContainer.replaceChildren();

  const renderers = {
    bar: renderBarChart,
    skills: renderSkillsChart,
    donut: renderDonutChart,
    numbers: renderNumberCards,
    flow: renderFlowChart
  };

  const renderer = renderers[chapter.visual.type];

  if (!renderer) {
    renderMessage(`Unknown visualization type: ${chapter.visual.type}`);
    return;
  }

  renderer(chapter.visual);
}

function chartSize(minHeight = 360) {
  return {
    width: Math.max(chartContainer.clientWidth || 560, 280),
    height: Math.max(Math.min(window.innerHeight * 0.48, 450), minHeight)
  };
}

/* =========================================================
   D3 VISUALIZATIONS
   ========================================================= */

function renderBarChart(config) {
  const { width, height } = chartSize();
  const margin = { top: 24, right: 38, bottom: 72, left: 145 };
  const innerWidth = width - margin.left - margin.right;
  const innerHeight = height - margin.top - margin.bottom;
  const maxValue = d3.max(config.data, (d) => d.value) || 1;

  const svg = createSvg(width, height);
  const plot = svg.append("g").attr("transform", `translate(${margin.left},${margin.top})`);

  const x = d3
    .scaleLinear()
    .domain([0, maxValue])
    .nice()
    .range([0, innerWidth]);

  const y = d3
    .scaleBand()
    .domain(config.data.map((d) => d.label))
    .range([0, innerHeight])
    .padding(0.35);

  plot
    .append("g")
    .selectAll("line")
    .data(x.ticks(5))
    .join("line")
    .attr("class", "grid-line")
    .attr("x1", (d) => x(d))
    .attr("x2", (d) => x(d))
    .attr("y1", 0)
    .attr("y2", innerHeight);

  const bars = plot
    .selectAll(".bar")
    .data(config.data)
    .join("rect")
    .attr("class", "bar")
    .attr("x", 0)
    .attr("y", (d) => y(d.label))
    .attr("height", y.bandwidth())
    .attr("rx", Math.min(9, y.bandwidth() / 2))
    .attr("fill", (_, i) => [colors.accent, colors.accent2, colors.accent3][i % 3])
    .attr("width", 0)
    .on("pointermove", (event, d) => {
      showTooltip(event, `<strong>${escapeHtml(d.label)}</strong><br>${d.value}${escapeHtml(config.suffix || "")}`);
    })
    .on("pointerleave", hideTooltip);

  bars
    .transition()
    .duration(transitionDuration)
    .ease(d3.easeCubicOut)
    .attr("width", (d) => x(d.value));

  plot
    .selectAll(".value-label")
    .data(config.data)
    .join("text")
    .attr("class", "value-label")
    .attr("x", 0)
    .attr("y", (d) => y(d.label) + y.bandwidth() / 2)
    .attr("dy", "0.35em")
    .attr("fill", colors.text)
    .attr("font-size", 13)
    .attr("font-weight", 800)
    .text((d) => `${d.value}${config.suffix || ""}`)
    .transition()
    .duration(transitionDuration)
    .attr("x", (d) => Math.min(x(d.value) + 9, innerWidth - 10));

  plot
    .append("g")
    .attr("class", "axis")
    .call(d3.axisLeft(y).tickSize(0))
    .call((g) => g.select(".domain").remove())
    .call((g) => g.selectAll("text").attr("font-size", 12).attr("dx", "-0.45em"));

  plot
    .append("g")
    .attr("class", "axis")
    .attr("transform", `translate(0,${innerHeight})`)
    .call(d3.axisBottom(x).ticks(5).tickSizeOuter(0));
}

function renderSkillsChart(config) {
  const { width, height } = chartSize();
  const margin = { top: 18, right: 42, bottom: 34, left: 110 };
  const innerWidth = width - margin.left - margin.right;
  const innerHeight = height - margin.top - margin.bottom;

  const svg = createSvg(width, height);
  const plot = svg.append("g").attr("transform", `translate(${margin.left},${margin.top})`);

  const x = d3.scaleLinear().domain([0, 100]).range([0, innerWidth]);
  const y = d3
    .scaleBand()
    .domain(config.data.map((d) => d.label))
    .range([0, innerHeight])
    .padding(0.48);

  plot
    .selectAll(".track")
    .data(config.data)
    .join("rect")
    .attr("x", 0)
    .attr("y", (d) => y(d.label))
    .attr("width", innerWidth)
    .attr("height", y.bandwidth())
    .attr("rx", y.bandwidth() / 2)
    .attr("fill", "rgba(255,255,255,0.07)");

  plot
    .selectAll(".skill-bar")
    .data(config.data)
    .join("rect")
    .attr("x", 0)
    .attr("y", (d) => y(d.label))
    .attr("height", y.bandwidth())
    .attr("rx", y.bandwidth() / 2)
    .attr("fill", (_, i) => [colors.accent, colors.accent2, colors.accent3][i % 3])
    .attr("width", 0)
    .on("pointermove", (event, d) => {
      showTooltip(event, `<strong>${escapeHtml(d.label)}</strong><br>${d.value}${escapeHtml(config.suffix || "")}`);
    })
    .on("pointerleave", hideTooltip)
    .transition()
    .duration(transitionDuration)
    .ease(d3.easeCubicOut)
    .attr("width", (d) => x(d.value));

  plot
    .selectAll(".skill-value")
    .data(config.data)
    .join("text")
    .attr("x", innerWidth)
    .attr("y", (d) => y(d.label) + y.bandwidth() / 2)
    .attr("dy", "0.35em")
    .attr("text-anchor", "end")
    .attr("fill", colors.text)
    .attr("font-size", 12)
    .attr("font-weight", 800)
    .text((d) => `${d.value}${config.suffix || ""}`);

  plot
    .append("g")
    .attr("class", "axis")
    .call(d3.axisLeft(y).tickSize(0))
    .call((g) => g.select(".domain").remove())
    .call((g) => g.selectAll("text").attr("font-size", 12).attr("dx", "-0.4em"));
}

function renderDonutChart(config) {
  const { width, height } = chartSize();
  const radius = Math.min(width, height) * 0.31;
  const centerX = width / 2;
  const centerY = height / 2;

  const svg = createSvg(width, height);
  const group = svg.append("g").attr("transform", `translate(${centerX},${centerY})`);

  const color = d3
    .scaleOrdinal()
    .domain(config.data.map((d) => d.label))
    .range([colors.accent, colors.accent2, colors.accent3]);

  const pie = d3
    .pie()
    .sort(null)
    .value((d) => d.value);

  const arc = d3
    .arc()
    .innerRadius(radius * 0.58)
    .outerRadius(radius);

  const arcHover = d3
    .arc()
    .innerRadius(radius * 0.56)
    .outerRadius(radius * 1.045);

  const arcs = group
    .selectAll("path")
    .data(pie(config.data))
    .join("path")
    .attr("fill", (d) => color(d.data.label))
    .attr("stroke", "#0d1a2d")
    .attr("stroke-width", 4)
    .attr("d", d3.arc().innerRadius(radius * 0.58).outerRadius(radius).startAngle(0).endAngle(0))
    .on("pointermove", function (event, d) {
      d3.select(this).attr("d", arcHover);
      showTooltip(
        event,
        `<strong>${escapeHtml(d.data.label)}</strong><br>${d.data.value}${escapeHtml(config.suffix || "")}`
      );
    })
    .on("pointerleave", function (_, d) {
      d3.select(this).attr("d", arc(d));
      hideTooltip();
    });

  arcs
    .transition()
    .duration(transitionDuration)
    .attrTween("d", (d) => {
      const interpolate = d3.interpolate(
        { startAngle: 0, endAngle: 0 },
        d
      );
      return (t) => arc(interpolate(t));
    });

  const total = d3.sum(config.data, (d) => d.value);

  group
    .append("text")
    .attr("text-anchor", "middle")
    .attr("dy", "-0.08em")
    .attr("fill", colors.text)
    .attr("font-size", Math.max(32, radius * 0.3))
    .attr("font-weight", 850)
    .text(total + (config.suffix || ""));

  group
    .append("text")
    .attr("text-anchor", "middle")
    .attr("dy", "1.6em")
    .attr("fill", colors.muted)
    .attr("font-size", 12)
    .text("combined");

  const legend = svg
    .append("g")
    .attr("transform", `translate(${Math.max(20, width * 0.12)},${height - 52})`);

  const legendItems = legend
    .selectAll("g")
    .data(config.data)
    .join("g")
    .attr("transform", (_, i) => `translate(${i * Math.min(220, width / config.data.length)},0)`);

  legendItems
    .append("circle")
    .attr("r", 6)
    .attr("fill", (d) => color(d.label));

  legendItems
    .append("text")
    .attr("x", 12)
    .attr("dy", "0.35em")
    .attr("fill", colors.muted)
    .attr("font-size", 11)
    .text((d) => d.label);
}

function renderNumberCards(config) {
  const { width, height } = chartSize(330);
  const columns = width < 500 ? 1 : Math.min(config.data.length, 3);
  const rows = Math.ceil(config.data.length / columns);
  const gap = 16;
  const cardWidth = (width - gap * (columns - 1)) / columns;
  const cardHeight = Math.min(170, (height - gap * (rows - 1)) / rows);

  const svg = createSvg(width, height);

  const groups = svg
    .selectAll("g")
    .data(config.data)
    .join("g")
    .attr("transform", (_, i) => {
      const column = i % columns;
      const row = Math.floor(i / columns);
      return `translate(${column * (cardWidth + gap)},${row * (cardHeight + gap) + 30})`;
    })
    .style("opacity", 0);

  groups
    .append("rect")
    .attr("width", cardWidth)
    .attr("height", cardHeight)
    .attr("rx", 20)
    .attr("fill", "rgba(255,255,255,0.055)")
    .attr("stroke", "rgba(255,255,255,0.13)");

  groups
    .append("text")
    .attr("x", cardWidth / 2)
    .attr("y", cardHeight * 0.45)
    .attr("text-anchor", "middle")
    .attr("fill", (_, i) => [colors.accent, colors.accent2, colors.accent3][i % 3])
    .attr("font-size", Math.min(54, cardWidth * 0.25))
    .attr("font-weight", 900)
    .text((d) => d.value);

  groups
    .append("text")
    .attr("x", cardWidth / 2)
    .attr("y", cardHeight * 0.68)
    .attr("text-anchor", "middle")
    .attr("fill", colors.muted)
    .attr("font-size", 12)
    .each(function (d) {
      wrapSvgText(d3.select(this), d.label, Math.max(cardWidth - 28, 80), 16);
    });

  groups
    .transition()
    .delay((_, i) => (reduceMotion ? 0 : i * 90))
    .duration(transitionDuration)
    .style("opacity", 1);
}

function renderFlowChart(config) {
  const { width, height } = chartSize();
  const mobile = width < 520;
  const padding = 28;
  const usableWidth = width - padding * 2;
  const usableHeight = height - padding * 2;
  const itemCount = config.data.length;

  const svg = createSvg(width, height);
  const group = svg.append("g").attr("transform", `translate(${padding},${padding})`);

  const nodeWidth = mobile ? usableWidth : Math.min(150, usableWidth / itemCount - 22);
  const nodeHeight = mobile ? Math.min(72, usableHeight / itemCount - 14) : 125;

  const positions = config.data.map((_, i) => {
    if (mobile) {
      return {
        x: 0,
        y: i * (nodeHeight + 18)
      };
    }

    return {
      x: i * ((usableWidth - nodeWidth) / Math.max(itemCount - 1, 1)),
      y: usableHeight / 2 - nodeHeight / 2
    };
  });

  group
    .selectAll(".connector")
    .data(positions.slice(0, -1))
    .join("line")
    .attr("x1", (d) => (mobile ? d.x + nodeWidth / 2 : d.x + nodeWidth))
    .attr("y1", (d) => (mobile ? d.y + nodeHeight : d.y + nodeHeight / 2))
    .attr("x2", (_, i) =>
      mobile ? positions[i + 1].x + nodeWidth / 2 : positions[i + 1].x
    )
    .attr("y2", (_, i) =>
      mobile ? positions[i + 1].y : positions[i + 1].y + nodeHeight / 2
    )
    .attr("stroke", colors.accent2)
    .attr("stroke-width", 3)
    .attr("stroke-dasharray", 8)
    .attr("opacity", 0)
    .transition()
    .duration(transitionDuration)
    .attr("opacity", 0.65);

  const nodes = group
    .selectAll(".flow-node")
    .data(config.data)
    .join("g")
    .attr("class", "flow-node")
    .attr("transform", (_, i) => `translate(${positions[i].x},${positions[i].y})`)
    .style("opacity", 0);

  nodes
    .append("rect")
    .attr("width", nodeWidth)
    .attr("height", nodeHeight)
    .attr("rx", 18)
    .attr("fill", colors.surface)
    .attr("stroke", (_, i) => [colors.accent, colors.accent2, colors.accent3][i % 3])
    .attr("stroke-width", 2);

  nodes
    .append("text")
    .attr("x", nodeWidth / 2)
    .attr("y", mobile ? 26 : 42)
    .attr("text-anchor", "middle")
    .attr("fill", colors.text)
    .attr("font-size", 15)
    .attr("font-weight", 850)
    .text((d) => d.label);

  nodes
    .append("text")
    .attr("x", nodeWidth / 2)
    .attr("y", mobile ? 48 : 72)
    .attr("text-anchor", "middle")
    .attr("fill", colors.muted)
    .attr("font-size", mobile ? 10 : 11)
    .each(function (d) {
      wrapSvgText(d3.select(this), d.detail, nodeWidth - 22, 14);
    });

  nodes
    .transition()
    .delay((_, i) => (reduceMotion ? 0 : i * 120))
    .duration(transitionDuration)
    .style("opacity", 1);
}

/* =========================================================
   HELPERS
   ========================================================= */

function createSvg(width, height) {
  return d3
    .select(chartContainer)
    .append("svg")
    .attr("viewBox", `0 0 ${width} ${height}`)
    .attr("preserveAspectRatio", "xMidYMid meet")
    .attr("aria-hidden", "true");
}

function createTooltip() {
  return d3.select("body").append("div").attr("class", "chart-tooltip");
}

function showTooltip(event, html) {
  tooltip
    .html(html)
    .style("left", `${event.clientX}px`)
    .style("top", `${event.clientY}px`)
    .style("opacity", 1);
}

function hideTooltip() {
  tooltip.style("opacity", 0);
}

function wrapSvgText(textSelection, text, maxWidth, lineHeight) {
  const words = String(text).split(/\s+/).filter(Boolean);
  let line = [];
  let lineNumber = 0;
  const x = Number(textSelection.attr("x")) || 0;
  const y = Number(textSelection.attr("y")) || 0;

  textSelection.text("");

  let tspan = textSelection
    .append("tspan")
    .attr("x", x)
    .attr("y", y);

  words.forEach((word) => {
    line.push(word);
    tspan.text(line.join(" "));

    if (tspan.node().getComputedTextLength() > maxWidth && line.length > 1) {
      line.pop();
      tspan.text(line.join(" "));
      line = [word];
      lineNumber += 1;
      tspan = textSelection
        .append("tspan")
        .attr("x", x)
        .attr("y", y + lineNumber * lineHeight)
        .text(word);
    }
  });
}

function renderMessage(message) {
  d3.select(chartContainer)
    .append("p")
    .style("color", colors.muted)
    .text(message);
}

function updateScrollProgress() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  document.querySelector("#scroll-progress-bar").style.width = `${progress}%`;
}

function handleResize() {
  window.clearTimeout(resizeTimer);
  resizeTimer = window.setTimeout(() => updateVisualization(activeIndex), 120);
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
