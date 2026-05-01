import { Search, ChevronDown, CheckSquare, Settings2, Share2, UploadCloud, ArrowRight, Expand } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';

export function KnowledgeNetwork() {
  return (
    <div className="h-full flex overflow-hidden">
      {/* Left Sidebar */}
      <div className="w-80 bg-[#FAFAFA] border-r flex flex-col pt-4">
        <div className="px-5 mb-4">
          <h2 className="text-xl font-semibold tracking-tight">Knowledge Network</h2>
        </div>
        
        <div className="px-5 mb-6">
           <div className="relative">
             <Input 
               placeholder="Search Meetings (e.g. Q4 Planning)" 
               className="h-9 bg-white text-xs border-border/80 shadow-sm"
             />
             <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
           </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {/* Source Inputs Section */}
          <div className="px-5 mb-6">
            <h3 className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-3">Source Inputs</h3>
            <div className="space-y-1">
              <div className="px-3 py-2.5 bg-white border border-black/10 rounded-lg shadow-sm flex items-center justify-between cursor-pointer border-l-2 border-l-black group">
                <div>
                  <p className="text-xs font-semibold text-black group-hover:text-primary transition-colors">Q4 Planning Mtg</p>
                  <p className="text-[10px] text-muted-foreground mt-0.5 tracking-wide">OCT 24 • 45 MINS</p>
                </div>
              </div>
              <div className="px-3 py-2.5 rounded-lg border border-transparent hover:bg-black/5 flex items-center justify-between cursor-pointer transition-colors group">
                <div>
                  <p className="text-xs font-semibold text-black/80 group-hover:text-black">Action Items DB</p>
                  <p className="text-[10px] text-muted-foreground mt-0.5 tracking-wide">12 EN TRIES</p>
                </div>
              </div>
            </div>
          </div>

          {/* Node Details Section */}
          <div className="px-5">
            <h3 className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-3">Node Details</h3>
            
            <div className="bg-white rounded-xl border border-border shadow-sm overflow-hidden">
              <div className="p-4 border-b border-border/50">
                <div className="flex items-center gap-2 mb-2 text-[10px] uppercase font-bold tracking-wider text-muted-foreground">
                  <div className="w-1.5 h-1.5 bg-black rounded-full"></div>
                  AI Strategy Concept
                </div>
                <h4 className="text-lg font-semibold tracking-tight leading-tight mb-3">AI Integration Strategy</h4>
                
                <div className="flex items-center gap-2 bg-[#FAFAFA] p-2 rounded-md border border-black/5 cursor-pointer hover:border-black/20 transition-colors">
                  <div className="w-6 h-6 bg-white border rounded shadow-sm flex items-center justify-center">
                    <span className="text-[10px] font-bold">Q4</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-[10px] font-semibold text-black leading-none mb-1">Source: Q4 Planning Mtg (12:45)</p>
                  </div>
                  <span className="text-[10px] font-semibold text-muted-foreground uppercase flex items-center gap-1 group">
                    Go to source <ArrowRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </div>
              
              <div className="p-4 text-sm text-foreground/80 leading-relaxed border-b border-border/50 bg-[#FAFAFA]">
                Focus on embedding LLMs into core workflows to reduce manual data entry by 40% in Q1.
              </div>

              <div className="p-4 bg-white">
                <p className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground mb-2">Original Snippet</p>
                <div className="relative border-l-2 border-black/20 pl-4 py-1">
                  <p className="text-xs text-muted-foreground italic leading-relaxed">
                    "We need to prioritize the AI Integration Strategy, specifically how it ties into Project Alpha's timeline."
                  </p>
                </div>
              </div>
              
              <div className="p-4 border-t border-border/50 bg-[#FAFAFA] flex flex-wrap gap-2">
                <p className="w-full text-[10px] uppercase font-bold tracking-widest text-muted-foreground mb-1">Related Entities</p>
                <span className="px-2 py-1 bg-black/5 text-black font-semibold text-[10px] rounded hover:bg-black/10 cursor-pointer transition-colors">Project Alpha</span>
                <span className="px-2 py-1 bg-black/5 text-black font-semibold text-[10px] rounded hover:bg-black/10 cursor-pointer transition-colors">Q4 Goals</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Center Graph Area */}
      <div className="flex-1 bg-white relative overflow-hidden flex flex-col">
        <div className="absolute top-6 left-6 right-6 flex items-center justify-between z-10">
          <div className="border border-border/80 border-dashed bg-white/50 backdrop-blur-sm p-4 rounded-xl flex flex-col items-center justify-center cursor-pointer hover:bg-black/5 transition-colors w-64 shadow-sm group">
            <UploadCloud className="h-5 w-5 text-muted-foreground mb-2 group-hover:text-black transition-colors" />
            <p className="text-xs font-semibold group-hover:text-black">Click to upload or drag and drop</p>
            <p className="text-[10px] font-mono text-muted-foreground uppercase mt-1 tracking-wider">PDF, DOCX, TXT, CSV (Max 50MB)</p>
          </div>
          
          <div className="flex gap-2">
             <Button variant="outline" size="icon" className="h-9 w-9 bg-white shadow-sm rounded-full"><Expand className="h-4 w-4" /></Button>
             <Button variant="outline" size="icon" className="h-9 w-9 bg-white shadow-sm rounded-full"><Share2 className="h-4 w-4" /></Button>
             <Button variant="outline" size="icon" className="h-9 w-9 bg-white shadow-sm rounded-full"><Settings2 className="h-4 w-4" /></Button>
          </div>
        </div>
        
        {/* Mock Graph SVG */}
        <div className="flex-1 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:24px_24px] flex items-center justify-center relative shadow-inner">
           <svg className="w-full h-full absolute inset-0 text-black/20" style={{ strokeWidth: 1.5 }}>
              {/* Edges */}
              <line x1="45%" y1="65%" x2="40%" y2="50%" stroke="currentColor" />
              <line x1="45%" y1="65%" x2="55%" y2="60%" stroke="currentColor" />
              <line x1="45%" y1="65%" x2="45%" y2="80%" stroke="currentColor" />
              <line x1="55%" y1="60%" x2="65%" y2="85%" stroke="currentColor" strokeWidth={2} className="text-black" />
           </svg>

           {/* Nodes */}
           <div className="absolute inset-0 flex items-center justify-center">
              {/* AI Strategy (Central highlighted) */}
              <div className="absolute top-[65%] left-[45%] -translate-x-1/2 -translate-y-1/2 z-10 cursor-pointer">
                 <div className="w-20 h-20 rounded-full bg-black text-white flex items-center justify-center text-xs font-semibold shadow-xl hover:scale-105 transition-transform text-center leading-tight">
                    AI<br/>Strategy
                 </div>
              </div>

              {/* Investment */}
              <div className="absolute top-[50%] left-[40%] -translate-x-1/2 -translate-y-1/2 cursor-pointer">
                 <div className="w-16 h-16 rounded-full bg-white border border-black/10 text-black flex items-center justify-center text-[10px] font-semibold shadow-sm hover:scale-105 transition-transform">
                    Investment
                 </div>
              </div>

              {/* Q4 Goals */}
              <div className="absolute top-[60%] left-[55%] -translate-x-1/2 -translate-y-1/2 cursor-pointer">
                 <div className="w-14 h-14 rounded-full bg-[#F3F4F6] text-black flex items-center justify-center text-[10px] font-semibold shadow-sm hover:scale-105 transition-transform">
                    Q4 Goals
                 </div>
              </div>
              
              {/* Budget */}
              <div className="absolute top-[80%] left-[45%] -translate-x-1/2 -translate-y-1/2 cursor-pointer">
                 <div className="w-14 h-14 rounded-full bg-[#F3F4F6] border border-black/5 text-black flex items-center justify-center text-[10px] font-semibold shadow-sm hover:scale-105 transition-transform">
                    Budget
                 </div>
              </div>
              
              {/* Project Alpha */}
              <div className="absolute top-[85%] left-[65%] -translate-x-1/2 -translate-y-1/2 cursor-pointer">
                 <div className="w-16 h-16 rounded-full bg-black text-white flex items-center justify-center text-[10px] font-semibold shadow-lg hover:scale-105 transition-transform text-center leading-tight ring-4 ring-black/10">
                    Project<br/>Alpha
                 </div>
              </div>
           </div>
        </div>
      </div>

      {/* Right Assistant Pane */}
      <div className="w-[360px] bg-[#FAFAFA] border-l flex flex-col shrink-0 relative">
          <div className="h-14 flex items-center justify-between px-5 font-semibold text-sm border-b bg-white">
            <div className="flex items-center gap-2">
              <div className="h-5 w-5 rounded-full bg-black flex items-center justify-center">
                <div className="w-2 h-2 bg-white rounded-[1px]"></div>
              </div>
              AI Assistant
            </div>
            <div className="flex items-center gap-1.5 text-[10px] uppercase font-bold tracking-wider text-muted-foreground bg-muted/60 px-2 py-1 rounded-md">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
               2 Databases Selected
              <ChevronDown className="h-3 w-3 ml-0.5" />
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto p-5 pb-24 space-y-6">
             <div className="flex justify-end">
               <div className="bg-black text-white py-3 px-4 rounded-2xl rounded-tr-sm text-sm leading-relaxed shadow-sm w-[85%]">
                 Based on this knowledge network, what are the immediate action items for AI Strategy?
               </div>
             </div>
             <div className="text-[10px] text-right text-muted-foreground uppercase tracking-wide mr-1 -mt-4">You</div>

             <div className="flex justify-start relative">
               <div className="bg-white border text-[13px] py-4 px-5 rounded-2xl rounded-tl-sm w-[90%] shadow-sm leading-relaxed text-foreground/90">
                 <p className="mb-4">I have identified a prioritized action item from the source inputs:</p>
                 
                 <div className="bg-[#FAFAFA] border border-black/5 p-3 rounded-xl mb-4">
                    <p className="font-semibold text-black mb-1">Workflow Audit — Identify top 5 manual data entry processes in Q1</p>
                    <p className="text-[11px] text-muted-foreground">Target: 40% reduction by end of Q1. <span className="font-mono bg-black/5 px-1 rounded">[Source: Q4 Planning Mtg, 12:45]</span></p>
                 </div>
                 
                 <div className="bg-[#FAFAFA] border border-black/5 p-3 rounded-xl mb-4">
                    <p className="font-semibold text-black mb-1">Project Alpha Alignment — Map AI Strategy milestones to Project Alpha's delivery phases</p>
                    <p className="text-[11px] text-muted-foreground">Specifically prioritize the dashboard rollout mentioned in the transcripts. <span className="font-mono bg-black/5 px-1 rounded">[Source: Action Items DB]</span></p>
                 </div>

                 <p className="text-[13px]">Would you like me to assign owners based on the meeting transcript mentions?</p>
               </div>
             </div>
             <div className="text-[10px] text-left text-muted-foreground uppercase tracking-wide ml-1 -mt-4">Memosync AI</div>
          </div>

          <div className="absolute bottom-0 left-0 right-0 p-4 bg-white/80 backdrop-blur-md border-t border-border/60">
            <div className="relative">
              <Input 
                placeholder="Ask follow-up questions..." 
                className="pr-10 bg-white border-border shadow-sm text-sm rounded-xl py-[22px]"
              />
              <Button size="icon" className="absolute right-1.5 top-1/2 -translate-y-1/2 h-8 w-8 bg-black text-white hover:bg-black/90 rounded-lg">
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
            <p className="text-[9px] text-center text-muted-foreground/60 mt-2 uppercase tracking-wider">
              AI can make mistakes. Verify important info.
            </p>
          </div>
      </div>
    </div>
  );
}
