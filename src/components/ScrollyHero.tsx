import Image from "next/image";
import { ArrowDown, ArrowRight, ArrowUpRight, Download } from "lucide-react";

export default function ScrollyHero() {
  return <section id="home" className="scroll-hero cinematic-hero" aria-label="Ayush Dubey, AI engineer">
    <div className="scroll-hero-sticky">
      <Image className="scroll-poster" src="/images/hero-video-poster.webp" alt="" fill priority sizes="100vw" />
      <video className="intro-video" src="/hero-intro.mp4" poster="/images/hero-video-poster.webp" autoPlay muted loop playsInline controls={false} preload="auto" aria-hidden="true" />
      <div className="scroll-shade" />
      <div className="scroll-hero-content section-inner">
        <div className="scroll-identity"><Image className="scroll-avatar" src="/images/ayush-dubey-profile.jpeg" alt="" width={651} height={752} priority sizes="40px"/><p className="eyebrow">AI engineering · Research · Mumbai, India</p></div>
        <h1>Ayush<br /><span>Dubey<i>.</i></span></h1>
        <p className="scroll-role">AI Engineer · Building Intelligent Systems · Research Enthusiast</p>
        <p className="scroll-intro">Final-year AI &amp; Data Science student who loves turning ideas into useful AI systems with machine learning, LLMs, retrieval and agentic workflows.</p>
        <div className="scroll-passion">I love building with AI.</div>
        <div className="scroll-actions"><a className="button button-primary" href="#work">Explore selected work <ArrowDown size={16}/></a><a className="button button-secondary" href="/Ayush_Dubey_Resume.pdf" download>Download resume <Download size={16}/></a></div>
        <div className="scroll-socials"><a href="https://github.com/ayush12dubeypro" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={13}/></a><a href="https://www.linkedin.com/in/ayush-dubey-4360ab289" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={13}/></a><a href="mailto:ayushaids@gmail.com">Email <ArrowRight size={13}/></a></div>
      </div>
      <aside className="scroll-architecture" aria-label="AI workflow: Query, Plan, Retrieve, Respond">
        <div className="architecture-head"><span><i/> AI SYSTEMS / 01</span><span>GROUNDED AI</span></div>
        <h2>From question to<br/>grounded response.</h2>
        <div className="architecture-flow">{["QUERY", "PLAN", "RETRIEVE", "RESPOND"].map((label, index) => <div className="workflow-step" key={label}><span className="architecture-node architecture-node-active">{String(index + 1).padStart(2, "0")}</span><small>{label}</small></div>)}</div>
        <div className="architecture-foot"><span>Agent Orchestration · RAG · Evaluation · Safety</span></div>
      </aside>
      <div className="scroll-indicator"><span>SCROLL TO EXPLORE</span><span className="scroll-indicator-line"/></div>
    </div>
  </section>;
}
