import React, { useState, useMemo } from "react";
import {
  Search, MapPin, Calendar, Clock, Users, Leaf, HeartHandshake, BookOpen,
  Activity, Utensils, X, Check, BarChart3, Sparkles, Download, Info,
  Plus, Pencil, Building2, SlidersHorizontal, Star, MapPinned,
} from "lucide-react";

/* ----------------------------- Brand tokens ----------------------------- */

const C = {
  basalt: "#1C2724",
  ink: "#26352F",
  pine: "#2E6B4F",
  pineDeep: "#24523D",
  sage: "#F3F6F1",
  card: "#FFFFFF",
  line: "#DDE6DD",
  gorse: "#F2B233",
  gorseDeep: "#C98A14",
  mutedText: "#5C6B63",
};

const CAUSES = {
  Environment: { color: "#2E6B4F", bg: "#E4EFE7", icon: Leaf },
  Community: { color: "#B5543B", bg: "#F8E9E3", icon: HeartHandshake },
  Education: { color: "#3A5A8C", bg: "#E6ECF5", icon: BookOpen },
  Health: { color: "#A8385D", bg: "#F7E5EB", icon: Activity },
  "Food poverty": { color: "#A36A1F", bg: "#F7EDDD", icon: Utensils },
};

/* ------------------------------- Demo data ------------------------------ */

const PROFILE = {
  name: "Eoin",
  company: "Lagan Analytics",
  interests: ["Environment", "Community"],
  skills: ["IT", "Mentoring", "Teamwork"],
  allowanceHours: 24,
};

const ALL_SKILLS = ["IT", "Mentoring", "Teamwork", "Catering", "Driving", "Admin", "Fundraising", "Manual labour", "First aid", "Languages"];
const HOME_TOWNS = ["Belfast", "Banbridge", "Lisburn", "Derry", "Newry", "Downpatrick"];

const INITIAL_OPPS = [
  {
    id: 1, title: "Run for Hope 5k, course marshal", charity: "Cancer Focus NI",
    cause: "Health", town: "Derry", address: "St Columb's Park, Derry BT47 6JY",
    date: "2026-06-20", hours: 4, spots: 12, taken: 8, skills: ["Teamwork"], status: "open",
    desc: "Help steward the annual Run for Hope 5k. You will keep runners on course, hand out water and cheer like your life depends on it.",
    tasks: ["Marshal a section of the course", "Hand out water at the 3k station", "Help pack down after the finish"],
  },
  {
    id: 2, title: "Lagan towpath clean sweep", charity: "Keep NI Beautiful",
    cause: "Environment", town: "Belfast", address: "Lagan Towpath, Stranmillis Gate, Belfast BT9 5FJ",
    date: "2026-06-13", hours: 4, spots: 20, taken: 11, skills: ["Teamwork"], status: "open",
    desc: "A morning litter pick and invasive plant pull along the Lagan towpath. Gloves, pickers and bags provided. Wear boots you do not love.",
    tasks: ["Litter pick a stretch of towpath", "Pull Himalayan balsam from the bank", "Sort collected waste for recycling"],
  },
  {
    id: 3, title: "Homeless shelter evening meal", charity: "Salvation Army",
    cause: "Community", town: "Belfast", address: "19 Cliftonville Rd, Belfast BT14 6JN",
    date: "2026-06-18", hours: 4, spots: 8, taken: 4, skills: ["Catering"], status: "open",
    desc: "Prepare and serve an evening meal at the Cliftonville Road shelter, then sit down and share it. The chat matters as much as the food.",
    tasks: ["Prep and cook with the kitchen lead", "Serve dinner to around 40 guests", "Reset the dining room for morning"],
  },
  {
    id: 4, title: "Books for a Brighter Future sort", charity: "Barnardo's NI",
    cause: "Education", town: "Lisburn", address: "Unit 7, Knockmore Industrial Estate, Lisburn BT28 2EX",
    date: "2026-06-25", hours: 3, spots: 10, taken: 3, skills: [], status: "open",
    desc: "Sort, grade and box donated children's books for distribution to schools and family centres across the north.",
    tasks: ["Sort donations by age group", "Quality check and clean covers", "Box sets for school deliveries"],
  },
  {
    id: 5, title: "Feed the City food sort", charity: "City Mission Belfast",
    cause: "Food poverty", town: "Belfast", address: "5a Glenmachan St, Belfast BT12 6JB",
    date: "2026-06-27", hours: 4, spots: 16, taken: 13, skills: ["Teamwork"], status: "open",
    desc: "Sort surplus food from supermarkets into family parcels. Fast paced, music on, genuinely good craic for a warehouse.",
    tasks: ["Check dates and sort incoming stock", "Build family food parcels", "Load the delivery vans"],
  },
  {
    id: 6, title: "Saturday foodbank shift", charity: "Banbridge Foodbank",
    cause: "Food poverty", town: "Banbridge", address: "26 Bridge St, Banbridge BT32 3JS",
    date: "2026-07-04", hours: 3, spots: 6, taken: 2, skills: [], status: "open",
    desc: "Front of house on the busiest morning of the week. Welcome clients, pack their parcels and keep the shelves stocked.",
    tasks: ["Welcome and sign in clients", "Pack parcels to dietary needs", "Restock shelves from the store"],
  },
  {
    id: 7, title: "Coding club mentor, KS3", charity: "Tech Outreach NI",
    cause: "Education", town: "Belfast", address: "Girdwood Community Hub, Belfast BT14 6EG",
    date: "2026-07-08", hours: 3, spots: 5, taken: 1, skills: ["IT", "Mentoring"], status: "open",
    desc: "Mentor a small group of year 9 pupils building their first web pages. No teaching experience needed, just patience and basic HTML.",
    tasks: ["Pair with 2 to 3 pupils", "Debug alongside them, not for them", "Demo what a career in tech looks like"],
  },
  {
    id: 8, title: "Tyrella beach clean", charity: "Keep NI Beautiful",
    cause: "Environment", town: "Downpatrick", address: "Tyrella Beach car park, Downpatrick BT30 8SU",
    date: "2026-07-11", hours: 4, spots: 25, taken: 9, skills: [], status: "open",
    desc: "A summer morning clean of Tyrella's dunes and tideline before peak season. Bring sun cream, leave with a clear conscience.",
    tasks: ["Tideline litter sweep", "Log finds for the marine survey", "Dune grass planting if time allows"],
  },
  {
    id: 9, title: "Care home companionship afternoon", charity: "Age NI",
    cause: "Community", town: "Newry", address: "Slieve Roe House, 21 Rooney Rd, Newry BT34 1EB",
    date: "2026-07-16", hours: 3, spots: 8, taken: 5, skills: [], status: "open",
    desc: "An afternoon of board games, music and conversation with residents. The quietest shift on this list and maybe the most valuable.",
    tasks: ["Host a games table", "Help run the singalong hour", "One to one visits with residents"],
  },
  {
    id: 10, title: "Community garden build day", charity: "Grow Banbridge",
    cause: "Environment", town: "Banbridge", address: "Solitude Park, Banbridge BT32 3RY",
    date: "2026-07-25", hours: 6, spots: 14, taken: 6, skills: ["Teamwork"], status: "open",
    desc: "Build raised beds and a polytunnel base for a new community growing space in Solitude Park. Tools and tea provided.",
    tasks: ["Assemble raised planting beds", "Lay the polytunnel base", "Barrow in topsoil and compost"],
  },
];

const COMPLETED = [
  { title: "Spring beach clean, Tyrella", cause: "Environment", date: "2026-03-21", hours: 4 },
  { title: "Easter foodbank shift, Banbridge", cause: "Food poverty", date: "2026-04-04", hours: 3 },
  { title: "School coding workshop", cause: "Education", date: "2026-05-09", hours: 3 },
];

const BADGES = [
  { at: 1, name: "First shift" },
  { at: 3, name: "Regular" },
  { at: 5, name: "Committed" },
  { at: 10, name: "Pillar" },
];

const HR = {
  company: "Lagan Analytics",
  employees: 112,
  participated: 43,
  hours: 386,
  daysAllocated: 224,
  daysUsed: 86,
  depts: [
    { name: "People & Culture", pct: 52 },
    { name: "Engineering", pct: 46 },
    { name: "Operations", pct: 41 },
    { name: "Sales", pct: 33 },
    { name: "Finance", pct: 28 },
  ],
  causeMix: [
    { name: "Environment", pct: 34 },
    { name: "Community", pct: 26 },
    { name: "Food poverty", pct: 18 },
    { name: "Education", pct: 14 },
    { name: "Health", pct: 8 },
  ],
};

const NAMES = [
  "Niamh McGrath", "Conor Lavery", "Aoife Brennan", "Sean Magee", "Orla Devlin",
  "Ryan Hughes", "Ciara Donnelly", "Patrick Lynch", "Grainne O'Neill", "Dylan Carson",
  "Megan Boyle", "Jack McAteer", "Emma Walsh", "Cathal Doran", "Lucy Graham",
  "Matthew Quinn", "Sinead Murray", "Adam Kerr", "Hannah Bell", "Tom McVeigh",
  "Eve Sloan", "Daniel Crossan", "Katie Rea", "Lorcan Hagan", "Beth Armstrong",
];
const FIRMS = ["Kainos", "FinTrU", "Danske Bank", "Allstate NI", "Translink", "Almac", "Citi Belfast"];

/* ------------------------------- Helpers -------------------------------- */

const fmtDate = (d) =>
  new Date(d + "T09:00:00").toLocaleDateString("en-GB", {
    weekday: "short", day: "numeric", month: "short",
  });

const matchScore = (opp, profile) => {
  let s = 38;
  const reasons = [];
  if (profile.interests.includes(opp.cause)) { s += 30; reasons.push(`${opp.cause} is one of your causes`); }
  const shared = opp.skills.filter((k) => profile.skills.includes(k));
  if (shared.length) { s += shared.length * 9; reasons.push(`uses your ${shared.join(" and ")}`); }
  if (profile.homeTown && opp.town === profile.homeTown) { s += 14; reasons.push(`it's in ${opp.town}, near you`); }
  s += (opp.id * 7) % 6;
  return { score: Math.min(97, s), reasons };
};
const scoreOf = (opp, profile) => matchScore(opp, profile).score;

const attendeesFor = (opp, includesYou) => {
  const list = Array.from({ length: opp.taken }, (_, i) => ({
    name: NAMES[(opp.id * 13 + i * 7) % NAMES.length],
    firm: FIRMS[(opp.id * 5 + i * 3) % FIRMS.length],
    you: false,
  }));
  if (includesYou) list.push({ name: "Eoin Doyle", firm: PROFILE.company, you: true });
  return list;
};

const EMPTY_DRAFT = {
  title: "", cause: "Environment", town: "", address: "",
  date: "", hours: 4, spots: 10, desc: "", tasksText: "",
};

/* --------------------------- Small components --------------------------- */

const Hex = ({ size = 28, fill, stroke, children, className = "", dashed = false }) => (
  <span className={`relative inline-flex items-center justify-center ${className}`} style={{ width: size, height: size }}>
    <svg viewBox="0 0 100 100" width={size} height={size} aria-hidden="true">
      <polygon
        points="50,3 95,27 95,73 50,97 5,73 5,27"
        fill={fill}
        stroke={stroke || "none"}
        strokeWidth={stroke ? 6 : 0}
        strokeDasharray={dashed ? "12 8" : "none"}
      />
    </svg>
    <span className="absolute inset-0 flex items-center justify-center">{children}</span>
  </span>
);

const Logo = () => (
  <span className="flex items-center gap-2">
    <span className="relative inline-flex" style={{ width: 34, height: 30 }}>
      <span className="absolute left-0 top-0"><Hex size={22} fill={C.pine} /></span>
      <span className="absolute" style={{ left: 12, top: 8 }}><Hex size={22} fill={C.gorse} /></span>
    </span>
    <span className="font-display text-xl font-bold tracking-tight" style={{ color: C.basalt }}>
      Causeway
    </span>
  </span>
);

const CausePill = ({ cause, small = false }) => {
  const c = CAUSES[cause];
  const Ic = c.icon;
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full font-medium ${small ? "px-2 py-0.5 text-xs" : "px-2.5 py-1 text-xs"}`}
      style={{ backgroundColor: c.bg, color: c.color }}
    >
      <Ic size={small ? 12 : 13} strokeWidth={2.4} />
      {cause}
    </span>
  );
};

const MatchChip = ({ score }) => (
  <span className="inline-flex items-center gap-1" title="How well this matches your interests and skills">
    <Hex size={34} fill={score >= 80 ? C.gorse : "#E7ECE6"}>
      <span className="text-[11px] font-bold" style={{ color: score >= 80 ? C.basalt : C.mutedText }}>
        {score}
      </span>
    </Hex>
    <span className="text-[10px] font-semibold uppercase tracking-wide" style={{ color: C.mutedText }}>
      match
    </span>
  </span>
);

const Bar = ({ pct, color = C.pine, track = "#E7ECE6", h = 8 }) => (
  <span className="block w-full overflow-hidden rounded-full" style={{ backgroundColor: track, height: h }}>
    <span className="block h-full rounded-full" style={{ width: `${Math.min(100, pct)}%`, backgroundColor: color, transition: "width .4s ease" }} />
  </span>
);

const Stat = ({ label, value, sub, children }) => (
  <div className="rounded-2xl border p-4" style={{ backgroundColor: C.card, borderColor: C.line }}>
    <p className="text-xs font-semibold uppercase tracking-wide" style={{ color: C.mutedText }}>{label}</p>
    <p className="font-display mt-1 text-2xl font-bold" style={{ color: C.basalt }}>{value}</p>
    {sub && <p className="mt-0.5 text-xs" style={{ color: C.mutedText }}>{sub}</p>}
    {children}
  </div>
);

const Field = ({ label, children }) => (
  <label className="block">
    <span className="mb-1 block text-xs font-semibold" style={{ color: C.ink }}>{label}</span>
    {children}
  </label>
);

const inputStyle = { borderColor: C.line, backgroundColor: "#fff", color: C.ink };
const inputClass = "w-full rounded-xl border px-3 py-2.5 text-sm";

/* ------------------------------ Main app -------------------------------- */

export default function App() {
  const [view, setView] = useState("employee"); // employee | charity | hr
  const [profile, setProfile] = useState({ ...PROFILE, homeTown: "Banbridge" });
  const [tab, setTab] = useState("discover"); // discover | activity | profile
  const [opps, setOpps] = useState(INITIAL_OPPS);
  const [q, setQ] = useState("");
  const [cause, setCause] = useState("All");
  const [town, setTown] = useState("All");
  const [sortBy, setSortBy] = useState("match");
  const [registered, setRegistered] = useState(new Set([3]));
  const [openId, setOpenId] = useState(null);
  const [toast, setToast] = useState(null);

  // Charity side state
  const charities = useMemo(() => Array.from(new Set(opps.map((o) => o.charity))).sort(), [opps]);
  const [myCharity, setMyCharity] = useState("Keep NI Beautiful");
  const [manageId, setManageId] = useState(null);
  const [draft, setDraft] = useState(null); // { mode:'new'|'edit', id?, data:{...} }
  const [draftErr, setDraftErr] = useState(null);

  const ping = (msg) => {
    setToast(msg);
    window.clearTimeout(ping.t);
    ping.t = window.setTimeout(() => setToast(null), 2600);
  };

  const towns = useMemo(
    () => ["All", ...Array.from(new Set(opps.map((o) => o.town))).sort()],
    [opps]
  );

  const results = useMemo(() => {
    const needle = q.trim().toLowerCase();
    let list = opps.filter((o) => {
      if (o.status !== "open") return false;
      const hay = `${o.title} ${o.charity} ${o.town} ${o.cause}`.toLowerCase();
      if (needle && !hay.includes(needle)) return false;
      if (cause !== "All" && o.cause !== cause) return false;
      if (town !== "All" && o.town !== town) return false;
      return true;
    });
    list = list.map((o) => ({ ...o, score: scoreOf(o, profile) }));
    list.sort((a, b) =>
      sortBy === "match" ? b.score - a.score : a.date.localeCompare(b.date)
    );
    return list;
  }, [opps, q, cause, town, sortBy, profile]);

  const upcoming = opps.filter((o) => registered.has(o.id)).sort((a, b) => a.date.localeCompare(b.date));
  const bookedHours = upcoming.reduce((s, o) => s + o.hours, 0);
  const doneHours = COMPLETED.reduce((s, o) => s + o.hours, 0);
  const usedHours = doneHours + bookedHours;
  const leftHours = Math.max(0, PROFILE.allowanceHours - usedHours);

  const toggle = (opp) => {
    setRegistered((prev) => {
      const next = new Set(prev);
      if (next.has(opp.id)) {
        next.delete(opp.id);
        ping(`Registration cancelled for ${opp.title}`);
      } else {
        next.add(opp.id);
        ping(`Registered for ${opp.title}`);
      }
      return next;
    });
  };

  /* ---------------------- Charity side handlers ---------------------- */

  const myOpps = opps.filter((o) => o.charity === myCharity).sort((a, b) => a.date.localeCompare(b.date));
  const myOpen = myOpps.filter((o) => o.status === "open");
  const filled = (o) => o.taken + (registered.has(o.id) ? 1 : 0);
  const totalPlaces = myOpen.reduce((s, o) => s + o.spots, 0);
  const totalFilled = myOpen.reduce((s, o) => s + filled(o), 0);

  const startNew = () => { setDraftErr(null); setDraft({ mode: "new", data: { ...EMPTY_DRAFT } }); };
  const startEdit = (o) => {
    setDraftErr(null);
    setDraft({
      mode: "edit", id: o.id,
      data: {
        title: o.title, cause: o.cause, town: o.town, address: o.address,
        date: o.date, hours: o.hours, spots: o.spots, desc: o.desc,
        tasksText: o.tasks.join("\n"),
      },
    });
    setManageId(null);
  };

  const setD = (k, v) => setDraft((d) => ({ ...d, data: { ...d.data, [k]: v } }));

  const publish = () => {
    const d = draft.data;
    if (!d.title.trim() || !d.date || !d.town.trim() || !d.address.trim()) {
      setDraftErr("A title, date, town and address are needed before this can go live.");
      return;
    }
    const tasks = d.tasksText.split("\n").map((t) => t.trim()).filter(Boolean);
    if (draft.mode === "new") {
      const id = Math.max(...opps.map((o) => o.id)) + 1;
      setOpps([
        ...opps,
        {
          id, title: d.title.trim(), charity: myCharity, cause: d.cause,
          town: d.town.trim(), address: d.address.trim(), date: d.date,
          hours: Math.max(1, Number(d.hours) || 1),
          spots: Math.max(1, Number(d.spots) || 1),
          taken: 0, skills: [], status: "open",
          desc: d.desc.trim() || "Details to follow from the organiser.",
          tasks: tasks.length ? tasks : ["Lend a hand where it's needed most"],
        },
      ]);
      ping("Opportunity published. It's live for volunteers now.");
    } else {
      setOpps(opps.map((o) =>
        o.id !== draft.id ? o : {
          ...o, title: d.title.trim(), cause: d.cause, town: d.town.trim(),
          address: d.address.trim(), date: d.date,
          hours: Math.max(1, Number(d.hours) || 1),
          spots: Math.max(o.taken, Number(d.spots) || o.taken),
          desc: d.desc.trim(), tasks: tasks.length ? tasks : o.tasks,
        }
      ));
      ping("Changes saved");
    }
    setDraft(null);
  };

  const setStatus = (id, status) => {
    setOpps(opps.map((o) => (o.id === id ? { ...o, status } : o)));
    ping(status === "closed" ? "Listing closed to new signups" : "Listing reopened");
  };

  const open = openId ? opps.find((o) => o.id === openId) : null;
  const managed = manageId ? opps.find((o) => o.id === manageId) : null;

  return (
    <div className="cw-root min-h-screen" style={{ backgroundColor: C.sage, color: C.ink }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@500;600;700;800&family=Inter:wght@400;500;600;700&display=swap');
        .cw-root { font-family: 'Inter', system-ui, sans-serif; }
        .cw-root .font-display { font-family: 'Bricolage Grotesque', 'Inter', sans-serif; }
        .cw-root button:focus-visible, .cw-root input:focus-visible, .cw-root select:focus-visible, .cw-root textarea:focus-visible {
          outline: 2px solid ${C.pine}; outline-offset: 2px; border-radius: 8px;
        }
        .cw-card { transition: transform .15s ease, box-shadow .15s ease; }
        .cw-card:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(28,39,36,.10); }
        @media (prefers-reduced-motion: reduce) { .cw-root * { transition: none !important; } }
      `}</style>

      {/* Header */}
      <header className="sticky top-0 z-20 border-b" style={{ backgroundColor: "rgba(243,246,241,.92)", borderColor: C.line, backdropFilter: "blur(8px)" }}>
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2 px-4 py-3">
          <Logo />
          <div className="flex rounded-full border p-0.5" style={{ borderColor: C.line, backgroundColor: "#fff" }} role="tablist" aria-label="Switch view">
            {[
              { id: "employee", label: "Employee" },
              { id: "charity", label: "Charity" },
              { id: "hr", label: "HR" },
            ].map((v) => (
              <button
                key={v.id}
                type="button"
                role="tab"
                aria-selected={view === v.id}
                onClick={() => setView(v.id)}
                className="rounded-full px-3 py-1.5 text-xs font-semibold"
                style={view === v.id ? { backgroundColor: C.basalt, color: "#fff" } : { color: C.mutedText }}
              >
                {v.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 pb-24 pt-5">
        {view === "employee" && (
          <>
            {/* Allowance strip */}
            <section className="rounded-2xl border p-4 sm:p-5" style={{ backgroundColor: C.basalt, borderColor: C.basalt }}>
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="font-display text-xl font-bold text-white sm:text-2xl">
                    Right, {PROFILE.name}. Where to next?
                  </p>
                  <p className="mt-1 text-sm" style={{ color: "#B9C8BF" }}>
                    {leftHours} of {PROFILE.allowanceHours} volunteer hours left this year
                  </p>
                </div>
                <div className="w-full sm:w-64">
                  <Bar pct={(usedHours / PROFILE.allowanceHours) * 100} color={C.gorse} track="#33433C" h={10} />
                  <p className="mt-1.5 flex items-center gap-1 text-[11px]" style={{ color: "#8FA399" }}>
                    <Info size={12} />
                    {PROFILE.company} gives 3 paid volunteer days (24 hours) a year
                  </p>
                </div>
              </div>
            </section>

            {/* Tabs */}
            <div className="mt-5 flex gap-5 border-b" style={{ borderColor: C.line }}>
              {[
                { id: "discover", label: "Discover" },
                { id: "activity", label: "My activity" },
                { id: "profile", label: "Preferences" },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTab(t.id)}
                  className="-mb-px pb-2.5 text-sm font-semibold"
                  style={tab === t.id
                    ? { color: C.basalt, borderBottom: `2.5px solid ${C.gorse}` }
                    : { color: C.mutedText }}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {tab === "discover" && (
              <>
                {/* Search + filters */}
                <div className="mt-4 flex flex-col gap-3">
                  <div className="relative">
                    <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: C.mutedText }} />
                    <input
                      value={q}
                      onChange={(e) => setQ(e.target.value)}
                      placeholder="Search causes, charities or places"
                      aria-label="Search opportunities"
                      className="w-full rounded-xl border py-2.5 pl-9 pr-3 text-sm"
                      style={inputStyle}
                    />
                  </div>
                  <div className="flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Filter by cause">
                    {["All", ...Object.keys(CAUSES)].map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => setCause(c)}
                        className="shrink-0 rounded-full border px-3 py-1.5 text-xs font-semibold"
                        style={cause === c
                          ? { backgroundColor: C.pine, borderColor: C.pine, color: "#fff" }
                          : { borderColor: C.line, backgroundColor: "#fff", color: C.ink }}
                      >
                        {c === "All" ? "All causes" : c}
                      </button>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <select
                      value={town}
                      onChange={(e) => setTown(e.target.value)}
                      aria-label="Filter by location"
                      className="rounded-xl border px-3 py-2 text-xs font-semibold"
                      style={inputStyle}
                    >
                      {towns.map((t) => <option key={t} value={t}>{t === "All" ? "All locations" : t}</option>)}
                    </select>
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      aria-label="Sort results"
                      className="rounded-xl border px-3 py-2 text-xs font-semibold"
                      style={inputStyle}
                    >
                      <option value="match">Best match first</option>
                      <option value="date">Soonest first</option>
                    </select>
                  </div>
                </div>

                {/* Results */}
                {results.length === 0 ? (
                  <div className="mt-10 rounded-2xl border border-dashed p-8 text-center" style={{ borderColor: C.line }}>
                    <p className="font-display text-lg font-bold" style={{ color: C.basalt }}>Nothing matches that yet</p>
                    <p className="mt-1 text-sm" style={{ color: C.mutedText }}>
                      Try a broader search, or clear a filter to see every opportunity.
                    </p>
                  </div>
                ) : (
                  <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {results.map((o) => {
                      const isReg = registered.has(o.id);
                      const left = o.spots - o.taken - (isReg ? 1 : 0);
                      return (
                        <button
                          key={o.id}
                          type="button"
                          onClick={() => setOpenId(o.id)}
                          className="cw-card rounded-2xl border p-4 text-left"
                          style={{ backgroundColor: C.card, borderColor: isReg ? C.pine : C.line }}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <CausePill cause={o.cause} />
                            <MatchChip score={o.score} />
                          </div>
                          <p className="font-display mt-2 text-base font-bold leading-snug" style={{ color: C.basalt }}>
                            {o.title}
                          </p>
                          <p className="text-xs font-medium" style={{ color: C.mutedText }}>{o.charity}</p>
                          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs" style={{ color: C.ink }}>
                            <span className="inline-flex items-center gap-1"><Calendar size={13} /> {fmtDate(o.date)}</span>
                            <span className="inline-flex items-center gap-1"><Clock size={13} /> {o.hours}h</span>
                            <span className="inline-flex items-center gap-1 font-semibold"><MapPin size={13} /> {o.town}</span>
                          </div>
                          <div className="mt-3 flex items-center justify-between border-t pt-2.5" style={{ borderColor: C.line }}>
                            <span className="inline-flex items-center gap-1 text-xs" style={{ color: left <= 3 ? C.gorseDeep : C.mutedText }}>
                              <Users size={13} /> {left} of {o.spots} places left
                            </span>
                            {isReg && (
                              <span className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-bold" style={{ backgroundColor: "#E4EFE7", color: C.pineDeep }}>
                                <Check size={12} strokeWidth={3} /> Registered
                              </span>
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </>
            )}

            {tab === "activity" && (
              /* -------- My activity tab -------- */
              <div className="mt-4 space-y-5">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <Stat label="Hours used" value={`${usedHours} of ${PROFILE.allowanceHours}`} sub="Completed plus booked shifts">
                    <div className="mt-2"><Bar pct={(usedHours / PROFILE.allowanceHours) * 100} color={C.gorse} /></div>
                  </Stat>
                  <Stat label="Events completed" value={COMPLETED.length} sub="Since January 2026" />
                  <Stat label="Upcoming" value={upcoming.length} sub={`${bookedHours}h booked in`} />
                </div>

                {/* Badges */}
                <section className="rounded-2xl border p-4" style={{ backgroundColor: C.card, borderColor: C.line }}>
                  <p className="font-display text-sm font-bold" style={{ color: C.basalt }}>Badges</p>
                  <div className="mt-3 flex flex-wrap gap-5">
                    {BADGES.map((b) => {
                      const earned = COMPLETED.length >= b.at;
                      return (
                        <div key={b.at} className="flex flex-col items-center gap-1" style={{ opacity: earned ? 1 : 0.45 }}>
                          <Hex size={52} fill={earned ? C.gorse : "#EDF1EC"} stroke={earned ? "none" : C.line} dashed={!earned}>
                            <Sparkles size={18} style={{ color: earned ? C.basalt : C.mutedText }} />
                          </Hex>
                          <p className="text-[11px] font-bold" style={{ color: C.basalt }}>{b.name}</p>
                          <p className="text-[10px]" style={{ color: C.mutedText }}>{b.at} event{b.at > 1 ? "s" : ""}</p>
                        </div>
                      );
                    })}
                  </div>
                </section>

                {/* Upcoming */}
                <section>
                  <p className="font-display text-sm font-bold" style={{ color: C.basalt }}>Booked in</p>
                  {upcoming.length === 0 ? (
                    <p className="mt-2 rounded-xl border border-dashed p-4 text-sm" style={{ borderColor: C.line, color: C.mutedText }}>
                      Nothing booked. Head to Discover and put a day to work.
                    </p>
                  ) : (
                    <div className="mt-2 space-y-2">
                      {upcoming.map((o) => (
                        <div key={o.id} className="flex flex-wrap items-center justify-between gap-2 rounded-xl border p-3" style={{ backgroundColor: C.card, borderColor: C.line }}>
                          <div className="min-w-0">
                            <p className="truncate text-sm font-semibold" style={{ color: C.basalt }}>{o.title}</p>
                            <p className="text-xs" style={{ color: C.mutedText }}>
                              {fmtDate(o.date)} · {o.hours}h · {o.town}
                            </p>
                          </div>
                          <div className="flex gap-2">
                            <button
                              type="button"
                              onClick={() => setOpenId(o.id)}
                              className="rounded-lg border px-3 py-1.5 text-xs font-semibold"
                              style={{ borderColor: C.line, color: C.ink }}
                            >
                              Details
                            </button>
                            <button
                              type="button"
                              onClick={() => toggle(o)}
                              className="rounded-lg px-3 py-1.5 text-xs font-semibold"
                              style={{ backgroundColor: "#F8E9E3", color: "#9A3B22" }}
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </section>

                {/* Past */}
                <section>
                  <p className="font-display text-sm font-bold" style={{ color: C.basalt }}>Completed</p>
                  <div className="mt-2 space-y-2">
                    {COMPLETED.map((o) => (
                      <div key={o.title} className="flex items-center justify-between gap-2 rounded-xl border p-3" style={{ backgroundColor: C.card, borderColor: C.line }}>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold" style={{ color: C.basalt }}>{o.title}</p>
                          <p className="text-xs" style={{ color: C.mutedText }}>{fmtDate(o.date)} · {o.hours}h</p>
                        </div>
                        <span className="shrink-0 rounded-full px-2.5 py-1 text-[11px] font-bold" style={{ backgroundColor: "#E4EFE7", color: C.pineDeep }}>
                          Completed
                        </span>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            )}

            {tab === "profile" && (
              <div className="mt-4 space-y-5">
                <section className="rounded-2xl border p-4" style={{ backgroundColor: C.basalt, borderColor: C.basalt }}>
                  <p className="font-display flex items-center gap-2 text-base font-bold text-white">
                    <SlidersHorizontal size={16} /> Tune your matches
                  </p>
                  <p className="mt-1 text-sm" style={{ color: "#B9C8BF" }}>
                    Pick what you care about and what you're good at. Your Discover feed re-sorts the second you change anything.
                  </p>
                </section>

                {/* Causes */}
                <section className="rounded-2xl border p-4" style={{ backgroundColor: C.card, borderColor: C.line }}>
                  <p className="font-display flex items-center gap-1.5 text-sm font-bold" style={{ color: C.basalt }}>
                    <Star size={15} /> Causes you care about
                  </p>
                  <p className="mt-0.5 text-xs" style={{ color: C.mutedText }}>The biggest factor in your match score.</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {Object.keys(CAUSES).map((c) => {
                      const on = profile.interests.includes(c);
                      const Ic = CAUSES[c].icon;
                      return (
                        <button
                          key={c}
                          type="button"
                          aria-pressed={on}
                          onClick={() => setProfile((p) => ({
                            ...p,
                            interests: on ? p.interests.filter((x) => x !== c) : [...p.interests, c],
                          }))}
                          className="inline-flex items-center gap-1.5 rounded-full border px-3 py-2 text-xs font-semibold"
                          style={on
                            ? { backgroundColor: CAUSES[c].color, borderColor: CAUSES[c].color, color: "#fff" }
                            : { backgroundColor: "#fff", borderColor: C.line, color: C.ink }}
                        >
                          <Ic size={13} strokeWidth={2.4} />
                          {c}
                          {on && <Check size={13} strokeWidth={3} />}
                        </button>
                      );
                    })}
                  </div>
                </section>

                {/* Skills */}
                <section className="rounded-2xl border p-4" style={{ backgroundColor: C.card, borderColor: C.line }}>
                  <p className="font-display text-sm font-bold" style={{ color: C.basalt }}>Skills you can bring</p>
                  <p className="mt-0.5 text-xs" style={{ color: C.mutedText }}>Opportunities that need these get a boost.</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {ALL_SKILLS.map((k) => {
                      const on = profile.skills.includes(k);
                      return (
                        <button
                          key={k}
                          type="button"
                          aria-pressed={on}
                          onClick={() => setProfile((p) => ({
                            ...p,
                            skills: on ? p.skills.filter((x) => x !== k) : [...p.skills, k],
                          }))}
                          className="rounded-full border px-3 py-2 text-xs font-semibold"
                          style={on
                            ? { backgroundColor: C.pine, borderColor: C.pine, color: "#fff" }
                            : { backgroundColor: "#fff", borderColor: C.line, color: C.ink }}
                        >
                          {k}
                        </button>
                      );
                    })}
                  </div>
                </section>

                {/* Home town */}
                <section className="rounded-2xl border p-4" style={{ backgroundColor: C.card, borderColor: C.line }}>
                  <p className="font-display flex items-center gap-1.5 text-sm font-bold" style={{ color: C.basalt }}>
                    <MapPinned size={15} /> Your base
                  </p>
                  <p className="mt-0.5 text-xs" style={{ color: C.mutedText }}>Days on your doorstep score a little higher.</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {HOME_TOWNS.map((t) => {
                      const on = profile.homeTown === t;
                      return (
                        <button
                          key={t}
                          type="button"
                          aria-pressed={on}
                          onClick={() => setProfile((p) => ({ ...p, homeTown: on ? null : t }))}
                          className="rounded-full border px-3 py-2 text-xs font-semibold"
                          style={on
                            ? { backgroundColor: C.gorse, borderColor: C.gorse, color: C.basalt }
                            : { backgroundColor: "#fff", borderColor: C.line, color: C.ink }}
                        >
                          {t}
                        </button>
                      );
                    })}
                  </div>
                </section>

                {/* Live preview */}
                <section className="rounded-2xl border p-4" style={{ backgroundColor: C.card, borderColor: C.line }}>
                  <div className="flex items-center justify-between">
                    <p className="font-display text-sm font-bold" style={{ color: C.basalt }}>Your top matches right now</p>
                    <button
                      type="button"
                      onClick={() => { setTab("discover"); setSortBy("match"); }}
                      className="text-xs font-bold"
                      style={{ color: C.pine }}
                    >
                      See all →
                    </button>
                  </div>
                  {profile.interests.length === 0 && profile.skills.length === 0 ? (
                    <p className="mt-3 rounded-xl border border-dashed p-4 text-sm" style={{ borderColor: C.line, color: C.mutedText }}>
                      Pick a cause or two above and your best matches appear here instantly.
                    </p>
                  ) : (
                    <div className="mt-3 space-y-2">
                      {opps
                        .filter((o) => o.status === "open")
                        .map((o) => ({ o, m: matchScore(o, profile) }))
                        .sort((a, b) => b.m.score - a.m.score)
                        .slice(0, 3)
                        .map(({ o, m }) => (
                          <button
                            key={o.id}
                            type="button"
                            onClick={() => setOpenId(o.id)}
                            className="flex w-full items-center gap-3 rounded-xl border p-3 text-left"
                            style={{ borderColor: C.line }}
                          >
                            <MatchChip score={m.score} />
                            <span className="min-w-0 flex-1">
                              <span className="block truncate text-sm font-semibold" style={{ color: C.basalt }}>{o.title}</span>
                              <span className="block truncate text-xs" style={{ color: C.mutedText }}>
                                {m.reasons.length ? m.reasons[0].charAt(0).toUpperCase() + m.reasons[0].slice(1) : `${o.charity} · ${o.town}`}
                              </span>
                            </span>
                            <CausePill cause={o.cause} small />
                          </button>
                        ))}
                    </div>
                  )}
                </section>
              </div>
            )}
          </>
        )}

        {view === "charity" && (
          /* ---------------------------- Charity view --------------------------- */
          <div className="space-y-5">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide" style={{ color: C.mutedText }}>
                  <Building2 size={14} /> Organiser portal
                </p>
                <select
                  value={myCharity}
                  onChange={(e) => setMyCharity(e.target.value)}
                  aria-label="Switch charity"
                  className="font-display mt-1 rounded-xl border-0 bg-transparent p-0 text-xl font-bold sm:text-2xl"
                  style={{ color: C.basalt }}
                >
                  {charities.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <button
                type="button"
                onClick={startNew}
                className="inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold"
                style={{ backgroundColor: C.gorse, color: C.basalt }}
              >
                <Plus size={14} strokeWidth={3} /> Post opportunity
              </button>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <Stat label="Live listings" value={myOpen.length} sub={myOpps.length - myOpen.length > 0 ? `${myOpps.length - myOpen.length} closed` : "All open"} />
              <Stat label="Places filled" value={`${totalFilled}/${totalPlaces || 0}`} sub="Across live listings" />
              <Stat label="Fill rate" value={`${totalPlaces ? Math.round((totalFilled / totalPlaces) * 100) : 0}%`}>
                <div className="mt-2"><Bar pct={totalPlaces ? (totalFilled / totalPlaces) * 100 : 0} color={C.gorse} /></div>
              </Stat>
            </div>

            <section>
              <p className="font-display text-sm font-bold" style={{ color: C.basalt }}>Your listings</p>
              {myOpps.length === 0 ? (
                <div className="mt-2 rounded-2xl border border-dashed p-8 text-center" style={{ borderColor: C.line }}>
                  <p className="font-display text-lg font-bold" style={{ color: C.basalt }}>No listings yet</p>
                  <p className="mt-1 text-sm" style={{ color: C.mutedText }}>
                    Post your first opportunity and it goes live for volunteers straight away.
                  </p>
                </div>
              ) : (
                <div className="mt-2 space-y-2.5">
                  {myOpps.map((o) => {
                    const f = filled(o);
                    const closed = o.status === "closed";
                    return (
                      <button
                        key={o.id}
                        type="button"
                        onClick={() => setManageId(o.id)}
                        className="cw-card w-full rounded-2xl border p-4 text-left"
                        style={{ backgroundColor: C.card, borderColor: C.line, opacity: closed ? 0.65 : 1 }}
                      >
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <div className="min-w-0">
                            <p className="font-display truncate text-base font-bold" style={{ color: C.basalt }}>{o.title}</p>
                            <p className="mt-0.5 text-xs" style={{ color: C.mutedText }}>
                              {fmtDate(o.date)} · {o.hours}h · {o.town}
                            </p>
                          </div>
                          <span
                            className="shrink-0 rounded-full px-2.5 py-1 text-[11px] font-bold"
                            style={closed
                              ? { backgroundColor: "#EDF1EC", color: C.mutedText }
                              : f >= o.spots
                                ? { backgroundColor: "#F7EDDD", color: C.gorseDeep }
                                : { backgroundColor: "#E4EFE7", color: C.pineDeep }}
                          >
                            {closed ? "Closed" : f >= o.spots ? "Fully booked" : "Open"}
                          </span>
                        </div>
                        <div className="mt-3">
                          <div className="mb-1 flex justify-between text-xs">
                            <span className="inline-flex items-center gap-1" style={{ color: C.ink }}>
                              <Users size={13} /> {f} of {o.spots} places filled
                            </span>
                            <span style={{ color: C.mutedText }}>{Math.round((f / o.spots) * 100)}%</span>
                          </div>
                          <Bar pct={(f / o.spots) * 100} color={f / o.spots > 0.8 ? C.gorse : C.pine} h={6} />
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </section>

            <p className="rounded-xl border border-dashed p-3 text-xs" style={{ borderColor: C.line, color: C.mutedText }}>
              Tip for the demo: post a listing here, flip to the Employee view and register for it, then come back and watch the signup appear.
            </p>
          </div>
        )}

        {view === "hr" && (
          /* ------------------------------ HR view ----------------------------- */
          <div className="space-y-5">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="font-display text-xl font-bold sm:text-2xl" style={{ color: C.basalt }}>
                  CSR utilisation, {HR.company}
                </p>
                <p className="text-sm" style={{ color: C.mutedText }}>2026 year to date · demo data</p>
              </div>
              <button
                type="button"
                onClick={() => ping("Impact report exported (demo)")}
                className="inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold"
                style={{ backgroundColor: C.gorse, color: C.basalt }}
              >
                <Download size={14} /> Export ESG report
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <Stat label="Participation" value={`${Math.round((HR.participated / HR.employees) * 100)}%`} sub={`${HR.participated} of ${HR.employees} employees`} />
              <Stat label="Days used" value={`${HR.daysUsed}`} sub={`of ${HR.daysAllocated} allocated`}>
                <div className="mt-2"><Bar pct={(HR.daysUsed / HR.daysAllocated) * 100} /></div>
              </Stat>
              <Stat label="Hours on the ground" value={HR.hours} sub="Verified volunteer hours" />
              <Stat label="Causes supported" value={Object.keys(CAUSES).length} sub="Across 7 towns" />
            </div>

            <section className="rounded-2xl border p-4" style={{ backgroundColor: C.card, borderColor: C.line }}>
              <p className="font-display flex items-center gap-1.5 text-sm font-bold" style={{ color: C.basalt }}>
                <BarChart3 size={15} /> Uptake by department
              </p>
              <div className="mt-3 space-y-2.5">
                {HR.depts.map((d) => (
                  <div key={d.name}>
                    <div className="mb-1 flex justify-between text-xs">
                      <span className="font-semibold" style={{ color: C.ink }}>{d.name}</span>
                      <span style={{ color: C.mutedText }}>{d.pct}%</span>
                    </div>
                    <Bar pct={d.pct} />
                  </div>
                ))}
              </div>
              <p className="mt-3 text-xs" style={{ color: C.mutedText }}>
                Percentage of each team that has used at least one volunteer day this year.
              </p>
            </section>

            <section className="rounded-2xl border p-4" style={{ backgroundColor: C.card, borderColor: C.line }}>
              <p className="font-display text-sm font-bold" style={{ color: C.basalt }}>Where the days went</p>
              <div className="mt-3 flex h-4 w-full overflow-hidden rounded-full">
                {HR.causeMix.map((c) => (
                  <span key={c.name} style={{ width: `${c.pct}%`, backgroundColor: CAUSES[c.name].color }} title={`${c.name} ${c.pct}%`} />
                ))}
              </div>
              <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5">
                {HR.causeMix.map((c) => (
                  <span key={c.name} className="inline-flex items-center gap-1.5 text-xs" style={{ color: C.ink }}>
                    <span className="inline-block h-2.5 w-2.5 rounded-sm" style={{ backgroundColor: CAUSES[c.name].color }} />
                    {c.name} · {c.pct}%
                  </span>
                ))}
              </div>
            </section>

            <section className="rounded-2xl border p-4" style={{ backgroundColor: C.card, borderColor: C.line }}>
              <p className="font-display text-sm font-bold" style={{ color: C.basalt }}>Upcoming events and fill rate</p>
              <div className="mt-3 space-y-2.5">
                {opps.filter((o) => o.status === "open").slice(0, 6).map((o) => {
                  const taken = o.taken + (registered.has(o.id) ? 1 : 0);
                  return (
                    <div key={o.id}>
                      <div className="mb-1 flex justify-between gap-2 text-xs">
                        <span className="truncate font-semibold" style={{ color: C.ink }}>{o.title}</span>
                        <span className="shrink-0" style={{ color: C.mutedText }}>{taken}/{o.spots} · {fmtDate(o.date)}</span>
                      </div>
                      <Bar pct={(taken / o.spots) * 100} color={taken / o.spots > 0.8 ? C.gorse : C.pine} h={6} />
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        )}

        <p className="mt-10 text-center text-[11px]" style={{ color: "#93A29A" }}>
          Causeway · rebuilt from the 2024 ESV dissertation · all data is demo data
        </p>
      </main>

      {/* Employee detail modal */}
      {open && (() => {
        const isReg = registered.has(open.id);
        const left = open.spots - open.taken - (isReg ? 1 : 0);
        const full = left <= 0 && !isReg;
        const { score, reasons } = matchScore(open, profile);
        return (
          <div
            className="fixed inset-0 z-40 flex items-end justify-center sm:items-center sm:p-4"
            style={{ backgroundColor: "rgba(28,39,36,.45)" }}
            onClick={() => setOpenId(null)}
            role="dialog"
            aria-modal="true"
            aria-label={open.title}
          >
            <div
              className="max-h-[88vh] w-full overflow-y-auto rounded-t-3xl p-5 sm:max-w-lg sm:rounded-3xl"
              style={{ backgroundColor: "#fff" }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-3">
                <CausePill cause={open.cause} />
                <button type="button" onClick={() => setOpenId(null)} aria-label="Close details" className="rounded-full p-1.5" style={{ backgroundColor: C.sage }}>
                  <X size={16} style={{ color: C.ink }} />
                </button>
              </div>
              <h2 className="font-display mt-2.5 text-xl font-bold leading-snug" style={{ color: C.basalt }}>{open.title}</h2>
              <p className="text-sm font-medium" style={{ color: C.mutedText }}>{open.charity}</p>

              <div className="mt-3 flex items-center justify-between rounded-xl p-3" style={{ backgroundColor: C.sage }}>
                <MatchChip score={score} />
                <span className="text-xs" style={{ color: C.mutedText }}>
                  Counts {open.hours}h toward your volunteer leave
                </span>
              </div>
              {reasons.length > 0 && (
                <p className="mt-2 text-xs leading-relaxed" style={{ color: C.pineDeep }}>
                  <Sparkles size={12} className="mr-1 inline" />
                  Strong match because {reasons.join(", and ")}.
                </p>
              )}

              <p className="mt-3.5 text-sm leading-relaxed">{open.desc}</p>

              <p className="font-display mt-4 text-sm font-bold" style={{ color: C.basalt }}>What you'll do</p>
              <ul className="mt-1.5 space-y-1.5">
                {open.tasks.map((t) => (
                  <li key={t} className="flex items-start gap-2 text-sm">
                    <Check size={15} strokeWidth={3} className="mt-0.5 shrink-0" style={{ color: C.pine }} />
                    {t}
                  </li>
                ))}
              </ul>

              <div className="mt-4 space-y-2 rounded-xl border p-3 text-sm" style={{ borderColor: C.line }}>
                <p className="flex items-center gap-2"><Calendar size={15} style={{ color: C.pine }} /> {fmtDate(open.date)} · {open.hours} hours</p>
                <p className="flex items-start gap-2 font-semibold" style={{ color: C.basalt }}>
                  <MapPin size={15} className="mt-0.5 shrink-0" style={{ color: C.pine }} /> {open.address}
                </p>
                <p className="flex items-center gap-2"><Users size={15} style={{ color: C.pine }} /> {Math.max(0, left)} of {open.spots} places left</p>
              </div>

              <button
                type="button"
                disabled={full}
                onClick={() => toggle(open)}
                className="mt-4 w-full rounded-xl py-3 text-sm font-bold"
                style={
                  full
                    ? { backgroundColor: "#EDF1EC", color: C.mutedText }
                    : isReg
                      ? { backgroundColor: "#F8E9E3", color: "#9A3B22" }
                      : { backgroundColor: C.gorse, color: C.basalt }
                }
              >
                {full ? "Fully booked" : isReg ? "Cancel registration" : "Register for this day"}
              </button>
            </div>
          </div>
        );
      })()}

      {/* Charity manage sheet */}
      {managed && (() => {
        const f = filled(managed);
        const closed = managed.status === "closed";
        const people = attendeesFor(managed, registered.has(managed.id));
        return (
          <div
            className="fixed inset-0 z-40 flex items-end justify-center sm:items-center sm:p-4"
            style={{ backgroundColor: "rgba(28,39,36,.45)" }}
            onClick={() => setManageId(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`Manage ${managed.title}`}
          >
            <div
              className="max-h-[88vh] w-full overflow-y-auto rounded-t-3xl p-5 sm:max-w-lg sm:rounded-3xl"
              style={{ backgroundColor: "#fff" }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-3">
                <CausePill cause={managed.cause} />
                <button type="button" onClick={() => setManageId(null)} aria-label="Close" className="rounded-full p-1.5" style={{ backgroundColor: C.sage }}>
                  <X size={16} style={{ color: C.ink }} />
                </button>
              </div>
              <h2 className="font-display mt-2.5 text-xl font-bold leading-snug" style={{ color: C.basalt }}>{managed.title}</h2>
              <p className="text-sm" style={{ color: C.mutedText }}>
                {fmtDate(managed.date)} · {managed.hours}h · {managed.address}
              </p>

              <div className="mt-3">
                <div className="mb-1 flex justify-between text-xs">
                  <span className="font-semibold" style={{ color: C.ink }}>{f} of {managed.spots} places filled</span>
                  <span style={{ color: C.mutedText }}>{Math.round((f / managed.spots) * 100)}%</span>
                </div>
                <Bar pct={(f / managed.spots) * 100} color={C.gorse} />
              </div>

              <p className="font-display mt-4 text-sm font-bold" style={{ color: C.basalt }}>Signed up volunteers</p>
              {people.length === 0 ? (
                <p className="mt-1.5 rounded-xl border border-dashed p-3 text-sm" style={{ borderColor: C.line, color: C.mutedText }}>
                  No signups yet. New listings usually start filling once they appear in volunteers' matches.
                </p>
              ) : (
                <ul className="mt-1.5 space-y-1.5">
                  {people.map((p, i) => (
                    <li key={i} className="flex items-center justify-between gap-2 rounded-xl px-3 py-2 text-sm" style={{ backgroundColor: p.you ? "#FBF3DF" : C.sage }}>
                      <span className="font-semibold" style={{ color: C.basalt }}>{p.name}{p.you ? " · just now" : ""}</span>
                      <span className="text-xs" style={{ color: C.mutedText }}>{p.firm}</span>
                    </li>
                  ))}
                </ul>
              )}

              <div className="mt-4 flex gap-2">
                <button
                  type="button"
                  onClick={() => startEdit(managed)}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border py-2.5 text-sm font-bold"
                  style={{ borderColor: C.line, color: C.ink }}
                >
                  <Pencil size={14} /> Edit listing
                </button>
                <button
                  type="button"
                  onClick={() => { setStatus(managed.id, closed ? "open" : "closed"); setManageId(null); }}
                  className="flex-1 rounded-xl py-2.5 text-sm font-bold"
                  style={closed
                    ? { backgroundColor: C.gorse, color: C.basalt }
                    : { backgroundColor: "#F8E9E3", color: "#9A3B22" }}
                >
                  {closed ? "Reopen listing" : "Close to signups"}
                </button>
              </div>
            </div>
          </div>
        );
      })()}

      {/* Charity create / edit sheet */}
      {draft && (
        <div
          className="fixed inset-0 z-40 flex items-end justify-center sm:items-center sm:p-4"
          style={{ backgroundColor: "rgba(28,39,36,.45)" }}
          onClick={() => setDraft(null)}
          role="dialog"
          aria-modal="true"
          aria-label={draft.mode === "new" ? "Post a new opportunity" : "Edit listing"}
        >
          <div
            className="max-h-[92vh] w-full overflow-y-auto rounded-t-3xl p-5 sm:max-w-lg sm:rounded-3xl"
            style={{ backgroundColor: "#fff" }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <h2 className="font-display text-xl font-bold" style={{ color: C.basalt }}>
                {draft.mode === "new" ? "Post an opportunity" : "Edit listing"}
              </h2>
              <button type="button" onClick={() => setDraft(null)} aria-label="Close form" className="rounded-full p-1.5" style={{ backgroundColor: C.sage }}>
                <X size={16} style={{ color: C.ink }} />
              </button>
            </div>
            <p className="mt-0.5 text-xs" style={{ color: C.mutedText }}>
              Posting as {myCharity}. {draft.mode === "new" ? "Goes live to volunteers the moment you publish." : ""}
            </p>

            <div className="mt-4 space-y-3">
              <Field label="Title">
                <input className={inputClass} style={inputStyle} value={draft.data.title}
                  onChange={(e) => setD("title", e.target.value)} placeholder="e.g. Riverside litter pick" />
              </Field>
              <div className="grid grid-cols-2 gap-3">
                <Field label="Cause">
                  <select className={inputClass} style={inputStyle} value={draft.data.cause}
                    onChange={(e) => setD("cause", e.target.value)}>
                    {Object.keys(CAUSES).map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </Field>
                <Field label="Date">
                  <input type="date" className={inputClass} style={inputStyle} value={draft.data.date}
                    onChange={(e) => setD("date", e.target.value)} />
                </Field>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <Field label="Hours">
                  <input type="number" min="1" max="8" className={inputClass} style={inputStyle} value={draft.data.hours}
                    onChange={(e) => setD("hours", e.target.value)} />
                </Field>
                <Field label="Places">
                  <input type="number" min="1" className={inputClass} style={inputStyle} value={draft.data.spots}
                    onChange={(e) => setD("spots", e.target.value)} />
                </Field>
              </div>
              <Field label="Town">
                <input className={inputClass} style={inputStyle} value={draft.data.town}
                  onChange={(e) => setD("town", e.target.value)} placeholder="e.g. Banbridge" />
              </Field>
              <Field label="Full address">
                <input className={inputClass} style={inputStyle} value={draft.data.address}
                  onChange={(e) => setD("address", e.target.value)} placeholder="Volunteers see this exactly as written" />
              </Field>
              <Field label="Description">
                <textarea rows={3} className={inputClass} style={inputStyle} value={draft.data.desc}
                  onChange={(e) => setD("desc", e.target.value)} placeholder="What the day involves and why it matters" />
              </Field>
              <Field label="What volunteers will do (one per line)">
                <textarea rows={3} className={inputClass} style={inputStyle} value={draft.data.tasksText}
                  onChange={(e) => setD("tasksText", e.target.value)} placeholder={"Litter pick the riverbank\nSort waste for recycling"} />
              </Field>
            </div>

            {draftErr && (
              <p className="mt-3 rounded-xl px-3 py-2 text-xs font-semibold" style={{ backgroundColor: "#F8E9E3", color: "#9A3B22" }}>
                {draftErr}
              </p>
            )}

            <button
              type="button"
              onClick={publish}
              className="mt-4 w-full rounded-xl py-3 text-sm font-bold"
              style={{ backgroundColor: C.gorse, color: C.basalt }}
            >
              {draft.mode === "new" ? "Publish opportunity" : "Save changes"}
            </button>
          </div>
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-5 left-1/2 z-50 w-max max-w-[90vw] -translate-x-1/2 rounded-full px-4 py-2.5 text-center text-sm font-semibold shadow-lg" style={{ backgroundColor: C.basalt, color: "#fff" }} role="status">
          {toast}
        </div>
      )}
    </div>
  );
}
