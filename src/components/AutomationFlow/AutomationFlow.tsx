"use client";

import { useEffect, useRef, useState } from "react";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./AutomationFlow.css";

const geistSans = Geist({ subsets: ["latin"], weight: ["400", "500", "600"] });
const geistMono = Geist_Mono({ subsets: ["latin"], weight: ["400", "500", "600"] });
const instrumentSerif = Instrument_Serif({ subsets: ["latin"], weight: ["400"] });

export default function AutomationFlow() {
  const [dark, setDark] = useState(false);
  const initialized = useRef(false);

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;

    const T = [
      {
        label: "User signs up",
        color: "#5b5bf6",
        name: "John Davis",
        email: "john@acme.io",
        e: [
          "Welcome! Here's how to get started",
          "Have you tried this yet?",
          "Check out these advanced workflows",
        ],
        wait: "3 days",
        wl: "Wait 3 days",
      },
      {
        label: "Trial started",
        color: "#0891b2",
        name: "Sara Reyes",
        email: "sara@loop.so",
        e: [
          "Your trial is live — start here",
          "3 days in — how's it going?",
          "Save 20% by upgrading today",
        ],
        wait: "3 days",
        wl: "Wait 3 days",
      },
      {
        label: "Went inactive",
        color: "#d97706",
        name: "Mike Kim",
        email: "mike@wren.co",
        e: [
          "We noticed you've been away",
          "Here's what you missed",
          "A gift to help you restart",
        ],
        wait: "7 days",
        wl: "Wait 7 days",
      },
      {
        label: "Plan upgraded",
        color: "#db2777",
        name: "Amy Liu",
        email: "amy@flux.dev",
        e: [
          "Welcome to Pro — start here",
          "Have you unlocked this yet?",
          "Tips for power users",
        ],
        wait: "5 days",
        wl: "Wait 5 days",
      },
      {
        label: "Feature unused",
        color: "#16a34a",
        name: "Tim Nash",
        email: "tim@nova.io",
        e: [
          "You haven't set up Automations yet",
          "Most teams do this in week 1",
          "A quick video on Automations",
        ],
        wait: "4 days",
        wl: "Wait 4 days",
      },
    ];

    let ti = 0;
    const sleep = (ms: number) =>
      new Promise<void>((r) => setTimeout(r, ms));
    const $ = (id: string) => document.getElementById(id);

    function animateEntry() {
      const card = $("ctcard");
      if (!card) return;
      
      card.style.transition = "none";
      card.style.transform = "translateY(-40px) scale(0.9)";
      card.style.opacity = "0";
      card.offsetHeight;
      
      requestAnimationFrame(() => {
        card.style.transition = "transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.3s ease-out";
        card.style.transform = "translateY(20px) scale(1)";
        card.style.opacity = "1";
        
        setTimeout(() => {
          card.style.transition = "transform 0.35s ease-in, opacity 0.25s ease-in 0.05s";
          card.style.transform = "translateY(100px) scale(0.5)";
          card.style.opacity = "0";
        }, 450);
      });
    }

    function activate(i: number, t: (typeof T)[0], waitTime: string) {
      const el = $("s" + i)!;
      el.classList.remove("done");
      el.classList.add("active");
      
      const wh = $("wh" + i);
      const wt = $("wt" + i);
      if (wh) wh.textContent = "WAIT FOR";
      if (wt) wt.textContent = waitTime;
    }

    function done(i: number) {
      const el = $("s" + i);
      if (el) {
        el.classList.remove("active");
        el.classList.add("done");
      }
    }

    function reset(t?: (typeof T)[0]) {
      [0, 1, 2, 3].forEach((i) => {
        const el = $("s" + i);
        if (el) el.classList.remove("active", "done");
        const cf = $("cf" + i);
        const cn = $("cn" + i);
        if (cf) {
          cf.style.transition = "none";
          cf.style.transform = "scaleY(0)";
          cf.classList.remove("full");
        }
        if (cn) cn.classList.remove("active", "done");
        if (t) {
          const ef = $("ef" + i);
          const es = $("es" + i);
          const ed = $("ed" + i);
          if (ef) ef.textContent = `${t.name} <${t.email}>`;
          if (es && t.e[i]) es.textContent = t.e[i];
          if (ed) ed.textContent = t.name.charAt(0);
        }
      });
    }

    async function fillCline(id: string, ms: number = 300) {
      const el = $(id);
      if (!el) return;
      el.style.transition = `transform ${ms}ms cubic-bezier(0.4, 0, 0.2, 1)`;
      el.style.transform = "scaleY(1)";
      await sleep(ms);
      el.classList.add("full");
    }

    function cycleLabel(t: (typeof T)[0]) {
      const l = $("tlabel")!;
      l.classList.add("out");
      animateEntry();
      setTimeout(() => {
        l.textContent = t.label;
        const ctav = $("ctav");
        const ctname = $("ctname");
        const ctemail = $("ctemail");
        if (ctav) {
          ctav.style.background = t.color;
          ctav.textContent = t.name.charAt(0);
        }
        if (ctname) ctname.textContent = t.name;
        if (ctemail) ctemail.textContent = t.email;
        l.classList.remove("out");
        l.classList.add("in");
        requestAnimationFrame(() =>
          requestAnimationFrame(() => l.classList.remove("in"))
        );
      }, 500);
    }

    let running = true;
    async function runFlow() {
      while (running) {
        const t = T[ti];
        cycleLabel(t);
        reset(t);
        await sleep(400);
        await fillCline("cf0", 300);
        
        activate(0, t, "0 MINS");
        await sleep(150);
        await sleep(650);
        done(0);
        await sleep(250);
        
        const d1 = parseInt(t.wait.split(" ")[0]) || 0;
        const dur1 = Math.max(300, d1 * 250);
        await fillCline("cf1", 300);
        activate(1, t, t.wait.toUpperCase());
        await sleep(dur1);
        await sleep(650);
        done(1);
        await sleep(250);

        const d2 = 2; 
        await fillCline("cf2", 300);
        activate(2, t, d2 + " DAYS"); 
        await sleep(d2 * 250);
        await sleep(650);
        done(2);
        await sleep(250);
        await fillCline("cf3", 300);
        
        await sleep(1200);
        ti = (ti + 1) % T.length;
      }
    }

    const t1 = setTimeout(runFlow, 500);

    return () => {
      running = false;
      clearTimeout(t1);
    };
  }, []);

  return (
    <div className={`af-body ${dark ? 'dark' : ''}`} style={{
      '--mono': geistMono.style.fontFamily,
      '--sans': geistSans.style.fontFamily,
      '--serif': instrumentSerif.style.fontFamily
    } as React.CSSProperties}>
      <button className="dark-toggle" onClick={() => setDark(!dark)}>
        {dark ? '☀️ LIGHT' : '🌙 DARK'}
      </button>
      <div className="af-container">

        <div className="af-content">
          <h1>Automate all emails from <br /> conversion to retention.</h1>
          <p>Send emails to the right users at the right time,<br /> based on what they did, or did not do.</p>
          <div className="af-btns">
            <button className="btn btn-docs">DOCS</button>
            <button className="btn btn-signup">SIGN UP</button>
          </div>
        </div>

        <div className="af-visual">
          <div className="scene">

            <div className="ct-entry-wrap">
              <div className="ctcard" id="ctcard">
                <div className="ctav" id="ctav">J</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div className="ctname" id="ctname">John Davis</div>
                  <div className="ctemail" id="ctemail">john@acme.io</div>
                </div>
              </div>
            </div>

            <div className="chip">
              <div className="chip-wrap">
                <div className="chip-label" id="tlabel">User signs up</div>
              </div>
            </div>

            <div className="track" id="track">

              <div className="conn" id="cn0">
                <div className="cline">
                  <div className="cline-fill" id="cf0"></div>
                </div>
              </div>

              <div className="step">
                <div className="flow-card card-email" id="s0">
                  <div className="flow-header">
                    <div className="fh-left">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <circle cx="12" cy="12" r="10"/>
                        <path d="M12 6v6l4 2"/>
                      </svg>
                      <span className="fh-label" id="wh0">WAIT FOR</span>
                    </div>
                    <div className="fh-right" id="wt0">0 MINS</div>
                  </div>
                  <div className="flow-inner">
                    <div className="shim"></div>
                    <div className="eh">
                      <div className="edot" id="ed0"></div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div className="esubj" id="es0"></div>
                        <div className="efrom" id="ef0"></div>
                      </div>
                      <svg className="eck" width="20" height="20" viewBox="0 0 20 20" fill="none">
                        <circle cx="10" cy="10" r="10" fill="rgba(22,163,74,.12)" />
                        <path d="M6 10L9 13L15 7" stroke="#16a34a" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>

              <div className="conn" id="cn1">
                <div className="cline">
                  <div className="cline-fill" id="cf1"></div>
                </div>
              </div>

              <div className="step">
                <div className="flow-card card-email" id="s1">
                  <div className="flow-header">
                    <div className="fh-left">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <circle cx="12" cy="12" r="10"/>
                        <path d="M12 6v6l4 2"/>
                      </svg>
                      <span className="fh-label" id="wh1">WAIT FOR</span>
                    </div>
                    <div className="fh-right" id="wt1">3 DAYS</div>
                  </div>
                  <div className="flow-inner">
                    <div className="shim"></div>
                    <div className="eh">
                      <div className="edot" id="ed1"></div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div className="esubj" id="es1"></div>
                        <div className="efrom" id="ef1"></div>
                      </div>
                      <svg className="eck" width="20" height="20" viewBox="0 0 20 20" fill="none">
                        <circle cx="10" cy="10" r="10" fill="rgba(22,163,74,.12)" />
                        <path d="M6 10L9 13L15 7" stroke="#16a34a" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>

              <div className="conn" id="cn2">
                <div className="cline">
                  <div className="cline-fill" id="cf2"></div>
                </div>
              </div>

              <div className="step">
                <div className="flow-card card-email" id="s2">
                  <div className="flow-header">
                    <div className="fh-left">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <circle cx="12" cy="12" r="10"/>
                        <path d="M12 6v6l4 2"/>
                      </svg>
                      <span className="fh-label" id="wh2">WAIT FOR</span>
                    </div>
                    <div className="fh-right" id="wt2">2 DAYS</div>
                  </div>
                  <div className="flow-inner">
                    <div className="shim"></div>
                    <div className="eh">
                      <div className="edot" id="ed2"></div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div className="esubj" id="es2"></div>
                        <div className="efrom" id="ef2"></div>
                      </div>
                      <svg className="eck" width="20" height="20" viewBox="0 0 20 20" fill="none">
                        <circle cx="10" cy="10" r="10" fill="rgba(22,163,74,.12)" />
                        <path d="M6 10L9 13L15 7" stroke="#16a34a" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>

              <div className="conn" id="cn3">
                <div className="cline" style={{ height: "48px" }}>
                  <div className="cline-fill" id="cf3"></div>
                </div>
              </div>

              <div className="chip chip-final">
                <div className="chip-wrap">
                  <div className="chip-label">Automation Ends</div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
