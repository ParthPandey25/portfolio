"use client";

import React from "react";
import { X, ExternalLink, Terminal, Layers, ShieldCheck, FileCode } from "lucide-react";
import { GithubIcon } from "./SocialIcons";

const PROJECT_BRIEFS = [
  {
    match: "Splunk SIEM",
    objective:
      "Detect cloud credential abuse, privilege escalation, S3 exposure, and log tampering in AWS using Splunk Enterprise.",
    architecture: [
      { stage: "01 · Telemetry", title: "AWS Cloud Logs", detail: "CloudTrail & VPC Flow" },
      { stage: "02 · Ingest", title: "Splunk HEC", detail: "aws:cloudtrail index" },
      { stage: "03 · Detect", title: "Detection Engine", detail: "12 SPL + 3 Sigma Rules" },
      { stage: "04 · Respond", title: "SOC Triage", detail: "NIST SP 800-61 Reports" },
    ],
    artifacts: [
      "queries/mitre_attack_rules.spl — 12 detection rules across 8 MITRE ATT&CK techniques",
      "sigma_rules/*.yml — Vendor-agnostic Sigma YAML rules (T1078, T1098, T1562.001)",
      "dashboards/soc_overview.xml — Splunk analyst triage dashboard",
      "incident_reports/IR-001..003.md — Full NIST SP 800-61 investigations",
    ],
    reproduce: "git clone https://github.com/ParthPandey25/splunk-soc-aws-cloudtrail-lab.git && cd splunk-soc-aws-cloudtrail-lab && docker compose up -d",
    metrics: ["18/20 Attacks Caught (90%)", "40% False-Positive Reduction", "3 NIST IR Reports"],
  },
  {
    match: "Firewall",
    objective:
      "Segment an enterprise network into Outside, DMZ, and Internal zones and automatically audit firewall ACLs for risky rules.",
    architecture: [
      { stage: "01 · Ingress", title: "WAN Perimeter", detail: "Security Level 0 (Deny)" },
      { stage: "02 · Filter", title: "ASA / Check Point", detail: "Stateful ACL & NAT/PAT" },
      { stage: "03 · Isolate", title: "DMZ & Internal", detail: "Sec Level 50 / 100" },
      { stage: "04 · Audit", title: "Python Auditor", detail: "Flags Risky ACLs" },
    ],
    artifacts: [
      "configs/cisco_asa_edge_gateway.cfg — Hardened ASA ACLs, NAT/PAT & inspection",
      "configs/checkpoint_vsx_gateway.cfg — Check Point Gaia VSX anti-spoofing rulebase",
      "scripts/audit_firewall_rules.py — Flags permit ip any any, Telnet/HTTP mgmt & missing syslog",
      "tests/cross_zone_attack_matrix.md — 10 simulated cross-zone attack test results",
    ],
    reproduce: "python scripts/audit_firewall_rules.py configs/unhardened_legacy_baseline.cfg",
    metrics: ["3 Security Zones", "10/10 Attack Scenarios Blocked", "Automated ACL Auditing"],
  },
  {
    match: "Packet Analyzer",
    objective:
      "Parse raw Ethernet, IPv4/IPv6, TCP, UDP, and ICMP headers at wire speed without lock contention.",
    architecture: [
      { stage: "01 · Capture", title: "PCAP / Live NIC", detail: "100k+ Packet Stream" },
      { stage: "02 · Parse", title: "C++17 Dissector", detail: "Zero-Copy L2/L3/L4" },
      { stage: "03 · Count", title: "Lock-Free Metrics", detail: "std::atomic Counters" },
      { stage: "04 · Output", title: "CLI Telemetry", detail: "PPS & Mbps Breakdown" },
    ],
    artifacts: [
      "include/packet_parser.h — Packed L2/L3/L4 structs & atomic telemetry counters",
      "src/pcap_replay_benchmark.cpp — High-speed binary PCAP replay engine",
      "scripts/generate_pcap_benchmark.py — Synthetic 100k-packet capture generator",
      "Dockerfile — Reproducible CMake + libpcap build environment",
    ],
    reproduce: "docker build -t packet-analyzer . && docker run --rm packet-analyzer",
    metrics: ["100,000+ Packets/Sec", "Zero-Copy Header Extraction", "C++17 + libpcap"],
  },
  {
    match: "Finance",
    objective:
      "Identify and remediate OWASP Top 10 & API Top 10 vulnerabilities in a full-stack financial ledger application.",
    architecture: [
      { stage: "01 · Client", title: "React 18 + Vite", detail: "HttpOnly / SameSite JWT" },
      { stage: "02 · Gateway", title: "Spring Security 6", detail: "@PreAuthorize & DTOs" },
      { stage: "03 · Storage", title: "Tenant-Scoped DB", detail: "Parameterized JPA" },
      { stage: "04 · Verify", title: "Burp & Python", detail: "7/7 Exploit Checks" },
    ],
    artifacts: [
      "backend-java/ — @PreAuthorize RBAC, HttpOnly JWT, Bean Validation & @RestControllerAdvice",
      "SECURITY_TESTING.md — Burp Suite Proxy/Repeater/Intruder testing methodology",
      "python_pentest_suite/audit_tool.py — Automated BOLA/IDOR, SQLi, JWT & mass-assignment checks",
      "docker-compose.yml — Containerized Spring Boot API + React frontend",
    ],
    reproduce: "docker compose up --build",
    metrics: ["7/7 Exploit Checks Blocked", "OWASP API1/API3 & A01/A03/A07", "CVSS-Scored Findings"],
  },
  {
    match: "Vulnerability Assessment",
    objective:
      "Perform a structured port-by-port vulnerability assessment on Metasploitable and Windows 7/10 hosts with CVSS remediation.",
    architecture: [
      { stage: "01 · Recon", title: "Kali Scanner", detail: "Host & Port Discovery" },
      { stage: "02 · Enum", title: "Nmap NSE", detail: "-sS -sV -O & SMB Scripts" },
      { stage: "03 · Verify", title: "Metasploit", detail: "CVE Exploit Validation" },
      { stage: "04 · Remediate", title: "CVSS Report", detail: "Hardening Runbook" },
    ],
    artifacts: [
      "23 Open TCP Ports Audited — vsftpd 2.3.4 (CVE-2011-2523), Samba (CVE-2007-2447)",
      "Windows SMB/RPC Audit — SMBv1 / EternalBlue (MS17-010) verification",
      "Hardening Runbook — Service disabling, firewall rules, and patch guidance",
    ],
    reproduce: "nmap -sS -sV -O --script=vuln <target-ip>",
    metrics: ["23 Ports Audited", "CVE & CVSS Mapped", "Full CyberLab Write-up"],
  },
  {
    match: "Malware",
    objective:
      "Safely triage a phishing-lure executable and trojanized DLL offline to identify sideloading and packed PE sections.",
    architecture: [
      { stage: "01 · Isolate", title: "Host-Only VM", detail: "Offline Kali Sandbox" },
      { stage: "02 · Hash", title: "Chain of Custody", detail: "SHA-256 Verification" },
      { stage: "03 · Inspect", title: "PE & objdump", detail: "Sideloading & Sections" },
      { stage: "04 · Correlate", title: "IOC Intel", detail: "VirusTotal (3/71)" },
    ],
    artifacts: [
      "Static PE Inspection — Identified trojanized dbghelp.dll sideloading vector",
      "Section Entropy & Disassembly — Flagged packed .r5u58yj / .mrdata sections via objdump",
      "IOC Documentation — File hashes, VirusTotal detection ratio (3/71), and containment notes",
    ],
    reproduce: "sha256sum sample.exe dbghelp.dll && objdump -h dbghelp.dll",
    metrics: ["Host-Only Safe Triage", "DLL Sideloading Identified", "SHA-256 Chain of Custody"],
  },
];

export default function ProjectInteractiveShowcaseModal({ project, onClose }) {
  if (!project) return null;

  const brief =
    PROJECT_BRIEFS.find((b) => project.title.includes(b.match)) || {
      objective: project.description,
      architecture: project.tags || [],
      artifacts: [],
      reproduce: `git clone ${project.github}`,
      metrics: [],
    };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#0f172a] border border-cyan-500/25 shadow-2xl p-6 sm:p-8 space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-4">
          <div className="space-y-1">
            {project.trackLabel && (
              <span className="inline-block text-[11px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                {project.trackLabel}
              </span>
            )}
            <h3 className="text-xl font-bold text-slate-100 leading-snug pt-1">
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-2 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-slate-800 transition-colors shrink-0"
          >
            <X size={18} />
          </button>
        </div>

        {/* Objective */}
        <div className="space-y-1.5">
          <p className="text-xs font-mono uppercase tracking-wider text-cyan-400 flex items-center gap-1.5">
            <ShieldCheck size={14} /> Problem &amp; Objective
          </p>
          <p className="text-sm text-slate-300 leading-relaxed">{brief.objective}</p>
        </div>

        {/* Verified Outcomes */}
        {brief.metrics.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {brief.metrics.map((m) => (
              <span
                key={m}
                className="px-3 py-1 rounded-lg text-xs font-mono font-semibold bg-emerald-500/10 text-emerald-300 border border-emerald-500/25"
              >
                ✓ {m}
              </span>
            ))}
          </div>
        )}

        {/* Architecture Flow */}
        {brief.architecture.length > 0 && (
          <div className="space-y-2.5">
            <p className="text-xs font-mono uppercase tracking-wider text-cyan-400 flex items-center gap-1.5">
              <Layers size={14} /> Architecture Pipeline
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {brief.architecture.map((step, idx) => {
                const isObj = typeof step === "object";
                const stageColors = [
                  "border-cyan-500/35 bg-cyan-500/5",
                  "border-indigo-500/35 bg-indigo-500/5",
                  "border-emerald-500/35 bg-emerald-500/5",
                  "border-amber-500/35 bg-amber-500/5",
                ];
                const labelColors = [
                  "text-cyan-400",
                  "text-indigo-400",
                  "text-emerald-400",
                  "text-amber-400",
                ];
                return (
                  <div
                    key={isObj ? step.stage : step}
                    className={`relative rounded-xl border p-3.5 ${stageColors[idx % 4]}`}
                  >
                    <p className={`text-[10px] font-mono uppercase tracking-wider ${labelColors[idx % 4]}`}>
                      {isObj ? step.stage : `0${idx + 1} · Step`}
                    </p>
                    <p className="text-sm font-bold text-slate-100 mt-1 leading-snug">
                      {isObj ? step.title : step}
                    </p>
                    {isObj && (
                      <p className="text-xs text-slate-400 font-mono mt-1">
                        {step.detail}
                      </p>
                    )}
                    {idx < brief.architecture.length - 1 && (
                      <span className="hidden lg:flex items-center justify-center absolute -right-2.5 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-[#0f172a] border border-slate-700 text-cyan-400 text-[10px] font-mono z-10">
                        →
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Technical Artifacts */}
        {brief.artifacts.length > 0 && (
          <div className="space-y-2">
            <p className="text-xs font-mono uppercase tracking-wider text-cyan-400 flex items-center gap-1.5">
              <FileCode size={14} /> Key Technical Artifacts
            </p>
            <ul className="space-y-1.5 text-xs text-slate-300 font-mono bg-[#0b1120] border border-slate-800 rounded-xl p-4">
              {brief.artifacts.map((art) => (
                <li key={art} className="leading-relaxed">
                  • {art}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Reproducibility */}
        <div className="space-y-2">
          <p className="text-xs font-mono uppercase tracking-wider text-cyan-400 flex items-center gap-1.5">
            <Terminal size={14} /> Quick Reproduction
          </p>
          <pre className="text-xs font-mono text-emerald-300 bg-[#070b14] border border-slate-800 rounded-xl p-3.5 overflow-x-auto">
            {brief.reproduce}
          </pre>
        </div>

        {/* Footer Links */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-800">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-xs transition-colors"
          >
            <GithubIcon size={14} /> View Repository on GitHub →
          </a>

          {project.articleUrl && (
            <a
              href={project.articleUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-cyan-500/35 text-cyan-300 hover:bg-cyan-500/10 font-mono text-xs transition-colors"
            >
              <ExternalLink size={13} />
              {project.articleLabel || "Read Documentation"}
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
