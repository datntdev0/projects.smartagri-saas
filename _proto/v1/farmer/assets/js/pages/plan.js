i18nAdd({
  "pl.title": ["Lịch việc", "Work plan", "农事计划"],
  "pl.sub": ["Theo quy trình của HTX", "From the co-op's farming procedure", "依据合作社种植规程"],
  "pl.none": ["Không có việc trong ngày này", "Nothing planned for this day", "当天没有安排"],
  "pl.noneText": ["Vẫn có thể ghi việc khác nếu bạn làm.", "You can still log any other work you do.", "如有其他农事仍可记录。"],
  "pl.n": ["{n} việc", "{n} tasks", "{n} 项"],
  "pl.how": ["Cách làm", "How to do it", "操作方法"],
  "pl.need": ["Cần dùng", "What you need", "所需农资"],
  "pl.skip": ["Không làm được", "Can't do it", "无法完成"],
  "pl.logIt": ["Đã làm, ghi lại", "Done, log it", "已完成并记录"],
  "pl.skipTitle": ["Vì sao chưa làm?", "Why not?", "为何未完成？"],
  "pl.s.rain": ["Trời mưa", "Rain", "下雨"],
  "pl.s.people": ["Thiếu người", "Not enough hands", "人手不足"],
  "pl.s.supply": ["Thiếu vật tư", "Missing inputs", "缺少农资"],
  "pl.moved": ["Đã dời sang ngày {d}", "Moved to {d}", "已改至 {d}"],
  "pl.phiStop": ["Vườn còn cách ly đến {d}", "Interval runs until {d}", "安全间隔期至 {d}"],
  "pl.prev": ["Tuần trước", "Previous week", "上一周"],
  "pl.next": ["Tuần sau", "Next week", "下一周"],
  "wt.title": ["Thời tiết", "Weather", "天气"],
  "wt.feel": ["Trời có mây nhẹ, gió êm.", "Partly cloudy with light wind.", "多云，微风。"],
  "wt.humid": ["Độ ẩm", "Humidity", "湿度"],
  "wt.wind": ["Gió", "Wind", "风速"],
  "wt.rain": ["Khả năng mưa", "Chance of rain", "降雨概率"],
  "wt.spray": ["Giờ phun thuốc hôm nay", "Spraying hours today", "今日喷药时段"],
  "wt.good": ["Nên phun", "Good", "适宜"],
  "wt.fair": ["Hạn chế", "Fair", "谨慎"],
  "wt.bad": ["Không phun", "Avoid", "不宜"],
  "wt.hour": ["Lúc {h}:00", "At {h}:00", "{h}:00"],
  "wt.why.good": ["Gió dưới 10 km/h, trời mát, ít khả năng mưa.", "Wind below 10 km/h, cool, little chance of rain.", "风速低于 10 km/h，天凉，降雨概率低。"],
  "wt.why.fair": ["Gió 10–15 km/h, thuốc dễ bay sang vườn bên.", "Wind 10–15 km/h, spray may drift to the next garden.", "风速 10–15 km/h，药雾易飘移。"],
  "wt.why.bad": ["Gió từ 15 km/h hoặc sắp mưa, phun sẽ phí thuốc.", "Wind of 15 km/h or more, or rain coming; spraying wastes product.", "风速达 15 km/h 以上或将下雨，喷药浪费。"],
  "wt.week": ["7 ngày tới", "Next 7 days", "未来 7 天"],
  "wt.warn": ["Mưa từ thứ Năm 17/12", "Rain from Thursday 17 Dec", "12月17日（周四）起有雨"],
  "wt.warnText": ["Nên phun và bón phân trước chiều thứ Tư.", "Finish spraying and fertilizing before Wednesday evening.", "请在周三傍晚前完成喷药和施肥。"],
  "wt.source": ["Dữ liệu mẫu cho xã Ea Kly", "Sample data for Ea Kly commune", "Ea Kly 乡示例数据"]
});

SA.plan = { day: SA.today, week: 0 };

function weekStart() {
  const d = parseDay(SA.today);
  return addDays(SA.today, SA.plan.week * 7 - ((d.getDay() + 6) % 7));
}

function weekdayShort(iso) {
  return new Intl.DateTimeFormat(currentLocale(), { weekday: "short" }).format(parseDay(iso));
}

function planDay(iso) {
  const tasks = filterBy(SA.farm.tasks, "date", iso);
  const left = countBy(tasks, "status", "todo");
  const on = iso === SA.plan.day;
  const mark = tasks.length ? `<i class="${left ? "todo" : "done"}"></i>` : "<i></i>";
  return `<button type="button" class="day${on ? " on" : ""}${iso === SA.today ? " today" : ""}" data-act="planDay" data-arg="${iso}" aria-pressed="${on}" aria-label="${esc(fmtDate(iso) + ", " + t("pl.n", { n: tasks.length }))}"><span class="d-wd">${esc(weekdayShort(iso))}</span><span class="d-n">${parseDay(iso).getDate()}</span>${mark}</button>`;
}

function doneBadge() {
  return `<span class="done-mark" role="img" aria-label="${esc(t("hm.done"))}">${icon("check", 20)}</span>`;
}

function planTask(task) {
  const phi = phiOf(task.plot);
  const stop = task.type === "harvest" && phi.safeFrom > task.date ? `<br>${badge(t("pl.phiStop", { d: fmtDayMonth(phi.safeFrom) }), "warning", { icon: "alert", plain: true })}` : "";
  const done = task.status === "done";
  return listRow({ act: "openTask", arg: task.id, chev: !done, cls: done ? "done" : "", lead: `<span class="task-ic">${workIcon(task.type, 40)}</span>`, title: esc(tx(task.title)), sub: `${esc(plotName(task.plot))} · ${esc(tx(task.at))}${stop}`, end: done ? doneBadge() : "" });
}

function dayWeather(iso) {
  for (const d of SA.farm.weather.days) {
    if (d[0] === iso) return `<button type="button" class="day-weather" data-act="goto" data-arg="weather">${skyIcon(d[3], 34)}<span class="grow">${d[2]}–${d[1]}°C</span><span>${esc(t("hm.rain", { n: d[4] }))}</span></button>`;
  }
  return "";
}

function renderPlan() {
  const start = weekStart();
  let days = "";
  for (let i = 0; i < 7; i++) days += planDay(addDays(start, i));
  const tasks = filterBy(SA.farm.tasks, "date", SA.plan.day);
  const list = tasks.length ? listCard(tasks.map(planTask)) : `<div class="card">${emptyState("calendar", t("pl.none"), esc(t("pl.noneText")), btn(esc(t("nav.new")), { act: "goto", arg: "log-new" }))}</div>`;
  const head = `<div class="week-head"><button type="button" class="icon-btn" ${SA.plan.week === -1 ? "disabled " : ""}data-act="planWeek" data-arg="-1" aria-label="${esc(t("pl.prev"))}">${icon("chevronLeft", 24)}</button><strong>${esc(fmtDayMonth(start))} – ${esc(fmtDayMonth(addDays(start, 6)))}</strong><button type="button" class="icon-btn" ${SA.plan.week === 2 ? "disabled " : ""}data-act="planWeek" data-arg="1" aria-label="${esc(t("pl.next"))}">${icon("chevronRight", 24)}</button></div>`;
  return page({ nav: "plan", title: esc(t("pl.title")), sub: esc(t("pl.sub")), back: "home", narrow: true, body: `<div class="stack"><div class="card week">${head}<div class="days">${days}</div></div>${section(dayLabel(SA.plan.day), dayWeather(SA.plan.day) + list)}</div>` });
}

function actPlanDay(iso) {
  SA.plan.day = iso;
  rerender();
}

function actPlanWeek(step) {
  SA.plan.week = Math.max(-1, Math.min(2, SA.plan.week + Number(step)));
  SA.plan.day = SA.plan.week === 0 ? SA.today : weekStart();
  rerender();
}

function tipItem(text) {
  return `<li><span>${esc(tx(text))}</span></li>`;
}

function taskNeed(task) {
  if (!task.input) return "";
  const inp = inputById(task.input);
  const g = guideOf(task.input);
  const left = stockLeft(task.input);
  const have = left ? badge(t("ln.left", { n: scaledQty(left, g.unit) }), "success", { plain: true }) : `<button type="button" class="btn btn-soft btn-sm" data-act="goto" data-arg="request-new--${task.input}">${esc(t("hm.supply"))}</button>`;
  return `<div class="card soft row wraps"><div class="grow"><p class="small mute">${esc(t("pl.need"))}</p><p class="strong">${esc(inp.name)}</p><p class="small">${fmtQty(g.min)}–${fmtQty(g.max)} ${g.unit} / ${esc(t("basis." + g.basis))}</p></div>${have}</div>`;
}

function actOpenTask(id) {
  const task = byId(SA.farm.tasks, id);
  const tips = SA.farm.workTips[task.type] || [];
  const done = task.status === "done";
  const head = `<div class="row"><span class="task-ic big">${workIcon(task.type, 52)}</span><div class="grow"><p class="strong">${esc(plotName(task.plot))}</p><p class="small mute">${esc(dayLabel(task.date))}, ${esc(tx(task.at))}</p></div>${done ? doneBadge() : ""}</div>`;
  const how = tips.length ? section(t("pl.how"), `<ol class="numbered">${tips.map(tipItem).join("")}</ol>`) : "";
  const foot = done ? btn(esc(t("c.close")), { variant: "primary", act: "closeOverlay" }) : btn(esc(t("pl.skip")), { act: "skipTask", arg: id }) + btn(esc(t("pl.logIt")), { variant: "primary", act: "logTask", arg: id });
  openSheet({ title: tx(task.title), body: `<div class="stack">${head}${taskNeed(task)}${how}</div>`, foot: foot });
}

function skipReason(id, key) {
  return listRow({ act: "moveTask", arg: `${id}|${key}`, title: esc(t("pl.s." + key)) });
}

function actSkipTask(id) {
  replaceSheet({ title: t("pl.skipTitle"), body: skipReason(id, "rain") + skipReason(id, "people") + skipReason(id, "supply") });
}

function actMoveTask(arg) {
  const p = arg.split("|");
  const task = byId(SA.farm.tasks, p[0]);
  task.date = addDays(task.date, 1);
  closeAllLayers();
  rerender();
  toast(t("pl.moved", { d: fmtDayMonth(task.date) }));
  if (p[1] === "supply") go("request-new", task.input);
}

function hourCell(h) {
  const v = sprayVerdict(h);
  const on = SA.wxHour === h[0];
  return `<button type="button" class="hour ${v}${on ? " on" : ""}" data-act="wxHour" data-arg="${h[0]}" aria-pressed="${on}" aria-label="${esc(`${t("wt.hour", { h: h[0] })}, ${t("wt.wind")} ${h[3]} km/h, ${t("wt." + v)}`)}"><span class="num strong">${h[3]}</span><span class="h-wrap"><i style="height:${Math.round((h[3] / 20) * 100)}%"></i></span><span class="num">${h[0]}h</span></button>`;
}

function hourDetail() {
  for (const h of SA.farm.weather.hours) {
    if (h[0] !== SA.wxHour) continue;
    const v = sprayVerdict(h);
    const tone = { good: "success", fair: "warning", bad: "danger" }[v];
    return `<div class="hour-detail">${skyIcon(h[2], 40)}<div class="grow"><p class="strong">${esc(t("wt.hour", { h: h[0] }))}, ${h[1]}°C, ${esc(t("hm.wind", { n: h[3] }))}</p><p class="small body">${esc(t("wt.why." + v))}</p></div>${badge(t("wt." + v), tone, { icon: v === "good" ? "check" : "alert", plain: true })}</div>`;
  }
  return "";
}

function dayRow(d, i) {
  return `<div class="wx-day"><span class="strong">${esc(i === 0 ? t("c.today") : `${weekdayShort(d[0])} ${fmtDayMonth(d[0])}`)}</span>${skyIcon(d[3], 32)}<span class="num wx-t">${d[2]}–${d[1]}°</span><span class="num wx-r">${icon("droplet", 16)}${d[4]}%</span><span class="num wx-w">${icon("wind", 16)}${d[5]} km/h</span></div>`;
}

function renderWeather() {
  if (!SA.wxHour) SA.wxHour = (nextSprayWindow() || [16])[0];
  const w = SA.farm.weather;
  const now = `<div class="wx-now">${skyIcon(w.now.sky, 84)}<div class="grow"><p class="wx-temp">${w.now.temp}°</p><p>${esc(t("wt.feel"))}</p></div></div><div class="card wx-facts">${facts([[t("wt.wind"), w.now.wind + " km/h"], [t("wt.humid"), w.now.humidity + "%"], [t("wt.rain"), w.now.rain + "%"]])}</div>`;
  const keys = [{ label: t("wt.good"), color: "var(--viz-1)" }, { label: t("wt.fair"), color: "var(--durian)" }, { label: t("wt.bad"), color: "var(--wx-bad)" }];
  const spray = section(t("wt.spray"), `<div class="card stack tight"><p class="small mute">${esc(t("wt.wind"))} (km/h)</p><div class="hours hscroll" data-keep-x="hours">${w.hours.map(hourCell).join("")}</div>${legend(keys)}${hourDetail()}</div>`);
  const week = section(t("wt.week"), `<div class="card list wx-list">${w.days.map(dayRow).join("")}</div>`);
  return page({ nav: isOfficer() ? "weather" : "home", title: esc(t("wt.title")), sub: esc(t("wt.source")), back: "home", body: `<div class="split"><div class="stack">${now}${spray}</div><div class="stack">${alertBox("warning", esc(t("wt.warn")), esc(t("wt.warnText")))}${week}</div></div>` });
}

function showHour() {
  const row = document.querySelector(".hours");
  const on = row.querySelector(".on");
  if (on && (on.offsetLeft + on.offsetWidth > row.scrollLeft + row.clientWidth || on.offsetLeft < row.scrollLeft)) row.scrollLeft = on.offsetLeft - row.clientWidth / 2;
}

function actWxHour(h) {
  SA.wxHour = Number(h);
  rerender();
}

route("plan", { render: renderPlan });
route("weather", { render: renderWeather, after: showHour });
regActs({ planDay: actPlanDay, planWeek: actPlanWeek, openTask: actOpenTask, skipTask: actSkipTask, moveTask: actMoveTask, wxHour: actWxHour });
