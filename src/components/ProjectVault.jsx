"use client";

import React, { useState } from "react";
import {
  Activity,
  Boxes,
  Film,
  Wallet,
  Recycle,
  Mail,
  Lock,
  CheckSquare,
  ExternalLink,
  Shield,
  Radar,
  Search,
  Bug,
  FileWarning,
  Folder,
  FolderOpen,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { GithubIcon } from "./SocialIcons";
import ProjectInteractiveShowcaseModal from "./ProjectInteractiveShowcaseModal";

const projects = [
  // ── BLUE TEAM / SOC ──
  {
    title: "Cloud SOC Lab: Splunk SIEM & AWS CloudTrail",
    track: "blue",
    trackLabel: "Blue Team / SOC",
    description:
      "Ingested AWS CloudTrail and VPC Flow Logs into Splunk Enterprise with 12 custom SPL detection rules mapped to 8 MITRE ATT&CK techniques. Validated against 20 simulated attacks (18 caught / 90%), tuned false positives down 40%, and authored 3 NIST SP 800-61 incident reports (IR-001 to IR-003).",
    icon: <Search className="text-cyan-400" size={22} />,
    color: "cyan",
    tags: ["Splunk SPL", "AWS CloudTrail", "MITRE ATT&CK", "NIST SP 800-61", "Detection Engineering"],
    github: "https://github.com/ParthPandey25/splunk-soc-aws-cloudtrail-lab",
    articleUrl: "https://github.com/ParthPandey25/splunk-soc-aws-cloudtrail-lab/tree/main/incident_reports",
    articleLabel: "NIST IR Reports",
  },
  {
    title: "Enterprise Firewall Network & Rule Auditor",
    track: "blue",
    trackLabel: "Blue Team / Network",
    description:
      "Built a 3-zone corporate topology (Outside, DMZ, Internal) in GNS3 using Cisco ASA 5506-X and Check Point Gaia with stateful inspection and NAT/PAT. Validated against 10 cross-zone attack scenarios and built a Python compliance auditor to flag risky ACLs (any-to-any, Telnet/HTTP mgmt, missing syslog).",
    icon: <Shield className="text-blue-400" size={22} />,
    color: "blue",
    tags: ["Cisco ASA", "Check Point Gaia", "GNS3", "Python Auditor", "Zero Trust"],
    github: "https://github.com/ParthPandey25/enterprise-firewall-topology",
    articleUrl: "https://github.com/ParthPandey25/enterprise-firewall-topology/blob/main/tests/cross_zone_attack_matrix.md",
    articleLabel: "Attack Matrix",
  },
  {
    title: "High-Performance Packet Analyzer (C++17 & libpcap)",
    track: "blue",
    trackLabel: "Blue Team / Telemetry",
    description:
      "Multi-threaded C++17 packet dissector decoding Ethernet, IPv4/IPv6, TCP flags, UDP, and ICMP headers. Benchmarked at 100,000+ packets/sec replaying synthetic PCAP captures using lock-free std::atomic throughput counters.",
    icon: <Radar className="text-amber-400" size={22} />,
    color: "amber",
    tags: ["C++17", "libpcap", "Multi-Threading", "100k+ PPS", "PCAP"],
    github: "https://github.com/ParthPandey25/cpp-packet-analyzer",
  },

  // ── RED TEAM / VAPT & INFRASTRUCTURE ──
  {
    title: "Cisco Packet Tracer: 3-Zone Enterprise Network",
    track: "blue",
    trackLabel: "Blue Team / Network",
    description:
      "Built and converged a 3-zone enterprise topology (OUTSIDE, DMZ VLAN 20, CORP VLAN 10, MGMT VLAN 99) on Cisco 2811 routers and 2950T-24 switch with Router-on-a-Stick, Static/PAT NAT, and Extended ACLs (OUTSIDE_IN + DMZ_ISOLATION blocking DMZ-to-Corp lateral movement).",
    icon: <Shield className="text-sky-400" size={22} />,
    color: "cyan",
    tags: ["Cisco Packet Tracer", "802.1Q VLANs", "Static/PAT NAT", "Extended ACLs", "DMZ Isolation"],
    github: "https://github.com/ParthPandey25",
    articleUrl: "https://parthpandey25.github.io/parthpandey-cyberlab/posts/2026-year-end-9-lab-security-engineering-portfolio-retrospective/",
    articleLabel: "Lab Proof & Architecture",
  },
  {
    title: "Linux CIS Hardening & Persistence Auditor",
    track: "blue",
    trackLabel: "Blue Team / DevSecOps",
    description:
      "Zero-dependency Python 3 host triage auditor for Ubuntu, Kali, and RHEL. Evaluates CIS SSH/shadow/firewall controls and hunts MITRE ATT&CK persistence across systemd units, cron jobs, and SSH authorized_keys—verified live on Kali & Ubuntu.",
    icon: <Lock className="text-emerald-400" size={22} />,
    color: "emerald",
    tags: ["CIS Benchmarks", "Linux Hardening", "Persistence Hunting", "Python 3", "JSON Audit"],
    github: "https://github.com/ParthPandey25",
    articleUrl: "https://parthpandey25.github.io/parthpandey-cyberlab/posts/devsecops-security-engineering-what-actually-matters/",
    articleLabel: "DevSecOps Deep-Dive",
  },
  {
    title: "SSH & HTTP Honeypot -> Splunk SIEM Pipeline",
    track: "blue",
    trackLabel: "Blue Team / Deception",
    description:
      "Multi-threaded Python deception sensor emulating OpenSSH (:2222) and a corporate /admin portal (:8888), tagging live Kali Nmap/curl/SSH attacks with MITRE ATT&CK IDs (T1190, T1110, T1110.001, T1046) and indexing 21 events into Splunk Enterprise 9.2.",
    icon: <Radar className="text-cyan-400" size={22} />,
    color: "cyan",
    tags: ["Deception Engineering", "Splunk SIEM", "MITRE ATT&CK", "JSON / HEC", "Live Telemetry"],
    github: "https://github.com/ParthPandey25",
    articleUrl: "https://parthpandey25.github.io/parthpandey-cyberlab/posts/2026-year-end-9-lab-security-engineering-portfolio-retrospective/",
    articleLabel: "Live Telemetry Proof",
  },
  {
    title: "Cryptographic LSB Steganography v2.0 & Steganalysis",
    track: "red",
    trackLabel: "Crypto & Steganalysis",
    description:
      "Upgraded LSB covert-channel suite using PBKDF2-HMAC-SHA256 (200k iterations) + AES-256-GCM authenticated encryption with salt-seeded PRNG pixel scattering (90.59 dB PSNR) and a Blue-Team steganalysis mode for Shannon entropy & LSB bit-plane extraction.",
    icon: <Lock className="text-purple-400" size={22} />,
    color: "purple",
    tags: ["AES-256-GCM", "PBKDF2-SHA256", "90.59 dB PSNR", "Steganalysis", "OpenCV"],
    github: "https://github.com/ParthPandey25",
    articleUrl: "https://parthpandey25.github.io/parthpandey-cyberlab/posts/2026-year-end-9-lab-security-engineering-portfolio-retrospective/",
    articleLabel: "PSNR & LSB Proof",
  },

  // ── RED TEAM / VAPT ──
  {
    title: "Secure Finance Web App: OWASP Top 10 VAPT & Hardening",
    track: "red",
    trackLabel: "Red Team / VAPT",
    description:
      "Audited and hardened a full-stack financial platform (Java 21 / Spring Boot 3 + React) against OWASP Top 10 vectors (IDOR/BOLA, SQLi, mass assignment, XSS/JWT theft) using Burp Suite, Hashcat/John auth checks, and a 7-test Python exploit suite (7/7 verified).",
    icon: <Wallet className="text-emerald-400" size={22} />,
    color: "emerald",
    tags: ["Burp Suite", "OWASP Top 10", "Spring Security", "IDOR / SQLi", "Python Exploit Suite"],
    github: "https://github.com/ParthPandey25/Finance-Management-WebApp",
    articleUrl: "https://github.com/ParthPandey25/Finance-Management-WebApp/blob/main/SECURITY_TESTING.md",
    articleLabel: "Security Testing",
  },
  {
    title: "Multi-OS Vulnerability Assessment (Metasploitable, Win 7/10)",
    track: "red",
    trackLabel: "Red Team / VAPT",
    description:
      "Audited 23 open TCP ports on Metasploitable (nmap -sS -sV -O) and SMB/RPC services on Windows 7/10. Verified vsftpd 2.3.4 (CVE-2011-2523), Samba (CVE-2007-2447), and SMBv1/MS17-010, and authored CVSS-scored remediation reports.",
    icon: <Bug className="text-rose-400" size={22} />,
    color: "rose",
    tags: ["Nmap NSE", "Metasploit", "CVSS Scoring", "MS17-010", "Remediation"],
    github: "https://github.com/ParthPandey25/parthpandey-cyberlab",
    articleUrl: "https://parthpandey25.github.io/parthpandey-cyberlab/posts/metasploitable-port-by-port-vulnerability-assessment-remediation/",
    articleLabel: "Full VAPT Write-up",
  },
  {
    title: "Static Malware Analysis: DLL Sideloading Investigation",
    track: "red",
    trackLabel: "Malware / Threat Research",
    description:
      "Offline static triage of a phishing-lure archive (1005Account Adjustment.exe + trojanized dbghelp.dll; 3/71 VirusTotal) in a host-only Kali VM. Identified DLL sideloading, packed .r5u58yj/.mrdata PE sections via objdump, and documented SHA-256 chain of custody.",
    icon: <FileWarning className="text-purple-400" size={22} />,
    color: "purple",
    tags: ["PE Headers", "objdump", "DLL Sideloading", "VirusTotal", "Static Triage"],
    github: "https://github.com/ParthPandey25/parthpandey-cyberlab",
    articleUrl: "https://parthpandey25.github.io/parthpandey-cyberlab/",
    articleLabel: "CyberLab Archive",
  },

  // ── FULL-STACK / ARCHIVE ──
  {
    title: "Yoga Guru AI — Real-Time Computer Vision & Health Guide",
    description:
      "Full-stack AI yoga instructor with real-time pose estimation using YOLOv8, MediaPipe, Faster R-CNN, and LSTM sequence analysis.",
    icon: <Activity className="text-emerald-400" size={22} />,
    color: "emerald",
    tags: ["YOLOv8", "MediaPipe", "PyTorch", "Flask"],
    category: "fullstack",
    github: "https://github.com/ParthPandey25/Yoga-Guru-AI",
  },
  {
    title: "Employee Salary Prediction — Docker Microservices",
    description:
      "Microservices pipeline for income bracket classification with an Express.js API Gateway, FastAPI ML inference engine, and React frontend.",
    icon: <Boxes className="text-cyan-400" size={22} />,
    color: "cyan",
    tags: ["Docker Compose", "FastAPI", "Express.js", "Scikit-Learn"],
    category: "fullstack",
    github: "https://github.com/ParthPandey25/employee-salary-prediction",
  },
  {
    title: "BookMyShow Clone — Full-Stack Cinema Platform",
    description:
      "Movie ticket booking platform with interactive seat selection, Razorpay integration, and QR ticket generation.",
    icon: <Film className="text-purple-400" size={22} />,
    color: "purple",
    tags: ["React", "Express.js", "MongoDB", "Razorpay"],
    category: "fullstack",
    github: "https://github.com/ParthPandey25/BookMyShow-Clone",
  },
  {
    title: "Smart Garbage Classification — CNN & Gradio",
    description:
      "Transfer learning vision pipeline using EfficientNetV2B2 for recyclable waste classification with Gradio UI.",
    icon: <Recycle className="text-emerald-400" size={22} />,
    color: "emerald",
    tags: ["TensorFlow", "Keras", "Gradio", "EfficientNet"],
    category: "fullstack",
    github: "https://github.com/ParthPandey25/garbage-classification-cnn",
  },
  {
    title: "Alexa Voice Mass Email System — Serverless AWS",
    description:
      "Voice-activated mass email dispatcher integrating Alexa Skills Kit, AWS Lambda, and Amazon SES.",
    icon: <Mail className="text-cyan-400" size={22} />,
    color: "cyan",
    tags: ["AWS Lambda", "Amazon SES", "Python", "Boto3"],
    category: "fullstack",
    github: "https://github.com/ParthPandey25/alexa-voice-mass-email",
  },
  {
    title: "Image Steganography — Cryptographic Pixel Encoder",
    description:
      "Python utility embedding password-protected payloads into lossless PNG RGB pixel channels using OpenCV and NumPy.",
    icon: <Lock className="text-purple-400" size={22} />,
    color: "purple",
    tags: ["Python", "OpenCV", "NumPy", "Steganography"],
    category: "fullstack",
    github: "https://github.com/ParthPandey25/Stegenography_image",
  },
  {
    title: "Tasky App — Modern Task Management System",
    description:
      "Interactive task planner with drag-and-drop prioritization, category tagging, and persistent localStorage.",
    icon: <CheckSquare className="text-blue-400" size={22} />,
    color: "blue",
    tags: ["JavaScript", "HTML5", "CSS Grid"],
    category: "fullstack",
    github: "https://github.com/ParthPandey25/Tasky-App",
  },
];

const colorMap = {
  emerald: {
    border: "hover:border-emerald-500/45",
    tag: "bg-emerald-500/10 text-emerald-300 border-emerald-500/20",
    iconBg: "bg-emerald-500/10 border-emerald-500/20",
    badge: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
  },
  cyan: {
    border: "hover:border-cyan-500/45",
    tag: "bg-cyan-500/10 text-cyan-300 border-cyan-500/20",
    iconBg: "bg-cyan-500/10 border-cyan-500/20",
    badge: "bg-cyan-500/15 text-cyan-300 border-cyan-500/30",
  },
  purple: {
    border: "hover:border-purple-500/45",
    tag: "bg-purple-500/10 text-purple-300 border-purple-500/20",
    iconBg: "bg-purple-500/10 border-purple-500/20",
    badge: "bg-purple-500/15 text-purple-300 border-purple-500/30",
  },
  blue: {
    border: "hover:border-blue-500/45",
    tag: "bg-blue-500/10 text-blue-300 border-blue-500/20",
    iconBg: "bg-blue-500/10 border-blue-500/20",
    badge: "bg-blue-500/15 text-blue-300 border-blue-500/30",
  },
  amber: {
    border: "hover:border-amber-500/45",
    tag: "bg-amber-500/10 text-amber-300 border-amber-500/20",
    iconBg: "bg-amber-500/10 border-amber-500/20",
    badge: "bg-amber-500/15 text-amber-300 border-amber-500/30",
  },
  rose: {
    border: "hover:border-rose-500/45",
    tag: "bg-rose-500/10 text-rose-300 border-rose-500/20",
    iconBg: "bg-rose-500/10 border-rose-500/20",
    badge: "bg-rose-500/15 text-rose-300 border-rose-500/30",
  },
};

export default function ProjectVault() {
  const [activeTrack, setActiveTrack] = useState("all");
  const [activeModalProject, setActiveModalProject] = useState(null);
  const [showFullStackArchive, setShowFullStackArchive] = useState(false);

  const securityProjects = projects.filter((p) => p.category !== "fullstack");
  const fullStackProjects = projects.filter((p) => p.category === "fullstack");

  const visibleSecurityProjects =
    activeTrack === "all"
      ? securityProjects
      : securityProjects.filter((p) => p.track === activeTrack);

  const renderProjectCard = (project) => {
    const c = colorMap[project.color] || colorMap.emerald;

    return (
      <div
        key={project.title}
        className={`glass-card rounded-2xl p-6 h-full flex flex-col justify-between gap-4 transition-colors duration-200 ${c.border}`}
      >
        <div className="flex flex-col gap-3.5">
          {/* Header */}
          <div className="flex items-start justify-between gap-3">
            <div className={`p-2.5 rounded-xl border ${c.iconBg} shrink-0`}>
              {project.icon}
            </div>
            {project.trackLabel && (
              <span className={`text-[11px] font-mono px-2.5 py-1 rounded-full border ${c.badge}`}>
                {project.trackLabel}
              </span>
            )}
          </div>

          {/* Title & Description */}
          <div>
            <h3 className="text-lg font-bold text-slate-100 leading-snug mb-1.5">
              {project.title}
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              {project.description}
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-3 mt-auto pt-2">
          {/* Tags */}
          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((tag, i) => (
              <span
                key={i}
                className={`px-2 py-0.5 rounded-md text-xs font-mono border ${c.tag}`}
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Footer Links */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-800/80">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-slate-200 hover:text-emerald-400 font-mono font-medium transition-colors"
            >
              <GithubIcon size={13} /> Repository →
            </a>

            <div className="flex items-center gap-3">
              {project.articleUrl && (
                <a
                  href={project.articleUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-cyan-400 hover:text-cyan-300 font-mono transition-colors"
                >
                  <ExternalLink size={12} />
                  {project.articleLabel || "Details"}
                </a>
              )}
              {project.category !== "fullstack" && (
                <button
                  type="button"
                  onClick={() => setActiveModalProject(project)}
                  className="text-xs font-mono text-slate-400 hover:text-emerald-300 transition-colors"
                >
                  Preview
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="max-w-6xl mx-auto px-4">
      {/* Track Filter Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div className="inline-flex flex-wrap gap-2 p-1 rounded-xl bg-[#0d131f] border border-slate-800">
          {[
            { id: "all", label: `All Security (${securityProjects.length})` },
            { id: "blue", label: "Blue Team / SOC (3)" },
            { id: "red", label: "Red Team / VAPT (3)" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTrack(tab.id)}
              className={`px-4 py-1.5 rounded-lg text-xs font-mono font-semibold transition-colors ${
                activeTrack === tab.id
                  ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                  : "text-slate-400 hover:text-slate-200 border border-transparent"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <a
          href="https://github.com/ParthPandey25?tab=repositories"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-mono text-cyan-400 hover:text-cyan-300 transition-colors"
        >
          <GithubIcon size={13} /> View All on GitHub ↗
        </a>
      </div>

      {/* Security Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {visibleSecurityProjects.map((project) => renderProjectCard(project))}
      </div>

      {/* Collapsible Full-Stack Archive */}
      <div className="mt-10 rounded-2xl border border-slate-800/80 bg-[#0d131f]/70 overflow-hidden">
        <button
          type="button"
          onClick={() => setShowFullStackArchive((prev) => !prev)}
          className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left hover:bg-slate-800/30 transition-colors"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="p-2 rounded-lg bg-slate-800 border border-slate-700/60 shrink-0">
              {showFullStackArchive ? (
                <FolderOpen size={18} className="text-amber-400" />
              ) : (
                <Folder size={18} className="text-amber-400/80" />
              )}
            </div>
            <div className="min-w-0">
              <h3 className="text-sm font-bold text-slate-200">
                Full-Stack &amp; ML Engineering Archive ({fullStackProjects.length} Projects)
              </h3>
              <p className="text-xs text-slate-400 truncate">
                Earlier software engineering, Docker microservices, and computer vision projects
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 text-xs font-mono text-cyan-400 shrink-0">
            <span>{showFullStackArchive ? "Collapse" : "Expand"}</span>
            {showFullStackArchive ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
          </div>
        </button>

        {showFullStackArchive && (
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 border-t border-slate-800/80 bg-[#070b12]/60">
            {fullStackProjects.map((project) => renderProjectCard(project))}
          </div>
        )}
      </div>

      {activeModalProject && (
        <ProjectInteractiveShowcaseModal
          project={activeModalProject}
          onClose={() => setActiveModalProject(null)}
        />
      )}
    </div>
  );
}
