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
    screenshots: [
      { src: "/demos/01-splunk-soc/01_splunk_ingest_events.png", caption: "CloudTrail Events Ingested in Splunk" },
      { src: "/demos/01-splunk-soc/02_mitre_detection_hit.png", caption: "MITRE ATT&CK Detection Hit" },
      { src: "/demos/01-splunk-soc/03_soc_dashboard.png", caption: "SOC Triage Dashboard" },
    ],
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
    screenshots: [
      { src: "/demos/03-finance-appsec/01_react_app_running.png", caption: "Hardened React + Spring Boot App" },
      { src: "/demos/03-finance-appsec/03_burp_repeater_idor_blocked.png", caption: "Burp Repeater: IDOR 403 Forbidden" },
      { src: "/demos/03-finance-appsec/04_postman_sqli_blocked.png", caption: "Postman: SQLi 400 Validation Reject" },
    ],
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
  {
    match: "Packet Tracer",
    objective:
      "Design and verify a 3-zone Cisco enterprise network (OUTSIDE, DMZ, CORP, MGMT) enforcing Static/PAT NAT and Extended ACL isolation.",
    architecture: [
      { stage: "01 · Perimeter", title: "ISP-R1 (2811)", detail: "203.0.113.0/24 WAN" },
      { stage: "02 · Edge", title: "HQ-EDGE-R1", detail: "NAT + OUTSIDE_IN ACL" },
      { stage: "03 · Trunk", title: "CORE-SW1 (2950T)", detail: "802.1Q VLAN 10/20/99" },
      { stage: "04 · Isolate", title: "DMZ_ISOLATION", detail: "Blocks DMZ -> Corp" },
    ],
    artifacts: [
      "project6.pkt — Converged Cisco Packet Tracer lab topology",
      "OUTSIDE_IN ACL — Anti-spoofing + HTTP-only (7 matches) to Static NAT 198.51.100.5",
      "DMZ_ISOLATION ACL — Blocks DMZ-to-Corp lateral pivot (4 matches, 100% loss)",
    ],
    reproduce: "Open 06_packet-tracer-3zone-enterprise-lab/project6.pkt in Cisco Packet Tracer",
    metrics: ["Static NAT HTTP Allowed", "DMZ->Corp Blocked (100%)", "3 VLANs Segmented"],
    screenshots: [
      { src: "/demos/06-packet-tracer/05_full_annotated_architecture.png", caption: "Full Annotated 3-Zone Architecture" },
      { src: "/demos/06-packet-tracer/02_acl_and_nat_config.png", caption: "HQ-EDGE-R1 ACL Match & NAT Table" },
      { src: "/demos/06-packet-tracer/03_dmz_http_allowed.png", caption: "External PC -> DMZ HTTP Allowed" },
      { src: "/demos/06-packet-tracer/04_dmz_to_corp_blocked.png", caption: "DMZ -> Corp Pivot Blocked" },
    ],
  },
  {
    match: "Linux CIS",
    objective:
      "Automate CIS Linux Benchmark compliance checks and MITRE ATT&CK persistence hunting across Ubuntu, Kali, and RHEL hosts.",
    architecture: [
      { stage: "01 · SSH & Shadow", title: "CIS Baseline", detail: "sshd_config & 0o640" },
      { stage: "02 · Firewall", title: "Host Perimeter", detail: "UFW / firewalld State" },
      { stage: "03 · Hunt", title: "Persistence", detail: "systemd, cron, SSH keys" },
      { stage: "04 · Report", title: "JSON Triage", detail: "linux_audit_report.json" },
    ],
    artifacts: [
      "linux_security_audit.py — Zero-dependency Python 3 CIS + persistence auditor",
      "linux_audit_report.json — Machine-readable SOC triage findings",
    ],
    reproduce: "sudo python3 linux_security_audit.py && cat linux_audit_report.json",
    metrics: ["Zero Dependencies", "CIS + ATT&CK Mapping", "Verified on Kali & Ubuntu"],
    screenshots: [
      { src: "/demos/07-linux-cis-auditor/01_kali_audit_terminal.jpg", caption: "Kali Linux Audit Output (PASS: 4 | REVIEW: 6)" },
      { src: "/demos/07-linux-cis-auditor/03_kali_audit_json_part1.jpg", caption: "JSON Report (CIS & Systemd)" },
      { src: "/demos/07-linux-cis-auditor/04_kali_audit_json_part2.jpg", caption: "JSON Report (Cron Persistence)" },
    ],
  },
  {
    match: "Honeypot",
    objective:
      "Capture live attacker reconnaissance, credential brute-forcing, and SSH probes in real time and index telemetry into Splunk SIEM.",
    architecture: [
      { stage: "01 · Decoy", title: "SSH & HTTP", detail: "Ports :2222 & :8888" },
      { stage: "02 · Attack", title: "Kali Attacker", detail: "Nmap NSE, curl, SSH" },
      { stage: "03 · Tag", title: "MITRE Mapping", detail: "T1190, T1110, T1046" },
      { stage: "04 · Index", title: "Splunk SIEM", detail: "21 Indexed Events" },
    ],
    artifacts: [
      "honeypot_ssh_http.py — Multi-threaded deception sensor with optional Splunk HEC push",
      "honeypot_events.json — Splunk-ready JSON-line telemetry",
    ],
    reproduce: "python honeypot_ssh_http.py --ssh-port 2222 --http-port 8888",
    metrics: ["21 Splunk Events", "4 MITRE Techniques", "Live Kali Attack Verified"],
    screenshots: [
      { src: "/demos/08-honeypot-splunk/01_honeypot_live_alerts.png", caption: "Live Honeypot [ALERT] Telemetry" },
      { src: "/demos/08-honeypot-splunk/02_kali_attack_against_honeypot.jpg", caption: "Kali Nmap/curl/SSH Attack" },
      { src: "/demos/08-honeypot-splunk/03_splunk_honeypot_events.png", caption: "Splunk Enterprise 21 Events" },
    ],
  },
  {
    match: "Steganography",
    objective:
      "Upgrade plaintext LSB steganography to an authenticated AES-256-GCM covert channel with blue-team Shannon entropy steganalysis.",
    architecture: [
      { stage: "01 · Derive", title: "PBKDF2-SHA256", detail: "200k Iters + 16B Salt" },
      { stage: "02 · Encrypt", title: "AES-256-GCM", detail: "AEAD Tag Integrity" },
      { stage: "03 · Scatter", title: "1-Bit LSB PRNG", detail: "90.59 dB PSNR Stealth" },
      { stage: "04 · Detect", title: "Steganalysis", detail: "Entropy & Bit-Plane" },
    ],
    artifacts: [
      "stego_suite.py — Encode, authenticated decode, and blue-team analyze CLI",
      "sample_lsb_plane.png — Extracted 1-bit LSB forensic visualization",
    ],
    reproduce: "python stego_suite.py analyze -i sample_stego.png --original sample_cover.png --lsb-map lsb.png",
    metrics: ["90.59 dB PSNR", "AES-256-GCM AEAD", "0.99995 LSB Entropy"],
    screenshots: [
      { src: "/demos/09-steganography/03_steganalysis_and_lsb_map.png", caption: "Cover vs Stego (90.59 dB) vs LSB Bit-Plane" },
    ],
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

        {/* Verified Proof Screenshots */}
        {brief.screenshots && brief.screenshots.length > 0 && (
          <div className="space-y-2.5">
            <p className="text-xs font-mono uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
              <ShieldCheck size={14} /> Verified Execution Proof
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {brief.screenshots.map((shot) => (
                <a
                  key={shot.src}
                  href={shot.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-xl overflow-hidden border border-slate-800 bg-[#0b1120] hover:border-cyan-500/45 transition-colors"
                >
                  <img
                    src={shot.src}
                    alt={shot.caption}
                    className="w-full h-36 object-cover object-top group-hover:scale-[1.02] transition-transform duration-200"
                    loading="lazy"
                  />
                  <p className="px-3 py-2 text-[11px] font-mono text-slate-300 border-t border-slate-800/80">
                    {shot.caption} ↗
                  </p>
                </a>
              ))}
            </div>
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
