import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tobiloba Awolaju | Web3 Developer (Game + AI)",
  description: "Web3 developer specializing in games & AI agents. Built World of Nads (Monad), Noogler (embodied AI). TypeScript, Solidity, Godot, Rust.",
};

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white">
      {/* Hero Section */}
      <section className="min-h-screen flex flex-col items-center justify-center p-8">
        <div className="max-w-2xl text-center">
          <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-4xl">
            👾
          </div>
          <h1 className="text-5xl font-bold mb-4">Tobiloba Awolaju</h1>
          <p className="text-xl text-gray-400 mb-4">
            Web3 Developer (Game + AI) | TypeScript + Solidity + Godot + AI Agents
          </p>
          <p className="text-gray-500 mb-8">
            Remote full-stack roles. I ship complete products — art, modeling, smart contracts, deployment.
          </p>
          
          {/* CTA */}
          <div className="flex gap-4 justify-center">
            <a 
              href="#projects"
              className="px-6 py-3 bg-white text-black font-semibold rounded-lg hover:bg-gray-200 transition"
            >
              View Projects
            </a>
            <a 
              href="https://github.com/tobiawolaju"
              target="_blank"
              className="px-6 py-3 border border-gray-600 rounded-lg hover:bg-white/10 transition"
            >
              GitHub
            </a>
          </div>
        </div>
      </section>

      {/* Social Links */}
      <section className="py-8 px-8">
        <div className="flex gap-4 justify-center">
          <a href="https://www.instagram.com/tobiawolaju_?igsh=MWx0ZmE2NTYzeWc0dA==" target="_blank" className="text-gray-400 hover:text-white transition text-2xl">📸</a>
          <a href="https://x.com/tobiawolaju" target="_blank" className="text-gray-400 hover:text-white transition text-2xl">𝕏</a>
          <a href="https://warpcast.com/tobiawolaju" target="_blank" className="text-gray-400 hover:text-white transition text-2xl">🗣️</a>
          <a href="https://www.linkedin.com/in/tobiawolaju" target="_blank" className="text-gray-400 hover:text-white transition text-2xl">💼</a>
          <a href="https://github.com/tobiawolaju" target="_blank" className="text-gray-400 hover:text-white transition text-2xl">🐙</a>
        </div>
      </section>

      {/* About / Skills */}
      <section id="about" className="py-20 px-8">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold mb-8">About Me</h2>
          <p className="text-gray-300 text-lg leading-relaxed mb-8">
            I build complete products from scratch — game design, art, modeling, 
            smart contracts, and deployment. Currently focused on Web3 gaming 
            and AI agent systems.
          </p>
          
          <div className="grid grid-cols-2" style={{ gap: '1rem' }}>
            {["TypeScript", "Solidity", "Godot", "React", "Node.js", "Rust", "EVM/Monad", "AI Agents"].map((skill) => (
              <div key={skill} className="px-4 py-2 bg-[#1a1a1a] rounded-lg text-center">
                {skill}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Project - World of Nads */}
      <section id="projects" className="py-20 px-8 bg-[#0f0f0f]">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-8">Featured Project</h2>
          
          <div className="bg-[#1a1a1a] rounded-2xl p-8 border border-purple-500/30">
            <div className="flex items-start justify-between mb-4" style={{ display: 'flex', justifyContent: 'space-between' }}>
              <div>
                <h3 className="text-2xl font-bold text-purple-400">World of Nads</h3>
                <p className="text-gray-400">worldofnads.xyz</p>
              </div>
              <div className="flex gap-2">
                <span className="px-3 py-1 bg-purple-500/20 text-purple-400 rounded-full text-sm">Web3</span>
                <span className="px-3 py-1 bg-blue-500/20 text-blue-400 rounded-full text-sm">Game</span>
              </div>
            </div>
            
            <p className="text-gray-300 mb-6">
              A browser-based competitive arena game with hybrid web2/web3 architecture. 
              20-player King of the Hill matches with on-chain settlement using Monad.
              Did all the art, modeling, and smart contracts myself.
            </p>
            
            <div className="grid grid-cols-2 gap-6 mb-6" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
              <div className="space-y-2">
                <h4 className="font-semibold text-white">What I Built</h4>
                <ul className="text-gray-400 text-sm space-y-1">
                  <li>• Godot Engine → WASM in React/Vite</li>
                  <li>• Node.js WebSocket server @20Hz</li>
                  <li>• Monad smart contracts for settlement</li>
                  <li>• Privy embedded wallets (EVM)</li>
                  <li>• Firebase + PostgreSQL backend</li>
                </ul>
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold text-white">Key Features</h4>
                <ul className="text-gray-400 text-sm space-y-1">
                  <li>• 20-player real-time multiplayer</li>
                  <li>• On-chain prize payouts</li>
                  <li>• Sponsor match creation dashboard</li>
                  <li>• Analytics & admin panel</li>
                </ul>
              </div>
            </div>
            
            <div className="flex gap-4">
              <a 
                href="https://worldofnads.xyz" 
                target="_blank"
                className="px-4 py-2 bg-purple-600 rounded-lg hover:bg-purple-700 transition"
              >
                Live Site →
              </a>
              <a 
                href="https://github.com/tobiawolaju/WorldOfNads" 
                target="_blank"
                className="px-4 py-2 border border-gray-600 rounded-lg hover:bg-white/10 transition"
              >
                Code →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Other Projects */}
      <section className="py-20 px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-8">Other Projects</h2>
          
          <div className="grid grid-cols-2 gap-6" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
            <div className="bg-[#1a1a1a] rounded-xl p-6">
              <h3 className="text-xl font-bold mb-2">Noogler</h3>
              <p className="text-gray-400 text-sm mb-4">
                Embodied AI agent that operates computers like a human. Sees screen, 
                controls mouse/keyboard, completes tasks autonomously.
              </p>
              <div className="flex flex-wrap gap-2 mb-4" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {["Svelte", "Node.js", "Rust", "Gemini API"].map(s => (
                  <span key={s} className="text-xs px-2 py-1 bg-[#2a2a2a] rounded">{s}</span>
                ))}
              </div>
              <a href="https://github.com/tobiawolaju/Noogler" target="_blank" className="text-purple-400 hover:text-purple-300">
                GitHub →
              </a>
            </div>
            
            <div className="bg-[#1a1a1a] rounded-xl p-6">
              <h3 className="text-xl font-bold mb-2">MoyakiTraceEngine</h3>
              <p className="text-gray-400 text-sm mb-4">
                Production blockchain indexing engine with reorg detection, 
                rate-limit resilience, and real-time execution trace streaming.
              </p>
              <div className="flex flex-wrap gap-2 mb-4" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {["JavaScript", "Blockchain", "PostgreSQL"].map(s => (
                  <span key={s} className="text-xs px-2 py-1 bg-[#2a2a2a] rounded">{s}</span>
                ))}
              </div>
              <a href="https://github.com/tobiawolaju/MoyakiTraceEngine" target="_blank" className="text-purple-400 hover:text-purple-300">
                GitHub →
              </a>
            </div>
            
            <div className="bg-[#1a1a1a] rounded-xl p-6">
              <h3 className="text-xl font-bold mb-2">DominusQuant</h3>
              <p className="text-gray-400 text-sm mb-4">
                AI-assisted crypto trading infrastructure with distributed 
                signal aggregation and optional automated execution.
              </p>
              <div className="flex flex-wrap gap-2 mb-4" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {["TypeScript", "Trading", "AI"].map(s => (
                  <span key={s} className="text-xs px-2 py-1 bg-[#2a2a2a] rounded">{s}</span>
                ))}
              </div>
              <a href="https://github.com/tobiawolaju/DominusQuant" target="_blank" className="text-purple-400 hover:text-purple-300">
                GitHub →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 px-8 bg-[#0f0f0f]">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Let's Work Together</h2>
          <p className="text-gray-400 mb-8">
            Looking for remote full-stack or blockchain developer roles.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a href="https://github.com/tobiawolaju" target="_blank" className="px-4 py-2 border border-gray-600 rounded-lg hover:bg-white/10 transition">GitHub</a>
            <a href="https://www.linkedin.com/in/tobiawolaju" target="_blank" className="px-4 py-2 border border-gray-600 rounded-lg hover:bg-white/10 transition">LinkedIn</a>
            <a href="https://x.com/tobiawolaju" target="_blank" className="px-4 py-2 border border-gray-600 rounded-lg hover:bg-white/10 transition">X</a>
            <a href="https://warpcast.com/tobiawolaju" target="_blank" className="px-4 py-2 border border-gray-600 rounded-lg hover:bg-white/10 transition">Farcaster</a>
            <a href="mailto:tobiawolaju21@gmail.com" className="px-4 py-2 border border-gray-600 rounded-lg hover:bg-white/10 transition">Email</a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-8 text-center text-gray-500 text-sm">
        <p>© 2026 Tobiloba Awolaju. Built with Next.js</p>
      </footer>

      {/* Beyond Code */}
      <section className="py-20 px-8 bg-[#0f0f0f]">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold mb-8">Beyond Code</h2>
          <p className="text-gray-400 mb-8">
            Web3 & AI is my focus, but here's what else keeps me busy:
          </p>
          
          <div className="space-y-6">
            <div className="bg-[#1a1a1a] rounded-xl p-6">
              <h3 className="text-xl font-bold mb-2">🎨 Digital Art</h3>
              <p className="text-gray-400 text-sm">
                Creating artwork in my free time — all the art in World of Nads is mine.
              </p>
            </div>
            
            <div className="bg-[#1a1a1a] rounded-xl p-6">
              <h3 className="text-xl font-bold mb-2">🧪 Experimental Projects</h3>
              <p className="text-gray-400 text-sm">
                Always exploring ideas. Building things just to see if they work.
              </p>
            </div>
            
            <div className="bg-[#1a1a1a] rounded-xl p-6">
              <h3 className="text-xl font-bold mb-2">📚 Research & Learning</h3>
              <p className="text-gray-400 text-sm">
                Reading papers on robotics, ML, and weird tech — recently dove deep into "seeing through walls via wifi" research. Fascinated by what's possible.
              </p>
            </div>

            <div className="bg-[#1a1a1a] rounded-xl p-6">
              <h3 className="text-xl font-bold mb-2">🤖 Robotics & ML</h3>
              <p className="text-gray-400 text-sm">
                EEE background means I enjoy digging into robotics and machine learning papers. The intersection of hardware and software excites me.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
