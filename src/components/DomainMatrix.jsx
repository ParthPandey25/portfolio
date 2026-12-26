"use client";

import React from "react";
import { ShieldCheck, Cloud, Cpu, Activity, Terminal, Lock } from "lucide-react";

const domains = [
  {
    title: "SIEM & Monitoring (Blue Team)",
    icon: <Activity size={24} className="text-cyan-400" />,
    color: "cyan",
    tags: ["Splunk (SPL)", "Wazuh", "Elastic Security", "Microsoft Sentinel", "AWS CloudTrail", "MITRE ATT&CK", "NIST SP 800-61"],
    description:
      "Detection engineering, SPL correlation rules, AWS CloudTrail & VPC Flow log ingestion, alert tuning, and structured incident triage.",
  },
  {
    title: "VAPT & Web Security (Red Team)",
    icon: <Lock size={24} className="text-emerald-400" />,
    color: "emerald",
    tags: ["Burp Suite", "OWASP ZAP", "Nmap", "Metasploit", "SQLmap", "Hydra / Hashcat", "OWASP Top 10", "CVSS"],
    description:
      "Web/API penetration testing and vulnerability assessment for IDOR/BOLA, SQLi, XSS, mass assignment, and service misconfigurations.",
  },
  {
    title: "Network Security & Packet Analysis",
    icon: <Cpu size={24} className="text-purple-400" />,
    color: "purple",
    tags: ["Cisco ASA", "Check Point Gaia", "FortiGate 7.4", "Palo Alto NGFW", "Wireshark", "tcpdump", "Suricata / Zeek", "GNS3"],
    description:
      "Multi-zone firewall segmentation (Outside/DMZ/Internal), stateful inspection, deep packet inspection, and C++17 libpcap dissection.",
  },
  {
    title: "Cloud, OS & Scripting",
    icon: <Cloud size={24} className="text-blue-400" />,
    color: "blue",
    tags: ["AWS (IAM, EC2, S3, VPC)", "Google Cloud", "Zscaler ZTNA", "Linux (Red Hat/Ubuntu)", "Windows Event Logs", "Python", "Bash / PowerShell", "C++17"],
    description:
      "Zero-trust architecture, least-privilege IAM, Linux/Windows telemetry analysis, and security automation scripting.",
  },
  {
    title: "Reconnaissance & Threat Intel",
    icon: <Terminal size={24} className="text-red-400" />,
    color: "red",
    tags: ["Nmap NSE", "Amass", "Subfinder", "theHarvester", "Shodan", "Port Auditing"],
    description:
      "Active and passive attack-surface discovery, subdomain enumeration, and service/port vulnerability mapping.",
  },
  {
    title: "Malware Triage & Forensics",
    icon: <ShieldCheck size={24} className="text-amber-400" />,
    color: "amber",
    tags: ["PE Header Analysis", "objdump", "VirusTotal", "Volatility", "Ghidra", "Autopsy", "SHA-256 Chain of Custody"],
    description:
      "Static malware analysis (DLL sideloading, packed sections), host artifact triage, and volatile memory inspection.",
  },
];

const colorMap = {
  emerald: {
    border: "hover:border-emerald-500/40",
    tag: "bg-emerald-500/10 text-emerald-300 border-emerald-500/20",
    icon: "bg-emerald-500/10 border-emerald-500/20",
  },
  cyan: {
    border: "hover:border-cyan-500/40",
    tag: "bg-cyan-500/10 text-cyan-300 border-cyan-500/20",
    icon: "bg-cyan-500/10 border-cyan-500/20",
  },
  blue: {
    border: "hover:border-blue-500/40",
    tag: "bg-blue-500/10 text-blue-300 border-blue-500/20",
    icon: "bg-blue-500/10 border-blue-500/20",
  },
  purple: {
    border: "hover:border-purple-500/40",
    tag: "bg-purple-500/10 text-purple-300 border-purple-500/20",
    icon: "bg-purple-500/10 border-purple-500/20",
  },
  red: {
    border: "hover:border-red-500/40",
    tag: "bg-red-500/10 text-red-300 border-red-500/20",
    icon: "bg-red-500/10 border-red-500/20",
  },
  amber: {
    border: "hover:border-amber-500/40",
    tag: "bg-amber-500/10 text-amber-300 border-amber-500/20",
    icon: "bg-amber-500/10 border-amber-500/20",
  },
};

export default function DomainMatrix() {
  return (
    <div className="w-full max-w-6xl mx-auto px-4">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {domains.map((domain, index) => {
          const c = colorMap[domain.color];
          return (
            <div
              key={index}
              className={`glass-card rounded-2xl p-6 h-full flex flex-col gap-4 transition-colors duration-200 ${c.border}`}
            >
              <div className="flex items-start gap-3.5">
                <div className={`p-2.5 rounded-xl border ${c.icon} shrink-0`}>
                  {domain.icon}
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-100 leading-snug">
                    {domain.title}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                    {domain.description}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5 mt-auto pt-1">
                {domain.tags.map((tag, i) => (
                  <span
                    key={i}
                    className={`px-2.5 py-0.5 rounded-md text-xs font-mono border ${c.tag}`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
