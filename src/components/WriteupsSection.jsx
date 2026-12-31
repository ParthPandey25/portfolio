"use client";

import React from "react";
import { FileText, BookOpen, ShieldAlert, ArrowUpRight } from "lucide-react";

const writeups = [
  {
    type: "DevSecOps · CI/CD & Container Hardening",
    title: "DevSecOps Security Engineering: What Actually Matters in Production",
    summary:
      "Practitioner guide from AWS DevOps & AppSec pipelines: shift-left SAST/DAST/SCA gates, least-privilege IAM, Docker hardening, and a live showcase of our 7/7 OWASP Finance App & Linux CIS Auditor.",
    tags: ["DevSecOps", "AWS IAM", "Docker", "CI/CD Gates"],
    url: "https://parthpandey25.github.io/parthpandey-cyberlab/posts/devsecops-security-engineering-what-actually-matters/",
    icon: <ShieldAlert size={20} className="text-emerald-400" />,
    accent: "hover:border-emerald-500/45",
  },
  {
    type: "GRC · NIST CSF / ISO 27001 / CIS Case Study",
    title: "GRC in Practice: Rules, Protocols & A Dual-Breach Case Study",
    summary:
      "How Governance, Risk, and Compliance maps directly to engineering controls—walking through an end-to-end breach scenario across AWS Root IAM, DMZ lateral movement, and Linux CIS auditing.",
    tags: ["NIST CSF 2.0", "ISO 27001", "CIS v8", "Risk Triage"],
    url: "https://parthpandey25.github.io/parthpandey-cyberlab/posts/grc-in-practice-nist-iso27001-cis-real-world-breach-scenario/",
    icon: <BookOpen size={20} className="text-cyan-400" />,
    accent: "hover:border-cyan-500/45",
  },
  {
    type: "2026 Retrospective · 9 Verified Labs",
    title: "9 Production-Grade Security Labs: Proof, Metrics & Certs",
    summary:
      "Year-end engineering retrospective uniting all 9 verified labs (Splunk SOC, Packet Tracer 3-Zone, Burp/Postman OWASP, Honeypot->Splunk, Linux CIS, Steganalysis) with live screenshots.",
    tags: ["9 Verified Labs", "Splunk", "Packet Tracer", "Burp Suite"],
    url: "https://parthpandey25.github.io/parthpandey-cyberlab/posts/2026-year-end-9-lab-security-engineering-portfolio-retrospective/",
    icon: <FileText size={20} className="text-purple-400" />,
    accent: "hover:border-purple-500/45",
  },
  {
    type: "Incident Investigation · NIST SP 800-61",
    title: "IR-001: AWS Root Console Login Without MFA",
    summary:
      "End-to-end SOC investigation from Splunk alert CR-02 (MITRE T1078) to containment: raw CloudTrail JSON telemetry, IP-pivot timeline, OR vs. AND rule tuning fix, and AWS Organizations SCP remediation.",
    tags: ["Splunk SPL", "MITRE T1078", "CloudTrail", "NIST 800-61"],
    url: "https://parthpandey25.github.io/parthpandey-cyberlab/posts/ir-001-aws-root-login-without-mfa-nist-incident-report/",
    icon: <FileText size={20} className="text-rose-400" />,
    accent: "hover:border-rose-500/45",
  },
  {
    type: "Vulnerability Assessment · CVSS & Remediation",
    title: "Metasploitable & Windows SMB Port-by-Port Audit",
    summary:
      "Structured audit of 23 open TCP ports and SMB/RPC services covering vsftpd 2.3.4 (CVE-2011-2523), Samba (CVE-2007-2447), and MS17-010, with actionable hardening steps.",
    tags: ["Nmap NSE", "Metasploit", "CVSS", "MS17-010"],
    url: "https://parthpandey25.github.io/parthpandey-cyberlab/posts/metasploitable-port-by-port-vulnerability-assessment-remediation/",
    icon: <ShieldAlert size={20} className="text-amber-400" />,
    accent: "hover:border-amber-500/45",
  },
  {
    type: "Offensive Methodology · TryHackMe Case Studies",
    title: "Where Automated Security Tools Break",
    summary:
      "Four real troubleshooting pivots from 150+ TryHackMe rooms—dictionary freezes, dumb Netcat shells, unstable Meterpreter sessions, and Windows root DACLs—and how manual analysis solved them.",
    tags: ["TryHackMe", "PrivEsc", "Manual Pivots", "Linux/Windows"],
    url: "https://github.com/ParthPandey25/parthpandey-cyberlab/blob/main/_posts/2026-10-22-confessions-of-a-tryhackme-practitioner-where-tools-break.md",
    icon: <BookOpen size={20} className="text-cyan-400" />,
    accent: "hover:border-cyan-500/45",
  },
];

export default function WriteupsSection() {
  return (
    <div className="max-w-6xl mx-auto px-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {writeups.map((item) => (
          <a
            key={item.title}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`glass-card rounded-2xl p-6 flex flex-col justify-between gap-4 transition-colors duration-200 group ${item.accent}`}
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="p-2 rounded-lg bg-slate-900 border border-slate-800">
                  {item.icon}
                </div>
                <ArrowUpRight
                  size={16}
                  className="text-slate-500 group-hover:text-emerald-400 transition-colors"
                />
              </div>

              <p className="text-[11px] font-mono uppercase tracking-wider text-emerald-400/90">
                {item.type}
              </p>

              <h3 className="text-base font-bold text-slate-100 group-hover:text-emerald-300 transition-colors leading-snug">
                {item.title}
              </h3>

              <p className="text-xs text-slate-400 leading-relaxed">
                {item.summary}
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-800/80">
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-0.5 rounded text-[11px] font-mono bg-slate-900 text-slate-300 border border-slate-800"
                >
                  {tag}
                </span>
              ))}
            </div>
          </a>
        ))}
      </div>

      <div className="mt-6 text-center">
        <a
          href="https://parthpandey25.github.io/parthpandey-cyberlab/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-xs font-mono text-cyan-400 hover:text-cyan-300 transition-colors"
        >
          Browse all 37+ technical write-ups on CyberLab ↗
        </a>
      </div>
    </div>
  );
}
