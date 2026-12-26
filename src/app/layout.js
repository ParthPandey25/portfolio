import "./globals.css";

export const metadata = {
  title: "Parth Pandey — SOC Analyst | VAPT | Network & Cloud Security",
  description:
    "Cybersecurity portfolio of Parth Pandey — SOC Operations, Splunk SIEM, VAPT, Enterprise Firewalls (Check Point, Palo Alto, Fortinet, Zscaler), and AWS Cloud Security.",
  keywords:
    "Parth Pandey, SOC Analyst, VAPT, Cybersecurity Portfolio, Splunk SIEM, AWS CloudTrail, Check Point, Palo Alto, Zscaler, TryHackMe",
  authors: [{ name: "Parth Pandey" }],
  openGraph: {
    title: "Parth Pandey — SOC Analyst | VAPT | Network & Cloud Security",
    description:
      "Fast, high-signal cybersecurity portfolio showcasing Blue Team SOC detection engineering, Red Team VAPT reports, and network security tools.",
    type: "website",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#070b12",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full antialiased dark">
      <body className="min-h-full flex flex-col bg-[#070b12] text-slate-200">
        {children}
      </body>
    </html>
  );
}
