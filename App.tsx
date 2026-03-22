import React from 'react';
import OrbitalDiagram from './components/OrbitalDiagram';
import DnaHelix from './components/DnaHelix';
import GlobeVisualization from './components/GlobeVisualization';
import BioSim from './components/BioSim';
import QuantumCore from './components/QuantumCore';

// --- Assets / Icons ---
const LogoIcon = () => (
  <div className="flex items-center -space-x-2">
    <div className="w-6 h-6 rounded-full bg-white opacity-90 mix-blend-screen shadow-[0_0_10px_rgba(255,255,255,0.5)]"></div>
    <div className="w-6 h-6 rounded-full bg-neutral-600 opacity-90 mix-blend-screen"></div>
  </div>
);

// Custom SVG Icons for Protocol
const MoleculeIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-white">
        <circle cx="12" cy="12" r="3" />
        <circle cx="19" cy="5" r="2" />
        <circle cx="5" cy="19" r="2" />
        <path d="M12 12L19 5" />
        <path d="M12 12L5 19" />
    </svg>
);

const BoltIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-white">
        <path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" />
    </svg>
);

const ClockIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-white">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 6V12L16 14" />
    </svg>
);

// --- Subcomponents ---

const CenterDivider = () => (
  <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-[1px] bg-white/10 transform -translate-x-1/2 z-10 pointer-events-none"></div>
);

const SectionTitle: React.FC<{ title: string; subtitle: string; className?: string }> = ({ title, subtitle, className = "" }) => (
  <div className={`mb-8 ${className}`}>
    <h3 className="text-xs font-bold text-red-500 uppercase tracking-[0.2em] mb-3 font-mono">{title}</h3>
    <h2 className="text-3xl md:text-4xl font-light text-white/90 leading-tight">
      {subtitle}
    </h2>
  </div>
);

const ProtocolCard: React.FC<{ icon: React.ReactNode; title: string; desc: string; code: string }> = ({ icon, title, desc, code }) => (
  <div className="p-8 border-l border-white/10 bg-[#050505] hover:bg-white/[0.02] transition-colors duration-300 group">
    <div className="flex justify-between items-start mb-6">
        <div className="p-3 bg-white/5 rounded-full text-white/80 group-hover:text-white group-hover:bg-white/10 transition-all">
            {icon}
        </div>
        <div className="text-[10px] font-mono text-neutral-600">{code}</div>
    </div>
    <h4 className="text-lg font-light text-white mb-3">{title}</h4>
    <p className="text-sm text-neutral-500 leading-relaxed max-w-xs">{desc}</p>
  </div>
);

const ImpactCard: React.FC<{ id: string; category: string; title: string; result: string }> = ({ id, category, title, result }) => (
  <div className="border border-white/10 bg-[#080808] p-6 md:p-8 hover:border-red-500/30 transition-all duration-300 group cursor-pointer flex flex-col h-full relative overflow-hidden">
    <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
        <div className="w-2 h-2 bg-red-500 rounded-full shadow-[0_0_10px_#ef4444]"></div>
    </div>
    
    <div className="flex justify-between items-start mb-6">
      <span className="text-xs font-mono text-neutral-500 tracking-wider">ID: {id}</span>
    </div>
    
    <div className="mb-2">
        <span className="text-[10px] uppercase tracking-widest text-red-500 mb-1 block">{category}</span>
        <h3 className="text-xl font-light text-white group-hover:text-white/90 transition-colors">{title}</h3>
    </div>
    
    <div className="w-8 h-[1px] bg-white/10 my-6"></div>

    <p className="text-sm text-neutral-400 leading-relaxed">{result}</p>
  </div>
);

// --- Main App ---

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#050505] text-white overflow-x-hidden font-sans selection:bg-red-500/30">
      
      {/* 1. Header */}
      <header className="fixed top-0 w-full h-16 md:h-20 border-b border-white/10 bg-[#050505]/90 backdrop-blur-sm flex items-center px-6 md:px-12 z-50">
        <div className="w-full max-w-[1400px] mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3 cursor-pointer group">
            <LogoIcon />
            <span className="text-lg font-light tracking-wide group-hover:text-white/80 transition-colors">GENOS<span className="font-semibold">LAB</span></span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            {['Methodology', 'Simulation', 'Network', 'Access'].map((item) => (
              <a key={item} href="#" className="text-xs font-medium uppercase tracking-widest text-neutral-500 hover:text-white transition-colors">{item}</a>
            ))}
            <button className="text-xs font-bold bg-white text-black px-6 py-3 hover:bg-neutral-200 transition-colors tracking-widest">
              INITIATE
            </button>
          </nav>
          {/* Mobile Menu Icon (Placeholder) */}
          <div className="md:hidden text-white">
            <div className="space-y-1.5 cursor-pointer">
                <div className="w-6 h-0.5 bg-white"></div>
                <div className="w-4 h-0.5 bg-white ml-auto"></div>
            </div>
          </div>
        </div>
      </header>

      {/* Spacer for fixed header */}
      <div className="h-16 md:h-20"></div>

      {/* 2. Hero Section */}
      <section className="relative flex flex-col md:flex-row border-b border-white/10 min-h-[600px] md:min-h-[700px]">
        <CenterDivider />
        
        {/* Left: Hero Copy */}
        <div className="w-full md:w-1/2 p-6 md:p-16 lg:p-24 flex flex-col justify-center border-b md:border-b-0 border-white/10 bg-[radial-gradient(circle_at_0%_0%,#111_0%,#050505_50%)]">
          <div className="max-w-xl mx-auto md:mx-0">
            <div className="inline-flex items-center gap-3 mb-8 md:mb-10">
              <span className="flex h-2 w-2 relative">
                 <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                 <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              <span className="text-xs font-mono text-neutral-400 uppercase tracking-widest">Cohort 09: Enrollment Open</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-light leading-[1.05] mb-6 md:mb-8 text-white tracking-tight">
              Biological <br/>
              Destiny <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-white">Decoded.</span>
            </h1>
            
            <p className="text-neutral-500 text-base md:text-lg leading-relaxed max-w-md mb-8 md:mb-12 font-light">
              We translate your raw genomic sequences into a precise, actionable longevity roadmap.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <button className="bg-white text-black px-6 md:px-8 py-3 md:py-4 text-xs font-bold uppercase tracking-widest hover:bg-neutral-200 transition-all w-full md:w-auto">
                Start Simulation
              </button>
              <button className="px-6 md:px-8 py-3 md:py-4 text-xs font-bold uppercase tracking-widest border border-white/20 text-white hover:bg-white/5 transition-all w-full md:w-auto">
                View Protocol
              </button>
            </div>
          </div>
        </div>

        {/* Right: Orbital Viz */}
        <div className="w-full md:w-1/2 h-[400px] md:h-auto relative bg-[#050505] flex items-center justify-center overflow-hidden">
           <OrbitalDiagram />
           
           <div className="absolute bottom-6 left-6 md:bottom-12 md:left-12 hidden md:block border-l border-white/20 pl-4">
              <div className="flex flex-col gap-1 text-[10px] text-neutral-500 font-mono uppercase tracking-widest">
                 <div>Viz_Mode: Orbital</div>
                 <div>Data_Stream: Active</div>
                 <div>Secured: AES-256</div>
              </div>
           </div>
        </div>
      </section>

      {/* 3. Stats Bar - Technical Style */}
      <section className="border-b border-white/10 py-12 md:py-16 bg-[#030303]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {[
                { label: "Sequencing Depth", val: "30x", sub: "Clinical Grade" },
                { label: "Base Pairs", val: "3.2B", sub: "100% Coverage" },
                { label: "Processing Time", val: "14D", sub: "Rapid Turnaround" },
                { label: "Data Security", val: "Tier-4", sub: "Air-gapped Storage" }
            ].map((stat, i) => (
                <div key={i} className="flex flex-col">
                    <span className="text-xs font-bold text-red-500 uppercase tracking-widest mb-2">{stat.label}</span>
                    <span className="text-3xl md:text-4xl font-light text-white mb-1">{stat.val}</span>
                    <span className="text-[10px] font-mono text-neutral-600 uppercase">{stat.sub}</span>
                </div>
            ))}
            </div>
        </div>
      </section>

      {/* 4. Methodology */}
      <section className="relative flex flex-col md:flex-row border-b border-white/10">
        <CenterDivider />

        {/* Left: DNA Viz */}
        <div className="w-full md:w-1/2 h-[400px] md:h-[700px] relative bg-[#080808] overflow-hidden order-2 md:order-1 border-b md:border-b-0 border-white/10 md:border-r-0">
           <div className="absolute inset-0 opacity-80">
             <DnaHelix />
           </div>
           <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent pointer-events-none"></div>
        </div>

        {/* Right: Content */}
        <div className="w-full md:w-1/2 p-8 md:p-20 lg:p-24 flex flex-col justify-center order-1 md:order-2 bg-[#050505]">
           <SectionTitle title="Methodology" subtitle="Precision meets biology." />
           
           <div className="space-y-12 md:space-y-16 mt-4 md:mt-8">
              {[
                { 
                  id: "01", 
                  title: "Extraction", 
                  desc: "NGS sequencing maps your genome with 99.9% clinical accuracy, identifying rare variants missed by standard consumer tests." 
                },
                { 
                  id: "02", 
                  title: "Synthesis", 
                  desc: "Proprietary algorithms cross-reference your markers against 50,000+ longevity studies to identify personalized health levers." 
                },
                { 
                  id: "03", 
                  title: "Protocol", 
                  desc: "Data is converted into a bio-individualized protocol for nutrition, supplementation, and environmental exposure." 
                }
              ].map((item) => (
                <div key={item.id} className="group">
                   <div className="flex items-center gap-4 mb-3">
                        <span className="text-xs font-mono text-red-500 border border-red-500/20 px-2 py-1 bg-red-500/5">{item.id}</span>
                        <h4 className="text-xl font-light text-white">{item.title}</h4>
                   </div>
                   <p className="text-neutral-500 text-sm leading-relaxed max-w-sm ml-10 pl-4 border-l border-white/10 group-hover:border-red-500/50 transition-colors duration-500">{item.desc}</p>
                </div>
              ))}
           </div>
        </div>
      </section>

      {/* 5. In Silico Simulation (Vertical Layout) */}
      <section className="relative flex flex-col border-b border-white/10 bg-[#060606] overflow-hidden">
         {/* Top Content */}
         <div className="w-full px-6 pt-16 pb-0 md:p-24 md:pb-0 text-center z-10 relative">
             <div className="max-w-3xl mx-auto">
                <SectionTitle title="Digital Twin" subtitle="In Silico Simulation." className="items-center" />
                
                <p className="text-lg md:text-xl text-white font-light leading-relaxed mb-8">
                    We simulate 10,000 lifetimes in parallel to find the one where you live the longest.
                </p>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 justify-center mt-8 md:mt-12">
                    {[
                        { val: "100%", lbl: "Risk Mitigation" },
                        { val: "0ms", lbl: "Latency Feedback" },
                        { val: "10k", lbl: "Parallel Sims" },
                        { val: "A.I.", lbl: "Bio-Engine" }
                    ].map((s, i) => (
                         <div key={i}>
                            <div className="text-2xl font-light text-white mb-1">{s.val}</div>
                            <div className="text-[10px] text-neutral-500 font-mono uppercase tracking-widest">{s.lbl}</div>
                        </div>
                    ))}
                </div>
             </div>
         </div>

         {/* Bottom Viz (Tall) - Moved up using negative margins */}
         <div className="w-full h-[500px] md:h-[800px] relative flex items-center justify-center z-0">
             <div className="absolute inset-0">
                <BioSim />
             </div>
             
             {/* HUD Overlay */}
             <div className="absolute bottom-12 left-0 right-0 flex justify-center pointer-events-none">
                 <div className="flex items-center gap-4 bg-black/50 backdrop-blur-md px-6 py-2 rounded-full border border-white/10">
                     <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                     <span className="text-xs font-mono text-white tracking-widest">SYSTEM: STABLE</span>
                     <span className="w-[1px] h-4 bg-white/20 hidden md:block"></span>
                     <span className="text-xs font-mono text-neutral-400 hidden md:block">CPU: 42%</span>
                 </div>
             </div>
         </div>
      </section>

      {/* 6. Daily Protocol (No Emojis) */}
      <section className="border-b border-white/10 bg-[#050505]">
          <div className="flex flex-col md:flex-row">
              <div className="w-full md:w-1/3 p-8 md:p-16 border-b md:border-b-0 md:border-r border-white/10 flex flex-col justify-center bg-[#050505]">
                  <SectionTitle title="Integration" subtitle="From code to habit." />
                  <p className="text-neutral-500 leading-relaxed text-sm">
                      We don't just give you raw data. We provide three actionable pillars derived from your genetic code, updated quarterly.
                  </p>
              </div>
              <div className="w-full md:w-2/3 grid grid-cols-1 md:grid-cols-3">
                  <ProtocolCard 
                    icon={<MoleculeIcon />}
                    code="NTR-01"
                    title="Nutrigenomics"
                    desc="Macronutrient ratios tailored to metabolic variants like FTO & MTHFR."
                  />
                  <ProtocolCard 
                    icon={<BoltIcon />}
                    code="PRF-09"
                    title="Performance"
                    desc="Training load and recovery windows based on muscle fiber composition."
                  />
                  <ProtocolCard 
                    icon={<ClockIcon />}
                    code="CHR-24"
                    title="Chronobiology"
                    desc="Sleep hygiene and light exposure timing aligned with CLOCK genes."
                  />
              </div>
          </div>
      </section>

      {/* 7. Research Network (Globe Viz) */}
      <section className="min-h-[700px] md:min-h-[900px] relative border-b border-white/10 bg-[#020202] overflow-hidden flex flex-col items-center">
          
          {/* Content Overlay */}
          <div className="relative z-20 w-full max-w-[1400px] mx-auto px-6 md:px-12 pt-16 md:pt-24 pointer-events-none">
            <div className="text-center mb-8 md:mb-12">
                <SectionTitle title="Infrastructure" subtitle="Global Research Network" className="items-center" />
                <p className="text-neutral-400 max-w-xl mx-auto text-sm md:text-base">
                    A decentralized network of high-throughput sequencing centers ensures data sovereignty, redundancy, and rapid processing speed.
                </p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 max-w-4xl mx-auto mt-8 md:mt-12">
                 {[
                     { city: "Boston", code: "USA-MA", type: "Longevity Research" },
                     { city: "Zurich", code: "CH-ZH", type: "Sequencing HQ" },
                     { city: "Reykjavik", code: "IS-RE", type: "Cryo Storage" },
                     { city: "Singapore", code: "SG-SG", type: "APAC Data Center" }
                 ].map((loc, i) => (
                     <div key={i} className="text-center border-t border-white/10 pt-4">
                         <div className="text-red-500 font-mono text-xs mb-1">{loc.code}</div>
                         <div className="text-white text-base md:text-lg font-light mb-1">{loc.city}</div>
                         <div className="text-neutral-600 text-[10px] uppercase tracking-widest">{loc.type}</div>
                     </div>
                 ))}
            </div>
          </div>

          {/* 3D Globe Background - Positioned lower */}
          <div className="absolute top-[300px] md:top-[350px] w-full h-[800px] md:h-[1000px] z-10 opacity-100 pointer-events-auto">
             <GlobeVisualization />
          </div>
          
          {/* Bottom fade */}
          <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[#050505] to-transparent z-20 pointer-events-none"></div>
      </section>

      {/* 8. Impact Stories (Minimal) */}
      <section className="py-16 md:py-24 border-b border-white/10 bg-[#050505]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 md:mb-16 gap-6">
                <SectionTitle title="Case Studies" subtitle="Quantifiable outcomes." className="mb-0" />
                <button className="text-xs font-bold uppercase tracking-widest text-neutral-500 hover:text-white transition-colors border-b border-white/10 pb-1 hover:border-white">
                    Access Data Bank
                </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <ImpactCard 
                  id="9021-A"
                  category="Cognitive"
                  title="APOE4 Methylation"
                  result="40% reduction in inflammatory cytokines over 12 months through targeted lipid-modulation protocol."
                />
                <ImpactCard 
                  id="8842-X"
                  category="Athletic"
                  title="ACTN3 Hypertrophy"
                  result="Peak power output increased by 15% in 8 weeks after adjusting training load for fast-twitch dominance."
                />
                <ImpactCard 
                  id="7731-M"
                  category="Metabolic"
                  title="FTO Optimization"
                  result="Sustained 12kg weight loss and insulin sensitivity restoration via chrono-nutrition alignment."
                />
            </div>
        </div>
      </section>

      {/* 9. The Core / Access - Redesigned HUD Layout */}
      <section className="min-h-[800px] md:min-h-[1000px] relative border-b border-white/10 bg-[#020202] overflow-hidden flex items-center justify-center">
        {/* Background Core Viz */}
        <div className="absolute inset-0 z-0 opacity-100">
            <QuantumCore />
        </div>
        
        {/* Vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_10%,#000000_100%)] pointer-events-none z-0"></div>
        
        {/* Overlay Content */}
        <div className="relative z-10 w-full max-w-2xl mx-auto px-6 mt-12">
            
            {/* HUD Frame */}
            <div className="relative bg-[#050505]/70 backdrop-blur-md border border-white/10 p-8 md:p-16 overflow-hidden shadow-2xl shadow-black/50 group">
                {/* Scanline Effect */}
                <div className="absolute top-0 left-0 w-full h-[2px] bg-red-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700 animate-[pulse_3s_ease-in-out_infinite]"></div>

                {/* Corners */}
                <div className="absolute top-0 left-0 w-4 h-4 border-l-2 border-t-2 border-red-500/80"></div>
                <div className="absolute top-0 right-0 w-4 h-4 border-r-2 border-t-2 border-red-500/80"></div>
                <div className="absolute bottom-0 left-0 w-4 h-4 border-l-2 border-b-2 border-red-500/80"></div>
                <div className="absolute bottom-0 right-0 w-4 h-4 border-r-2 border-b-2 border-red-500/80"></div>

                <div className="text-center relative z-20">
                     <div className="inline-flex items-center gap-2 mb-8 border border-red-500/20 bg-red-500/5 px-4 py-1.5 rounded-full backdrop-blur-sm">
                         <div className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse shadow-[0_0_8px_#ef4444]"></div>
                         <span className="text-[10px] font-bold text-red-500 uppercase tracking-[0.2em] font-mono">Restricted Access</span>
                    </div>

                    <h2 className="text-5xl md:text-7xl font-light text-white mb-2 tracking-tighter">
                        Allocation
                    </h2>
                    <h2 className="text-5xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-white/30 mb-8 tracking-tighter">
                        Protocol 09
                    </h2>

                    <div className="text-neutral-400 text-xs md:text-sm font-mono space-y-3 mb-10 border-t border-b border-white/5 py-8">
                        <div className="flex justify-between max-w-xs mx-auto">
                             <span className="text-neutral-600">STATUS</span>
                             <span className="text-white tracking-widest">ENCRYPTED</span>
                        </div>
                        <div className="flex justify-between max-w-xs mx-auto">
                             <span className="text-neutral-600">SLOTS</span>
                             <span className="text-white tracking-widest">LIMITED (500)</span>
                        </div>
                        <div className="flex justify-between max-w-xs mx-auto">
                             <span className="text-neutral-600">SECURITY</span>
                             <span className="text-white tracking-widest">AES-256</span>
                        </div>
                    </div>

                    <div className="max-w-xs mx-auto mb-10">
                        <div className="flex justify-between text-[10px] font-mono text-neutral-500 mb-2 uppercase tracking-widest">
                            <span>Batch Capacity</span>
                            <span className="text-red-400">98% Full</span>
                        </div>
                        <div className="h-0.5 w-full bg-neutral-800">
                            <div className="h-full w-[98%] bg-red-500 shadow-[0_0_10px_#ef4444]"></div>
                        </div>
                    </div>

                    <div className="flex flex-col justify-center gap-4">
                        <button className="bg-white text-black px-10 py-4 text-xs font-bold uppercase tracking-widest hover:bg-neutral-200 transition-all w-full md:w-auto mx-auto relative overflow-hidden group/btn">
                            <span className="relative z-10">Request Sequence</span>
                            <div className="absolute inset-0 bg-neutral-300 transform scale-x-0 group-hover/btn:scale-x-100 transition-transform origin-left ease-out duration-300"></div>
                        </button>
                        <span className="text-[10px] text-neutral-600 font-mono uppercase tracking-widest">Waitlist: +14,204 Candidates</span>
                    </div>
                </div>
            </div>
            
             <div className="flex justify-between mt-6 text-[9px] text-neutral-600 font-mono uppercase tracking-widest px-2 opacity-60">
                <div>Ref: 88a-2x1-09</div>
                <div>Node: ZRH-01</div>
            </div>
        </div>
      </section>

      {/* 10. Footer */}
      <footer className="py-12 md:py-20 bg-[#020202] border-t border-white/5">
         <div className="max-w-[1400px] mx-auto px-6 md:px-12">
            <div className="flex flex-col md:flex-row justify-between gap-12 md:gap-16">
                
                <div className="max-w-xs">
                   <div className="flex items-center gap-3 mb-6 md:mb-8">
                      <LogoIcon />
                      <span className="text-lg font-bold tracking-wide text-white">GENOS<span className="font-light text-neutral-400">LAB</span></span>
                   </div>
                   <p className="text-xs text-neutral-600 leading-relaxed mb-8 font-mono">
                     OPERATING SYSTEM FOR BIOLOGY <br/>
                     EST. 2024 / ZURICH, CH
                   </p>
                </div>

                <div className="grid grid-cols-2 md:flex md:gap-16 gap-8">
                   {[
                       { head: "Research", links: ["Publications", "Clinical Trials", "Methodology", "Data Bank"] },
                       { head: "Company", links: ["About", "Careers", "Press", "Contact"] },
                       { head: "Legal", links: ["Privacy", "Terms", "Security"] }
                   ].map((col, i) => (
                       <div key={i}>
                          <h4 className="text-white text-xs font-bold uppercase tracking-widest mb-4 md:mb-6">{col.head}</h4>
                          <ul className="space-y-3 md:space-y-4 text-xs text-neutral-500 font-medium">
                            {col.links.map(l => (
                                <li key={l}><a href="#" className="hover:text-white transition-colors">{l}</a></li>
                            ))}
                          </ul>
                       </div>
                   ))}
                </div>
            </div>

            <div className="mt-16 md:mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-[10px] text-neutral-700 font-mono uppercase tracking-widest">
                <div>© 2024 GenosLab Inc. All rights reserved.</div>
                <div className="mt-4 md:mt-0">System Status: Nominal</div>
            </div>
         </div>
      </footer>

    </div>
  );
};

export default App;