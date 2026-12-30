/* Portfolio — terminal editorial design. */
import type { CSSProperties } from "react";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Github,
  Linkedin,
  Mail,
  ExternalLink,
} from "lucide-react";
import AsciiTerminal from "@/components/portrait/AsciiTerminal";
import v3 from "./portfolio-visuals-v3.json";
import visuals from "./portfolio-visuals.json";
import coverageSvg from "@/components/portrait/credential-coverage.svg";


const PORTFOLIO_REPO = "https://github.com/ReeceNiemuth/Cyber-Engineering-Portfolio";
const HOMELAB_REPO = "https://github.com/ReeceNiemuth/HomeLab-ISSE-Collection-PUBLIC";

const PROJECT_LIST = [
  {
    name: "Enterprise Homelab Enclave",
    status: "Homelab",
    description:
      "A documented, RMF-aligned enterprise-scale environment demonstrating the system security lifecycle alongside operational DevOps, AI/ML, containerization, and container orchestration workloads.",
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
    name: "Security Compass",
    status: "Early development",
    description:
      "An MCP and RAG-enabled agent network that searches curated security knowledge bases and live documentation in parallel, giving security practitioners a single, source-referenced answer on policy, controls, and tooling.",
    tags: "React / LLM APIs",
    url: PORTFOLIO_REPO,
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

const PROJECTS = [0,4,2,1,3,5].map(i => PROJECT_LIST[i]);
const PROJECT_IMAGES = ["01-enterprise-homelab-enclave", "02-security-compass", "03-cyber-knowledge-share", "04-splunk-development", "05-compliacore", "06-cheat-sheets"];
const SKILL_IMAGES = ["01-programming-scripting", "02-operating-systems-virtualization", "03-security-tools-frameworks", "04-ai-ml-engineering", "05-cloud-platforms", "06-devops-tools"];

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

const COVERAGE_MAP = [{"label": "Security engineering", "certs": ["CISSP", "ISSAP", "ISSEP", "SSCP", "SecurityX", "Security+"]}, {"label": "Architecture / cloud", "certs": ["ISSAP", "ISSEP", "CCSP", "SecurityX", "Enterprise Architect"]}, {"label": "Detection / SIEM", "certs": ["CySA+", "SSCP", "Enterprise Architect", "Enterprise Admin", "Advanced Power User", "Power User"]}, {"label": "Software security", "certs": ["CSSLP", "CISSP", "SecurityX"]}, {"label": "Governance / risk", "certs": ["CISSP", "ISSMP", "ISSEP", "SecurityX", "Project+", "ITIL 4 Foundation"]}, {"label": "Infrastructure / ops", "certs": ["Network+", "A+", "Linux Essentials", "Enterprise Admin", "CCSP", "Genesys Cloud Professional"]}];

const NAV_LINKS = [
  { label: "Work", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Research", href: "#research" },
  { label: "Credentials", href: "#certifications" },
  { label: "Contact", href: "mailto:reeceniemuth@gmail.com" },
];

function renderCredentialGroup(index: number) {
  const group = CERT_GROUPS[index];
  const isIsc2 = group.org === "ISC2";
  return <section className="credential-group" key={group.org} style={{"--issuer": visuals.colors[group.org as keyof typeof visuals.colors]} as CSSProperties}>
    <h3>{group.org}</h3><div className="credential-grid">{group.certs.map((cert,i)=><div className={`credential-item${isIsc2 ? " credential-item-isc2" : ""}`} key={cert.name}><span className={`credential-icon-shell${isIsc2 ? " isc2-shell" : ""}`}><img className="credential-icon" src={`${import.meta.env.BASE_URL}certs/${v3.certIcons[index][i]}.png`} alt="" loading="lazy"/></span><div><strong>{cert.name}</strong><p>{cert.full}</p></div></div>)}</div>
  </section>;
}
export default function Home() {
  return (
    <div className="portfolio-site min-h-screen" id="top">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <nav className="site-nav" aria-label="Main navigation">
        <div className="container nav-inner">
          <div className="nav-links">{NAV_LINKS.map(link => <a key={link.href} href={link.href}>{link.label}</a>)}</div>
          <div className="nav-socials">
            <a className="social-link" href="https://www.linkedin.com/in/reeceniemuth/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile"><Linkedin size={19} /></a>
            <a className="social-link kaggle-link" href="https://www.kaggle.com/reeceniemuth" target="_blank" rel="noopener noreferrer" aria-label="Kaggle profile"><svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true"><path fill="currentColor" d="M5 2h3v11l8-8h4l-8.4 8.2L20 22h-4.2L8 14v8H5z"/></svg></a>
            <a className="social-link" href="mailto:reeceniemuth@gmail.com" aria-label="Email Reece"><Mail size={19} /></a>
            <a className="social-link" href="https://github.com/reeceniemuth" target="_blank" rel="noopener noreferrer" aria-label="GitHub profile"><Github size={19} /></a>
          </div>
        </div>
      </nav>
      <main id="main-content">
        <section className="hero-section" aria-labelledby="hero-title">
          <div className="container hero-grid">
            <div className="hero-copy">
              <h1 id="hero-title">Secure systems.<br />Applied AI.<br /><span>with Technical depth</span></h1>
              <p className="hero-description">I secure the systems others depend on. Focused on security architecture, AI/ML security, data science, and automating outdated workflows into extinction.</p>
              <div className="hero-actions">
                <a className="action-primary" href="#projects">Explore work <span aria-hidden="true">↗</span></a>
                <a className="action-secondary" href="#research">Read research <span aria-hidden="true">→</span></a>
              </div>
            </div>
            <AsciiTerminal />
          </div>
        </section>

      {/* About Section */}
      <section id="about" className="content-section">
        <div className="container">
          <div className="about-grid">
            <div className="about-copy">
              
              <h2 className="text-4xl md:text-5xl font-bold mb-6">About Me</h2>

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
                When I'm not working, I'm in my homelab running the "Enterprise Homelab Enclave", a fully
                documented environment where I practice the entire system lifecycle per NIST and RMF, run Kubernetes and
                local LLM inference, and keep my skills sharp (in other words... a system I'm allowed to break!).
              </p>
              
            </div>
              <div className="competency-block" role="group" aria-label="Core Competencies">
                
                <div className="competency-grid">
                  {[
                    "Systems Security Engineering", "Security Architecture", "AI/ML Security",
                    "RMF & JSIG", "NIST SP 800-53", "STIG Hardening",
                    "SIEM Engineering", "Continuous Monitoring", "Compliance Automation"
                  ].map((skill) => (
                    <div 
                      key={skill}
                      className="competency-cell"
                    >
                      
                      <span className="section-tag">{skill}</span>
                    </div>
                  ))}
                </div>
              </div>
          </div>
        </div>
      </section>

      <div className="hairline-rule"></div>

      {/* Cyber Portfolio Section */}
      <section id="projects" className="content-section">
        <div className="container">
          <div className="section-heading"><div><h2>Cyber Engineering Portfolio</h2></div></div>
          
          {/* Featured projects: edit the PROJECTS list at the top of this file */}
          <div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {PROJECTS.map((project, index) => (
                <a
                  key={project.name}
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group"
                >
                  <Card className="project-card h-full p-6 gap-3">
                    <div className="project-art-slot"><img src={`${import.meta.env.BASE_URL}artwork/projects/${PROJECT_IMAGES[index]}.png`} width={640} height={360} alt="" /></div>
                    <h4 className="text-lg font-bold group-hover:text-primary transition-kinetic">
                      {project.name}
                    </h4>
                    <p className="text-sm text-muted-foreground">{project.description}</p>
                    <div className="project-links">
                      <Github size={16} />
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

      {/* Professional Experience Section */}
      <section id="experience" className="content-section">
        <div className="container">
          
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
              <Card className="p-8 border transition-kinetic hover-glow">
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
              <Card className="p-8 border transition-kinetic hover-glow">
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
              <Card className="p-8 border transition-kinetic hover-glow">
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
              <Card className="p-8 border transition-kinetic hover-glow">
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
        className="content-section relative"
      >
        
        <div className="container relative z-10">
          
          <h2 className="text-4xl md:text-5xl font-bold mb-12">Education</h2>
          
          <div className="space-y-6">
            <Card className="education-card p-8 border transition-kinetic hover:border-primary hover-glow">
              <div className="flex items-start justify-between mb-2 education-header">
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
              <p className="education-description text-muted-foreground">
                Conducting original, applied research on business-impacting cybersecurity problems, with emphasis on 
                automation and AI/ML-enabled security products, federal compliance optimization, and modernizing outdated 
                practices across national security environments.
              </p>
              <p id="research" className="research-note text-muted-foreground mt-4">
                <strong className="text-foreground">Praxis research:</strong> measuring how deterministic reduction of
                Linux security logs affects the accuracy and speed of threat detection with local LLMs.
              </p>
            </Card>

            <Card className="education-card p-8 border transition-kinetic hover:border-primary hover-glow">
              <div className="flex items-start justify-between mb-2 education-header">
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
              <p className="education-description text-muted-foreground">
                Focused on enterprise IT operations, governance, and executive decision-making, strengthening business 
                acumen and strategic leadership to complement military leadership experience.
              </p>
            </Card>

            <Card className="education-card p-8 border transition-kinetic hover:border-primary hover-glow">
              <div className="flex items-start justify-between mb-2 education-header">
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
              <p className="education-description text-muted-foreground">
                Broad, hands-on curriculum spanning AI/ML concepts, data analytics, cloud security, networking, digital 
                forensics, penetration testing, and CTF-based adversarial thinking.
              </p>
            </Card>

            <Card className="education-card p-8 border transition-kinetic hover:border-primary hover-glow">
              <div className="flex items-start justify-between mb-2 education-header">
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
              <p className="education-description text-muted-foreground">
                Completed two years of CS coursework including assembly-level programming, data structures, and Java, 
                building a strong foundation in low-level systems and algorithms.
              </p>
            </Card>
          </div>
        </div>
      </section>

      <div className="hairline-rule"></div>

      {/* Community Section */}
      <section id="community" className="content-section">
        <div className="container">
          
          <h2 className="text-4xl md:text-5xl font-bold mb-12">Leadership & Community</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {COMMUNITY.map((item) => (
              <Card key={item.title} className="p-6 border gap-3">
                <h3 className="text-lg font-bold">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <div className="hairline-rule"></div>

      {/* Skills & Tools Expertise Section */}
      <section id="skills" className="content-section">
        <div className="container">
          
          <h2 className="text-4xl md:text-5xl font-bold mb-12">Skills & Tools Expertise</h2>
          
          <div className="skill-grid">
            {visuals.skills.map((group, i) => <article key={group.title} className="skill-panel">
              <div className="skill-art-slot"><img src={`${import.meta.env.BASE_URL}artwork/skills/${SKILL_IMAGES[i]}.png`} width={256} height={256} alt="" /></div>
              <div className="skill-copy"><h3>{group.title}</h3><div className="skill-items">{group.tools.map(tool => <span key={tool}>{tool}</span>)}</div></div>
            </article>)}
          </div>
        </div>
      </section>

      <div className="hairline-rule"></div>

      {/* Certifications Section */}
      <section id="certifications" className="content-section">
        <div className="container">
          
          <h2 className="text-4xl md:text-5xl font-bold mb-12">Certifications</h2>
          
          <div className="credential-layout">
            <div className="credential-groups">{[0,2,1].map(renderCredentialGroup)}</div>
            <div className="credential-right">
              <aside className="coverage-terminal"><div className="terminal-chrome">TARGETED TOPICS &amp; DISCIPLINES MAP</div><div className="coverage-body"><img src={coverageSvg} alt="Certification topic coverage: security engineering 6, architecture and cloud 5, detection and SIEM 6, software security 3, governance and risk 6, infrastructure and operations 6." /></div></aside>
              {[3].map(renderCredentialGroup)}
            </div>
          </div>
        </div>
      </section>

      </main>
      <footer className="site-footer"><div className="container">© {new Date().getFullYear()} Reece Niemuth. All rights reserved.</div></footer>
    </div>
  );
}
