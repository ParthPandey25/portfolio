"use client";

import React from "react";
import Image from "next/image";
import { FileDown, Mail, BookOpen, ShieldCheck, ArrowUpRight } from "lucide-react";
import { GithubIcon, LinkedinIcon, TryhackmeIcon } from "./SocialIcons";

export default function TerminalHero() {
  return (
    <div className="w-full max-w-6xl mx-auto px-4 pt-6 pb-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left: Executive Summary & Direct CTAs */}
        <div className="lg:col-span-7 space-y-5">
          {/* Status Pill */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-xs font-mono">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Available Immediately · SOC Analyst &amp; VAPT Roles
          </div>

          {/* Name & Target Role */}
          <div className="space-y-2">
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-50">
              Parth <span className="gradient-text">Pandey</span>
            </h1>
            <p className="text-base sm:text-lg font-mono font-semibold text-cyan-400">
              SOC Analyst | VAPT | Network &amp; Cloud Security
            </p>
          </div>

          {/* 2-Line Value Proposition */}
          <p className="text-slate-300 text-base leading-relaxed max-w-2xl">
            B.Tech CSE graduate (CGPA 8.3, GATE 2026) building detection pipelines in{" "}
            <span className="text-slate-100 font-medium">Splunk SIEM</span>, multi-zone enterprise firewalls, and{" "}
            <span className="text-slate-100 font-medium">OWASP-hardened applications</span>. Ranked{" "}
            <span className="text-emerald-400 font-semibold">Top 1% on TryHackMe</span> with hands-on labs across Zscaler, Palo Alto, Fortinet, and AWS.
          </p>

          {/* Direct Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="/Parth_Pandey_Resume.pdf"
              download="Parth_Pandey_Resume.pdf"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-sm transition-colors shadow-[0_0_20px_rgba(16,185,129,0.25)]"
            >
              <FileDown size={16} />
              Resume (PDF)
            </a>
            <a
              href="https://github.com/ParthPandey25"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0d131f] hover:bg-slate-800 border border-slate-700/80 hover:border-slate-500 text-slate-200 font-medium text-sm transition-colors"
            >
              <GithubIcon size={15} />
              GitHub
            </a>
            <a
              href="https://linkedin.com/in/parth-pandey-045709258"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0d131f] hover:bg-slate-800 border border-slate-700/80 hover:border-cyan-500/50 text-slate-200 font-medium text-sm transition-colors"
            >
              <LinkedinIcon size={15} />
              LinkedIn
            </a>
            <a
              href="https://tryhackme.com/p/parthrspandey25"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0d131f] hover:bg-slate-800 border border-slate-700/80 hover:border-rose-500/50 text-slate-200 font-medium text-sm transition-colors"
            >
              <TryhackmeIcon size={15} />
              TryHackMe
            </a>
            <a
              href="https://parthpandey25.github.io/parthpandey-cyberlab/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0d131f] hover:bg-slate-800 border border-slate-700/80 hover:border-cyan-500/50 text-cyan-300 font-medium text-sm transition-colors"
            >
              <BookOpen size={15} />
              CyberLab
              <ArrowUpRight size={13} />
            </a>
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-400 font-mono pt-1">
            <Mail size={13} className="text-emerald-400" />
            <a href="mailto:parthrspandey25@gmail.com" className="hover:text-emerald-400 transition-colors">
              parthrspandey25@gmail.com
            </a>
            <span className="text-slate-600">·</span>
            <span>India (Open to Relocate &amp; Remote)</span>
          </div>
        </div>

        {/* Right: Scannable Proof-of-Work & Live TryHackMe Card */}
        <div className="lg:col-span-5">
          <div className="glass-card rounded-2xl p-6 space-y-5">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-xl overflow-hidden border border-emerald-500/40 shrink-0 bg-slate-900">
                <Image
                  src="/profile.jpg"
                  alt="Parth Pandey"
                  width={64}
                  height={64}
                  className="object-cover object-top w-full h-full"
                  priority
                />
              </div>
              <div>
                <div className="flex items-center gap-1.5 text-xs font-mono text-emerald-400">
                  <ShieldCheck size={14} />
                  <span>Verified Lab Telemetry</span>
                </div>
                <p className="text-sm font-semibold text-slate-100 mt-0.5">
                  Blue Team &amp; Red Team Highlights
                </p>
                <p className="text-xs text-slate-400">
                  Google Cybersec Pro · CEH v13 &amp; CCNA Trainee
                </p>
              </div>
            </div>

            {/* Key Quantitative Proof */}
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3">
                <p className="text-lg font-bold text-emerald-400 font-mono">18 / 20</p>
                <p className="text-xs text-slate-400 mt-0.5">Attacks Caught (Splunk Lab)</p>
              </div>
              <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3">
                <p className="text-lg font-bold text-cyan-400 font-mono">100k+ PPS</p>
                <p className="text-xs text-slate-400 mt-0.5">C++17 Packet Analyzer</p>
              </div>
              <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3">
                <p className="text-lg font-bold text-amber-400 font-mono">7 / 7</p>
                <p className="text-xs text-slate-400 mt-0.5">OWASP Exploits Tested</p>
              </div>
              <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3">
                <p className="text-lg font-bold text-indigo-400 font-mono">10 / 10</p>
                <p className="text-xs text-slate-400 mt-0.5">Attack Scenarios Blocked (ASA)</p>
              </div>
            </div>

            {/* TryHackMe Standing Card (Reliable, Zero Broken Image) */}
            <a
              href="https://tryhackme.com/p/parthrspandey25"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-3 rounded-xl bg-slate-950/80 border border-rose-500/25 hover:border-rose-400/50 p-3.5 transition-colors group"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="p-2 rounded-lg bg-rose-500/10 border border-rose-500/25 text-rose-400 shrink-0">
                  <TryhackmeIcon size={18} />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-slate-100">TryHackMe · Top 1%</span>
                    <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-rose-500/15 text-rose-300 border border-rose-500/30">
                      LEGEND L13
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 font-mono truncate mt-0.5">
                    153 Rooms · 27 Badges · parthrspandey25
                  </p>
                </div>
              </div>
              <ArrowUpRight size={16} className="text-slate-500 group-hover:text-rose-400 shrink-0 transition-colors" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
