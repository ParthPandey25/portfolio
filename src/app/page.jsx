import React from "react";
import TerminalHero from "@/components/TerminalHero";
import DomainMatrix from "@/components/DomainMatrix";
import ProjectVault from "@/components/ProjectVault";
import WriteupsSection from "@/components/WriteupsSection";
import CredentialGrid from "@/components/CredentialGrid";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import SectionHeader from "@/components/SectionHeader";
import Navbar from "@/components/Navbar";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata = {
  title: "Parth Pandey — SOC Analyst | VAPT | Network & Cloud Security",
  description:
    "Cybersecurity portfolio of Parth Pandey — Blue Team SOC detection engineering, Red Team VAPT, Splunk SIEM, AWS CloudTrail, and enterprise firewalls.",
};

export default function Home() {
  return (
    <main className="min-h-screen bg-transparent text-slate-200 relative">
      <Navbar />

      {/* ── 1. Hero Section ───────────────────────────────────────── */}
      <section id="hero" className="pt-24 md:pt-28 pb-8">
        <TerminalHero />
      </section>

      {/* ── 2. Featured Projects (Split by Track) ─────────────────── */}
      <section id="projects" className="mt-16 md:mt-20">
        <div className="max-w-6xl mx-auto px-4">
          <SectionHeader
            title="Featured Projects"
            subtitle="blue team / soc & red team / vapt"
            accent="cyan"
          />
        </div>
        <ProjectVault />
      </section>

      {/* ── 3. Interactive Write-ups & Investigations ─────────────── */}
      <section id="writeups" className="mt-20 md:mt-24">
        <div className="max-w-6xl mx-auto px-4">
          <SectionHeader
            title="Technical Write-ups & Investigations"
            subtitle="incident reports & walkthroughs"
            accent="emerald"
          />
        </div>
        <WriteupsSection />
      </section>

      {/* ── 4. Skills Matrix (Grouped by Domain) ──────────────────── */}
      <section id="domains" className="mt-20 md:mt-24">
        <div className="max-w-6xl mx-auto px-4">
          <SectionHeader
            title="Skills Matrix"
            subtitle="grouped by security domain"
            accent="dual"
          />
        </div>
        <DomainMatrix />
      </section>

      {/* ── 5. Experience, Labs & Certifications ──────────────────── */}
      <section id="experience-preview" className="mt-20 md:mt-24">
        <div className="max-w-6xl mx-auto px-4">
          <SectionHeader
            title="Experience & Virtual Internships"
            subtitle="hands-on industry training"
            accent="emerald"
          />
          <ExperienceTimeline limit={3} />
          <div className="mt-6 text-center">
            <Link
              href="/experience"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/10 hover:border-emerald-400/60 transition-colors font-medium text-sm"
            >
              View Full Experience Timeline <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      <section id="credentials" className="mt-20 md:mt-24">
        <div className="max-w-6xl mx-auto px-4">
          <SectionHeader
            title="Certifications & Credentials"
            subtitle="verified badges & training"
            accent="dual"
            align="center"
          />
        </div>
        <CredentialGrid limit={4} />
        <div className="mt-8 text-center">
          <Link
            href="/certifications"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10 hover:border-cyan-400/60 transition-colors font-medium text-sm"
          >
            View Full Credential Wall <ArrowRight size={14} />
          </Link>
        </div>
      </section>

      {/* ── Footer ────────────────────────────────────────────────── */}
      <footer className="mt-24 border-t border-cyan-500/15 bg-[#080d1a]/90 py-10">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
          <div>
            <p className="font-mono text-sm font-bold">
              <span className="text-emerald-400">parth</span>
              <span className="text-slate-600">@</span>
              <span className="text-cyan-400">portfolio</span>
            </p>
            <p className="text-slate-500 text-xs mt-1">
              © {new Date().getFullYear()} Parth Pandey · SOC Analyst &amp; VAPT Portfolio
            </p>
          </div>
          <nav className="flex flex-wrap gap-5 text-sm">
            <Link href="/experience" className="text-slate-400 hover:text-emerald-400 transition-colors">Experience</Link>
            <Link href="/projects" className="text-slate-400 hover:text-emerald-400 transition-colors">Projects</Link>
            <a href="https://parthpandey25.github.io/parthpandey-cyberlab/" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-cyan-300 font-medium transition-colors">
              CyberLab ↗
            </a>
            <Link href="/certifications" className="text-slate-400 hover:text-emerald-400 transition-colors">Certs</Link>
            <Link href="/publications" className="text-slate-400 hover:text-emerald-400 transition-colors">Papers</Link>
            <Link href="/contact" className="text-slate-400 hover:text-cyan-400 transition-colors">Contact</Link>
          </nav>
        </div>
      </footer>
    </main>
  );
}
