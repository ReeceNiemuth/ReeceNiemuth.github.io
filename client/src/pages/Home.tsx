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
  Star,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface GitHubRepo {
  name: string;
  description: string;
  url: string;
  stars: number;
  language: string;
}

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
  { label: "Portfolio", href: "#projects" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

export default function Home() {
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState(true);
  const reducedMotion = useReducedMotion();
  const clock = useTerminalClock();
  const wordmark = useDecodeText(WORDMARK, 900, reducedMotion);

  useEffect(() => {
    // Fetch GitHub repos for the portfolio
    fetch('https://api.github.com/users/reeceniemuth/repos?sort=stars&per_page=6')
      .then(res => res.json())
      .then(data => {
        const filtered = data
          .filter((repo: any) => repo.name.toLowerCase().includes('cyber') || repo.name.toLowerCase().includes('security') || repo.stargazers_count > 0)
          .slice(0, 6)
          .map((repo: any) => ({
            name: repo.name,
            description: repo.description || 'No description available',
            url: repo.html_url,
            stars: repo.stargazers_count,
            language: repo.language || 'N/A'
          }));
        setRepos(filtered);
      })
      .catch(err => console.error('Failed to fetch repos:', err))
      .finally(() => setLoading(false));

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
            <div className="hidden md:flex items-center gap-6">
              {NAV_LINKS.map((link) => (
                <a key={link.href} href={link.href} className="text-muted-foreground transition-kinetic hover:text-primary">
                  {link.label}
                </a>
              ))}
            </div>
            <div className="hidden sm:flex items-center text-muted-foreground">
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
                An expert in securing the systems others depend on. Passionate about Security
                Architecture, Data Science, AI/ML Integration, and Automating outdated workflows
                into extinction.
              </p>

              <div className="flex flex-wrap gap-3.5 pt-2">
                <Button size="lg" className="transition-kinetic hover-glow" asChild>
                  <a href="#contact">
                    <span aria-hidden="true" className="mr-2">&gt;</span>
                    Get In Touch
                  </a>
                </Button>
                <Button size="lg" variant="outline" className="transition-kinetic" asChild>
                  <a href="#" download>
                    <span aria-hidden="true" className="mr-2 text-primary">$</span>
                    Download Resume
                  </a>
                </Button>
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
                Marine Corps as an engineer focused on electronics, I discovered cybersecurity through all the "cyber warfare" 
                talk happening in the military. It clicked immediately: a field that combined my love for technology, 
                protecting critical systems, and the constant hunt for better tools and solutions.
              </p>
              <p>
                Now I work as a <strong className="text-foreground">Senior Information System Security Engineer (ISSE)</strong> and 
                hybrid cybersecurity professional, specializing in <strong className="text-foreground">DoD RMF, JSIG, NIST SP 800-53, 
                and STIGs</strong> across various diverse defense environments. I blend risk management and compliance with hands-on 
                engineering, building automation, dashboards, and security tooling using Python, PowerShell, Bash, Splunk, Nessus, 
                SCAP, and more. My goal is to translate dense security requirements into practical, code-driven solutions that 
                actually make people's lives easier.
              </p>
              <p>
                What gets me out of bed is hearing someone say, <em>"This is great, this will save us so much time."</em> I love 
                the relentless pace of this field, the endless stack of knowledge to master, and the challenge of staying ahead 
                of the next big tool or threat. Right now, I'm pursuing my <strong className="text-foreground">Doctorate in 
                Cybersecurity Analytics</strong> while building passion projects in AI-assisted security tooling and federal 
                compliance automation.
              </p>
              <p>
                When I'm not working, I'm in my homelab running the "Patriot Command Operations System (PCOS)"; a fully 
                documented environment where I practice the entire system lifecycle per NIST and RMF, and various technical upskilling activities (in other words... a system I'm allowed to break!).
              </p>
              
              <div className="mt-12">
                <h3 className="text-xl font-bold mb-6 text-foreground">Core Competencies</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {[
                    "RMF", "NIST 800-53", "JSIG", "STIG",
                    "AWS Security", "Python", "PowerShell", "Bash",
                    "Splunk", "Nessus", "SCAP", "OpenSCAP",
                    "Linux", "Automation", "AI/ML"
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
            <TabsList className="grid w-full grid-cols-1 md:grid-cols-4 h-auto gap-2 bg-transparent">
              <TabsTrigger 
                value="lockheed" 
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-kinetic h-auto py-4 px-6 text-left justify-start border border-border data-[state=active]:border-primary"
              >
                <div>
                  <div className="font-bold">Lockheed Martin</div>
                  <div className="text-xs opacity-70">2025 - Present</div>
                </div>
              </TabsTrigger>
              <TabsTrigger 
                value="aws" 
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-kinetic h-auto py-4 px-6 text-left justify-start border border-border data-[state=active]:border-primary"
              >
                <div>
                  <div className="font-bold">Amazon Web Services</div>
                  <div className="text-xs opacity-70">2023 - 2025</div>
                </div>
              </TabsTrigger>
              <TabsTrigger 
                value="voxai" 
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-kinetic h-auto py-4 px-6 text-left justify-start border border-border data-[state=active]:border-primary"
              >
                <div>
                  <div className="font-bold">Voxai Solutions Inc.</div>
                  <div className="text-xs opacity-70">2022 - 2023</div>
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
                    <div className="font-semibold">2025 – Present</div>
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
                    <span>Architect and administer the Splunk environments used for audit collection, correlation, and compliance reporting across various, air-gapped contractor systems</span>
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
                    <span>Partner with ISSM leadership to sustain ATO posture and remediate vulnerabilities quickly, and pilot AI and ML integration as the business area AI Champion</span>
                  </li>
                </ul>
              </Card>
            </TabsContent>
            
            <TabsContent value="aws" className="mt-8">
              <Card className="p-8 border-2 transition-kinetic hover-glow">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold mb-1">Information Security Specialist (Trust & Safety)</h3>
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
                    <div className="font-semibold">2023 – 2025</div>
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
                    <div className="font-semibold">2023</div>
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
                    <span>Directed technical teams in six global military operations, enforcing strict cybersecurity and mission protocols</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <span>Achieved top 1% graduate status at the USMC Non-Commissioned Officer Course for ethical leadership</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <span>Mentored and developed junior Marines, driving mission readiness and system efficiency improvements</span>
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
                practices across secure, classified, and national security environments.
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

      {/* Cyber Portfolio Section with GitHub Repos */}
      <section id="projects" className="py-24 fade-on-scroll">
        <div className="container">
          <div className="section-eyebrow mb-4">// 04_PORTFOLIO</div>
          <h2 className="text-4xl md:text-5xl font-bold mb-12">Cyber Engineering Portfolio</h2>
          
          {/* Featured Portfolio Card */}
          <a 
            href="https://github.com/ReeceNiemuth/Cyber-Engineering-Portfolio" 
            target="_blank" 
            rel="noopener noreferrer"
            className="block group transition-kinetic mb-12"
          >
            <Card className="relative overflow-hidden border-2 transition-kinetic hover:border-primary hover:shadow-[0_10px_22px_-8px_var(--blue-glow)] cursor-pointer h-80">
              {/* Gradient background */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-background"></div>
              
              {/* Content */}
              <div className="relative h-full flex flex-col justify-between p-8 md:p-12">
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

          {/* GitHub Repos Grid */}
          <div>
            <h3 className="text-2xl font-bold mb-6 text-foreground">Recent Projects</h3>
            {loading ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <Card key={i} className="p-6 border-2 animate-pulse">
                    <div className="h-6 bg-muted rounded mb-4"></div>
                    <div className="h-4 bg-muted rounded mb-4"></div>
                    <div className="h-4 bg-muted rounded w-3/4"></div>
                  </Card>
                ))}
              </div>
            ) : repos.length > 0 ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {repos.map((repo) => (
                  <a
                    key={repo.name}
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group"
                  >
                    <Card className="h-full p-6 border-2 transition-kinetic hover:border-primary hover:bg-card/80 cursor-pointer hover-glow">
                      <div className="flex items-start justify-between mb-3">
                        <h4 className="text-lg font-bold group-hover:text-primary transition-kinetic flex-1">
                          {repo.name}
                        </h4>
                        <div className="flex items-center gap-1 text-primary text-sm">
                          <Star className="h-4 w-4 fill-current" />
                          {repo.stars}
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                        {repo.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="section-tag text-xs">{repo.language}</span>
                        <ExternalLink className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-kinetic" />
                      </div>
                    </Card>
                  </a>
                ))}
              </div>
            ) : (
              <Card className="p-8 border-2 text-center text-muted-foreground">
                <p>Unable to load projects. Visit your GitHub profile directly.</p>
              </Card>
            )}
          </div>
        </div>
      </section>

      <div className="hairline-rule"></div>

      <div className="hairline-rule"></div>

      {/* Skills & Tools Expertise Section */}
      <section id="skills" className="py-24 fade-on-scroll">
        <div className="container">
          <div className="section-eyebrow mb-4">// 05_SKILLS</div>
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
                {['Linux', 'Windows', 'VMware', 'Hyper-V'].map((skill) => (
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
                {['Splunk', 'Nessus', 'Qmulos', 'DISA STIG', 'NIST RMF', 'JSIG'].map((skill) => (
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
                {['Git', 'Docker', 'Ansible', 'Markdown', 'ServiceNow', 'Terraform'].map((skill) => (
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
          <div className="section-eyebrow mb-4">// 06_CERTIFICATIONS</div>
          <h2 className="text-4xl md:text-5xl font-bold mb-12">Certifications</h2>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { name: "CISSP-ISSEP", full: "Information Systems Security Engineering Professional", org: "(ISC)²" },
              { name: "CISSP", full: "Certified Information Systems Security Professional", org: "(ISC)²" },
              { name: "CCSP", full: "Certified Cloud Security Professional", org: "(ISC)²" },
              { name: "SSCP", full: "Systems Security Certified Practitioner", org: "(ISC)²" },
              { name: "CompTIA SecurityX", full: "Advanced Security Practitioner (formerly CASP+)", org: "CompTIA" },
              { name: "CompTIA PenTest+", full: "Penetration Testing Certification", org: "CompTIA" },
              { name: "CompTIA CySA+", full: "Cybersecurity Analyst Certification", org: "CompTIA" },
              { name: "CompTIA Security+", full: "Core Cybersecurity Certification", org: "CompTIA" },
              { name: "CompTIA Network+", full: "Networking Concepts and Operations", org: "CompTIA" },
              { name: "CompTIA A+", full: "IT Fundamentals & Technical Support", org: "CompTIA" },
              { name: "CompTIA Project+", full: "IT Project Management Certification", org: "CompTIA" },
              { name: "ITIL 4 Foundation", full: "IT Infrastructure Library v4", org: "AXELOS" },
              { name: "Genesys Cloud Professional", full: "Genesys Cloud CX Platform Certification", org: "Genesys" },
              { name: "Linux Essentials", full: "Linux Fundamentals", org: "LPI" },
              { name: "Splunk Core Certified Power User", full: "Splunk Core Certified Power User", org: "Splunk" },
              { name: "Splunk Core Certified Advanced Power User", full: "Splunk Core Certified Advanced Power User", org: "Splunk" },
              { name: "Splunk Enterprise Certified Administrator", full: "Splunk Enterprise Certified Administrator", org: "Splunk" }
            ].map((cert) => (
              <Card 
                key={cert.name}
                className="p-6 border-2 transition-kinetic hover:border-primary group cursor-pointer hover-glow"
              >
                <div className="font-bold text-lg mb-1 group-hover:text-primary transition-kinetic">
                  {cert.name}
                </div>
                <div className="text-sm text-muted-foreground mb-2">{cert.full}</div>
                <div className="section-tag text-xs">{cert.org}</div>
              </Card>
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
            <div className="section-eyebrow mb-4">// 07_CONTACT</div>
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
              © 2026 Reece Niemuth. All rights reserved.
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
