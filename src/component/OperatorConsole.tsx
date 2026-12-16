import { useMemo, useState } from "react";
import projects, { type PortfolioProject } from "./Projects";

type Screen = "OPERATIONS" | "PROFILE" | "LOADOUT" | "UPLINK";
const screens: Screen[] = ["OPERATIONS", "PROFILE", "LOADOUT", "UPLINK"];
const modules = ["React", "Next.js", "TypeScript", "React Native", "Node.js", "WebSockets"];
const career = [
  ["LEVEL 04", "Software Developer (Frontend)", "Chef4Me", "Nov 2024 – Oct 2026", "Built responsive customer, chef, rider and business workflows for quotations, bookings, invoicing and checkout. Integrated Paystack, Stripe, authentication and backend APIs across role-specific journeys. Developed reusable Learning Hub dashboards, WebSocket support chat and SSE messaging; collaborated with design, backend and QA while improving loading through code splitting."],
  ["LEVEL 03", "Frontend Developer", "Reposebay HR", "Apr 2024 – Jul 2024", "Built React and TypeScript dashboards for payroll, attendance and employee records. Integrated tax and pension APIs with reusable components, input validation, error handling and reliable administrative workflows."],
  ["LEVEL 02", "Frontend Team Lead", "Qrate Art", "May 2023 – May 2024", "Led frontend delivery for marketplace and administration dashboards, coordinated planning and code reviews, and mentored three developers. Established reusable component and state-management patterns, contributing to a reported 20% bundle-size reduction while delivering exhibition, auction and community interfaces."],
  ["LEVEL 01", "Frontend Developer", "Kev Solutions and Technology", "Jun 2022 – May 2023", "Developed responsive React interfaces for education, fintech and e-commerce products. Integrated REST APIs and Redux state management while collaborating with design and backend teams to resolve frontend issues and incorporate feedback."],
];

export default function OperatorConsole() {
  const [screen, setScreen] = useState<Screen>("OPERATIONS");
  const [module, setModule] = useState<string | null>(null);
  const [mission, setMission] = useState<PortfolioProject | null>(null);
  const [careerEntry, setCareerEntry] = useState<string[] | null>(null);
  const visible = useMemo(() => module ? projects.filter((project) => project.tools.includes(module)) : projects, [module]);
  return <main className="operator-shell">
    <header className="operator-header"><a href="#top" className="operator-logo">P_ABAKADA.OS</a><div className="operator-topnav">{screens.map((item) => <button key={item} aria-label={item} onClick={() => { setScreen(item); setMission(null); }} className={screen === item ? "active" : ""}>{item === "OPERATIONS" ? "OPS" : item === "PROFILE" ? "PRO" : item === "LOADOUT" ? "KIT" : "UPLINK"}</button>)}</div><div className="operator-online"><span>● ONLINE</span></div></header>
    <section className="operator-frame" id="top">
      <nav aria-label="Console screens" className="operator-nav">{screens.map((item, index) => <button key={item} onClick={() => { setScreen(item); setMission(null); }} className={screen === item ? "active" : ""}><small>0{index + 1}</small>{item}</button>)}</nav>
      <div className="operator-status">ACTIVE_SCREEN: {screen} <span>← → NAVIGATE · ENTER SELECT · ESC BACK</span></div>
      <div className="operator-companion" aria-label="Animated operator guide"><div className="companion-antenna" /><div className="companion-head"><i /><i /></div><div className="companion-body" /><small>GUIDE_P-01</small></div>
      {screen === "OPERATIONS" && <section className="operator-screen">
        <div className="screen-title"><small>NETWORK MAP // DEPLOYABLE OPERATIONS</small><h1>MISSION SELECT</h1><p>Select an operation node to inspect its engineering dossier.</p></div>
        <div className="module-strip">{modules.map((item) => <button key={item} onClick={() => setModule(module === item ? null : item)} className={module === item ? "active" : ""}>{item}</button>)}<button onClick={() => setModule(null)}>RESET</button></div>
        <div className="mission-network">{visible.map((project, index) => <button className="operation-node" key={project.id} onClick={() => setMission(project)}><i>0{index + 1}</i><strong>{project.title}</strong><span>{project.category}</span></button>)}</div>
      </section>}
      {screen === "PROFILE" && <section className="operator-screen profile-screen"><div className="screen-title"><small>PLAYER PROFILE // CHARACTER DATA</small><h1>PAUL_ABAKADA</h1><p>Frontend Engineer · Lagos, Nigeria · 4+ years building scalable web applications, business dashboards and product systems.</p></div><div className="profile-grid"><article><small>CLASS</small><b>FRONTEND ENGINEER</b><p>React, TypeScript, Next.js and reusable component architecture.</p></article><article><small>CORE STATS</small><b>INTEGRATION SPECIALIST</b><p>REST APIs, authentication, Paystack, Stripe, role-based access and realtime workflows.</p></article><article><small>CAREER XP</small><b>04 CHAPTERS</b><p>Performance optimisation, code reviews and cross-functional product delivery.</p></article></div><div className="career-xp"><small>CAREER XP // UNLOCKED CHAPTERS</small>{career.map((entry) => { const [level, role, company, period] = entry; return <button type="button" key={company} onClick={() => setCareerEntry(entry)}><b>{level}</b><div><strong>{role}</strong><span>{company} · {period}</span></div><i>VIEW OBJECTIVE ↗</i></button>; })}</div></section>}
      {screen === "LOADOUT" && <section className="operator-screen"><div className="screen-title"><small>EQUIPMENT INVENTORY</small><h1>TECH LOADOUT</h1><p>React · Next.js · TypeScript · JavaScript · React Native · Expo · Tailwind · Material UI · TanStack Query · Redux Toolkit · Zustand · WebSockets · SSE.</p></div><div className="loadout-grid">{modules.map((item, index) => <button key={item} onClick={() => { setModule(item); setScreen("OPERATIONS"); }}><i>MOD_{String(index + 1).padStart(2, "0")}</i><b>{item}</b><span>ACTIVATE MODULE</span></button>)}</div></section>}
      {screen === "UPLINK" && <section className="operator-screen uplink-screen"><div className="screen-title"><small>FINAL MISSION // SECURE CHANNEL</small><h1>INITIATE UPLINK</h1><p>Ready to build the next level? Send a signal to begin.</p></div><a className="uplink-button" href="mailto:hello@abakadapaul.site">CONNECT_OPERATOR@ABAKADAPAUL.SITE</a><a className="uplink-button ghost" href="/Paul_Abakada_CV.pdf" download>DOWNLOAD MISSION LOG</a></section>}
      {mission && <aside className="mission-dossier"><button onClick={() => setMission(null)} aria-label="Close dossier">×</button><small>OPERATION_{String(mission.id).padStart(2, "0")} // DOSSIER</small><h2>{mission.title}</h2><p>{mission.caseStudy?.overview ?? mission.info}</p><div><b>LOADOUT</b> {mission.tools}</div><div><b>OUTCOME</b> {mission.caseStudy?.outcome ?? "Mission complete."}</div>{mission.link !== "#" && <a href={mission.link} target="_blank" rel="noreferrer">LAUNCH OPERATION ↗</a>}</aside>}
      {careerEntry && <aside className="mission-dossier career-modal" role="dialog" aria-modal="true"><button onClick={() => setCareerEntry(null)} aria-label="Close objective">×</button><small>{careerEntry[0]} // CAREER OBJECTIVE</small><h2>{careerEntry[1]}</h2><p>{careerEntry[2]} · {careerEntry[3]}</p><div><b>MISSION OBJECTIVE</b><p>{careerEntry[4]}</p></div><button className="modal-confirm" onClick={() => setCareerEntry(null)}>OBJECTIVE ACKNOWLEDGED</button></aside>}
    </section>
  </main>;
}
