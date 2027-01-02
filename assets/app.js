/* azurecurtains.com v5 · Bound Archive / Zine Spread */
(function () {
  "use strict";

  var posts = (window.BLOG_DATA && window.BLOG_DATA.posts) || [];
  var byDate = {};
  posts.forEach(function (p) { (byDate[p.date] = byDate[p.date] || []).push(p); });
  posts.forEach(function (p, i) { p.no = String(i + 1).padStart(2, "0"); });

  var CAT = {
    game:  { label: "GAME / 游戏",  color: "#1d78c8", mon: "DEC" },
    anime: { label: "ANIME / 动漫", color: "#6f46d6", mon: "DEC" },
    movie: { label: "MOVIE / 电影", color: "#2d8a8a", mon: "DEC" },
    book:  { label: "BOOK / 书",   color: "#c94a3f", mon: "DEC" },
    note:  { label: "NOTE / 感悟",  color: "#c96a2b", mon: "DEC" },
    essay: { label: "ESSAY / 杂谈", color: "#3f7d5c", mon: "DEC" }
  };
  var MON = ["JAN","FEB","MAR","APR","MAY","JUN","JUL","AUG","SEP","OCT","NOV","DEC"];
  function catOf(p) { return CAT[p.category] || CAT.note; }
  function monOf(date) { return MON[parseInt(date.split("-")[1], 10) - 1] || ""; }
  function dayOf(date) { return date.split("-")[2]; }

  function esc(s) {
    return String(s || "").replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function coverUrl(c) {
    if (!c) return "";
    if (/^(https?:|data:|assets\/|\/)/.test(c)) return c;
    if (/^(covers|photos)\//.test(c)) return "assets/" + c;
    return "assets/covers/" + c;
  }
  function isBackfill(p) { return !!(p.written_on && p.written_on > p.date); }
  function tagsHtml(p, n) {
    return (p.tags || []).slice(0, n || 3).map(function (t) {
      return '<span class="tag">#' + esc(t) + "</span>";
    }).join("");
  }
  function ratingHtml(p) {
    return p.rating ? '<span class="rating">' + esc(p.rating) + '</span>' : "";
  }
  function backfillHtml(p) {
    return isBackfill(p) ? '<span class="backfill">补记</span>' : "";
  }
  function videoBadgeHtml(p) {
    if (!p.video) return "";
    return '<span class="video-badge">▶ ' + (p.video[0] === "bilibili" ? "B站" : "YT") + '</span>';
  }

  // ---------- stats & header ----------
  var counts = { all: posts.length, game: 0, anime: 0, movie: 0, book: 0, note: 0, essay: 0 };
  posts.forEach(function (p) { if (counts[p.category] !== undefined) counts[p.category]++; });
  document.getElementById("top-counter").textContent =
    "VOL.2026 / " + String(posts.length).padStart(3, "0");
  document.getElementById("stats").innerHTML =
    '<div class="hindex all"><b>' + String(counts.all).padStart(2, "0") + '</b><span>总归档</span></div>' +
    '<div class="hindex game"><b>' + String(counts.game).padStart(2, "0") + '</b><span>游戏</span></div>' +
    '<div class="hindex anime"><b>' + String(counts.anime).padStart(2, "0") + '</b><span>动漫</span></div>' +
    '<div class="hindex note"><b>' + String(counts.note).padStart(2, "0") + '</b><span>感悟</span></div>' +
    '<div class="hindex essay"><b>' + String(counts.essay).padStart(2, "0") + '</b><span>杂谈</span></div>';
  document.querySelectorAll("[data-count]").forEach(function (el) {
    el.textContent = counts[el.dataset.count] || 0;
  });

  // ---------- hero scrapbook collage (朋友拍的照片) ----------
  var coverPost = posts.find(function (p) { return coverUrl(p.cover); });
  (function renderCollage() {
    var el = document.getElementById("hero-collage");
    var main = "assets/photos/courtyard.jpg";
    var sub = "assets/photos/sky.jpg";
    var polaroid = "assets/photos/snowman.jpg";
    var ticketPost = coverPost || posts[0];
    var score = coverPost && coverPost.rating ? String(coverPost.rating).padStart(2, "0") : "";
    var filed = ticketPost ? ticketPost.date.replace(/-/g, ".") : "2026.12.01";
    var ticketDay = ticketPost ? dayOf(ticketPost.date) + "/" + monOf(ticketPost.date) : "01/DEC";
    var ticketNo = ticketPost ? "NO." + ticketPost.no : "NO.01";

    el.innerHTML =
      '<div class="scrapboard">' +
        '<div class="scrap-back"></div>' +
        '<div class="scrap scrap-main">' +
          '<span class="tape tape-a"></span>' +
          '<img src="' + esc(main) + '" alt="朋友拍的：楼下的红砖楼与蓝天">' +
          '<div class="scrap-meta"><span>FRIEND\'S PHOTO · FILED</span><span>SCRAP 01</span></div>' +
        '</div>' +
        '<div class="scrap-polaroid">' +
          '<span class="tape tape-c"></span>' +
          '<img src="' + esc(polaroid) + '" alt="朋友拍的：雪地里的巨型雪人">' +
          '<div class="polaroid-cap">冬天 / 大雪人</div>' +
        '</div>' +
        '<div class="scrap scrap-sub">' +
          '<span class="tape tape-b"></span>' +
          '<img src="' + esc(sub) + '" alt="朋友拍的：抬头看见的蓝天与白云">' +
          '<div class="scrap-sub-label">抬头 / 蓝天</div>' +
        '</div>' +
        (score ? '<div class="scrap-seal"><b>' + esc(score) + '</b><span>SCORE</span></div>' : '') +
        '<div class="scrap-ticket"><b>' + esc(ticketDay) + '</b><span>' + esc(ticketNo) + '</span></div>' +
        '<div class="scrap-slip"><small>写作不是美德，是闲着没事干时的一种选择</small>' +
          '<strong>这是我朋友拍的！好看吧</strong></div>' +
        '<div class="scrap-note">同样的地方，<br>有人会当作风景，<br>有人会视为背景。</div>' +
        '<svg class="scrap-arrow" viewBox="0 0 52 40" fill="none" aria-hidden="true">' +
          '<path d="M4 34C20 32 34 22 42 6" stroke="#b08857" stroke-width="2" stroke-linecap="round" stroke-dasharray="4 3"/>' +
          '<path d="M35 10L43 4L46 14" stroke="#b08857" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>' +
        '</svg>' +
        '<svg class="scrap-clip" viewBox="0 0 14 42" fill="none" aria-hidden="true">' +
          '<path d="M4 34V9a4 4 0 0 1 8 0v22a6 6 0 0 1-12 0V10" stroke="#6b7684" stroke-width="1.6" stroke-linecap="round"/>' +
        '</svg>' +
        '<div class="scrap-postmark"><span>AZURECURTAINS</span><b>2026</b><span>ARCHIVE</span></div>' +
      '</div>' +
      '<div class="collage-caption">FIG. 01 — 手账剪贴页 / 朋友拍的照片 × 3</div>';
  })();

  // ---------- archive ----------
  var activeCat = "all";
  var activeTag = "";
  function renderArchive() {
    var list = posts.filter(function (p) {
      if (activeCat !== "all" && p.category !== activeCat) return false;
      if (activeTag && (p.tags || []).indexOf(activeTag) < 0) return false;
      return true;
    });
    var featWrap = document.getElementById("featured-wrap");
    var stream = document.getElementById("stream");
    var tagBar = document.getElementById("tag-filter");
    if (activeTag) {
      tagBar.hidden = false;
      tagBar.innerHTML = '关键词筛选 <b>#' + esc(activeTag) + '</b> <button type="button" id="tag-clear">清除 ×</button>';
    } else {
      tagBar.hidden = true;
      tagBar.innerHTML = "";
    }
    if (!list.length) {
      featWrap.innerHTML = "";
      stream.innerHTML = '<div class="empty-tip">// 这个筛选下还没有条目</div>';
      renderCloud();
      return;
    }

    // 首篇做整幅跨页（有图用图，纯文字用大号日期排版）
    var feat = list[0];
    var fc = catOf(feat);
    var fcover = coverUrl(feat.cover);
    var fmedia = fcover
      ? '<div class="spread-media"><img src="' + esc(fcover) + '" alt=""><span class="spread-tag">FEATURED / ' + String(feat.no).padStart(2, "0") + '</span></div>'
      : '<div class="spread-quote"><span class="q-mark">“</span><span class="q-day">' + dayOf(feat.date) + '</span><span class="q-mon">' + monOf(feat.date) + ' · ' + feat.date.slice(0,4) + '</span></div>';
    featWrap.innerHTML =
      '<article class="feature-spread' + (fcover ? "" : " is-text") + '" data-id="' + esc(feat.id) + '" style="--cat-color:' + fc.color + '">' +
        fmedia +
        '<div class="spread-body">' +
          '<div class="rules"><span class="cat-badge">' + fc.label + '</span>' + ratingHtml(feat) + videoBadgeHtml(feat) + backfillHtml(feat) +
            '<span style="margin-left:auto;font-family:var(--mono);font-size:10px;color:var(--ink-3)">' + esc(feat.date.replace(/-/g, ".")) + '</span></div>' +
          '<h2>' + esc(feat.title) + '</h2>' +
          '<p>' + esc(feat.excerpt) + '</p>' +
          '<div class="spread-foot">' + tagsHtml(feat, 3) + '<span class="spread-cta">阅读全文 →</span></div>' +
        '</div>' +
      '</article>';

    // 其余按 7/5 非对称错落排
    stream.innerHTML = list.slice(1).map(function (p) {
      var c = catOf(p);
      var cv = coverUrl(p.cover);
      var bigDay = '<div class="big-day"><b>' + dayOf(p.date) + '</b><span>' + monOf(p.date) + ' / ' + p.date.slice(0, 4) + '</span></div>';
      return '<article class="entry ' + (cv ? "has-cover" : "is-text") + '" data-id="' + esc(p.id) + '" style="--cat-color:' + c.color + '">' +
        (cv ? '<img class="entry-cover" src="' + esc(cv) + '" alt="">' : "") +
        '<div class="entry-inner">' +
          '<div class="entry-head"><span class="cat-dot"></span><span class="cat-name">' + c.label + '</span>' +
            '<span class="entry-date">NO.' + p.no + ' / ' + esc(p.date.replace(/-/g, ".")) + '</span></div>' +
          (cv ? "" : bigDay) +
          '<h3>' + esc(p.title) + '</h3>' +
          '<p class="entry-excerpt">' + esc(p.excerpt) + '</p>' +
          '<div class="entry-foot">' + tagsHtml(p) + ratingHtml(p) + videoBadgeHtml(p) + backfillHtml(p) + '</div>' +
        '</div></article>';
    }).join("");
    renderCloud();
  }

  // ---------- progress ----------
  var progress = document.getElementById("progress");
  function updateProgress() {
    var h = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = (h > 0 ? (window.scrollY / h) * 100 : 0) + "%";
  }
  window.addEventListener("scroll", updateProgress, { passive: true });

  // ---------- calendar ----------
  var today = new Date();
  var curY = today.getFullYear();
  var curM = today.getMonth();
  var EN_MONTH = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  var calTitle = document.getElementById("cal-title");
  var calSub = document.getElementById("cal-sub");
  var calGrid = document.getElementById("cal-grid");

  function fmtDate(d) {
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function heatOf(n) { return n >= 3 ? " heat-3" : (n === 2 ? " heat-2" : (n === 1 ? " heat-1" : "")); }
  function buildCalCells(y, m, compact) {
    var first = new Date(y, m, 1);
    var start = (first.getDay() + 6) % 7;
    var days = new Date(y, m + 1, 0).getDate();
    var prevDays = new Date(y, m, 0).getDate();
    var cells = compact ? "" : ["一", "二", "三", "四", "五", "六", "日"].map(function (w) {
      return '<div class="cal-weekday">' + w + "</div>";
    }).join("");
    var rows = Math.ceil((start + days) / 7) * 7;
    var todayKey = fmtDate(today);
    var prefix = y + "-" + String(m + 1).padStart(2, "0") + "-";
    var monthCount = 0;
    var prefixCls = compact ? "hc-cell" : "cal-cell";
    var numCls = compact ? "hc-day" : "day-num";

    for (var i = 0; i < rows; i++) {
      var day, key = "", list = [], emptyNum = undefined;
      if (i < start) { emptyNum = prevDays - start + i + 1; }
      else if (i - start + 1 > days) { emptyNum = i - start + 1 - days; }
      else {
        day = i - start + 1;
        key = prefix + String(day).padStart(2, "0");
        list = byDate[key] || [];
        monthCount += list.length;
      }
      if (emptyNum !== undefined) {
        cells += '<div class="' + prefixCls + ' empty"><span class="' + numCls + '">' + emptyNum + "</span></div>";
        continue;
      }
      var n = list.length;
      var cls = prefixCls + (n ? " has-post" + heatOf(n) : "") + (key === todayKey ? " is-today" : "");
      var inner = '<span class="' + numCls + '">' + day + "</span>";
      if (compact) {
        if (n) {
          inner += '<i class="hc-mark">' + (n > 1 ? n : "") + '</i>';
          cells += '<div class="' + cls + '" data-ids="' + esc(list.map(function (x) { return x.id; }).join(",")) + '" title="' +
            esc(list.map(function (x) { return x.title; }).join(" / ")) + '">' + inner + "</div>";
        } else {
          cells += '<div class="' + cls + '">' + inner + "</div>";
        }
      } else if (n) {
        var show = n >= 3 ? 2 : n;
        for (var j = 0; j < show; j++) {
          inner += '<div class="cal-chip" data-id="' + esc(list[j].id) + '" style="--cat-color:' + catOf(list[j]).color + '">' + esc(list[j].title) + "</div>";
        }
        if (n > show) {
          inner += '<div class="cal-more" data-more="' + esc(list.slice(show).map(function (x) { return x.id; }).join(",")) + '">+' + (n - show) + " more</div>";
        }
        cells += '<div class="' + cls + '" data-id="' + esc(list[0].id) + '">' + inner + "</div>";
      } else {
        cells += '<div class="' + cls + '">' + inner + "</div>";
      }
    }
    return { html: cells, count: monthCount };
  }
  function renderCalendar() {
    calTitle.textContent = curY + " / " + String(curM + 1).padStart(2, "0");
    var res = buildCalCells(curY, curM, false);
    calGrid.innerHTML = res.html;
    calSub.textContent = EN_MONTH[curM] + " · " + res.count + " entries · 色深＝当日篇数";
    renderHomeCal();
  }
  var hcGrid = document.getElementById("hc-grid");
  var hcTitle = document.getElementById("hc-title");
  var hcSub = document.getElementById("hc-sub");
  function renderHomeCal() {
    hcTitle.textContent = curY + " / " + String(curM + 1).padStart(2, "0");
    var res = buildCalCells(curY, curM, true);
    hcGrid.innerHTML = res.html;
    hcSub.textContent = EN_MONTH[curM] + " · " + res.count + " 篇 · 点格子读当天";
  }

  // ---------- timeline ----------
  function renderTimeline() {
    var el = document.getElementById("timeline");
    if (!posts.length) { el.innerHTML = '<div class="empty-tip">// 还没有条目</div>'; return; }
    el.innerHTML = posts.map(function (p) {
      var c = catOf(p);
      var parts = p.date.split("-");
      var back = isBackfill(p) ? '<span class="back">补记于 ' + p.written_on + "</span>" : "";
      return '<article class="tl-item" data-id="' + esc(p.id) + '" style="--cat-color:' + c.color + '">' +
        '<div><div class="tl-date">' + parts[1] + "." + parts[2] + '</div><div class="tl-year">' + parts[0] + ' / NO.' + p.no + '</div></div>' +
        '<div><h3 class="tl-title">' + esc(p.title) + '</h3>' +
        '<p class="tl-excerpt">' + esc(p.excerpt) + '</p>' +
        '<div class="tl-meta"><span class="cat-badge">' + c.label + '</span>' + tagsHtml(p, 4) + back + "</div></div></article>";
    }).join("");
  }

  // ---------- keyword cloud ----------
  function renderCloud() {
    var el = document.getElementById("cloud");
    var map = {};
    function add(word, kind, key, weight) {
      if (!word) return;
      if (!map[word]) map[word] = { word: word, kind: kind, key: key, score: 0, count: 0 };
      map[word].score += weight;
      map[word].count += 1;
    }
    posts.forEach(function (p) {
      var c = catOf(p);
      var catWord = c.label.split("/")[1] ? c.label.split("/")[1].trim() : c.label;
      add(catWord, "cat", p.category, 2.2);
      (p.tags || []).forEach(function (t, idx) { add(t, "tag", t, idx === 0 ? 1.6 : 1.2); });
    });
    var arr = Object.keys(map).map(function (k) { return map[k]; })
      .sort(function (a, b) { return b.score - a.score || a.word.localeCompare(b.word, "zh"); });
    if (!arr.length) { el.innerHTML = '<div class="empty-tip">// 标签攒多了，这里会热闹起来</div>'; return; }
    var max = arr[0].score, min = arr[arr.length - 1].score;
    el.innerHTML = arr.map(function (w) {
      var ratio = max === min ? 0.5 : (w.score - min) / (max - min);
      var size = 13 + Math.round(ratio * 13);
      var tone = w.kind === "cat" ? "c-cat" : "c-tag";
      var on = (w.kind === "cat" && activeCat === w.key && !activeTag) || (w.kind === "tag" && activeTag === w.word);
      return '<button type="button" class="cloud-word ' + tone + (on ? " on" : "") + '" data-kind="' + w.kind +
        '" data-key="' + esc(w.key) + '" style="font-size:' + size + 'px">' + esc(w.word) +
        '<sup>' + w.count + '</sup></button>';
    }).join("");
  }

  // ---------- reader ----------
  var backdrop = document.getElementById("reader-backdrop");
  function openPost(id) {
    var p = posts.find(function (x) { return x.id === id; });
    if (!p) return;
    var c = catOf(p);
    var meta = "NO." + p.no + " &nbsp;/&nbsp; " + c.label + " &nbsp;/&nbsp; " + p.date.replace(/-/g, ".") +
      (p.rating ? " &nbsp;/&nbsp; " + esc(p.rating) + "/10" : "") +
      (p.video ? (p.video[0] === "bilibili" ? " &nbsp;/&nbsp; B站视频" : " &nbsp;/&nbsp; YouTube视频") : "");
    document.getElementById("reader-meta").innerHTML = meta;
    document.getElementById("reader-title").textContent = p.title;
    document.getElementById("reader-body").innerHTML = p.html;
    document.getElementById("reader-tags").textContent = (p.tags || []).map(function (t) { return "#" + t; }).join("   ");
    var note = document.getElementById("reader-backfill");
    if (isBackfill(p)) {
      note.style.display = "block";
      note.textContent = "补记 · 写于 " + p.written_on + "，归入 " + p.date;
    } else {
      note.style.display = "none";
    }
    backdrop.classList.add("open");
    backdrop.scrollTop = 0;
    if (location.hash !== "#post/" + id) history.replaceState(null, "", "#post/" + id);
  }
  function closePost() {
    backdrop.classList.remove("open");
    if (location.hash.indexOf("#post/") === 0) history.replaceState(null, "", location.pathname + location.search);
  }
  document.getElementById("reader-close").addEventListener("click", closePost);
  backdrop.addEventListener("click", function (e) { if (e.target === backdrop) closePost(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closePost(); });

  // 视频票根：点击后才插入第三方播放器，避免首屏加载外部脚本
  document.getElementById("reader-body").addEventListener("click", function (e) {
    var btn = e.target.closest(".video-play");
    if (!btn) return;
    var box = btn.closest(".video-frame");
    if (!box) return;
    var plat = box.getAttribute("data-platform") || "bilibili";
    var vid = box.getAttribute("data-vid") || "";
    var page = parseInt(box.getAttribute("data-page") || "1", 10) || 1;
    var src = plat === "bilibili"
      ? "https://player.bilibili.com/player.html?bvid=" + encodeURIComponent(vid) +
        "&page=" + page + "&high_quality=1&danmaku=0"
      : "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(vid);
    var allow = plat === "bilibili"
      ? "autoplay; fullscreen; picture-in-picture"
      : "accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen";
    var frame = document.createElement("iframe");
    frame.src = src;
    frame.title = plat.toUpperCase() + " / " + vid;
    frame.setAttribute("allow", allow);
    frame.setAttribute("allowfullscreen", "");
    frame.setAttribute("frameborder", "0");
    box.replaceChild(frame, btn);
  });

  // ---------- events ----------
  ["featured-wrap", "stream"].forEach(function (id) {
    document.getElementById(id).addEventListener("click", function (e) {
      var el = e.target.closest("[data-id]");
      if (el) openPost(el.dataset.id);
    });
  });
  calGrid.addEventListener("click", function (e) {
    var chip = e.target.closest(".cal-chip[data-id]");
    if (chip) { openPost(chip.dataset.id); return; }
    var more = e.target.closest(".cal-more[data-more]");
    if (more) {
      var ids = more.dataset.more.split(",");
      var idx = parseInt(more.dataset.idx || "0", 10);
      more.dataset.idx = String((idx + 1) % ids.length);
      openPost(ids[idx]);
      return;
    }
    var el = e.target.closest(".has-post");
    if (el) openPost(el.dataset.id);
  });
  document.getElementById("timeline").addEventListener("click", function (e) {
    var el = e.target.closest(".tl-item");
    if (el) openPost(el.dataset.id);
  });
  document.getElementById("cal-prev").addEventListener("click", function () {
    curM--; if (curM < 0) { curM = 11; curY--; } renderCalendar();
  });
  document.getElementById("cal-next").addEventListener("click", function () {
    curM++; if (curM > 11) { curM = 0; curY++; } renderCalendar();
  });
  document.getElementById("cal-today").addEventListener("click", function () {
    curY = today.getFullYear(); curM = today.getMonth(); renderCalendar();
  });
  hcGrid.addEventListener("click", function (e) {
    var cell = e.target.closest(".hc-cell.has-post");
    if (!cell) return;
    var ids = cell.dataset.ids.split(",");
    var idx = parseInt(cell.dataset.idx || "0", 10);
    cell.dataset.idx = String((idx + 1) % ids.length);
    openPost(ids[idx]);
  });
  document.getElementById("hc-prev").addEventListener("click", function () {
    curM--; if (curM < 0) { curM = 11; curY--; } renderCalendar();
  });
  document.getElementById("hc-next").addEventListener("click", function () {
    curM++; if (curM > 11) { curM = 0; curY++; } renderCalendar();
  });
  document.getElementById("hc-today").addEventListener("click", function () {
    curY = today.getFullYear(); curM = today.getMonth(); renderCalendar();
  });
  document.getElementById("cloud").addEventListener("click", function (e) {
    var b = e.target.closest(".cloud-word");
    if (!b) return;
    activeTag = "";
    if (b.dataset.kind === "cat") {
      activeCat = b.dataset.key;
      document.querySelectorAll(".filter").forEach(function (x) { x.classList.toggle("active", x.dataset.cat === activeCat); });
    } else {
      activeTag = b.dataset.key;
    }
    setView("archive");
    renderArchive();
    document.getElementById("home-cal").scrollIntoView({ behavior: "smooth", block: "start" });
  });
  document.getElementById("tag-filter").addEventListener("click", function (e) {
    if (e.target.id === "tag-clear") { activeTag = ""; renderArchive(); }
  });

  var navItems = document.querySelectorAll(".nav-item");
  var giscusLoaded = false;
  function loadGiscus() {
    if (giscusLoaded) return;
    var mount = document.getElementById("giscus-mount");
    if (!mount) return;
    giscusLoaded = true;
    var s = document.createElement("script");
    s.src = "https://giscus.app/client.js";
    s.setAttribute("data-repo", "Fuyukita/azurecurtains");
    s.setAttribute("data-repo-id", "R_kgDOWpQeHA");
    s.setAttribute("data-category", "General");
    s.setAttribute("data-category-id", "DIC_kwDOWpQeHM4DO-Uq");
    s.setAttribute("data-mapping", "pathname");
    s.setAttribute("data-strict", "0");
    s.setAttribute("data-reactions-enabled", "1");
    s.setAttribute("data-emit-metadata", "0");
    s.setAttribute("data-input-position", "bottom");
    s.setAttribute("data-theme", "preferred_color_scheme");
    s.setAttribute("data-lang", "zh-CN");
    s.setAttribute("crossorigin", "anonymous");
    s.async = true;
    mount.appendChild(s);
  }
  function setView(v) {
    navItems.forEach(function (x) { x.classList.toggle("active", x.dataset.view === v); });
    document.querySelectorAll(".view").forEach(function (s) { s.classList.toggle("active", s.id === "view-" + v); });
    if (v === "guestbook") loadGiscus();
  }
  navItems.forEach(function (a) {
    a.addEventListener("click", function () { setView(a.dataset.view); });
  });
  document.querySelectorAll(".filter").forEach(function (b) {
    b.addEventListener("click", function () {
      activeCat = b.dataset.cat;
      activeTag = "";
      document.querySelectorAll(".filter").forEach(function (x) { x.classList.toggle("active", x === b); });
      setView("archive");
      renderArchive();
    });
  });

  // ---------- netease cloud music corner (自绘播放器：完整显示、播完即停) ----------
  (function musicCorner() {
    var corner = document.getElementById("music-corner");
    var toggle = document.getElementById("music-toggle");
    var drawer = document.getElementById("music-drawer");
    var slot = document.getElementById("music-slot");
    var listEl = document.getElementById("music-list");
    var close = document.getElementById("music-close");
    var panel = document.getElementById("music-player");
    var cover = document.getElementById("mp-cover");
    var titleEl = document.getElementById("mp-title");
    var artistEl = document.getElementById("mp-artist");
    var playBtn = document.getElementById("mp-play");
    var seek = document.getElementById("mp-seek");
    var timeEl = document.getElementById("mp-time");
    var linkEl = document.getElementById("mp-link");
    var songs = [];
    try {
      songs = JSON.parse(document.getElementById("ncm-songs").textContent) || [];
    } catch (e) { songs = []; }
    var audio = new Audio();
    audio.preload = "none";
    audio.loop = false;
    var current = null;
    var fallbackTried = false;

    function esc(s) {
      return String(s || "").replace(/[&<>"']/g, function (c) {
        return {"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c];
      });
    }
    function fmt(sec) {
      if (!isFinite(sec) || sec < 0) return "0:00";
      var m = Math.floor(sec / 60), s = Math.floor(sec % 60);
      return m + ":" + (s < 10 ? "0" : "") + s;
    }
    function setPlayingUI(on) {
      corner.classList.toggle("playing", !!on);
      playBtn.textContent = on ? "‖" : "▶";
      playBtn.setAttribute("aria-label", on ? "暂停" : "播放");
    }
    function syncActive() {
      if (!listEl) return;
      listEl.querySelectorAll(".music-track").forEach(function (b) {
        b.classList.toggle("on", !!current && b.getAttribute("data-id") === String(current.id));
      });
    }
    function stop() {
      audio.pause();
      current = null;
      audio.removeAttribute("src");
      try { audio.load(); } catch (e) {}
      panel.hidden = true;
      setPlayingUI(false);
      seek.value = 0;
      timeEl.textContent = "0:00 / 0:00";
      syncActive();
    }
    function loadSource(s, useFallback) {
      fallbackTried = !!useFallback;
      audio.src = (!useFallback && s.src)
        ? s.src
        : "https://music.163.com/song/media/outer/url?id=" + encodeURIComponent(s.id) + ".mp3";
      audio.play().then(function () { setPlayingUI(true); }).catch(function () {
        setPlayingUI(false);
      });
    }
    function playTrack(s, btn) {
      if (current && String(current.id) === String(s.id)) {
        if (audio.paused) audio.play().catch(function () { setPlayingUI(false); });
        else audio.pause();
        return;
      }
      current = s;
      slot.innerHTML = "";
      panel.hidden = false;
      cover.src = s.pic || "";
      cover.alt = s.name || "";
      titleEl.textContent = s.name || "";
      artistEl.textContent = s.artist || "";
      linkEl.href = "https://music.163.com/song?id=" + encodeURIComponent(s.id);
      seek.value = 0;
      timeEl.textContent = "0:00 / 0:00";
      syncActive();
      loadSource(s, false);
    }
    audio.addEventListener("playing", function () { setPlayingUI(true); });
    audio.addEventListener("pause", function () { setPlayingUI(false); });
    audio.addEventListener("ended", function () {
      // 播完一遍就停，不循环、也不自动切下一首
      setPlayingUI(false);
      try { audio.currentTime = 0; } catch (e) {}
      seek.value = 0;
      timeEl.textContent = "0:00 / " + fmt(audio.duration);
    });
    audio.addEventListener("loadedmetadata", function () {
      timeEl.textContent = "0:00 / " + fmt(audio.duration);
    });
    audio.addEventListener("timeupdate", function () {
      if (!isFinite(audio.duration) || audio.duration <= 0) return;
      seek.value = Math.round(audio.currentTime / audio.duration * 100);
      timeEl.textContent = fmt(audio.currentTime) + " / " + fmt(audio.duration);
    });
    audio.addEventListener("error", function () {
      if (!current) return;
      if (!fallbackTried) { loadSource(current, true); return; }
      setPlayingUI(false);
      slot.innerHTML = '<div class="music-empty">音频暂时加载失败，点右上角 ↗ 去网易云听。</div>';
    });
    playBtn.addEventListener("click", function () {
      if (!current) return;
      if (audio.paused) audio.play().catch(function () { setPlayingUI(false); });
      else audio.pause();
    });
    seek.addEventListener("input", function () {
      if (!isFinite(audio.duration) || audio.duration <= 0) return;
      audio.currentTime = (Number(seek.value) / 100) * audio.duration;
    });
    function renderList() {
      if (!listEl || !songs.length) return;
      listEl.innerHTML = songs.map(function (s, i) {
        return '<button class="music-track" type="button" data-id="' + esc(s.id) + '">' +
          '<span class="track-no">' + (i < 9 ? "0" : "") + (i + 1) + '</span>' +
          '<span class="track-name">' + esc(s.name) + '</span>' +
          '<span class="track-artist">' + esc(s.artist) + '</span>' +
          '</button>';
      }).join("");
      listEl.addEventListener("click", function (e) {
        var btn = e.target.closest(".music-track");
        if (!btn) return;
        var sid = btn.getAttribute("data-id");
        var s = songs.find(function (x) { return String(x.id) === sid; });
        if (s) playTrack(s, btn);
      });
    }
    function showIdle() {
      if (current) return;
      slot.innerHTML = songs.length
        ? '<div class="music-empty">点一首才开始播放。<br>放完一遍就停，不会自动循环。</div>'
        : '<div class="music-empty">还没有曲目。<br>把网易云歌曲链接发我就行。</div>';
      panel.hidden = true;
    }
    toggle.addEventListener("click", function () {
      var isOpen = drawer.classList.toggle("open");
      drawer.setAttribute("aria-hidden", isOpen ? "false" : "true");
      corner.classList.toggle("on", isOpen);
      if (isOpen) showIdle();
      else stop();
    });
    close.addEventListener("click", function () {
      drawer.classList.remove("open");
      drawer.setAttribute("aria-hidden", "true");
      corner.classList.remove("on");
      stop();
    });
    renderList();
  })();

  // ---------- guestbook: hand-written notes ----------
  function renderGuestbook() {
    var wrap = document.getElementById("gb-notes");
    var raw = document.getElementById("guestbook-entries");
    if (!wrap || !raw) return;
    var entries = [];
    try { entries = JSON.parse(raw.textContent) || []; } catch (e) { entries = []; }
    if (!entries.length) {
      wrap.innerHTML = '<div class="gb-note"><div class="gb-note-head"><span>NO.001</span><span>BLANK PAGE</span></div>' +
        '<p class="gb-note-text gb-note-empty">这一格还空着。第一条留话，等朋友发来。</p></div>';
      return;
    }
    wrap.innerHTML = entries.map(function (x, i) {
      var no = "NO." + String(entries.length - i).padStart(3, "0");
      return '<div class="gb-note"><div class="gb-note-head">' +
        '<span class="gb-note-from">' + esc(x.from || "朋友") + '</span>' +
        '<span>' + esc(x.date || "") + ' · ' + no + '</span></div>' +
        '<p class="gb-note-text">' + esc(x.text || "") + '</p></div>';
    }).join("");
  }

  // ---------- guestbook: letter box (mailto, no third party) ----------
  function initLetterBox() {
    var cfgEl = document.getElementById("letter-config");
    var form = document.getElementById("letter-form");
    var btn = document.getElementById("letter-send");
    var hint = document.getElementById("letter-hint");
    var nameEl = document.getElementById("letter-name");
    var bodyEl = document.getElementById("letter-body");
    if (!cfgEl || !form || !btn || !hint || !nameEl || !bodyEl) return;
    var cfg = {};
    try { cfg = JSON.parse(cfgEl.textContent) || {}; } catch (e) {}
    var to = "";
    try { to = cfg.to_b64 ? atob(cfg.to_b64) : ""; } catch (e) {}
    if (!to || to.indexOf("@") < 0) {
      btn.disabled = true;
      btn.classList.add("disabled");
      hint.textContent = "信箱地址待装好";
      return;
    }
    hint.textContent = "写完直接寄出 · 不发也不催";
    var endpoint = cfg.formspree_endpoint || "";
    var key = cfg.web3forms_key || "";

    function markSent() {
      form.reset();
      btn.textContent = "✉ 已寄出 ✓";
      hint.textContent = "信已寄到，谢谢你。";
      setTimeout(function () {
        btn.textContent = "✉ 寄出这封信";
        btn.disabled = false;
      }, 4000);
    }
    function markFailed(msg) {
      btn.disabled = false;
      btn.textContent = "✉ 寄出这封信";
      hint.textContent = msg;
    }

    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var body = (bodyEl.value || "").trim();
      var name = (nameEl.value || "").trim();
      if (!body) {
        bodyEl.focus();
        hint.textContent = "还没写内容呢";
        return;
      }
      var full = body + (name ? "\n\n—— " + name : "");
      var subject = "给蔚蓝窗帘的一封信" + (name ? " · " + name : "");

      if (endpoint) {
        btn.disabled = true;
        btn.textContent = "正在寄出…";
        hint.textContent = "";
        fetch(endpoint, {
          method: "POST",
          headers: { "Accept": "application/json", "Content-Type": "application/json" },
          body: JSON.stringify({
            name: name || "一位路过的朋友",
            _subject: subject,
            message: full,
            _gotcha: ""
          })
        }).then(function (r) {
          return r.json().then(function (d) { return { ok: r.ok && d.ok !== false }; });
        }).then(function (res) {
          if (res.ok) markSent(); else markFailed("投递没成功，可以再点一次");
        }).catch(function () {
          markFailed("网络不太顺，稍后再试一次");
        });
        return;
      }

      if (key) {
        btn.disabled = true;
        btn.textContent = "正在寄出…";
        hint.textContent = "";
        fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            access_key: key,
            subject: subject,
            message: full,
            from_name: name || "一位路过的朋友",
            botcheck: ""
          })
        }).then(function (r) { return r.json(); }).then(function (d) {
          if (d && d.success) markSent();
          else markFailed("投递没成功，可以再点一次");
        }).catch(function () {
          markFailed("网络不太顺，稍后再试一次");
        });
        return;
      }

      var mail = "mailto:" + to + "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(full);
      hint.textContent = "已带好正文，在邮件里点发送即可";
      window.location.href = mail;
    });
  }

  renderArchive();
  renderCalendar();
  renderTimeline();
  renderGuestbook();
  initLetterBox();
  updateProgress();
  if (location.hash.indexOf("#post/") === 0) openPost(location.hash.slice(6));
})();
