import { useState } from 'react';
import { Database, FileText, LayoutGrid, List, Plus, Search, Folder, MoreHorizontal, ArrowLeft, UploadCloud, ChevronDown, CheckCircle2, ChevronRight, Settings } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Separator } from '../components/ui/separator';

export function StructuredData() {
  const [view, setView] = useState<'grid' | 'upload'>('grid');
  
  if (view === 'upload') {
    return <FileUploadView onBack={() => setView('grid')} />;
  }

  const databases = [
    { title: 'Q3 Financials', files: 24, date: 'OCT 12, 2023', icon: 'file' },
    { title: 'User Research 2024', files: 18, date: 'NOV 05, 2023', icon: 'file' },
    { title: 'Project Alpha Specs', files: 42, date: 'JAN 18, 2024', icon: 'library' },
    { title: 'Marketing Assets', files: 105, date: 'FEB 02, 2024', icon: 'folder' },
    { title: 'Client Logs Q1', files: 8, date: 'MAR 15, 2024', icon: 'layout' },
    { title: 'System Analytics', files: 2, date: 'APR 01, 2024', icon: 'list' },
  ];

  return (
    <div className="h-full flex flex-col p-8 lg:px-16 overflow-y-auto max-w-7xl mx-auto">
      <div className="mt-4 mb-10">
        <h1 className="text-4xl font-semibold tracking-tight text-foreground mb-2">My Databases</h1>
        <p className="text-muted-foreground text-sm">Manage and access your data collections.</p>
      </div>

      <div className="flex items-center justify-between mb-8">
        <Button className="bg-black text-white hover:bg-black/80 rounded-full px-6 shadow-sm">
          <Plus className="h-4 w-4 mr-2" /> Create New Database
        </Button>
        <div className="flex items-center gap-2 border bg-white rounded-lg p-1 shadow-sm">
          <Button variant="ghost" size="sm" className="h-7 w-8 px-0 bg-muted/50 rounded-md">
            <LayoutGrid className="h-4 w-4 text-foreground" />
          </Button>
          <Button variant="ghost" size="sm" className="h-7 w-8 px-0 text-muted-foreground hover:text-foreground">
            <List className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {databases.map((db, i) => (
          <div 
            key={i} 
            className="group block p-6 bg-white border border-border/60 rounded-2xl shadow-sm hover:shadow-md transition-all cursor-pointer hover:border-black/10"
            onClick={() => setView('upload')}
          >
            <div className="flex justify-between items-start mb-6">
              <div className="w-10 h-10 rounded-xl bg-[#FAFAFA] border border-black/5 flex items-center justify-center text-black/70 group-hover:bg-black group-hover:text-white transition-colors">
                <FileText className="h-4 w-4" />
              </div>
              <Button variant="ghost" size="icon" className="h-8 w-8 text-black/40 opacity-0 group-hover:opacity-100 transition-opacity">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </div>
            
            <h3 className="text-lg font-semibold mb-2 tracking-tight group-hover:text-black">{db.title}</h3>
            
            <div className="flex items-center gap-3 text-xs text-muted-foreground uppercase tracking-wider font-medium">
              <span>{db.files} FILES</span>
              <div className="w-1 h-1 rounded-full bg-black/20" />
              <span>{db.date}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function FileUploadView({ onBack }: { onBack: () => void }) {
  const [dbName, setDbName] = useState('Q3 Financials');

  return (
    <div className="h-full flex overflow-hidden">
      {/* Left Content */}
      <div className="flex-1 flex flex-col bg-background border-r overflow-y-auto">
         <div className="px-8 py-6 max-w-3xl xl:max-w-4xl w-full mx-auto">
            <button onClick={onBack} className="flex items-center text-sm font-medium text-muted-foreground hover:text-black transition-colors mb-8">
              <ArrowLeft className="h-4 w-4 mr-2" /> My Databases
            </button>
            
            <h1 className="text-3xl font-semibold tracking-tight text-foreground mb-8">File Upload & Chunking</h1>
            
            <div className="space-y-8">
               <div className="space-y-3 relative">
                 <label className="text-xs uppercase tracking-wider font-semibold text-muted-foreground/80">Database Name</label>
                 <Input 
                   value={dbName} 
                   onChange={(e) => setDbName(e.target.value)} 
                   className="h-12 bg-[#FAFAFA] border-border shadow-none rounded-xl text-sm font-medium focus-visible:ring-1 focus-visible:ring-black/20"
                 />
                 <ChevronRight className="absolute right-4 top-10 h-4 w-4 text-muted-foreground" />
               </div>

               <div className="space-y-3">
                 <label className="text-xs uppercase tracking-wider font-semibold text-muted-foreground/80">Source Documents</label>
                 
                 <div className="border-2 border-dashed border-border/80 rounded-2xl bg-[#FAFAFA] hover:bg-black/[0.02] transition-colors p-12 flex flex-col items-center justify-center cursor-pointer group">
                    <div className="w-12 h-12 rounded-full bg-white border shadow-sm flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                      <UploadCloud className="h-5 w-5 text-muted-foreground group-hover:text-black transition-colors" />
                    </div>
                    <p className="text-sm font-medium mb-1 group-hover:text-black transition-colors">Click to upload or drag and drop</p>
                    <p className="text-xs text-muted-foreground uppercase tracking-widest font-mono">PDF, DOCX, TXT, CSV (Max 50MB)</p>
                 </div>
                 
                 {/* Uploaded File List */}
                 <div className="pt-2 space-y-2">
                    <div className="flex items-center justify-between p-3 bg-white border rounded-xl shadow-sm">
                       <div className="flex items-center gap-3">
                         <div className="w-8 h-8 rounded-lg bg-[#FAFAFA] border flex items-center justify-center">
                           <FileText className="h-4 w-4 text-muted-foreground" />
                         </div>
                         <div>
                            <p className="text-sm font-medium">Q3_Revenue_Report.pdf</p>
                            <p className="text-xs text-muted-foreground mt-0.5">2.4 MB • Complete</p>
                         </div>
                       </div>
                       <Button variant="ghost" size="icon" className="h-8 w-8 text-black/40 hover:text-red-500 rounded-full">
                         <MoreHorizontal className="h-4 w-4" />
                       </Button>
                    </div>
                 </div>
               </div>

               <div className="space-y-4 pt-4 border-t border-border/50">
                 <div className="flex items-center justify-between">
                   <h3 className="text-sm font-semibold tracking-wide">Parsing & Chunking Strategy</h3>
                   <Button variant="link" className="text-xs text-muted-foreground h-auto p-0">Advanced Settings</Button>
                 </div>
                 
                 <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 border rounded-xl bg-white shadow-sm hover:border-black/20 cursor-pointer transition-colors relative opacity-60">
                       <LayoutGrid className="h-4 w-4 text-muted-foreground mb-3" />
                       <h4 className="text-sm font-semibold mb-1">Deep OCR</h4>
                       <p className="text-xs text-muted-foreground leading-relaxed">For scanned images and handwritten notes requiring text extraction.</p>
                    </div>
                    <div className="p-4 border rounded-xl bg-white shadow-sm hover:border-black/20 cursor-pointer transition-colors relative opacity-60">
                       <FileText className="h-4 w-4 text-muted-foreground mb-3" />
                       <h4 className="text-sm font-semibold mb-1">Excel / Table</h4>
                       <p className="text-xs text-muted-foreground leading-relaxed">Extracts structured row/column data while maintaining relationships.</p>
                    </div>
                    <div className="p-4 border-2 border-black rounded-xl bg-white shadow-sm cursor-pointer transition-colors relative">
                       <div className="absolute top-4 right-4 text-black">
                         <CheckCircle2 className="h-4 w-4" />
                       </div>
                       <Folder className="h-4 w-4 text-black mb-3" />
                       <h4 className="text-sm font-semibold mb-1">PDF Contextual</h4>
                       <p className="text-xs text-muted-foreground/80 leading-relaxed">Preserves layout, headers, and reading order for complex documents.</p>
                    </div>
                    <div className="p-4 border rounded-xl bg-white shadow-sm hover:border-black/20 cursor-pointer transition-colors relative opacity-60">
                       <div className="flex items-center justify-center w-6 h-6 bg-muted rounded mb-2 text-muted-foreground font-mono text-[10px]">{'<>'}</div>
                       <h4 className="text-sm font-semibold mb-1">Raw Text / Code</h4>
                       <p className="text-xs text-muted-foreground leading-relaxed">Simple recursive character chunking optimized for raw text files.</p>
                    </div>
                 </div>
               </div>

               <div className="pt-8">
                 <Button className="w-full bg-black text-white hover:bg-black/90 py-6 text-sm font-medium rounded-xl shadow-md cursor-not-allowed opacity-40">
                    Create Database
                 </Button>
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
                 Can you summarize the key revenue drivers mentioned in the Q3 Revenue Report?
               </div>
             </div>
             <div className="text-[10px] text-right text-muted-foreground uppercase tracking-wide mr-1 -mt-4">You</div>

             <div className="flex justify-start relative">
               <div className="bg-white border text-[13px] py-4 px-5 rounded-2xl rounded-tl-sm w-[90%] shadow-sm leading-relaxed text-foreground/90">
                 <p className="mb-4">Based on the uploaded <span className="font-semibold text-black">Q3_Revenue_Report.pdf</span>, the key revenue drivers were:</p>
                 <ul className="space-y-3 font-medium">
                   <li className="pl-4 relative before:absolute before:left-0 before:top-2 before:w-1.5 before:h-1.5 before:bg-black before:rounded-full">
                     Enterprise Subscriptions: Grew by 24% YoY, driven by the new multi-seat tier.
                   </li>
                   <li className="pl-4 relative before:absolute before:left-0 before:top-2 before:w-1.5 before:h-1.5 before:bg-black before:rounded-full">
                     API Usage: Exceeded projections by 15%, primarily from the healthcare sector integrations.
                   </li>
                   <li className="pl-4 relative before:absolute before:left-0 before:top-2 before:w-1.5 before:h-1.5 before:bg-black before:rounded-full">
                     Professional Services: Saw a slight decline but stabilized late in the quarter due to renewed onboarding contracts.
                   </li>
                 </ul>
               </div>
             </div>
             <div className="text-[10px] text-left text-muted-foreground uppercase tracking-wide ml-1 -mt-4">Memosync AI</div>
             
             {/* Synthesizing Status */}
             <div className="flex items-center gap-3 px-1 mt-6">
                <div className="w-4 h-4 rounded-full border-2 border-black border-t-transparent animate-spin"></div>
                <span className="text-[10px] uppercase font-bold tracking-widest text-black">Synthesizing Data</span>
             </div>
             <div className="w-full bg-black/10 h-1 rounded-full mt-2 overflow-hidden">
                <div className="bg-black h-full w-[100%] rounded-full"></div>
             </div>
             <div className="text-right text-[9px] font-mono font-medium text-muted-foreground/60 -mt-3 pr-1 uppercase tracking-wider">100% Complete</div>

             <div className="flex justify-start relative mt-4">
               <div className="bg-[#FAFAFA] border py-3 px-4 rounded-xl rounded-tl-sm w-[90%] shadow-sm border-black/10">
                 <div className="flex items-center gap-2 mb-2 text-xs font-semibold uppercase tracking-wide">
                   <CheckCircle2 className="h-4 w-4 text-black" />
                   Saved to Knowledge Network
                 </div>
                 <p className="text-xs text-muted-foreground leading-relaxed">
                   I have successfully parsed the 25 transcripts and extracted 142 discrete insights regarding the dashboard rollout. They have been vectorized and stored.
                 </p>
               </div>
             </div>
          </div>

          <div className="absolute bottom-0 left-0 right-0 p-4 bg-white/80 backdrop-blur-md border-t border-border/60">
            <div className="relative">
              <Input 
                placeholder="Ask follow-up questions..." 
                className="pr-10 bg-white border-border shadow-sm text-sm rounded-xl py-[22px]"
              />
              <Button size="icon" className="absolute right-1.5 top-1/2 -translate-y-1/2 h-8 w-8 bg-black text-white hover:bg-black/90 rounded-lg">
                <ArrowLeft className="h-4 w-4 rotate-180" />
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
