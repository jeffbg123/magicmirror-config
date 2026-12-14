/* global Module */

Module.register("MMM-DailyCountdowns", {
  defaults: {
    updateInterval: 15 * 1000,
    emptyText: "All done for today",
    events: []
  },

  start() {
    this.timer = setInterval(() => {
      this.updateDom(0);
    }, this.config.updateInterval);
  },

  stop() {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
  },

  formatTime12(hour24, minute) {
    const period = hour24 >= 12 ? "PM" : "AM";
    const hour12 = hour24 % 12 || 12;
    const minStr = String(minute).padStart(2, "0");
    return `${hour12}:${minStr} ${period}`;
  },

  formatRemaining(diffMs) {
    const totalMinutes = Math.max(1, Math.ceil(diffMs / 60000));
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;
    return `${hours}:${String(minutes).padStart(2, "0")}`;
  },

  getDom() {
    const now = new Date();
    const todayDay = now.getDay(); // 0 = Sun, 1 = Mon, ..., 6 = Sat

    const upcoming = (this.config.events || [])
      .map((ev) => {
        if (Array.isArray(ev.days) && !ev.days.includes(todayDay)) {
          return null;
        }
        const [hStr, mStr] = String(ev.time || "").split(":");
        const hour = parseInt(hStr, 10);
        const minute = parseInt(mStr, 10);
        if (Number.isNaN(hour) || Number.isNaN(minute)) {
          return null;
        }
        const target = new Date(
          now.getFullYear(),
          now.getMonth(),
          now.getDate(),
          hour,
          minute,
          0,
          0
        );
        const diffMs = target.getTime() - now.getTime();
        if (diffMs <= 0) {
          return null; // Hide once passed for today
        }
        return {
          title: ev.title,
          timeLabel: this.formatTime12(hour, minute),
          remaining: this.formatRemaining(diffMs),
          diffMs
        };
      })
      .filter(Boolean)
      .sort((a, b) => a.diffMs - b.diffMs);

    if (upcoming.length === 0) {
      const empty = document.createElement("div");
      empty.className = "dc-empty";
      empty.textContent = this.config.emptyText;
      return empty;
    }

    const list = document.createElement("ul");
    list.className = "DC";

    for (const item of upcoming) {
      const li = document.createElement("li");

      const left = document.createElement("span");
      left.className = "dc-label";
      left.textContent = `${item.title} (${item.timeLabel})`;

      const right = document.createElement("span");
      right.className = "dc-remaining";
      right.textContent = item.remaining;

      li.appendChild(left);
      li.appendChild(right);
      list.appendChild(li);
    }

    return list;
  }
});
