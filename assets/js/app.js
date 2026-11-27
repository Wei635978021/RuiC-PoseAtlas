/* RuiC-PoseAtlas 前端逻辑：无框架、无构建，直接读取 data/manifest.json 渲染 */
(function () {
  "use strict";

  var state = {
    category: "all",
    viewpoint: "",
    people: "",
    keyword: "",
    sort: "newest"
  };

  var data = null;
  var visiblePoses = [];
  var lightboxIndex = -1;

  var els = {
    grid: document.getElementById("poseGrid"),
    tabs: document.getElementById("categoryTabs"),
    meta: document.getElementById("resultMeta"),
    empty: document.getElementById("emptyState"),
    search: document.getElementById("searchInput"),
    viewpoint: document.getElementById("viewpointFilter"),
    people: document.getElementById("peopleFilter"),
    sort: document.getElementById("sortSelect"),
    resetBtn: document.getElementById("resetBtn"),
    emptyResetBtn: document.getElementById("emptyResetBtn"),
    lightbox: document.getElementById("lightbox"),
    lightboxImg: document.getElementById("lightboxImg"),
    lightboxTitle: document.getElementById("lightboxTitle"),
    lightboxDetails: document.getElementById("lightboxDetails"),
    lightboxTags: document.getElementById("lightboxTags")
  };

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, function (ch) {
      return {
        "&": "&amp;", "<": "&lt;", ">": "&gt;",
        '"': "&quot;", "'": "&#39;"
      }[ch];
    });
  }

  function categoryLabel(key) {
    return data.categories[key] ? data.categories[key].label : key;
  }

  function viewpointLabel(key) {
    return data.viewpoints[key] ? data.viewpoints[key].label : key;
  }

  function buildViewpointOptions() {
    Object.keys(data.viewpoints).forEach(function (key) {
      var opt = document.createElement("option");
      opt.value = key;
      opt.textContent = data.viewpoints[key];
      els.viewpoint.appendChild(opt);
    });
  }

  function renderTabs() {
    var counts = { all: data.poses.length };
    data.poses.forEach(function (pose) {
      counts[pose.category] = (counts[pose.category] || 0) + 1;
    });

    var tabs = [{ key: "all", label: "全部" }].concat(
      Object.keys(data.categories).map(function (key) {
        return { key: key, label: categoryLabel(key) };
      })
    );

    els.tabs.innerHTML = tabs.map(function (tab) {
      var active = state.category === tab.key ? " active" : "";
      return '<button type="button" class="tab-btn' + active +
        '" data-category="' + escapeHtml(tab.key) + '">' +
        escapeHtml(tab.label) +
        '<span class="count">' + (counts[tab.key] || 0) + "</span></button>";
    }).join("");
  }

  function applyFilters() {
    var kw = state.keyword.trim().toLowerCase();

    visiblePoses = data.poses.filter(function (pose) {
      if (state.category !== "all" && pose.category !== state.category) return false;
      if (state.viewpoint && pose.viewpoint !== state.viewpoint) return false;
      if (state.people) {
        var n = Number(state.people);
        if (n === 3) {
          if (pose.people < 3) return false;
        } else if (pose.people !== n) {
          return false;
        }
      }
      if (kw) {
        var haystack = [pose.title, pose.id, pose.category]
          .concat(pose.tags || [])
          .join(" ")
          .toLowerCase();
        if (haystack.indexOf(kw) === -1) return false;
      }
      return true;
    });

    visiblePoses.sort(function (a, b) {
      if (state.sort === "id") return a.id < b.id ? -1 : a.id > b.id ? 1 : 0;
      if (state.sort === "title") return a.title.localeCompare(b.title, "zh-Hans-CN");
      return (b.addedAt || "").localeCompare(a.addedAt || "");
    });
  }

  function renderGrid() {
    els.meta.textContent = "共 " + visiblePoses.length + " 个姿势" +
      (state.category !== "all" ? " · 分类：" + categoryLabel(state.category) : "");

    if (visiblePoses.length === 0) {
      els.grid.innerHTML = "";
      els.empty.hidden = false;
      return;
    }
    els.empty.hidden = true;

    els.grid.innerHTML = visiblePoses.map(function (pose) {
      var tags = (pose.tags || []).slice(0, 3).map(function (tag) {
        return '<span class="card-tag">' + escapeHtml(tag) + "</span>";
      }).join("");

      var placeholderBadge = pose.placeholder
        ? '<span class="badge placeholder">占位图</span>'
        : "";

      return '<article class="pose-card" tabindex="0" data-id="' +
        escapeHtml(pose.id) + '" role="button" aria-label="' +
        escapeHtml(pose.title) + '">' +
        '<div class="card-thumb">' +
        '<img src="' + escapeHtml(pose.path) +
        '" alt="' + escapeHtml(pose.title) + '" loading="lazy">' +
        placeholderBadge +
        '<span class="badge">' + escapeHtml(viewpointLabel(pose.viewpoint)) + "</span>" +
        "</div>" +
        '<div class="card-body">' +
        '<h3 class="card-title">' + escapeHtml(pose.title) + "</h3>" +
        '<div class="card-tags">' + tags + "</div>" +
        "</div></article>";
    }).join("");
  }

  function refresh() {
    applyFilters();
    renderGrid();
  }

  function resetFilters() {
    state.category = "all";
    state.viewpoint = "";
    state.people = "";
    state.keyword = "";
    state.sort = "newest";
    els.search.value = "";
    els.viewpoint.value = "";
    els.people.value = "";
    els.sort.value = "newest";
    renderTabs();
    refresh();
  }

  /* ---------- Lightbox ---------- */
  function openLightbox(poseId) {
    lightboxIndex = visiblePoses.findIndex(function (p) { return p.id === poseId; });
    if (lightboxIndex === -1) return;
    renderLightbox();
    els.lightbox.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function renderLightbox() {
    var pose = visiblePoses[lightboxIndex];
    if (!pose) return;

    els.lightboxImg.src = pose.path;
    els.lightboxImg.alt = pose.title;
    els.lightboxTitle.textContent = pose.title;

    var rows = [
      ["编号", pose.id],
      ["分类", categoryLabel(pose.category)],
      ["视角", viewpointLabel(pose.viewpoint)],
      ["人数", String(pose.people)],
      ["许可", pose.license],
      ["添加日期", pose.addedAt || "-"],
      ["来源", pose.source || "待补充"]
    ];

    els.lightboxDetails.innerHTML = rows.map(function (row) {
      return "<dt>" + escapeHtml(row[0]) + "</dt><dd>" +
        escapeHtml(row[1]) + "</dd>";
    }).join("");

    els.lightboxTags.innerHTML = (pose.tags || []).map(function (tag) {
      return '<span class="card-tag">' + escapeHtml(tag) + "</span>";
    }).join("");
  }

  function moveLightbox(step) {
    if (visiblePoses.length === 0) return;
    lightboxIndex = (lightboxIndex + step + visiblePoses.length) % visiblePoses.length;
    renderLightbox();
  }

  function closeLightbox() {
    els.lightbox.hidden = true;
    document.body.style.overflow = "";
    lightboxIndex = -1;
  }

  /* ---------- Events ---------- */
  els.tabs.addEventListener("click", function (e) {
    var btn = e.target.closest(".tab-btn");
    if (!btn) return;
    state.category = btn.dataset.category;
    renderTabs();
    refresh();
  });

  els.grid.addEventListener("click", function (e) {
    var card = e.target.closest("pose-card");
    if (card) openLightbox(card.dataset.id);
  });

  els.grid.addEventListener("keydown", function (e) {
    if (e.key === "Enter" || e.key === " ") {
      var card = e.target.closest(".pose-card");
      if (card) {
        e.preventDefault();
        openLightbox(card.dataset.id);
      }
    }
  });

  els.search.addEventListener("input", function () {
    state.keyword = els.search.value;
    refresh();
  });

  els.viewpoint.addEventListener("change", function () {
    state.viewpoint = els.viewpoint.value;
    refresh();
  });

  els.people.addEventListener("change", function () {
    state.people = els.people.value;
    refresh();
  });

  els.sort.addEventListener("change", function () {
    state.sort = els.sort.value;
    refresh();
  });

  els.resetBtn.addEventListener("click", resetFilters);
  els.emptyResetBtn.addEventListener("click", resetFilters);

  els.lightbox.addEventListener("click", function (e) {
    var closeEl = e.target.closest("[data-close]");
    if (closeEl) {
      closeLightbox();
      return;
    }
    var nav = e.target.closest("[data-nav]");
    if (nav) moveLightbox(nav.dataset.nav === "prev" ? -1 : 1);
  });

  document.addEventListener("keydown", function (e) {
    if (els.lightbox.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") moveLightbox(-1);
    if (e.key === "ArrowRight") moveLightbox(1);
  });

  /* ---------- Init ---------- */
  fetch("data/manifest.json", { cache: "no-cache" })
    .then(function (res) {
      if (!res.ok) throw new Error("HTTP " + res.status);
      return res.json();
    })
    .then(function (json) {
      data = json;
      buildViewpointOptions();
      renderTabs();
      refresh();
    })
    .catch(function (err) {
      els.grid.innerHTML = "";
      els.meta.textContent = "";
      els.empty.hidden = false;
      els.empty.querySelector("p").textContent =
        "清单加载失败：" + err.message + "，请检查 data/manifest.json";
    });
})()
