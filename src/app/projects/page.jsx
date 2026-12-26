import React from "react";
import Navbar from "@/components/Navbar";
import ProjectVault from "@/components/ProjectVault";
import SectionHeader from "@/components/SectionHeader";
import Link from "next/link";

export const metadata = {
  title: "Projects — Parth Pandey Portfolio",
  description:
    "Security engineering and software projects by Parth Pandey — Splunk SIEM SOC Lab, C++ Packet Analyzer, Enterprise Firewall Topology, and OWASP VAPT.",
};

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-transparent text-slate-200 relative">
      <Navbar />

      <div className="relative z-10 pt-28 pb-24 max-w-6xl mx-auto px-4">
        <SectionHeader
          title="Project Vault"
          subtitle="blue team / soc & red team / vapt"
          accent="cyan"
        />

        <p className="text-slate-400 text-sm leading-relaxed mb-8 max-w-2xl">
          Hands-on cybersecurity engineering and VAPT projects — Splunk SIEM detection rules,
          multi-zone firewall auditing, C++17 packet analysis, and OWASP Top 10 web hardening.
        </p>

        <ProjectVault />

        <div className="mt-12 text-center">
          <Link href="/" className="text-sm text-slate-500 hover:text-emerald-400 transition-colors font-mono">
            ← back to home
          </Link>
        </div>
      </div>
    </main>
  );
}
