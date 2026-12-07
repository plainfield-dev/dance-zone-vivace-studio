/* ==========================================================================
   Monthly calendar (lesson.html #calendar)
   ---------------------------------------------------------------------------
   To add / replace a month, edit ONLY the VIVACE_CALENDAR object below:
     - weekly   : regular timetable (weekday 0=Sun … 6=Sat) — change only when the timetable changes
     - closedWeekdays : regular closed days (0=Sun)
     - months   : one entry per month, key "YYYY-MM"
         closures   : [{ from:"YYYY-MM-DD", to:"YYYY-MM-DD" (optional), label }]  臨時休み・年末年始休業など
         events     : [{ date, label }]                                             イベント
         shortHours : [{ date, label }]                                             短縮営業
         note       : text shown under the legend (optional)
   Months that are not listed here are simply not shown as tabs.
   ========================================================================== */
var VIVACE_CALENDAR = {
  weekly: {
    1: [{ type: "gp", label: "GP", time: "17:30" }],
    3: [{ type: "gp", label: "GP", time: "11:50" }],
    6: [
      { type: "ls", label: "LS", time: "12:00" },
      { type: "gp", label: "GP", time: "14:00" }
    ]
  },
  closedWeekdays: [0],
  legend: [
    { type: "closed", label: "休み（定休・臨時休み）" },
    { type: "gp", label: "グループクラス（GP）" },
    { type: "ls", label: "LATIN STARS（LS）" },
    { type: "event", label: "イベント" },
    { type: "short", label: "短縮営業" }
  ],
  months: {
    "2026-12": {
      closures: [{ from: "2026-12-29", to: "2027-01-03", label: "年末年始休業" }],
      events: [],
      shortHours: [],
      note: "年末年始休業：12月29日(火)〜1月3日(日)。この月に掲載中のイベントはありません。"
    },
    "2027-01": {
      closures: [{ from: "2026-12-29", to: "2027-01-03", label: "年末年始休業" }],
      events: [],
      shortHours: [],
      note: "年末年始休業：12月29日(火)〜1月3日(日)。1月4日(月)から通常営業です。この月に掲載中のイベントはありません。"
    }
  }
};

(function () {
  "use strict";
  var root = document.querySelector("[data-calendar]");
  if (!root) return;
  var data = VIVACE_CALENDAR;
  var keys = Object.keys(data.months).sort();
  if (!keys.length) return;

  var tabs = root.querySelector(".cal-tabs");
  var title = root.querySelector(".cal-title");
  var grid = root.querySelector(".cal-grid");
  var legend = root.querySelector(".cal-legend");
  var note = root.querySelector(".cal-note");
  var DOW = ["日", "月", "火", "水", "木", "金", "土"];

  function iso(y, m, d) {
    return y + "-" + ("0" + m).slice(-2) + "-" + ("0" + d).slice(-2);
  }
  function inClosure(list, date) {
    for (var i = 0; i < list.length; i++) {
      var c = list[i];
      if (date >= c.from && date <= (c.to || c.from)) return c;
    }
    return null;
  }
  function find(list, date) {
    return (list || []).filter(function (e) {
      return e.date === date;
    });
  }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }
  function mark(type, label, time) {
    var m = el("span", "cal-mark cal-mark--" + type);
    m.appendChild(el("span", "cal-mark-label", label));
    if (time) m.appendChild(el("span", "cal-mark-time", time));
    return m;
  }

  legend.innerHTML = "";
  data.legend.forEach(function (l) {
    var li = el("li", "cal-legend-item");
    li.appendChild(el("span", "cal-dot cal-dot--" + l.type));
    li.appendChild(document.createTextNode(l.label));
    legend.appendChild(li);
  });

  function render(key) {
    var parts = key.split("-");
    var y = +parts[0];
    var m = +parts[1];
    var conf = data.months[key];
    title.textContent = y + "年" + m + "月";
    grid.innerHTML = "";
    DOW.forEach(function (d, i) {
      var h = el("div", "cal-dow" + (i === 0 ? " is-sun" : "") + (i === 6 ? " is-sat" : ""), d);
      h.setAttribute("role", "columnheader");
      grid.appendChild(h);
    });
    var first = new Date(y, m - 1, 1).getDay();
    var days = new Date(y, m, 0).getDate();
    for (var b = 0; b < first; b++) {
      var blank = el("div", "cal-cell is-blank");
      blank.setAttribute("aria-hidden", "true");
      grid.appendChild(blank);
    }
    for (var d = 1; d <= days; d++) {
      var date = iso(y, m, d);
      var wd = new Date(y, m - 1, d).getDay();
      var cell = el("div", "cal-cell");
      cell.setAttribute("role", "gridcell");
      var closure = inClosure(conf.closures || [], date);
      var closed = !!closure || data.closedWeekdays.indexOf(wd) !== -1;
      var summary = [m + "月" + d + "日(" + DOW[wd] + ")"];
      cell.appendChild(el("span", "cal-num", String(d)));
      if (closed) {
        cell.classList.add("is-closed");
        var cl = closure ? closure.label : "定休日";
        cell.appendChild(mark("closed", "休", ""));
        if (closure) cell.appendChild(el("span", "cal-sub", closure.label));
        summary.push(cl);
      } else {
        (data.weekly[wd] || []).forEach(function (c) {
          cell.appendChild(mark(c.type, c.label, c.time));
          summary.push(c.label + " " + c.time);
        });
      }
      find(conf.events, date).forEach(function (e) {
        cell.appendChild(mark("event", "EV", ""));
        cell.appendChild(el("span", "cal-sub", e.label));
        summary.push("イベント：" + e.label);
      });
      find(conf.shortHours, date).forEach(function (e) {
        cell.appendChild(mark("short", "短", ""));
        cell.appendChild(el("span", "cal-sub", e.label));
        summary.push("短縮営業：" + e.label);
      });
      if (wd === 0) cell.classList.add("is-sun");
      if (wd === 6) cell.classList.add("is-sat");
      cell.setAttribute("aria-label", summary.join("、"));
      grid.appendChild(cell);
    }
    var tail = (7 - ((first + days) % 7)) % 7;
    for (var t = 0; t < tail; t++) {
      var pad = el("div", "cal-cell is-blank");
      pad.setAttribute("aria-hidden", "true");
      grid.appendChild(pad);
    }
    note.textContent = conf.note || "";
    Array.prototype.forEach.call(tabs.children, function (t) {
      var on = t.getAttribute("data-key") === key;
      t.setAttribute("aria-pressed", on ? "true" : "false");
      t.classList.toggle("is-active", on);
    });
  }

  keys.forEach(function (k) {
    var p = k.split("-");
    var t = el("button", "cal-tab", p[0] + "年" + +p[1] + "月");
    t.type = "button";
    t.setAttribute("data-key", k);
    t.addEventListener("click", function () {
      render(k);
    });
    tabs.appendChild(t);
  });

  var now = new Date();
  var cur = iso(now.getFullYear(), now.getMonth() + 1, 1).slice(0, 7);
  render(keys.indexOf(cur) !== -1 ? cur : keys[0]);
})();
