/* Cyanotype Terminal - Dark Theme
 * Design: Near-black background, monochrome blue duotone, HUD dossier panels,
 *         terminal-operator voice, hairline borders, glow instead of shadow.
 * Typography: Space Grotesk (display/body), JetBrains Mono (terminal)
 */

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Github,
  Linkedin,
  Mail,
  Download,
  ExternalLink,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

/* To turn the resume button on, add a PDF to client/public and set its path here,
 * e.g. "/Reece-Niemuth-Resume.pdf". The button stays hidden while this is empty. */
const RESUME_URL: string = "";

const PORTFOLIO_REPO = "https://github.com/ReeceNiemuth/Cyber-Engineering-Portfolio";
const HOMELAB_REPO = "https://github.com/ReeceNiemuth/HomeLab-ISSE-Collection-PUBLIC";

const PROJECTS = [
  {
    name: "Patriot Command Operations System (PCOS)",
    status: "Homelab",
    description:
      "A documented, RMF-aligned lab enclave of Windows and AlmaLinux hosts, taken from categorization and STIG baselining through assessment, authorization, and continuous monitoring.",
    tags: "RMF / STIG / Splunk / Nessus",
    url: `${HOMELAB_REPO}/tree/main/showcase/pcos-project`,
  },
  {
    name: "Splunk Development",
    status: "Homelab",
    description:
      "Splunk tools built in the homelab, including end-to-end data validation with forwarder health checks and an object accountability and auditing tool.",
    tags: "Splunk / SPL",
    url: `${HOMELAB_REPO}/tree/main/showcase/splunk-dev`,
  },
  {
    name: "Cyber Knowledge Share (CKS)",
    status: "Sanitized showcase",
    description:
      "A cybersecurity knowledge base paired with a RAG assistant that gives practitioners consistent answers on governance, tooling, and policy.",
    tags: "Confluence / RAG / GRC",
    url: `${PORTFOLIO_REPO}/tree/main/projects/cks`,
  },
  {
    name: "CompliaCore",
    status: "Early development",
    description:
      "An offline-capable desktop platform that brings Nessus and STIG findings into one risk view, with a citation-backed RAG assistant for compliance guidance.",
    tags: "STIG / Nessus / Offline RAG",
    url: `${PORTFOLIO_REPO}/tree/main/projects/compliacore`,
  },
  {
    name: "AI Consensus",
    status: "Early development",
    description:
      "A terminal-style interface that sends one question to several AI models in parallel and synthesizes where they agree and disagree.",
    tags: "React / LLM APIs",
    url: `${PORTFOLIO_REPO}/tree/main/projects/ai-consensus`,
  },
  {
    name: "Cheat Sheets & Reference Guides",
    status: "Reference library",
    description:
      "Study and reference material covering certifications, security frameworks, and tooling.",
    tags: "Certifications / Frameworks / Tools",
    url: `${PORTFOLIO_REPO}/tree/main/documentation/cheatsheets_%26_reference_docs`,
  },
];

const COMMUNITY = [
  {
    title: "ISC2 Curriculum Developer",
    description:
      "Contribute updates that keep ISC2 certification curriculum current with modern technology and practice.",
  },
  {
    title: "Keynote Speaker & Panel Host",
    description:
      "Delivered a keynote and hosted a panel at the Lockheed Martin Engineering Symposium.",
  },
  {
    title: "Career Mentor",
    description:
      "Mentor five entry-level and mid-career cybersecurity and IT professionals.",
  },
];

const CERT_GROUPS = [
  {
    org: "ISC2",
    certs: [
      { name: "CISSP", full: "Certified Information Systems Security Professional" },
      { name: "ISSAP", full: "Information Systems Security Architecture Professional" },
      { name: "ISSEP", full: "Information Systems Security Engineering Professional" },
      { name: "ISSMP", full: "Information Systems Security Management Professional" },
      { name: "CCSP", full: "Certified Cloud Security Professional" },
      { name: "CSSLP", full: "Certified Secure Software Lifecycle Professional" },
      { name: "SSCP", full: "Systems Security Certified Practitioner" },
    ],
  },
  {
    org: "Splunk",
    certs: [
      { name: "Enterprise Architect", full: "Splunk Enterprise Certified Architect" },
      { name: "Enterprise Admin", full: "Splunk Enterprise Certified Admin" },
      { name: "Advanced Power User", full: "Splunk Core Certified Advanced Power User" },
      { name: "Power User", full: "Splunk Core Certified Power User" },
    ],
  },
  {
    org: "CompTIA",
    certs: [
      { name: "SecurityX", full: "Advanced Security Practitioner (formerly CASP+)" },
      { name: "PenTest+", full: "Penetration Testing" },
      { name: "CySA+", full: "Cybersecurity Analyst" },
      { name: "Security+", full: "Core Cybersecurity" },
      { name: "Network+", full: "Networking Concepts and Operations" },
      { name: "A+", full: "IT Fundamentals and Technical Support" },
      { name: "Project+", full: "IT Project Management" },
    ],
  },
  {
    org: "Additional",
    certs: [
      { name: "ITIL 4 Foundation", full: "IT Service Management" },
      { name: "Genesys Cloud Professional", full: "Genesys Cloud CX Platform" },
      { name: "Linux Essentials", full: "Linux Professional Institute (LPI)" },
    ],
  },
];

const WORDMARK = "REECE NIEMUTH";
const DECODE_GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&/\\<>[]{}=+*";

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return reduced;
}

function useTerminalClock() {
  const [clock, setClock] = useState("");
  useEffect(() => {
    const tick = () => setClock(new Date().toTimeString().slice(0, 8));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return clock;
}

function useDecodeText(text: string, duration: number, reduced: boolean) {
  const [display, setDisplay] = useState(reduced ? text : "");
  useEffect(() => {
    if (reduced) {
      setDisplay(text);
      return;
    }
    let raf = 0;
    let start: number | null = null;
    const step = (ts: number) => {
      if (start === null) start = ts;
      const p = Math.min((ts - start) / duration, 1);
      const resolved = Math.floor(p * text.length);
      let out = text.slice(0, resolved);
      for (let i = resolved; i < text.length; i++) {
        out += text[i] === " " || text[i] === "\n" ? text[i] : DECODE_GLYPHS[Math.floor(Math.random() * DECODE_GLYPHS.length)];
      }
      setDisplay(out);
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [text, duration, reduced]);
  return display;
}

/** Wireframe icosahedron — rotating polyhedron rendered on a 2D canvas. */
function WireframeObject({ reduced }: { reduced: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const phi = (1 + Math.sqrt(5)) / 2;
    const raw: [number, number, number][] = [
      [-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0],
      [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi],
      [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1],
    ];
    const vertices = raw.map(([x, y, z]) => {
      const n = Math.hypot(x, y, z);
      return [x / n, y / n, z / n] as [number, number, number];
    });
    const edges: [number, number][] = [];
    for (let i = 0; i < vertices.length; i++) {
      for (let j = i + 1; j < vertices.length; j++) {
        const [ax, ay, az] = vertices[i];
        const [bx, by, bz] = vertices[j];
        if (Math.hypot(ax - bx, ay - by, az - bz) < 1.2) edges.push([i, j]);
      }
    }

    const LINE = "74, 158, 255";
    const NODE = "186, 212, 245";
    let t = reduced ? 0.7 : 0;
    let raf = 0;

    const draw = () => {
      const W = canvas.width;
      const H = canvas.height;
      const S = Math.min(W, H) * 0.36;
      ctx.clearRect(0, 0, W, H);
      ctx.shadowBlur = 10;
      ctx.shadowColor = `rgba(${LINE}, 0.55)`;

      const ax = t * 0.6;
      const ay = t;
      const pts = vertices.map(([x, y, z]) => {
        const rx = x * Math.cos(ay) + z * Math.sin(ay);
        let rz = -x * Math.sin(ay) + z * Math.cos(ay);
        const ry = y * Math.cos(ax) - rz * Math.sin(ax);
        rz = y * Math.sin(ax) + rz * Math.cos(ax);
        const per = 2.6 / (2.6 + rz);
        return { x: W / 2 + rx * S * per, y: H / 2 + ry * S * per, z: rz };
      });

      edges.forEach(([i, j]) => {
        const a = pts[i];
        const b = pts[j];
        const depth = 1 - ((a.z + b.z) / 2 + 1) / 2;
        ctx.strokeStyle = `rgba(${LINE}, ${(0.16 + depth * 0.66).toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      });

      pts.forEach((p) => {
        const depth = 1 - (p.z + 1) / 2;
        ctx.fillStyle = `rgba(${NODE}, ${(0.25 + depth * 0.6).toFixed(3)})`;
        ctx.fillRect(p.x - 1, p.y - 1, 2, 2);
      });
    };

    if (reduced) {
      draw();
      return;
    }
    const loop = () => {
      t += 0.004 * 1.0;
      draw();
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [reduced]);

  return (
    <div className="obj relative border border-border bg-card">
      <span className="tick absolute w-2.5 h-2.5 border-0 border-primary top-[-1px] left-[-1px] border-t border-l" aria-hidden="true"></span>
      <span className="tick absolute w-2.5 h-2.5 border-0 border-primary top-[-1px] right-[-1px] border-t border-r" aria-hidden="true"></span>
      <span className="tick absolute w-2.5 h-2.5 border-0 border-primary bottom-[-1px] left-[-1px] border-b border-l" aria-hidden="true"></span>
      <span className="tick absolute w-2.5 h-2.5 border-0 border-primary bottom-[-1px] right-[-1px] border-b border-r" aria-hidden="true"></span>
      <canvas ref={canvasRef} width={560} height={420} className="block w-full h-auto" />
    </div>
  );
}

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Community", href: "#community" },
  { label: "Portfolio", href: "#projects" },
  { label: "Certs", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

export default function Home() {
  const reducedMotion = useReducedMotion();
  const clock = useTerminalClock();
  const wordmark = useDecodeText(WORDMARK, 900, reducedMotion);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-in");
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll(".fade-on-scroll").forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-sm border-b border-border">
        <div className="container mx-auto">
          <div className="flex items-center justify-between h-16 font-mono text-xs tracking-[0.14em] uppercase">
            <a href="#" className="font-medium text-foreground inline-flex items-center">
              R.NIEMUTH
              <span className="nav-cursor" aria-hidden="true"></span>
            </a>
            <div className="hidden md:flex items-center gap-4 lg:gap-6">
              {NAV_LINKS.map((link) => (
                <a key={link.href} href={link.href} className="text-muted-foreground transition-kinetic hover:text-primary">
                  {link.label}
                </a>
              ))}
            </div>
            <div className="hidden lg:flex items-center text-muted-foreground">
              <span>{clock}</span>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-16 overflow-hidden border-b border-border">
        <div className="container relative z-10 py-24">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            {/* Left: Text Content */}
            <div className="space-y-7">
              <div className="font-mono text-xs tracking-[0.18em] uppercase text-muted-foreground">
                &gt; INITIALIZING PROFILE... <span className="text-primary">OK</span>
              </div>

              <h1
                className="font-bold tracking-tight leading-[0.98] text-6xl md:text-8xl whitespace-pre-wrap"
                style={{ textShadow: "0 0 10px var(--ice-glow)" }}
              >
                {wordmark.replace(" ", "\n")}
              </h1>

              <p className="max-w-lg text-base md:text-lg leading-relaxed text-muted-foreground">
                <strong className="block text-xl md:text-2xl font-medium tracking-tight text-foreground mb-3">
                  Systems Security Engineer
                </strong>
                I secure the systems others depend on. Focused on security architecture, AI/ML
                security, data science, and automating outdated workflows into extinction.
              </p>

              <div className="flex flex-wrap gap-3.5 pt-2">
                <Button size="lg" className="transition-kinetic hover-glow" asChild>
                  <a href="#contact">
                    <span aria-hidden="true" className="mr-2">&gt;</span>
                    Get In Touch
                  </a>
                </Button>
                {RESUME_URL && (
                  <Button size="lg" variant="outline" className="transition-kinetic" asChild>
                    <a href={RESUME_URL} download>
                      <span aria-hidden="true" className="mr-2 text-primary">$</span>
                      Download Resume
                    </a>
                  </Button>
                )}
                <Button size="lg" variant="outline" className="transition-kinetic" asChild>
                  <a href="https://www.linkedin.com/in/reeceniemuth" target="_blank" rel="noopener noreferrer">
                    <Linkedin className="mr-2 h-4 w-4" />
                    LinkedIn
                  </a>
                </Button>
                <Button size="lg" variant="outline" className="transition-kinetic" asChild>
                  <a href="https://github.com/reeceniemuth" target="_blank" rel="noopener noreferrer">
                    <Github className="mr-2 h-4 w-4" />
                    GitHub
                  </a>
                </Button>
              </div>
            </div>

            {/* Right: Wireframe polyhedron focal element */}
            <div className="hidden md:block">
              <WireframeObject reduced={reducedMotion} />
            </div>
          </div>
        </div>
      </section>

      <div className="hairline-rule"></div>

      {/* About Section */}
      <section id="about" className="py-24 fade-on-scroll">
        <div className="container">
          <div className="grid md:grid-cols-12 gap-12">
            <div className="md:col-span-5">
              <div className="section-eyebrow mb-4">// 01_ABOUT</div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">About Me</h2>
            </div>
            <div className="md:col-span-7 space-y-6 text-muted-foreground">
              <p>
                I've been a computer nerd my whole life. Started tinkering with old tower PCs in my grandfather's garage, 
                built gaming rigs with friends, got into robotics and electronics in high school. After serving in the 
                Marine Corps with engineer units, I discovered cybersecurity through all the "cyber warfare" 
                talk happening in the military. It clicked immediately: a field that combined my love for technology, 
                protecting critical systems, and the constant hunt for better tools and solutions.
              </p>
              <p>
                Now I work as an <strong className="text-foreground">Information Systems Security Engineer (ISSE)</strong> and
                the <strong className="text-foreground">AI Champion</strong> for my business area, specializing in{" "}
                <strong className="text-foreground">DoD RMF, JSIG, NIST SP 800-53, and STIGs</strong> across diverse
                defense environments. I blend risk management and compliance with hands-on engineering, building
                automation, dashboards, and security tooling, and I advise teams on how to secure the AI/ML solutions
                they want to field. My goal is to translate dense security requirements into practical, code-driven
                solutions that actually make people's lives easier.
              </p>
              <p>
                What gets me out of bed is hearing someone say, <em>"This is great, this will save us so much time."</em> I love 
                the relentless pace of this field, the endless stack of knowledge to master, and the challenge of staying ahead 
                of the next big tool or threat. Right now, I'm pursuing my <strong className="text-foreground">Doctor of
                Engineering in Cybersecurity Analytics</strong>, researching how local LLMs can detect threats in
                security logs, while building passion projects in AI-assisted security tooling and compliance automation.
              </p>
              <p>
                When I'm not working, I'm in my homelab running the "Patriot Command Operations System (PCOS)", a fully
                documented environment where I practice the entire system lifecycle per NIST and RMF, run Kubernetes and
                local LLM inference, and keep my skills sharp (in other words... a system I'm allowed to break!).
              </p>
              
              <div className="mt-12">
                <h3 className="text-xl font-bold mb-6 text-foreground">Core Competencies</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {[
                    "Systems Security Engineering", "Security Architecture", "AI/ML Security",
                    "RMF & JSIG", "NIST SP 800-53", "STIG Hardening",
                    "SIEM Engineering", "Continuous Monitoring", "Compliance Automation"
                  ].map((skill) => (
                    <div 
                      key={skill}
                      className="flex items-center gap-2 p-3 border border-border rounded transition-kinetic hover:border-primary hover:bg-primary/5"
                    >
                      <div className="w-1 h-1 bg-primary rounded-full"></div>
                      <span className="section-tag">{skill}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="hairline-rule"></div>

      {/* Professional Experience Section */}
      <section id="experience" className="py-24 fade-on-scroll">
        <div className="container">
          <div className="section-eyebrow mb-4">// 02_EXPERIENCE</div>
          <h2 className="text-4xl md:text-5xl font-bold mb-12">Professional Experience</h2>
          
          <Tabs defaultValue="lockheed" className="w-full">
            <TabsList className="grid w-full grid-cols-1 md:grid-cols-2 lg:grid-cols-4 h-auto gap-2 bg-transparent">
              <TabsTrigger 
                value="lockheed" 
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-kinetic h-auto py-4 px-6 text-left justify-start border border-border data-[state=active]:border-primary"
              >
                <div>
                  <div className="font-bold">Lockheed Martin</div>
                  <div className="text-xs opacity-70">Jun 2025 - Present</div>
                </div>
              </TabsTrigger>
              <TabsTrigger 
                value="aws" 
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-kinetic h-auto py-4 px-6 text-left justify-start border border-border data-[state=active]:border-primary"
              >
                <div>
                  <div className="font-bold">Amazon Web Services</div>
                  <div className="text-xs opacity-70">Dec 2023 - Jun 2025</div>
                </div>
              </TabsTrigger>
              <TabsTrigger 
                value="voxai" 
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-kinetic h-auto py-4 px-6 text-left justify-start border border-border data-[state=active]:border-primary"
              >
                <div>
                  <div className="font-bold">Voxai Solutions Inc.</div>
                  <div className="text-xs opacity-70">Jul 2023 - Dec 2023</div>
                </div>
              </TabsTrigger>
              <TabsTrigger 
                value="usmc" 
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-kinetic h-auto py-4 px-6 text-left justify-start border border-border data-[state=active]:border-primary"
              >
                <div>
                  <div className="font-bold">United States Marine Corps</div>
                  <div className="text-xs opacity-70">2018 - 2022</div>
                </div>
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="lockheed" className="mt-8">
              <Card className="p-8 border-2 transition-kinetic hover-glow">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold mb-1">Information Systems Security Engineer (ISSE)</h3>
                    <a
                      href="https://www.lockheedmartin.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:underline inline-flex items-center gap-1"
                    >
                      Lockheed Martin <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                  <div className="text-sm text-muted-foreground mt-2 md:mt-0 md:text-right">
                    <div className="font-semibold">Jun 2025 – Present</div>
                    <div>Grand Prairie, TX</div>
                  </div>
                </div>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <span>Serve as ISSE, engineering security controls and driving RMF and JSIG accreditation from categorization through ATO and continuous monitoring</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <span>Architect and administer the Splunk environments used for audit collection, correlation, and compliance reporting across contractor systems, including air-gapped environments</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <span>Implement NIST 800-53 controls and automate audit and compliance workflows with Qmulos (Q-Audit and Q-Compliance), Splunk, Nessus, and other system automation solutions</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <span>Perform STIG and SCAP hardening across Windows, Linux, and network platforms to maintain DoD compliance and audit readiness</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <span>Partner with ISSM leadership to sustain ATO posture and remediate vulnerabilities quickly</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <span>Serve as business area AI Champion, piloting AI projects and acting as a key point of contact for securing AI/ML solutions</span>
                  </li>
                </ul>
              </Card>
            </TabsContent>
            
            <TabsContent value="aws" className="mt-8">
              <Card className="p-8 border-2 transition-kinetic hover-glow">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold mb-1">Cloud Information Security Specialist (Trust & Safety)</h3>
                    <a 
                      href="https://aws.amazon.com" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-primary hover:underline inline-flex items-center gap-1"
                    >
                      Amazon Web Services <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                  <div className="text-sm text-muted-foreground mt-2 md:mt-0 md:text-right">
                    <div className="font-semibold">Dec 2023 – Jun 2025</div>
                    <div>Remote</div>
                  </div>
                </div>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <span>Protected 25+ AWS service lines, proactively mitigating 3,000+ threats through advanced log analysis</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <span>Developed automation scripts in Python, Bash, and Java, streamlining incident handling and boosting team efficiency</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <span>Oversaw 10,000+ global abuse cases, cutting response times by 23% and raising customer trust scores</span>
                  </li>
                </ul>
              </Card>
            </TabsContent>
            
            <TabsContent value="voxai" className="mt-8">
              <Card className="p-8 border-2 transition-kinetic hover-glow">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold mb-1">Cloud Network Operations Analyst</h3>
                    <a 
                      href="https://voxaisolutions.com" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-primary hover:underline inline-flex items-center gap-1"
                    >
                      Voxai Solutions Inc. <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                  <div className="text-sm text-muted-foreground mt-2 md:mt-0 md:text-right">
                    <div className="font-semibold">Jul 2023 – Dec 2023</div>
                    <div>Coppell, TX</div>
                  </div>
                </div>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <span>Engineered ServiceNow integrations with third-party monitoring & incident response platforms</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <span>Delivered 24/7 on-call support, safeguarding uptime and reliability of enterprise networks</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <span>Authored network baselines, SOPs, and training playbooks, standardizing team operations and reducing escalations</span>
                  </li>
                </ul>
              </Card>
            </TabsContent>
            
            <TabsContent value="usmc" className="mt-8">
              <Card className="p-8 border-2 transition-kinetic hover-glow">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold mb-1">Sergeant / Section Lead (MOS 1161)</h3>
                    <div className="text-primary">United States Marine Corps</div>
                  </div>
                  <div className="text-sm text-muted-foreground mt-2 md:mt-0 md:text-right">
                    <div className="font-semibold">2018 – 2022</div>
                    <div>NC & Okinawa</div>
                  </div>
                </div>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <span>Directed technical teams in six global military operations, supporting infrastructure, electronics, and communications for engineer units</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <span>Achieved top 1% graduate status at the USMC Non-Commissioned Officer Course for ethical leadership</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <span>Mentored and developed junior Marines, driving mission readiness and system efficiency improvements</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <span>Awarded the Navy and Marine Corps Achievement Medal and the Marine Corps Good Conduct Medal</span>
                  </li>
                </ul>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      <div className="hairline-rule"></div>

      {/* Education Section */}
      <section 
        id="education" 
        className="py-24 fade-on-scroll relative"
      >
        {/* Subtle gradient background */}
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-card/20"></div>
        
        <div className="container relative z-10">
          <div className="section-eyebrow mb-4">// 03_EDUCATION</div>
          <h2 className="text-4xl md:text-5xl font-bold mb-12">Education</h2>
          
          <div className="space-y-6">
            <Card className="p-8 border-2 transition-kinetic hover:border-primary hover-glow">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-bold mb-2">Doctor of Engineering (D.Eng.) in Cybersecurity Analytics</h3>
                  <a 
                    href="https://www.gwu.edu" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-primary hover:underline inline-flex items-center gap-1"
                  >
                    George Washington University <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
                <div className="text-right text-sm text-muted-foreground">
                  Expected December 2027
                </div>
              </div>
              <p className="text-muted-foreground">
                Conducting original, applied research on business-impacting cybersecurity problems, with emphasis on 
                automation and AI/ML-enabled security products, federal compliance optimization, and modernizing outdated 
                practices across national security environments.
              </p>
              <p className="text-muted-foreground mt-4">
                <strong className="text-foreground">Praxis research:</strong> measuring how deterministic reduction of
                Linux security logs affects the accuracy and speed of threat detection with local LLMs.
              </p>
            </Card>

            <Card className="p-8 border-2 transition-kinetic hover:border-primary hover-glow">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-bold mb-2">Master of Business Administration (MBA), IT Management</h3>
                  <a 
                    href="https://www.wgu.edu" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-primary hover:underline inline-flex items-center gap-1"
                  >
                    Western Governors University <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
              <p className="text-muted-foreground">
                Focused on enterprise IT operations, governance, and executive decision-making, strengthening business 
                acumen and strategic leadership to complement military leadership experience.
              </p>
            </Card>

            <Card className="p-8 border-2 transition-kinetic hover:border-primary hover-glow">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-bold mb-2">Bachelor of Science (B.S.), Cybersecurity and Information Assurance</h3>
                  <a 
                    href="https://www.wgu.edu" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-primary hover:underline inline-flex items-center gap-1"
                  >
                    Western Governors University <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
              <p className="text-muted-foreground">
                Broad, hands-on curriculum spanning AI/ML concepts, data analytics, cloud security, networking, digital 
                forensics, penetration testing, and CTF-based adversarial thinking.
              </p>
            </Card>

            <Card className="p-8 border-2 transition-kinetic hover:border-primary hover-glow">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-bold mb-2">Undergraduate Coursework, Computer Science</h3>
                  <a 
                    href="https://www.tcu.edu" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-primary hover:underline inline-flex items-center gap-1"
                  >
                    Texas Christian University <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
              <p className="text-muted-foreground">
                Completed two years of CS coursework including assembly-level programming, data structures, and Java, 
                building a strong foundation in low-level systems and algorithms.
              </p>
            </Card>
          </div>
        </div>
      </section>

      <div className="hairline-rule"></div>

      {/* Community Section */}
      <section id="community" className="py-24 fade-on-scroll">
        <div className="container">
          <div className="section-eyebrow mb-4">// 04_COMMUNITY</div>
          <h2 className="text-4xl md:text-5xl font-bold mb-12">Leadership & Community</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {COMMUNITY.map((item) => (
              <Card key={item.title} className="p-6 border-2 gap-3">
                <h3 className="text-lg font-bold">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <div className="hairline-rule"></div>

      {/* Cyber Portfolio Section */}
      <section id="projects" className="py-24 fade-on-scroll">
        <div className="container">
          <div className="section-eyebrow mb-4">// 05_PORTFOLIO</div>
          <h2 className="text-4xl md:text-5xl font-bold mb-12">Cyber Engineering Portfolio</h2>
          
          {/* Featured Portfolio Card */}
          <a 
            href={PORTFOLIO_REPO}
            target="_blank" 
            rel="noopener noreferrer"
            className="block group transition-kinetic mb-12"
          >
            <Card className="relative overflow-hidden border-2 transition-kinetic hover:border-primary hover:shadow-[0_10px_22px_-8px_var(--blue-glow)] cursor-pointer min-h-80">
              {/* Gradient background */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-background"></div>
              
              {/* Content */}
              <div className="relative flex-1 flex flex-col justify-between p-8 md:p-12">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/20 rounded border border-primary/50 mb-4 group-hover:bg-primary/30 transition-kinetic">
                    <Github className="h-4 w-4 text-primary" />
                    <span className="section-tag text-xs">GitHub Repository</span>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <p className="text-muted-foreground text-lg">
                      Comprehensive collection of cybersecurity projects, tools, and documentation showcasing hands-on security engineering,
                      compliance automation, and infrastructure hardening across RMF, NIST, and federal standards.
                    </p>
                  </div>
                  
                  <div className="flex items-center gap-2 text-primary group-hover:gap-3 transition-all">
                    <span className="font-bold">Explore on GitHub</span>
                    <ExternalLink className="h-5 w-5" />
                  </div>
                </div>
              </div>
            </Card>
          </a>

          {/* Featured projects: edit the PROJECTS list at the top of this file */}
          <div>
            <h3 className="text-2xl font-bold mb-6 text-foreground">Featured Projects</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {PROJECTS.map((project) => (
                <a
                  key={project.name}
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group"
                >
                  <Card className="h-full p-6 gap-3 border-2 transition-kinetic hover:border-primary hover:bg-card/80 hover-glow">
                    <div className="section-tag">{project.status}</div>
                    <h4 className="text-lg font-bold group-hover:text-primary transition-kinetic">
                      {project.name}
                    </h4>
                    <p className="text-sm text-muted-foreground">{project.description}</p>
                    <div className="flex items-end justify-between gap-3 mt-auto pt-2">
                      <span className="section-tag">{project.tags}</span>
                      <ExternalLink className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-primary transition-kinetic" />
                    </div>
                  </Card>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="hairline-rule"></div>

      {/* Skills & Tools Expertise Section */}
      <section id="skills" className="py-24 fade-on-scroll">
        <div className="container">
          <div className="section-eyebrow mb-4">// 06_SKILLS</div>
          <h2 className="text-4xl md:text-5xl font-bold mb-12">Skills & Tools Expertise</h2>
          
          <div className="space-y-12">
            {/* Programming & Scripting */}
            <div>
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <span className="section-tag">[ CODE ]</span>
                <span>Programming & Scripting</span>
              </h3>
              <div className="flex flex-wrap gap-3">
                {['Python', 'PowerShell', 'Bash', 'Java', 'C', 'Node.js', 'Go'].map((skill) => (
                  <div key={skill} className="px-4 py-2 bg-card border border-primary/30 rounded-lg text-sm font-medium transition-kinetic hover:border-primary hover:bg-primary/10 hover-glow">
                    {skill}
                  </div>
                ))}
              </div>
            </div>

            {/* Operating Systems & Virtualization */}
            <div>
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <span className="section-tag">[ OS ]</span>
                <span>Operating Systems & Virtualization</span>
              </h3>
              <div className="flex flex-wrap gap-3">
                {['Linux', 'Windows', 'VMware', 'Hyper-V', 'KVM'].map((skill) => (
                  <div key={skill} className="px-4 py-2 bg-card border border-primary/30 rounded-lg text-sm font-medium transition-kinetic hover:border-primary hover:bg-primary/10 hover-glow">
                    {skill}
                  </div>
                ))}
              </div>
            </div>

            {/* Security Tools & Frameworks */}
            <div>
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <span className="section-tag">[ SEC ]</span>
                <span>Security Tools & Frameworks</span>
              </h3>
              <div className="flex flex-wrap gap-3">
                {['Splunk', 'Nessus', 'Qmulos', 'SCAP / OpenSCAP', 'DISA STIG', 'NIST RMF', 'JSIG'].map((skill) => (
                  <div key={skill} className="px-4 py-2 bg-card border border-primary/30 rounded-lg text-sm font-medium transition-kinetic hover:border-primary hover:bg-primary/10 hover-glow">
                    {skill}
                  </div>
                ))}
              </div>
            </div>

            {/* AI/ML Engineering */}
            <div>
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <span className="section-tag">[ AI ]</span>
                <span>AI/ML Engineering</span>
              </h3>
              <div className="flex flex-wrap gap-3">
                {['Local LLM Inference', 'llama.cpp', 'RAG', 'ChromaDB', 'FastAPI', 'Model Context Protocol (MCP)'].map((skill) => (
                  <div key={skill} className="px-4 py-2 bg-card border border-primary/30 rounded-lg text-sm font-medium transition-kinetic hover:border-primary hover:bg-primary/10 hover-glow">
                    {skill}
                  </div>
                ))}
              </div>
            </div>

            {/* Cloud Platforms */}
            <div>
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <span className="section-tag">[ CLOUD ]</span>
                <span>Cloud Platforms</span>
              </h3>
              <div className="flex flex-wrap gap-3">
                {['AWS', 'Azure', 'GCP'].map((skill) => (
                  <div key={skill} className="px-4 py-2 bg-card border border-primary/30 rounded-lg text-sm font-medium transition-kinetic hover:border-primary hover:bg-primary/10 hover-glow">
                    {skill}
                  </div>
                ))}
              </div>
            </div>

            {/* DevOps & Other Tools */}
            <div>
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <span className="section-tag">[ OPS ]</span>
                <span>DevOps & Other Tools</span>
              </h3>
              <div className="flex flex-wrap gap-3">
                {['Git', 'Docker', 'Kubernetes (K3s)', 'Ansible', 'Markdown', 'ServiceNow', 'Terraform'].map((skill) => (
                  <div key={skill} className="px-4 py-2 bg-card border border-primary/30 rounded-lg text-sm font-medium transition-kinetic hover:border-primary hover:bg-primary/10 hover-glow">
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="hairline-rule"></div>

      {/* Certifications Section */}
      <section id="certifications" className="py-24 fade-on-scroll">
        <div className="container">
          <div className="section-eyebrow mb-4">// 07_CERTIFICATIONS</div>
          <h2 className="text-4xl md:text-5xl font-bold mb-12">Certifications</h2>
          
          <div className="space-y-12">
            {CERT_GROUPS.map((group) => (
              <div key={group.org}>
                <h3 className="text-xl font-bold mb-6">{group.org}</h3>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {group.certs.map((cert) => (
                    <Card key={cert.name} className="p-5 gap-1 border-2">
                      <div className="font-bold text-lg">{cert.name}</div>
                      <div className="text-sm text-muted-foreground">{cert.full}</div>
                    </Card>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="hairline-rule"></div>

      {/* Contact Section */}
      <section 
        id="contact" 
        className="py-24 fade-on-scroll relative"
      >
        {/* Gradient background */}
        <div className="absolute inset-0 bg-gradient-to-t from-primary/5 via-background to-background"></div>
        
        <div className="container relative z-10">
          <div className="max-w-2xl mx-auto text-center">
            <div className="section-eyebrow mb-4">// 08_CONTACT</div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Get In Touch</h2>
            <p className="text-lg text-muted-foreground mb-12">
              Feel free to reach out! Whether you have a question about cybersecurity, want to collaborate on a project, 
              or just want to connect.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button 
                size="lg" 
                className="transition-kinetic hover:scale-105 hover-glow"
                asChild
              >
                <a href="mailto:reece@reeceniemuth.com">
                  <Mail className="mr-2 h-4 w-4" />
                  Email Me
                </a>
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="transition-kinetic hover:scale-105"
                asChild
              >
                <a href="https://github.com/reeceniemuth" target="_blank" rel="noopener noreferrer">
                  <Github className="mr-2 h-4 w-4" />
                  GitHub
                </a>
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="transition-kinetic hover:scale-105"
                asChild
              >
                <a href="https://www.linkedin.com/in/reeceniemuth" target="_blank" rel="noopener noreferrer">
                  <Linkedin className="mr-2 h-4 w-4" />
                  LinkedIn
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-border">
        <div className="container">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="section-tag">
              © {new Date().getFullYear()} Reece Niemuth. All rights reserved.
            </div>
            <div className="flex gap-6">
              <a 
                href="https://github.com/reeceniemuth" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-kinetic"
              >
                <Github className="h-5 w-5" />
              </a>
              <a 
                href="https://www.linkedin.com/in/reeceniemuth" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-kinetic"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a 
                href="mailto:reece@reeceniemuth.com"
                className="text-muted-foreground hover:text-primary transition-kinetic"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
