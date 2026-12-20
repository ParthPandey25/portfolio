"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Terminal, Mail, Phone, ChevronRight, ExternalLink, BookOpen } from "lucide-react";
import { GithubIcon, LinkedinIcon, TryhackmeIcon } from "./SocialIcons";

const COMMANDS = [
  {
    cmd: "./whoami.sh",
    output: (
      <div className="space-y-1 text-slate-300 leading-relaxed">
        <p>
          <span className="text-cyan-400">Role:</span> Aspiring Cybersecurity Engineer | Red Teaming &amp; Blue Teaming
        </p>
        <p>
          <span className="text-cyan-400">Focus:</span> SOC Operations · Zero Trust · SIEM (Splunk) · Ethical Hacking · Enterprise Firewalls
        </p>
        <p className="text-slate-400 text-xs mt-2 max-w-lg">
          Driven B.Tech CSE graduate (CGPA 8.3, GATE 355) with 10+ virtual internships across Zscaler, 
          Palo Alto, Fortinet, Google Cloud &amp; AWS. Certified in Google Cybersecurity Professional 
          &amp; Google IT Support, with hands-on training in Cisco CCNA / CompTIA Network+ and EC-Council CEH v13 (Unisoft). 
          Ranked in TryHackMe Top 1% (Level 13 [LEGEND]) with 153 rooms, a 181-day streak, and Diamond League standing. Actively auditing web application security 
          on PortSwigger Web Security Academy, OverTheWire wargames, and Hack The Box.
        </p>
      </div>
    ),
  },
  {
    cmd: "./tryhackme.sh",
    output: (
      <div className="space-y-2">
        <p className="text-xs text-slate-500 mb-2">{"// TryHackMe Profile — parthrspandey25 [LEGEND Level 13]"}</p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="bg-slate-800/60 border border-emerald-500/20 rounded-lg p-2.5 text-center">
            <p className="text-lg font-extrabold text-emerald-400">Top 1%</p>
            <p className="text-[10px] text-slate-500 font-mono">Global (#24,609)</p>
          </div>
          <div className="bg-slate-800/60 border border-cyan-500/20 rounded-lg p-2.5 text-center">
            <p className="text-lg font-extrabold text-cyan-400">153</p>
            <p className="text-[10px] text-slate-500 font-mono">Rooms Solved</p>
          </div>
          <div className="bg-slate-800/60 border border-orange-500/20 rounded-lg p-2.5 text-center">
            <p className="text-lg font-extrabold text-orange-400">🔥 122</p>
            <p className="text-[10px] text-slate-500 font-mono">Day Streak</p>
          </div>
          <div className="bg-slate-800/60 border border-purple-500/20 rounded-lg p-2.5 text-center">
            <p className="text-lg font-extrabold text-purple-400">23</p>
            <p className="text-[10px] text-slate-500 font-mono">Badges (Diamond)</p>
          </div>
        </div>
        <a href="https://tryhackme.com/p/parthrspandey25" target="_blank" rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs text-emerald-400 hover:text-emerald-300 mt-1 font-mono">
          → View Full TryHackMe Profile
        </a>
      </div>
    ),
  },
  {
    cmd: "./contact.sh",
    output: (
      <div className="space-y-1.5">
        <p className="flex items-center gap-2 text-sm">
          <Mail size={13} className="text-emerald-400" />
          <a href="mailto:parthrspandey25@gmail.com" className="text-slate-300 hover:text-emerald-400 transition-colors">
            parthrspandey25@gmail.com
          </a>
        </p>
        <p className="flex items-center gap-2 text-sm">
          <Phone size={13} className="text-emerald-400" />
          <span className="text-slate-300">+91-9755591720</span>
        </p>
        <p className="flex items-center gap-2 text-sm">
          <GithubIcon size={13} className="text-emerald-400" />
          <a href="https://github.com/ParthPandey25" target="_blank" rel="noopener noreferrer" className="text-slate-300 hover:text-emerald-400 transition-colors">
            github.com/ParthPandey25
          </a>
        </p>
        <p className="flex items-center gap-2 text-sm">
          <LinkedinIcon size={13} className="text-emerald-400" />
          <a href="https://linkedin.com/in/parth-pandey-045709258" target="_blank" rel="noopener noreferrer" className="text-slate-300 hover:text-emerald-400 transition-colors">
            linkedin.com/in/parth-pandey-045709258
          </a>
        </p>
        <p className="flex items-center gap-2 text-sm">
          <TryhackmeIcon size={13} className="text-rose-400" />
          <a href="https://tryhackme.com/p/parthrspandey25" target="_blank" rel="noopener noreferrer" className="text-slate-300 hover:text-rose-400 transition-colors">
            tryhackme.com/p/parthrspandey25 <span className="text-xs text-rose-400 font-bold font-mono">[Top 1% | LEGEND]</span>
          </a>
        </p>
        <p className="flex items-center gap-2 text-sm">
          <BookOpen size={13} className="text-cyan-400" />
          <a href="https://parthpandey25.github.io/parthpandey-cyberlab/" target="_blank" rel="noopener noreferrer" className="text-slate-300 hover:text-cyan-400 transition-colors">
            parthpandey25.github.io/parthpandey-cyberlab <span className="text-xs text-cyan-400 font-bold font-mono">[Live Lab Journal ↗]</span>
          </a>
        </p>
      </div>
    ),
  },
  {
    cmd: "./cyberlab.sh",
    output: (
      <div className="space-y-1 text-sm">
        <p><span className="text-cyan-400">Security Blog:</span> <span className="text-slate-200 font-bold">Parth Pandey CyberLab Journal</span></p>
        <p><span className="text-cyan-400">Published Posts:</span> <span className="text-emerald-400 font-bold">12 In-Depth Research Articles</span></p>
        <p><span className="text-cyan-400">Coverage:</span> <span className="text-slate-300">MS17-010, CVE-2014-0759, PrivEsc, Where Security Tools Break</span></p>
        <p className="pt-1">
          <a
            href="https://parthpandey25.github.io/parthpandey-cyberlab/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-emerald-400 hover:text-emerald-300 font-mono font-bold underline"
          >
            Visit Live CyberLab Blog (parthpandey25.github.io/parthpandey-cyberlab/) ↗
          </a>
        </p>
      </div>
    ),
  },
  {
    cmd: "./academics.sh",
    output: (
      <div className="space-y-1 text-sm">
        <p><span className="text-cyan-400">Degree:</span> <span className="text-slate-300">B.Tech CSE — Anjuman College of Engineering &amp; Technology</span></p>
        <p><span className="text-cyan-400">CGPA:</span> <span className="text-emerald-400 font-bold">8.3 / 10</span></p>
        <p><span className="text-cyan-400">GATE Score:</span> <span className="text-emerald-400 font-bold">355</span></p>
        <p><span className="text-cyan-400">Graduation:</span> <span className="text-slate-300">May 2026</span></p>
      </div>
    ),
  },
  {
    cmd: "./status.sh",
    output: (
      <div className="space-y-1 text-sm">
        <p className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse inline-block" />
          <span className="text-emerald-400 font-semibold">ACTIVELY SEEKING:</span>
          <span className="text-slate-300">SOC Analyst / Cybersecurity Engineer / Pen Testing roles</span>
        </p>
        <p><span className="text-cyan-400">Credentials &amp; Training:</span> <span className="text-slate-300">Google Cybersec Pro · Google IT Support · OWASP Top 10 · CEH v13 &amp; Network+ · TryHackMe Top 1% [LEGEND]</span></p>
        <p><span className="text-cyan-400">Current build:</span> <span className="text-slate-300">Home SOC Lab — Splunk SIEM + AWS CloudTrail ingestion</span></p>
        <p><span className="text-cyan-400">Location:</span> <span className="text-slate-300">India (Open to Remote)</span></p>
      </div>
    ),
  },
  {
    cmd: "./tools.sh",
    output: (
      <div className="space-y-1.5 text-xs text-slate-300">
        <p className="text-emerald-400 font-mono font-semibold">{"// Primary Cybersecurity Tool Arsenal"}</p>
        <p><span className="text-red-400 font-semibold">Reconnaissance:</span> Nmap · Amass · Subfinder · theHarvester · Shodan</p>
        <p><span className="text-pink-400 font-semibold">Web Security:</span> Burp Suite · OWASP ZAP · Nikto · Gobuster · SQLmap</p>
        <p><span className="text-purple-400 font-semibold">Network Security:</span> Wireshark · tcpdump · Zeek · Suricata · Snort</p>
        <p><span className="text-cyan-400 font-semibold">Blue Team / SOC:</span> Splunk · Wazuh · Elastic Security · Microsoft Sentinel · Security Onion</p>
        <p><span className="text-amber-400 font-semibold">Digital Forensics:</span> Autopsy · FTK Imager · Volatility · Plaso · Ghidra</p>
      </div>
    ),
  },
];

export default function TerminalHero() {
  const fullName = "Parth Pandey";
  const [typedText, setTypedText] = useState("");
  const [phase, setPhase] = useState("typing"); // typing | idle | executing
  const [activeCmd, setActiveCmd] = useState(null);
  const [executedOutputs, setExecutedOutputs] = useState([]);

  // Type the name character by character
  useEffect(() => {
    if (phase !== "typing") return;
    let i = 0;
    const iv = setInterval(() => {
      if (i < fullName.length) {
        setTypedText(fullName.slice(0, i + 1));
        i++;
      } else {
        clearInterval(iv);
        setTimeout(() => setPhase("idle"), 400);
      }
    }, 110);
    return () => clearInterval(iv);
  }, [phase]);

  const runCommand = (cmd) => {
    setActiveCmd(cmd.cmd);
    setTimeout(() => {
      setExecutedOutputs((prev) => [...prev, cmd]);
      setActiveCmd(null);
    }, 600);
  };

  const clearTerminal = () => {
    setExecutedOutputs([]);
    setActiveCmd(null);
  };

  return (
    <div className="w-full max-w-4xl mx-auto my-8 md:my-16 px-4">
      <div className="bg-slate-900/90 border border-slate-700/60 rounded-2xl overflow-hidden shadow-[0_30px_80px_rgba(0,0,0,0.6)] backdrop-blur-md">
          {/* Terminal title bar */}
          <div className="bg-slate-800/80 px-4 py-3 flex items-center gap-3 border-b border-slate-700/50">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500/90" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/90" />
              <div className="w-3 h-3 rounded-full bg-green-500/90" />
            </div>
            <div className="flex-1 text-center">
              <span className="font-mono text-xs text-slate-400 flex items-center justify-center gap-1.5">
                <Terminal size={12} />
                parth@portfolio — bash — 120×40
              </span>
            </div>
            {executedOutputs.length > 0 && (
              <button
                onClick={clearTerminal}
                className="text-xs text-slate-500 hover:text-slate-300 font-mono transition-colors"
              >
                clear
              </button>
            )}
          </div>

          {/* Terminal body */}
          <div className="p-5 md:p-7 font-mono text-sm min-h-[340px] max-h-[520px] overflow-y-auto scanlines">
            {/* Initial whoami prompt */}
            <div className="flex items-center gap-2 mb-1">
              <span className="text-emerald-400 font-bold text-xs">parth@portfolio:~$</span>
              <span className="text-slate-200 font-semibold">whoami</span>
            </div>

            {/* Typed name */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mb-4"
            >
              <span className="text-3xl md:text-4xl font-extrabold gradient-text tracking-tight">
                {typedText}
              </span>
              {phase === "typing" && (
                <motion.span
                  animate={{ opacity: [1, 0] }}
                  transition={{ repeat: Infinity, duration: 0.7 }}
                  className="ml-1 inline-block w-[3px] h-8 bg-emerald-400 align-middle"
                />
              )}
            </motion.div>

            {/* After typing: show available commands */}
            {phase === "idle" && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
              >
                <p className="text-slate-500 text-xs mb-3">
                  — Available commands (click to run):
                </p>
                <div className="flex flex-wrap gap-2 mb-5">
                  {COMMANDS.map((c) => (
                    <button
                      key={c.cmd}
                      onClick={() => runCommand(c)}
                      disabled={activeCmd !== null}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-slate-700 bg-slate-800/60 text-emerald-400 hover:bg-slate-700 hover:border-emerald-500/40 transition-all text-xs font-mono disabled:opacity-50"
                    >
                      <ChevronRight size={11} />
                      {c.cmd}
                    </button>
                  ))}
                </div>

                {/* Executed outputs history */}
                <div className="space-y-4">
                  {executedOutputs.map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className="text-emerald-400 font-bold text-xs">parth@portfolio:~$</span>
                        <span className="text-slate-300">{item.cmd}</span>
                      </div>
                      <div className="pl-4 border-l-2 border-emerald-500/30">
                        {item.output}
                      </div>
                    </motion.div>
                  ))}

                  {/* Executing spinner */}
                  {activeCmd && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex items-center gap-2 text-xs"
                    >
                      <span className="text-emerald-400 font-bold">parth@portfolio:~$</span>
                      <span className="text-slate-300">{activeCmd}</span>
                      <motion.span
                        animate={{ opacity: [1, 0] }}
                        transition={{ repeat: Infinity, duration: 0.6 }}
                        className="w-1.5 h-3.5 bg-emerald-400 inline-block ml-1"
                      />
                    </motion.div>
                  )}
                </div>
              </motion.div>
            )}
          </div>

          {/* Quick social row */}
          <div className="border-t border-slate-800 px-4 sm:px-6 md:px-7 py-3 flex flex-wrap items-center justify-between gap-3 bg-slate-950/50">
            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              <span className="text-xs text-slate-600 font-mono hidden xs:inline">{"// quick links"}</span>
              <a href="https://github.com/ParthPandey25" target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-emerald-400 transition-colors">
                <GithubIcon size={13} /> GitHub
              </a>
              <a href="https://linkedin.com/in/parth-pandey-045709258" target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-cyan-400 transition-colors">
                <LinkedinIcon size={13} /> LinkedIn
              </a>
              <a href="https://tryhackme.com/p/parthrspandey25" target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-rose-400 transition-colors">
                <TryhackmeIcon size={13} /> TryHackMe
              </a>
              <a href="https://parthpandey25.github.io/parthpandey-cyberlab/" target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-cyan-400 transition-colors">
                <BookOpen size={13} /> CyberLab ↗
              </a>
              <a href="mailto:parthrspandey25@gmail.com"
                className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-emerald-400 transition-colors">
                <Mail size={13} /> Email
              </a>
            </div>
            <a href="/resume.pdf" download
              className="flex items-center gap-1.5 text-xs font-semibold text-emerald-400 hover:text-emerald-300 transition-colors border border-emerald-500/30 px-3 py-1.5 rounded-md hover:border-emerald-400/60 hover:bg-emerald-500/10">
              <ExternalLink size={12} /> Download CV
            </a>
          </div>
      </div>
    </div>
  );
}
