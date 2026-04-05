
import { BrainCircuit, FileText, Image as ImageIcon, HardDrive, Settings, Zap } from "lucide-react";
import "./App.css";

function App() {
  return (
    <div className="min-h-screen w-full bg-[#09090b] text-white font-sans overflow-hidden flex selection:bg-indigo-500/30">

      {/* Background Gradients */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-600/20 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-emerald-600/10 blur-[120px] pointer-events-none" />

      {/* Sidebar Navigation (Glassmorphism) */}
      <aside className="w-20 md:w-64 border-r border-white/5 bg-white/5 backdrop-blur-xl flex flex-col items-center md:items-start py-8 px-4 z-10 shaldow-2xl transition-all duration-300">
        <div className="flex items-center gap-3 px-2 mb-12">
          <div className="relative group cursor-pointer">
            <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl blur opacity-25 group-hover:opacity-75 transition duration-500"></div>
            <div className="relative bg-black rounded-xl p-2 border border-white/10 group-hover:border-white/20 transition-all">
              <Zap className="text-indigo-400 w-6 h-6" />
            </div>
          </div>
          <h1 className="hidden md:block text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-200 to-white tracking-tight">
            Super Suite
          </h1>
        </div>

        <nav className="flex flex-col gap-2 w-full">
          <NavItem icon={<BrainCircuit />} label="Dashboard" active />
          <NavItem icon={<FileText />} label="Text Engine" />
          <NavItem icon={<ImageIcon />} label="Studio AI" />
          <NavItem icon={<HardDrive />} label="Local Storage" />
        </nav>

        <div className="mt-auto w-full">
          <NavItem icon={<Settings />} label="Settings" />
          <div className="hidden md:flex mt-4 p-3 rounded-xl bg-white/5 border border-white/5 items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_10px_rgba(16,185,129,0.5)]"></div>
            <div>
              <p className="text-xs font-medium text-emerald-400">Edge AI Active</p>
              <p className="text-[10px] text-zinc-500">Local compute only</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-8 md:p-12 relative z-10 h-screen overflow-y-auto w-full text-left">
        <header className="mb-12 flex justify-between items-center w-full">
          <div>
            <h2 className="text-3xl font-light text-zinc-100 flex items-center gap-2">
              Welcome back <span className="text-white font-semibold">User</span>
            </h2>
            <p className="text-zinc-400 mt-1">Zero technical debt. Absolute privacy.</p>
          </div>
          <div className="px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-sm flex items-center gap-2 shadow-[0_0_15px_rgba(99,102,241,0.1)]">
            <BrainCircuit size={16} /> Llama-3-8B loaded
          </div>
        </header>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl w-full">

          <AppCard
            title="Text Engine"
            desc="AI-powered rich text processing, offline first."
            icon={<FileText size={32} className="text-blue-400" />}
            color="from-blue-500/10 to-transparent border-blue-500/20 hover:border-blue-500/50"
          />

          <AppCard
            title="Studio AI"
            desc="Vector & image editing with local Stable Diffusion."
            icon={<ImageIcon size={32} className="text-purple-400" />}
            color="from-purple-500/10 to-transparent border-purple-500/20 hover:border-purple-500/50"
          />

          <AppCard
            title="Data Vault"
            desc="Encrypted SQLite spreadsheets & structured data."
            icon={<HardDrive size={32} className="text-emerald-400" />}
            color="from-emerald-500/10 to-transparent border-emerald-500/20 hover:border-emerald-500/50"
          />

        </div>
      </main>

    </div>
  );
}

function NavItem({ icon, label, active = false }: { icon: React.ReactNode, label: string, active?: boolean }) {
  return (
    <div className={`flex items-center gap-3 px-3 md:px-4 py-3 rounded-xl cursor-pointer transition-all duration-200 group
      ${active ? 'bg-indigo-500/10 text-indigo-300' : 'text-zinc-400 hover:bg-white/5 hover:text-zinc-200'}
    `}>
      <div className={`transition-transform duration-200 group-hover:scale-110 ${active ? 'animate-pulse' : ''} [&>svg]:w-5 [&>svg]:h-5`}>
        {icon}
      </div>
      <span className="hidden md:block font-medium text-sm">{label}</span>
    </div>
  )
}

function AppCard({ title, desc, icon, color }: { title: string, desc: string, icon: React.ReactNode, color: string }) {
  return (
    <div className={`relative group cursor-pointer overflow-hidden rounded-2xl p-6 bg-white/5 border backdrop-blur-md transition-all duration-500 hover:scale-[1.02] hover:bg-white/10 ${color}`}>
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-white/10 to-transparent rounded-bl-full translate-x-8 -translate-y-8 group-hover:translate-x-4 group-hover:-translate-y-4 transition-transform duration-500"></div>
      <div className="relative z-10 w-full">
        <div className="p-3 bg-black/40 rounded-xl w-fit border border-white/5 shadow-inner mb-4">
          {icon}
        </div>
        <h3 className="text-xl font-medium text-white mb-2">{title}</h3>
        <p className="text-zinc-400 text-sm leading-relaxed max-w-[90%]">{desc}</p>
      </div>

      {/* Hover action indicator */}
      <div className="absolute bottom-6 right-6 opacity-0 translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 flex items-center justify-center p-2 rounded-full bg-white/10 text-white">
        <span className="text-xl leading-none">→</span>
      </div>
    </div>
  )
}

export default App;
