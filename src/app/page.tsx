'use client';

import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Workflow, 
  Share2, 
  BarChart3, 
  Clock, 
  CheckCircle2, 
  Plus,
  ArrowUpRight,
  Search,
  Bell,
  User,
  TrendingDown
} from 'lucide-react';
import NewProjectModal from '../components/NewProjectModal';

const initialProjects = [
  { name: "Prefabricated Housing System", percentage: 75, status: "Design Review", client: "International Manufacturer" },
  { name: "Gaming Company HQ Fit-out", percentage: 45, status: "Development", client: "Global Entity" },
  { name: "Private Residential - Al Nafil", percentage: 90, status: "Supervision", client: "Private Client" },
];

export default function SilhouetteExecutiveDashboard() {
  const [isModalOpen, setModalOpen] = useState(false);
  const [projects, setProjects] = useState(initialProjects);

  const openModal = () => setModalOpen(true);
  const closeModal = () => setModalOpen(false);

  const handleCreateProject = (newProject) => {
    setProjects([...projects, { ...newProject, status: 'Initiated' }]);
  };

  return (
    <div className="flex min-h-screen bg-[#020617] text-slate-200 font-sans tracking-tight">
      
      {/* SIDEBAR - SILHOUETTE BRANDING */}
      <aside className="w-64 border-r border-slate-800 flex flex-col p-6 bg-[#020817]">
        <div className="mb-10 px-2">
          <h1 className="text-xl font-bold text-white tracking-[0.2em] border-l-4 border-blue-600 pl-3">
            SILHOUETTE
          </h1>
          <p className="text-[10px] text-slate-500 mt-1 uppercase tracking-widest pl-4">Architectural Consultants</p>
        </div>
        
        <nav className="space-y-1.5 flex-1">
          <NavItem icon={<LayoutDashboard size={18}/>} label="Executive Overview" active />
          <NavItem icon={<Workflow size={18}/>} label="Design Workflow" />
          <NavItem icon={<BarChart3 size={18}/>} label="Project Portfolio" />
          <NavItem icon={<Share2 size={18}/>} label="Social Media Pulse" />
        </nav>

        <div className="mt-auto pt-6 border-t border-slate-800">
          <div className="flex items-center gap-3 px-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center font-bold text-xs text-white">
              TA
            </div>
            <div>
              <p className="text-xs font-bold text-white">T. Abousakhar</p>
              <p className="text-[10px] text-slate-500">Managing Partner</p>
            </div>
          </div>
        </div>
      </aside>

      {/* MAIN COMMAND CENTER */}
      <main className="flex-1 overflow-y-auto">
        
        {/* HEADER */}
        <header className="h-16 border-b border-slate-800 flex items-center justify-between px-8 bg-[#020617]/50 backdrop-blur-xl sticky top-0 z-20">
          <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-widest">Office of the General Manager</h2>
          <div className="flex items-center gap-6">
            <div className="relative hidden lg:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
              <input type="text" placeholder="Search projects or technical files..." className="bg-slate-900/50 border border-slate-800 rounded-lg py-1.5 pl-9 pr-4 text-xs w-64 focus:border-blue-500 outline-none transition-all" />
            </div>
            <Bell size={18} className="text-slate-500 cursor-pointer hover:text-white" />
            <div className="h-4 w-[1px] bg-slate-800"></div>
            <User size={18} className="text-slate-500 cursor-pointer" />
          </div>
        </header>

        <div className="p-8 max-w-7xl mx-auto">
          
          {/* TITLE & QUICK ACTIONS */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
            <div>
              <h1 className="text-3xl font-bold text-white tracking-tight">Mission Control</h1>
              <p className="text-slate-500 mt-1">Strategic oversight for Riyadh Head Office [est. 2025]</p>
            </div>
            <div className="flex gap-3">
              <button onClick={openModal} className="bg-white text-black px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 hover:bg-slate-200 transition-all">
                <Plus size={16} /> New Design Project
              </button>
            </div>
          </div>

          {/* TOP LEVEL METRICS */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
            <StatCard label="Live Projects" value={projects.length.toString().padStart(2, '0')} subValue="Across KSA" icon={<LayoutDashboard className="text-blue-500" size={20}/>} />
            <StatCard label="Social Engagement" value="2.4k" subValue="LinkedIn Reach" icon={<Share2 className="text-purple-500" size={20}/>} />
            <StatCard label="Workflow Velocity" value="88%" subValue="On-time Delivery" icon={<Workflow className="text-green-500" size={20}/>} />
            <StatCard label="Cash Runway" value="14.5" subValue="Months remaining" icon={<BarChart3 className="text-red-500" size={20}/>} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* WORKFLOW & PROGRESS - LEFT 2 COLUMNS */}
            <div className="lg:col-span-2 space-y-8">
              
              {/* CURRENT PROJECT PROGRESS */}
              <section className="bg-slate-900/40 border border-slate-800 rounded-3xl p-6">
                <div className="flex items-center justify-between mb-8">
                  <h3 className="font-bold text-lg text-white">Active Portfolio Progress</h3>
                  <button className="text-xs text-blue-500 font-bold hover:underline">View All Projects</button>
                </div>
                
                <div className="space-y-6">
                  {projects.map((project, index) => (
                    <ProjectProgress key={index} {...project} />
                  ))}
                </div>
              </section>

              {/* DESIGN WORKFLOW TIMELINE */}
              <section className="bg-slate-900/40 border border-slate-800 rounded-3xl p-6">
                <h3 className="font-bold text-lg text-white mb-6">Standard Operational Workflow</h3>
                <div className="flex justify-between relative">
                  <div className="absolute top-4 left-0 w-full h-[2px] bg-slate-800 -z-0"></div>
                  <WorkflowStep label="Inception" active />
                  <WorkflowStep label="Design" active />
                  <WorkflowStep label="Technical Review" current />
                  <WorkflowStep label="Supervision" />
                </div>
              </section>
            </div>

            {/* SOCIAL MEDIA & ALERTS - RIGHT COLUMN */}
            <div className="space-y-8">
              <section className="bg-slate-900/40 border border-slate-800 rounded-3xl p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-bold text-white">Social Media Pulse</h3>
                  <Share2 size={16} className="text-slate-500" />
                </div>
                <div className="space-y-4">
                  <SocialUpdate platform="LinkedIn" update="KAFD Case Study shared" reach="+450 impressions" />
                  <SocialUpdate platform="Instagram" update="New Villa Renderings posted" reach="+120 likes" />
                  <SocialUpdate platform="Portfolio" update="Updated Riyadh Office Fit-out" reach="3 new inquiries" />
                </div>
              </section>

              <section className="bg-blue-600/10 border border-blue-500/20 rounded-3xl p-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                  <TrendingDown size={80} className="rotate-12 text-blue-500" />
                </div>
                <h3 className="font-bold text-blue-400 mb-2">Executive Strategy</h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Silhouette aims to be &quot;Special & Exciting&quot; while maintaining technical objectivity and respect for architectural intent.
                </p>
              </section>
            </div>

          </div>
        </div>
      </main>
      <NewProjectModal 
        isOpen={isModalOpen} 
        onClose={closeModal} 
        onCreate={handleCreateProject} 
      />
    </div>
  );
}

// HELPER COMPONENTS
function NavItem({ icon, label, active = false }) {
  return (
    <div className={`flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-all ${active ? 'bg-blue-600/10 text-blue-500 border border-blue-500/20' : 'text-slate-500 hover:bg-slate-900 hover:text-slate-200'}`}>
      {icon}
      <span className="text-sm font-semibold">{label}</span>
    </div>
  );
}

function StatCard({ label, value, subValue, icon }) {
  return (
    <div className="bg-slate-900/40 border border-slate-800 p-6 rounded-3xl hover:border-slate-700 transition-all">
      <div className="flex items-center justify-between mb-4">
        <div className="p-2 bg-slate-800 rounded-lg">{icon}</div>
        <ArrowUpRight size={16} className="text-slate-600" />
      </div>
      <p className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">{label}</p>
      <h4 className="text-3xl font-bold text-white mt-1">{value}</h4>
      <p className="text-xs text-slate-600 mt-1">{subValue}</p>
    </div>
  );
}

function ProjectProgress({ name, percentage, status, client }) {
  return (
    <div className="space-y-3 group">
      <div className="flex justify-between items-end">
        <div>
          <p className="text-xs text-blue-500 font-bold uppercase tracking-tighter mb-0.5">{client}</p>
          <h5 className="font-bold text-white text-sm group-hover:text-blue-400 transition-colors">{name}</h5>
        </div>
        <div className="text-right">
          <span className="text-[10px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded-full border border-slate-700 mb-1 inline-block">{status}</span>
          <p className="text-sm font-black text-white">{percentage}%</p>
        </div>
      </div>
      <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
        <div className="h-full bg-gradient-to-r from-blue-600 to-blue-400 rounded-full" style={{ width: `${percentage}%` }}></div>
      </div>
    </div>
  );
}

function WorkflowStep({ label, active = false, current = false }) {
  return (
    <div className="flex flex-col items-center gap-2 z-10">
      <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all ${current ? 'bg-blue-600 border-blue-400 text-white shadow-[0_0_15px_rgba(37,99,235,0.4)]' : active ? 'bg-[#020617] border-blue-600 text-blue-600' : 'bg-[#020617] border-slate-800 text-slate-800'}`}>
        {active ? <CheckCircle2 size={14} /> : <Clock size={14} />}
      </div>
      <span className={`text-[10px] font-bold uppercase tracking-widest ${current ? 'text-white' : active ? 'text-blue-500' : 'text-slate-800'}`}>{label}</span>
    </div>
  );
}

function SocialUpdate({ platform, update, reach }) {
  return (
    <div className="flex items-start gap-3 p-3 rounded-2xl bg-slate-800/30 border border-slate-800/50 hover:bg-slate-800/50 transition-all cursor-default">
      <div className="w-8 h-8 bg-blue-500/10 rounded-lg flex items-center justify-center text-blue-500 font-bold text-[10px]">{platform[0]}</div>
      <div>
        <p className="text-xs font-bold text-slate-200">{update}</p>
        <p className="text-[10px] text-green-500 mt-0.5">{reach}</p>
      </div>
    </div>
  );
}